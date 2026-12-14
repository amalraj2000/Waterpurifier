import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { db, init } from './db.js'
import { initShop, registerShop } from './shop.js'

const SECRET = process.env.SESSION_SECRET
const SESSION_HOURS = Number(process.env.SESSION_HOURS) > 0 ? Number(process.env.SESSION_HOURS) : 12 // admin login lasts this long
if (!process.env.TURSO_DATABASE_URL || !SECRET || SECRET.length < 16) {
  console.error('Missing TURSO_DATABASE_URL or a SESSION_SECRET of at least 16 characters. See .env.example')
  process.exit(1)
}
const PROD = process.env.NODE_ENV === 'production'
const COOKIE = 'tws_admin'
const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(express.json({ limit: '4mb' }))

// ---------- small helpers ----------
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const STATUSES = ['active', 'out_of_stock', 'draft']
const CAT_STATUSES = ['active', 'hidden']
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Math.trunc(Number(v)) : d)
const readCookie = (req, name) => (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === name)?.[1]

// CSRF defence in depth (cookie is SameSite=Strict): reject cross-origin writes
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.headers.origin) {
    const host = req.headers['x-forwarded-host'] || req.headers.host
    try { if (new URL(req.headers.origin).host !== host) return res.status(403).json({ error: 'Cross-origin request blocked' }) }
    catch { return res.status(403).json({ error: 'Bad origin' }) }
  }
  next()
})

function requireAuth(req, res, next) {
  try { req.admin = jwt.verify(readCookie(req, COOKIE) || '', SECRET); if (req.admin.role) throw new Error('not an admin token'); next() }
  catch { res.status(401).json({ error: 'Not signed in' }) }
}

// ---------- login (rate limited) ----------
const attempts = new Map()
function limited(ip) {
  if (process.env.LOGIN_RATE_LIMIT === 'off') return false
  const now = Date.now(), e = attempts.get(ip)
  if (!e || e.reset < now) { attempts.set(ip, { n: 1, reset: now + 15 * 60_000 }); return false }
  return ++e.n > 8
}
const DUMMY = bcrypt.hashSync('not-a-real-password', 10)

app.post('/api/auth/login', wrap(async (req, res) => {
  if (limited(req.ip)) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' })
  const username = clean(req.body.username, 80), password = typeof req.body.password === 'string' ? req.body.password : ''
  const r = await db.execute({ sql: 'SELECT id, username, password_hash FROM admins WHERE username = ?', args: [username] })
  const row = r.rows[0]
  const ok = await bcrypt.compare(password, row ? String(row.password_hash) : DUMMY)
  if (!row || !ok) return res.status(401).json({ error: 'Incorrect username or password' })
  attempts.delete(req.ip)
  const token = jwt.sign({ sub: Number(row.id), u: String(row.username) }, SECRET, { expiresIn: `${SESSION_HOURS}h` })
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'strict', secure: PROD, maxAge: SESSION_HOURS * 3600_000, path: '/' })
  res.json({ username: row.username })
}))
app.post('/api/auth/logout', (req, res) => { res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true }) })
const adminCard = async (id, username) => {
  const r = await db.execute({ sql: 'SELECT display_name, photo FROM admins WHERE id = ?', args: [id] })
  return { username, name: String(r.rows[0]?.display_name || ''), photo: String(r.rows[0]?.photo || '') }
}
app.get('/api/auth/me', requireAuth, wrap(async (req, res) => res.json(await adminCard(req.admin.sub, req.admin.u))))
app.put('/api/auth/details', requireAuth, wrap(async (req, res) => {
  const name = clean(req.body.name, 80)
  const photo = typeof req.body.photo === 'string' ? req.body.photo : ''
  if (photo && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(photo) || photo.length > 600_000)) return res.status(400).json({ error: 'Photo is invalid or too large' })
  await db.execute({ sql: 'UPDATE admins SET display_name = ?, photo = ? WHERE id = ?', args: [name, photo, req.admin.sub] })
  res.json({ username: req.admin.u, name, photo })
}))
app.put('/api/auth/profile', requireAuth, wrap(async (req, res) => {
  const username = clean(req.body.username, 80)
  if (username.length < 3) return res.status(400).json({ error: 'Username must be at least 3 characters' })
  const r = await db.execute({ sql: 'SELECT password_hash FROM admins WHERE id = ?', args: [req.admin.sub] })
  if (!r.rows[0] || !(await bcrypt.compare(String(req.body.current || ''), String(r.rows[0].password_hash)))) return res.status(400).json({ error: 'Current password is incorrect' })
  try { await db.execute({ sql: 'UPDATE admins SET username = ? WHERE id = ?', args: [username, req.admin.sub] }) }
  catch { return res.status(409).json({ error: 'That username is already taken' }) }
  const token = jwt.sign({ sub: req.admin.sub, u: username }, SECRET, { expiresIn: `${SESSION_HOURS}h` })
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'strict', secure: PROD, maxAge: SESSION_HOURS * 3600_000, path: '/' })
  res.json({ username })
}))
app.post('/api/auth/password', requireAuth, wrap(async (req, res) => {
  const { current, next } = req.body
  if (typeof next !== 'string' || next.length < 8) return res.status(400).json({ error: 'New password must be at least 8 characters' })
  const r = await db.execute({ sql: 'SELECT password_hash FROM admins WHERE id = ?', args: [req.admin.sub] })
  if (!r.rows[0] || !(await bcrypt.compare(String(current || ''), String(r.rows[0].password_hash)))) return res.status(400).json({ error: 'Current password is incorrect' })
  await db.execute({ sql: 'UPDATE admins SET password_hash = ? WHERE id = ?', args: [await bcrypt.hash(next, 10), req.admin.sub] })
  res.json({ ok: true })
}))

// ---------- shaping ----------
const imgUrl = (i) => (i.url ? String(i.url) : `/api/images/${i.id}`)
async function loadProducts(where = '', args = []) {
  const pr = await db.execute({
    sql: `SELECT p.*, c.name AS category_name, c.id AS cat_id FROM products p LEFT JOIN categories c ON c.id = p.category_id ${where} ORDER BY p.sort_order, p.id`, args })
  const im = await db.execute('SELECT id, product_id, url FROM product_images ORDER BY sort_order, id')
  const byProduct = {}
  for (const i of im.rows) (byProduct[i.product_id] ||= []).push({ id: Number(i.id), url: imgUrl(i) })
  return pr.rows.map((p) => {
    const images = byProduct[p.id] || []
    return {
      id: Number(p.id), categoryId: p.cat_id == null ? null : Number(p.cat_id), category: p.category_name || '',
      name: p.name, description: p.description, longDescription: p.long_description || '', features: JSON.parse(p.features || '[]'),
      price: p.price, priceNote: p.price_note, mrp: p.mrp == null ? null : Number(p.mrp), offerPrice: p.offer_price == null ? null : Number(p.offer_price), status: p.status, sortOrder: Number(p.sort_order),
      details: p.details ? JSON.parse(p.details) : null, images, image: images[0]?.url || '',
    }
  })
}

// ---------- public ----------
app.get('/api/catalog', wrap(async (req, res) => {
  const cats = await db.execute("SELECT id, name FROM categories WHERE status = 'active' ORDER BY sort_order, id")
  const products = await loadProducts("WHERE p.status IN ('active','out_of_stock') AND c.status = 'active'")
  res.set('Cache-Control', 'no-store')
  res.json({ categories: cats.rows.map((c) => ({ id: Number(c.id), name: c.name })), products })
}))
app.get('/api/images/:id', wrap(async (req, res) => {
  const r = await db.execute({ sql: 'SELECT mime, data FROM product_images WHERE id = ? AND data IS NOT NULL', args: [num(req.params.id)] })
  if (!r.rows[0]) return res.status(404).end()
  res.set({ 'Content-Type': String(r.rows[0].mime), 'Cache-Control': 'public, max-age=31536000, immutable' })
  res.send(Buffer.from(String(r.rows[0].data), 'base64'))
}))

// ---------- admin: categories ----------
const admin = express.Router()
admin.use(requireAuth)

admin.get('/categories', wrap(async (req, res) => {
  const r = await db.execute(`SELECT c.id, c.name, c.status, c.sort_order, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS products
                              FROM categories c ORDER BY c.sort_order, c.id`)
  res.json(r.rows.map((c) => ({ id: Number(c.id), name: c.name, status: c.status, sortOrder: Number(c.sort_order), products: Number(c.products) })))
}))
function catBody(b) {
  const name = clean(b.name, 60), status = CAT_STATUSES.includes(b.status) ? b.status : 'active'
  return { name, status, sort: num(b.sortOrder) }
}
admin.post('/categories', wrap(async (req, res) => {
  const c = catBody(req.body); if (!c.name) return res.status(400).json({ error: 'Category name is required' })
  try { const r = await db.execute({ sql: 'INSERT INTO categories (name, status, sort_order) VALUES (?, ?, ?)', args: [c.name, c.status, c.sort] }); res.json({ id: Number(r.lastInsertRowid) }) }
  catch { res.status(409).json({ error: 'A category with that name already exists' }) }
}))
admin.put('/categories/:id', wrap(async (req, res) => {
  const c = catBody(req.body); if (!c.name) return res.status(400).json({ error: 'Category name is required' })
  try { await db.execute({ sql: 'UPDATE categories SET name = ?, status = ?, sort_order = ? WHERE id = ?', args: [c.name, c.status, c.sort, num(req.params.id)] }); res.json({ ok: true }) }
  catch { res.status(409).json({ error: 'A category with that name already exists' }) }
}))
admin.delete('/categories/:id', wrap(async (req, res) => {
  const id = num(req.params.id)
  const n = await db.execute({ sql: 'SELECT COUNT(*) AS n FROM products WHERE category_id = ?', args: [id] })
  if (Number(n.rows[0].n) > 0) return res.status(409).json({ error: 'Move or delete this category’s products first' })
  await db.execute({ sql: 'DELETE FROM categories WHERE id = ?', args: [id] }); res.json({ ok: true })
}))

// ---------- admin: products ----------
// '' / null -> null (not set); otherwise a non-negative number, or NaN when invalid
const money = (v) => { if (v === '' || v == null) return null; const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN }
function productBody(b) {
  const features = (Array.isArray(b.features) ? b.features : []).map((f) => clean(f, 200)).filter(Boolean).slice(0, 20)
  const info = (Array.isArray(b.info) ? b.info : []).map((r) => [clean(r?.[0], 80), clean(r?.[1], 300)]).filter((r) => r[0] && r[1]).slice(0, 40)
  return {
    name: clean(b.name, 140), description: clean(b.description, 1000), longDescription: clean(b.longDescription, 5000), features, info,
    mrp: money(b.mrp), offerPrice: money(b.offerPrice), priceNote: clean(b.priceNote, 200),
    status: STATUSES.includes(b.status) ? b.status : 'active', categoryId: b.categoryId ? num(b.categoryId) : null, sort: num(b.sortOrder),
  }
}
// "info" rows live inside details JSON; other detail keys (filters, specs, ...) are preserved.
async function mergedDetails(id, info, hasInfo) {
  let d = {}
  if (id) { const r = await db.execute({ sql: 'SELECT details FROM products WHERE id = ?', args: [id] }); if (r.rows[0]?.details) d = JSON.parse(String(r.rows[0].details)) }
  if (hasInfo) { if (info.length) d.info = info; else delete d.info }
  return Object.keys(d).length ? JSON.stringify(d) : null
}

function priceError(p) {
  if (Number.isNaN(p.mrp) || Number.isNaN(p.offerPrice)) return 'Enter prices as plain numbers, for example 24999'
  if (p.mrp != null && p.offerPrice != null && p.offerPrice > p.mrp) return 'Offer price cannot be higher than the MRP'
  return ''
}
admin.get('/products', wrap(async (req, res) => res.json(await loadProducts())))
admin.post('/products', wrap(async (req, res) => {
  const p = productBody(req.body); if (!p.name) return res.status(400).json({ error: 'Product name is required' })
  if (priceError(p)) return res.status(400).json({ error: priceError(p) })
  const details = await mergedDetails(null, p.info, true)
  const r = await db.execute({
    sql: `INSERT INTO products (category_id, name, description, long_description, features, price, mrp, offer_price, price_note, status, details, sort_order) VALUES (?,?,?,?,?,'',?,?,?,?,?,?)`,
    args: [p.categoryId, p.name, p.description, p.longDescription, JSON.stringify(p.features), p.mrp, p.offerPrice, p.priceNote, p.status, details, p.sort] })
  res.json({ id: Number(r.lastInsertRowid) })
}))
admin.put('/products/:id', wrap(async (req, res) => {
  const id = num(req.params.id), p = productBody(req.body); if (!p.name) return res.status(400).json({ error: 'Product name is required' })
  if (priceError(p)) return res.status(400).json({ error: priceError(p) })
  const details = await mergedDetails(id, p.info, true)
  await db.execute({
    sql: `UPDATE products SET category_id=?, name=?, description=?, long_description=?, features=?, price='', mrp=?, offer_price=?, price_note=?, status=?, details=?, sort_order=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`,
    args: [p.categoryId, p.name, p.description, p.longDescription, JSON.stringify(p.features), p.mrp, p.offerPrice, p.priceNote, p.status, details, p.sort, id] })
  res.json({ ok: true })
}))
admin.patch('/products/:id/status', wrap(async (req, res) => {
  if (!STATUSES.includes(req.body.status)) return res.status(400).json({ error: 'Invalid status' })
  await db.execute({ sql: 'UPDATE products SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', args: [req.body.status, num(req.params.id)] }); res.json({ ok: true })
}))
admin.delete('/products/:id', wrap(async (req, res) => {
  const id = num(req.params.id)
  await db.batch([{ sql: 'DELETE FROM product_images WHERE product_id = ?', args: [id] }, { sql: 'DELETE FROM products WHERE id = ?', args: [id] }], 'write'); res.json({ ok: true })
}))

// ---------- admin: product photos ----------
admin.post('/products/:id/images', wrap(async (req, res) => {
  const id = num(req.params.id)
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(req.body.dataUrl || ''))
  if (!m) return res.status(400).json({ error: 'Upload a JPG, PNG or WebP image' })
  if (m[2].length > 3_000_000) return res.status(413).json({ error: 'Image is too large' })
  const exists = await db.execute({ sql: 'SELECT 1 FROM products WHERE id = ?', args: [id] })
  if (!exists.rows[0]) return res.status(404).json({ error: 'Product not found' })
  const max = await db.execute({ sql: 'SELECT COALESCE(MAX(sort_order), -1) + 1 AS n FROM product_images WHERE product_id = ?', args: [id] })
  const r = await db.execute({ sql: 'INSERT INTO product_images (product_id, mime, data, sort_order) VALUES (?,?,?,?)', args: [id, m[1], m[2], Number(max.rows[0].n)] })
  res.json({ id: Number(r.lastInsertRowid) })
}))
admin.post('/images/:id/main', wrap(async (req, res) => {
  const id = num(req.params.id)
  const r = await db.execute({ sql: 'SELECT product_id FROM product_images WHERE id = ?', args: [id] })
  if (!r.rows[0]) return res.status(404).json({ error: 'Image not found' })
  const min = await db.execute({ sql: 'SELECT COALESCE(MIN(sort_order), 0) - 1 AS n FROM product_images WHERE product_id = ?', args: [r.rows[0].product_id] })
  await db.execute({ sql: 'UPDATE product_images SET sort_order = ? WHERE id = ?', args: [Number(min.rows[0].n), id] }); res.json({ ok: true })
}))
admin.delete('/images/:id', wrap(async (req, res) => { await db.execute({ sql: 'DELETE FROM product_images WHERE id = ?', args: [num(req.params.id)] }); res.json({ ok: true }) }))

registerShop({ app, admin, db, wrap, clean, num, readCookie, SECRET, PROD })
app.use('/api/admin', admin)
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }))

// ---------- production: serve the built site ----------
const ON_VERCEL = !!process.env.VERCEL // Vercel serves the built site itself
if (PROD && !ON_VERCEL) {
  const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
  app.use(express.static(dist, { maxAge: '1h' }))
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')))
}

app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err.message)
  res.status(err.type === 'entity.too.large' ? 413 : 500).json({ error: err.type === 'entity.too.large' ? 'Upload too large' : 'Server error' })
})

await init()
await initShop(db)
if (!ON_VERCEL) {
  const port = Number(process.env.PORT) || 8787
  app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
}
export default app
