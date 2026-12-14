import { createClient } from '@libsql/client'
import bcrypt from 'bcryptjs'
import { products as seedProducts, categories as seedCategories } from '../src/config/site.js'

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
})

export async function init() {
  await db.batch([
    `CREATE TABLE IF NOT EXISTS admins (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       username TEXT UNIQUE NOT NULL,
       password_hash TEXT NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS categories (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       name TEXT UNIQUE NOT NULL,
       status TEXT NOT NULL DEFAULT 'active',
       sort_order INTEGER NOT NULL DEFAULT 0)`,
    `CREATE TABLE IF NOT EXISTS products (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       category_id INTEGER REFERENCES categories(id),
       name TEXT NOT NULL,
       description TEXT NOT NULL DEFAULT '',
       features TEXT NOT NULL DEFAULT '[]',
       price TEXT NOT NULL DEFAULT '',
       price_note TEXT NOT NULL DEFAULT '',
       mrp REAL,
       offer_price REAL,
       long_description TEXT NOT NULL DEFAULT '',
       status TEXT NOT NULL DEFAULT 'active',
       details TEXT,
       sort_order INTEGER NOT NULL DEFAULT 0,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE TABLE IF NOT EXISTS product_images (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
       url TEXT,
       mime TEXT,
       data TEXT,
       sort_order INTEGER NOT NULL DEFAULT 0)`,
    `CREATE INDEX IF NOT EXISTS idx_products_cat ON products(category_id)`,
    `CREATE INDEX IF NOT EXISTS idx_images_prod ON product_images(product_id)`,
  ], 'write')

  // Upgrade older databases: add the new product columns if missing.
  const have = (await db.execute('PRAGMA table_info(products)')).rows.map((r) => String(r.name))
  for (const [col, type] of [['mrp', 'REAL'], ['offer_price', 'REAL'], ['long_description', "TEXT NOT NULL DEFAULT ''"]]) {
    if (!have.includes(col)) await db.execute(`ALTER TABLE products ADD COLUMN ${col} ${type}`)
  }

  // Admin profile: display name + photo.
  const ac = (await db.execute('PRAGMA table_info(admins)')).rows.map((r) => String(r.name))
  for (const [col, type] of [['display_name', "TEXT NOT NULL DEFAULT ''"], ['photo', "TEXT NOT NULL DEFAULT ''"]]) {
    if (!ac.includes(col)) await db.execute(`ALTER TABLE admins ADD COLUMN ${col} ${type}`)
  }

  // First admin, from env, only when none exists.
  const admins = await db.execute('SELECT COUNT(*) AS n FROM admins')
  if (Number(admins.rows[0].n) === 0) {
    const { ADMIN_USERNAME, ADMIN_PASSWORD } = process.env
    if (ADMIN_USERNAME && ADMIN_PASSWORD) {
      await db.execute({ sql: 'INSERT INTO admins (username, password_hash) VALUES (?, ?)', args: [ADMIN_USERNAME, await bcrypt.hash(ADMIN_PASSWORD, 10)] })
      console.log(`Created admin user "${ADMIN_USERNAME}"`)
    } else console.warn('No admin exists and ADMIN_USERNAME/ADMIN_PASSWORD are not set.')
  }

  // Seed the sample catalogue once, so the home page is not empty at first.
  const cats = await db.execute('SELECT COUNT(*) AS n FROM categories')
  if (Number(cats.rows[0].n) === 0) {
    let order = 0
    const ids = {}
    for (const name of seedCategories.filter((c) => c !== 'All')) {
      const r = await db.execute({ sql: 'INSERT INTO categories (name, sort_order) VALUES (?, ?)', args: [name, order++] })
      ids[name] = Number(r.lastInsertRowid)
    }
    order = 0
    for (const p of seedProducts) {
      const r = await db.execute({
        sql: `INSERT INTO products (category_id, name, description, features, price, price_note, status, details, sort_order)
              VALUES (?, ?, ?, ?, ?, ?, 'active', ?, ?)`,
        args: [ids[p.category] ?? null, p.name, p.description || '', JSON.stringify(p.features || []), p.price || '', p.priceNote || '',
          p.details ? JSON.stringify(p.details) : null, order++],
      })
      if (p.image) await db.execute({ sql: 'INSERT INTO product_images (product_id, url) VALUES (?, ?)', args: [Number(r.lastInsertRowid), p.image] })
    }
    console.log('Seeded sample categories and products')
  }
}
