// Customer accounts, orders and payment settings.
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'

export const ORDER_STATUSES = ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled']
export const PAY_STATUSES = ['pending', 'paid']

export async function initShop(db) {
  await db.batch([
    `CREATE TABLE IF NOT EXISTS customers (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       phone TEXT UNIQUE NOT NULL,
       name TEXT NOT NULL,
       password_hash TEXT NOT NULL,
       address TEXT NOT NULL DEFAULT '',
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS orders (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       customer_id INTEGER NOT NULL REFERENCES customers(id),
       product_id INTEGER,
       product_name TEXT NOT NULL,
       product_image TEXT NOT NULL DEFAULT '',
       unit_price REAL NOT NULL,
       qty INTEGER NOT NULL DEFAULT 1,
       total REAL NOT NULL,
       name TEXT NOT NULL,
       phone TEXT NOT NULL,
       address TEXT NOT NULL,
       pincode TEXT NOT NULL DEFAULT '',
       payment_method TEXT NOT NULL,
       payment_status TEXT NOT NULL DEFAULT 'pending',
       payment_ref TEXT NOT NULL DEFAULT '',
       status TEXT NOT NULL DEFAULT 'placed',
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id)`,
    `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT '')`,
  ], 'write')
}

export function registerShop({ app, admin, db, wrap, clean, num, readCookie, SECRET, PROD }) {
  const COOKIE = 'tws_cust'
  const DAYS = 30
  const phoneOf = (v) => String(v || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  const validPhone = (p) => /^[6-9]\d{9}$/.test(p)
  const setCookie = (res, id) => res.cookie(COOKIE, jwt.sign({ sub: id, role: 'c' }, SECRET, { expiresIn: `${DAYS}d` }), { httpOnly: true, sameSite: 'strict', secure: PROD, maxAge: DAYS * 86400_000, path: '/' })
  const me = (c) => ({ id: Number(c.id), name: c.name, phone: c.phone, address: c.address || '' })

  function requireCustomer(req, res, next) {
    try {
      const t = jwt.verify(readCookie(req, COOKIE) || '', SECRET)
      if (t.role !== 'c') throw new Error('role')
      req.customerId = t.sub; next()
    } catch { res.status(401).json({ error: 'Please log in' }) }
  }

  // small in-memory limiter for customer login/register
  const hits = new Map()
  const limited = (ip) => {
    if (process.env.LOGIN_RATE_LIMIT === 'off') return false
    const now = Date.now(), e = hits.get(ip)
    if (!e || e.reset < now) { hits.set(ip, { n: 1, reset: now + 15 * 60_000 }); return false }
    return ++e.n > 20
  }

  // ---------- customer account ----------
  // Mobile number only: known number -> signed in with their saved details; new number -> account created.
  app.post('/api/customer/continue', wrap(async (req, res) => {
    if (limited(req.ip)) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' })
    const phone = phoneOf(req.body.phone)
    if (!validPhone(phone)) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' })
    const r = await db.execute({ sql: 'SELECT * FROM customers WHERE phone = ?', args: [phone] })
    if (r.rows[0]) { setCookie(res, Number(r.rows[0].id)); return res.json({ ...me(r.rows[0]), existing: true }) }
    const hash = await bcrypt.hash(crypto.randomUUID(), 8) // no password in this flow
    const ins = await db.execute({ sql: "INSERT INTO customers (phone, name, password_hash) VALUES (?, '', ?)", args: [phone, hash] })
    const id = Number(ins.lastInsertRowid)
    setCookie(res, id); res.json({ id, name: '', phone, address: '', existing: false })
  }))
  app.post('/api/customer/logout', (req, res) => { res.clearCookie(COOKIE, { path: '/' }); res.json({ ok: true }) })
  app.get('/api/customer/me', requireCustomer, wrap(async (req, res) => {
    const r = await db.execute({ sql: 'SELECT * FROM customers WHERE id = ?', args: [req.customerId] })
    if (!r.rows[0]) return res.status(401).json({ error: 'Please log in' })
    res.json(me(r.rows[0]))
  }))
  app.put('/api/customer/profile', requireCustomer, wrap(async (req, res) => {
    const name = clean(req.body.name, 80), address = clean(req.body.address, 400)
    if (name.length < 2) return res.status(400).json({ error: 'Please enter your name' })
    await db.execute({ sql: 'UPDATE customers SET name = ?, address = ? WHERE id = ?', args: [name, address, req.customerId] })
    const r = await db.execute({ sql: 'SELECT * FROM customers WHERE id = ?', args: [req.customerId] })
    res.json(me(r.rows[0]))
  }))
  app.post('/api/customer/password', requireCustomer, wrap(async (req, res) => {
    const { current, next } = req.body
    if (typeof next !== 'string' || next.length < 6) return res.status(400).json({ error: 'New password must be at least 6 characters' })
    const r = await db.execute({ sql: 'SELECT password_hash FROM customers WHERE id = ?', args: [req.customerId] })
    if (!r.rows[0] || !(await bcrypt.compare(String(current || ''), String(r.rows[0].password_hash)))) return res.status(400).json({ error: 'Current password is incorrect' })
    await db.execute({ sql: 'UPDATE customers SET password_hash = ? WHERE id = ?', args: [await bcrypt.hash(next, 10), req.customerId] })
    res.json({ ok: true })
  }))

  // ---------- payment settings ----------
  async function paymentSettings() {
    const r = await db.execute("SELECT key, value FROM settings WHERE key IN ('upi_id','upi_name','upi_qr')")
    const s = Object.fromEntries(r.rows.map((x) => [x.key, String(x.value)]))
    return { upiId: s.upi_id || '', upiName: s.upi_name || '', qr: s.upi_qr || '' }
  }
  const setSetting = (key, value) => db.execute({ sql: 'INSERT INTO settings (key, value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value', args: [key, value] })
  app.get('/api/payment', wrap(async (req, res) => res.json(await paymentSettings())))
  admin.get('/payment', wrap(async (req, res) => res.json(await paymentSettings())))
  admin.put('/payment', wrap(async (req, res) => {
    const upiId = clean(req.body.upiId, 80), upiName = clean(req.body.upiName, 80)
    if (upiId && !/^[\w.-]{2,}@[A-Za-z][\w.-]{1,}$/.test(upiId)) return res.status(400).json({ error: 'UPI ID looks wrong. It should look like name@bank' })
    await setSetting('upi_id', upiId); await setSetting('upi_name', upiName)
    if (req.body.qr === null) await setSetting('upi_qr', '')
    else if (typeof req.body.qr === 'string' && req.body.qr) {
      if (!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(req.body.qr) || req.body.qr.length > 2_500_000) return res.status(400).json({ error: 'QR image is not valid or too large' })
      await setSetting('upi_qr', req.body.qr)
    }
    res.json(await paymentSettings())
  }))

  // ---------- orders (customer) ----------
  const orderOut = (o) => ({
    id: Number(o.id), productId: o.product_id == null ? null : Number(o.product_id), productName: o.product_name, image: o.product_image,
    unitPrice: Number(o.unit_price), qty: Number(o.qty), total: Number(o.total), name: o.name, phone: o.phone, address: o.address, pincode: o.pincode,
    paymentMethod: o.payment_method, paymentStatus: o.payment_status, paymentRef: o.payment_ref, status: o.status, createdAt: o.created_at,
    ...(o.customer_name !== undefined ? { customerId: Number(o.customer_id), customerName: o.customer_name, customerPhone: o.customer_phone } : {}),
  })
  app.get('/api/customer/orders', requireCustomer, wrap(async (req, res) => {
    const r = await db.execute({ sql: 'SELECT * FROM orders WHERE customer_id = ? ORDER BY id DESC', args: [req.customerId] })
    res.json(r.rows.map(orderOut))
  }))
  app.post('/api/customer/orders', requireCustomer, wrap(async (req, res) => {
    const b = req.body || {}
    const name = clean(b.name, 80), phone = phoneOf(b.phone), address = clean(b.address, 400), pincode = clean(b.pincode, 6)
    const qty = Math.min(10, Math.max(1, num(b.qty, 1))), method = b.paymentMethod
    if (name.length < 2) return res.status(400).json({ error: 'Please enter your name' })
    if (!validPhone(phone)) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' })
    if (address.length < 10) return res.status(400).json({ error: 'Please enter your full delivery address' })
    if (!/^\d{6}$/.test(pincode)) return res.status(400).json({ error: 'Enter a 6-digit pincode' })
    if (!['cod', 'upi'].includes(method)) return res.status(400).json({ error: 'Choose a payment method' })
    const ref = clean(b.paymentRef, 40)
    if (method === 'upi' && !/^[A-Za-z0-9]{6,40}$/.test(ref)) return res.status(400).json({ error: ref ? 'Enter a valid transaction / UTR number (6 to 40 letters or digits)' : 'Enter the transaction / UTR number after paying, or choose Cash on Delivery' })
    const p = await db.execute({ sql: 'SELECT p.id, p.name, p.status, p.mrp, p.offer_price, (SELECT id FROM product_images WHERE product_id = p.id ORDER BY sort_order, id LIMIT 1) AS img FROM products p WHERE p.id = ?', args: [num(b.productId)] })
    const prod = p.rows[0]
    if (!prod || prod.status === 'draft') return res.status(404).json({ error: 'This product is not available' })
    if (prod.status === 'out_of_stock') return res.status(409).json({ error: 'Sorry, this product is out of stock' })
    const unit = prod.offer_price != null ? Number(prod.offer_price) : prod.mrp != null ? Number(prod.mrp) : null
    if (unit == null || unit <= 0) return res.status(409).json({ error: 'Price not set for this product. Please enquire on WhatsApp.' })
    if (method === 'upi' && !(await paymentSettings()).upiId) return res.status(409).json({ error: 'Online payment is not available right now. Choose Cash on Delivery.' })
    const r = await db.execute({
      sql: `INSERT INTO orders (customer_id, product_id, product_name, product_image, unit_price, qty, total, name, phone, address, pincode, payment_method, payment_status, payment_ref)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      args: [req.customerId, Number(prod.id), String(prod.name), prod.img ? `/api/images/${prod.img}` : '', unit, qty, unit * qty, name, phone, address, pincode, method, 'pending', method === 'upi' ? ref : ''] })
    await db.execute({ sql: "UPDATE customers SET name = CASE WHEN name = '' THEN ? ELSE name END WHERE id = ?", args: [name, req.customerId] })
    await db.execute({ sql: "UPDATE customers SET address = CASE WHEN address = '' THEN ? ELSE address END WHERE id = ?", args: [`${address}, ${pincode}`, req.customerId] })
    res.json({ id: Number(r.lastInsertRowid), total: unit * qty })
  }))

  // ---------- admin: customers & orders ----------
  admin.get('/customers', wrap(async (req, res) => {
    const r = await db.execute(`SELECT c.id, c.name, c.phone, c.address, c.created_at, COUNT(o.id) AS orders, COALESCE(SUM(CASE WHEN o.status != 'cancelled' THEN o.total END), 0) AS spent
      FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.id ORDER BY c.id DESC`)
    res.json(r.rows.map((c) => ({ id: Number(c.id), name: c.name, phone: c.phone, address: c.address, createdAt: c.created_at, orders: Number(c.orders), spent: Number(c.spent) })))
  }))
  admin.get('/orders', wrap(async (req, res) => {
    const r = await db.execute('SELECT o.*, c.name AS customer_name, c.phone AS customer_phone FROM orders o JOIN customers c ON c.id = o.customer_id ORDER BY o.id DESC')
    res.json(r.rows.map(orderOut))
  }))
  admin.put('/orders/:id', wrap(async (req, res) => {
    const { status, paymentStatus } = req.body || {}
    if (status !== undefined && !ORDER_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' })
    if (paymentStatus !== undefined && !PAY_STATUSES.includes(paymentStatus)) return res.status(400).json({ error: 'Invalid payment status' })
    const id = num(req.params.id)
    if (status !== undefined) await db.execute({ sql: 'UPDATE orders SET status = ? WHERE id = ?', args: [status, id] })
    if (paymentStatus !== undefined) await db.execute({ sql: 'UPDATE orders SET payment_status = ? WHERE id = ?', args: [paymentStatus, id] })
    res.json({ ok: true })
  }))
}
