import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import { site } from '../config/site'
import { priceInfo } from '../lib/price'
import { Orders, Customers, Payment } from './AdminShop'
import DataTable from './DataTable'
import AdminLoginModal from './AdminLoginModal'
import { Droplets, LogOut, Plus, Pencil, Trash2, Star, X, ImagePlus, Eye, Search, Check, AlertCircle, LayoutDashboard, Package, Tags, UserCircle, KeyRound, Menu, ChevronDown, ExternalLink, ShoppingBag, Users, Wallet, Bell } from 'lucide-react'

// ---------- shared styles ----------
const input = 'w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
const btnBase = 'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm transition disabled:opacity-60'
const btnP = `${btnBase} bg-sky-600 text-white hover:bg-sky-700`
const btnS = `${btnBase} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`
const btnD = `${btnBase} border border-red-200 bg-white text-red-700 hover:bg-red-50`

// Status in the database: active | out_of_stock | draft.  For the admin it reads as Active / Inactive.
const isActive = (s) => s !== 'draft'
const statusText = (s) => (s === 'draft' ? 'Inactive (hidden)' : s === 'out_of_stock' ? 'Active (out of stock)' : 'Active (on website)')

// Resize in the browser so uploads stay small (max 1400px, JPEG, never cropped).
async function toDataUrl(file) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, 1400 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(bmp, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.86)
}

// Round avatar: the admin's photo, or the first letter of their name.
function Avatar({ me, user, size = 'h-9 w-9', text = '' }) {
  const label = (me.name || user || '?')[0]
  return me.photo
    ? <img src={me.photo} alt="" className={`${size} shrink-0 rounded-full object-cover`} />
    : <span className={`grid ${size} shrink-0 place-items-center rounded-full bg-sky-600 font-bold uppercase text-white ${text}`}>{label}</span>
}

// Square-crop and shrink a profile photo (256px JPEG).
async function toAvatar(file) {
  const bmp = await createImageBitmap(file)
  const side = Math.min(bmp.width, bmp.height), c = document.createElement('canvas')
  c.width = c.height = 256
  c.getContext('2d').drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, 256, 256)
  return c.toDataURL('image/jpeg', 0.85)
}

// ---------- small building blocks ----------
function Switch({ checked, onChange, label, disabled }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
      className={`relative h-8 w-14 shrink-0 rounded-full transition ${checked ? 'bg-green-500' : 'bg-slate-300'} disabled:opacity-60`}>
      <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${checked ? 'left-7' : 'left-1'}`} />
    </button>
  )
}

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-slate-800">{label}</label>
      {hint && <p className="mb-1.5 text-xs text-slate-500">{hint}</p>}
      {children}
      {error && <p className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}

function Section({ title, children }) {
  return <section className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"><h3 className="text-base font-bold text-slate-900">{title}</h3>{children}</section>
}

function Sheet({ title, onClose, footer, children }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="flex h-[100dvh] w-full flex-col bg-white shadow-2xl sm:h-auto sm:max-h-[92vh] sm:max-w-2xl sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full hover:bg-slate-100"><X /></button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-4">{children}</div>
        {footer && <div className="shrink-0 border-t border-slate-200 bg-white p-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>{footer}</div>}
      </div>
    </div>
  )
}

function Confirm({ title, text, label, onYes, onNo }) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-900/60 p-4" role="alertdialog" aria-modal="true" aria-label={title}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-slate-600">{text}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button autoFocus className={btnS} onClick={onNo}>Cancel</button>
          <button className={`${btnBase} bg-red-600 text-white hover:bg-red-700`} onClick={onYes}>{label}</button>
        </div>
      </div>
    </div>
  )
}

function Toast({ t }) {
  if (!t) return null
  return (
    <div role="status" className={`fixed inset-x-4 bottom-4 z-[70] mx-auto flex max-w-sm items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xl ${t.error ? 'bg-red-600' : 'bg-slate-900'}`}>
      {t.error ? <AlertCircle size={18} /> : <Check size={18} className="text-green-400" />}{t.text}
    </div>
  )
}

// ---------- product add / edit ----------
const STATUS_OPTIONS = [['active', 'Show on site (Active)'], ['out_of_stock', 'Out of stock (shown with a label)'], ['draft', 'Hidden (Inactive)']]
const STATUS_HINT = {
  active: 'Customers can see and enquire about this product.',
  out_of_stock: 'Still shown on the website, with an “Out of stock” label.',
  draft: 'Not shown on the website. You can turn it on later.',
}
const digits = (t) => String(t || '').replace(/[^\d.]/g, '')

function ProductForm({ product, categories, onClose, onSaved, notify }) {
  const isNew = !product
  const [f, setF] = useState(() => ({
    name: product?.name || '', categoryId: product?.categoryId ?? categories[0]?.id ?? '', status: product?.status || 'active',
    mrp: product?.mrp ?? '', offerPrice: product?.offerPrice ?? (product && !product.mrp ? digits(product.price) : ''),
    description: product?.description || '', longDescription: product?.longDescription || '',
    info: (product?.details?.info || []).map(([k, v]) => `${k}: ${v}`).join('\n'),
  }))
  const [features, setFeatures] = useState(() => (product?.features?.length ? product.features : ['']))
  const [images, setImages] = useState(product?.images || [])
  const [staged, setStaged] = useState([])
  const [err, setErr] = useState(''), [nameErr, setNameErr] = useState(''), [busy, setBusy] = useState(false), [delImg, setDelImg] = useState(null)
  const fileRef = useRef(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const mrp = Number(f.mrp), offer = Number(f.offerPrice)
  const off = f.mrp !== '' && f.offerPrice !== '' && mrp > offer && offer >= 0 ? Math.round(((mrp - offer) / mrp) * 100) : 0
  const bad = f.mrp !== '' && f.offerPrice !== '' && offer > mrp

  const setFeature = (i, v) => setFeatures(features.map((x, k) => (k === i ? v : x)))
  const addFeature = () => setFeatures([...features, ''])
  const removeFeature = (i) => setFeatures(features.length > 1 ? features.filter((_, k) => k !== i) : [''])

  async function pick(e) {
    const files = [...e.target.files]; e.target.value = ''
    try { setStaged([...staged, ...(await Promise.all(files.map(toDataUrl)))]) } catch { setErr('Could not read that image. Try a different photo (JPG, PNG, WebP, GIF, BMP, AVIF).') }
  }
  async function removeImage(id) {
    try { await api(`/api/admin/images/${id}`, { method: 'DELETE' }); setImages(images.filter((i) => i.id !== id)); notify('Photo deleted') } catch (x) { setErr(x.message) }
    setDelImg(null)
  }
  async function makeMain(id) {
    try { await api(`/api/admin/images/${id}/main`, { method: 'POST' }); setImages([images.find((i) => i.id === id), ...images.filter((i) => i.id !== id)]); notify('Main photo changed') } catch (x) { setErr(x.message) }
  }
  async function save(e) {
    e.preventDefault(); setErr('')
    if (!f.name.trim()) { setNameErr('Please enter the product name.'); document.getElementById('pn')?.focus(); return }
    if (bad) { setErr('Offer price cannot be higher than the MRP.'); return }
    setNameErr(''); setBusy(true)
    const body = {
      name: f.name, categoryId: f.categoryId || null, status: f.status, mrp: f.mrp, offerPrice: f.offerPrice,
      description: f.description, longDescription: f.longDescription,
      features: features.map((x) => x.trim()).filter(Boolean),
      info: f.info.split('\n').map((l) => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i), l.slice(i + 1)] : null }).filter(Boolean),
    }
    try {
      let id = product?.id
      if (isNew) id = (await api('/api/admin/products', { method: 'POST', body })).id
      else await api(`/api/admin/products/${id}`, { method: 'PUT', body })
      for (const dataUrl of staged) await api(`/api/admin/products/${id}/images`, { method: 'POST', body: { dataUrl } })
      onSaved(isNew ? 'Product added' : 'Changes saved')
    } catch (x) { setErr(x.message); setBusy(false) }
  }

  return (
    <Sheet title={isNew ? 'Add new product' : 'Edit product'} onClose={onClose}
      footer={<div className="grid grid-cols-2 gap-3"><button type="button" className={btnS} onClick={onClose}>Cancel</button>
        <button form="product-form" className={btnP} disabled={busy}>{busy ? 'Saving…' : isNew ? 'Add product' : 'Save changes'}</button></div>}>
      <form id="product-form" onSubmit={save} className="space-y-4" noValidate>
        <Section title="1. Basic information">
          <Field id="pn" label="Product name *" error={nameErr}><input id="pn" className={input} value={f.name} onChange={set('name')} maxLength={140} placeholder="e.g. Dolphin NEXT R.O. Water Purifier" /></Field>
          <Field id="pc" label="Category" hint={categories.length ? '' : 'Add a category first (Categories page).'}>
            <select id="pc" className={input} value={f.categoryId} onChange={set('categoryId')}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}{c.status === 'hidden' ? ' (hidden)' : ''}</option>)}</select></Field>
        </Section>

        <Section title="2. Show on website?">
          <Field id="pst" label="Status" hint={STATUS_HINT[f.status]}>
            <select id="pst" className={input} value={f.status} onChange={set('status')}>{STATUS_OPTIONS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
        </Section>

        <Section title="3. Photos">
          <p className="text-sm text-slate-600">The <strong>first photo</strong> is the main one shown on the website. Use clear photos on a plain background.</p>
          <button type="button" className={`${btnP} w-full sm:w-auto`} onClick={() => fileRef.current.click()}><ImagePlus size={18} /> Add photos</button>
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={pick} />
          {!images.length && !staged.length && <p className="rounded-xl border-2 border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">No photos yet</p>}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((im, k) => (
              <li key={im.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="relative"><img src={im.url} alt="" className="h-28 w-full object-contain" />
                  {k === 0 && <span className="absolute left-1.5 top-1.5 rounded-md bg-sky-600 px-2 py-0.5 text-xs font-bold text-white">Main</span>}</div>
                <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 text-xs font-semibold">
                  <button type="button" onClick={() => makeMain(im.id)} disabled={k === 0} className="flex min-h-[44px] items-center justify-center gap-1 hover:bg-slate-50 disabled:opacity-40"><Star size={14} /> Main</button>
                  <button type="button" onClick={() => setDelImg(im.id)} className="flex min-h-[44px] items-center justify-center gap-1 text-red-700 hover:bg-red-50"><Trash2 size={14} /> Delete</button>
                </div>
              </li>
            ))}
            {staged.map((u, k) => (
              <li key={k} className="overflow-hidden rounded-xl border-2 border-dashed border-sky-300 bg-white">
                <div className="relative"><img src={u} alt="" className="h-28 w-full object-contain" /><span className="absolute left-1.5 top-1.5 rounded-md bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">New</span></div>
                <button type="button" onClick={() => setStaged(staged.filter((_, i) => i !== k))} className="flex min-h-[44px] w-full items-center justify-center gap-1 border-t border-slate-200 text-xs font-semibold text-red-700 hover:bg-red-50"><X size={14} /> Remove</button>
              </li>
            ))}
          </ul>
          {staged.length > 0 && <p className="text-sm text-amber-800">New photos are uploaded when you press “{isNew ? 'Add product' : 'Save changes'}”.</p>}
        </Section>

        <Section title="4. Price">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="pm" label="MRP (₹)" hint="The original price."><input id="pm" type="number" inputMode="decimal" min="0" step="any" className={input} value={f.mrp} onChange={set('mrp')} placeholder="e.g. 29999" /></Field>
            <Field id="po" label="Offer price (₹)" hint="The price customers pay."><input id="po" type="number" inputMode="decimal" min="0" step="any" className={input} value={f.offerPrice} onChange={set('offerPrice')} placeholder="e.g. 24999" /></Field>
          </div>
          {bad && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">The offer price is higher than the MRP. Please check the numbers.</p>}
          {off > 0 && <p className="rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-800">Customers will see {off}% OFF (they save ₹{(mrp - offer).toLocaleString('en-IN')}).</p>}
          {f.mrp === '' && f.offerPrice === '' && <p className="text-sm text-slate-500">Leave both empty to show “Contact for Price”.</p>}
        </Section>

        <Section title="5. Product description">
          <Field id="pd" label="Short description" hint="One or two lines, shown on the product card."><textarea id="pd" rows={2} className={input} value={f.description} onChange={set('description')} maxLength={1000} /></Field>
          <Field id="pld" label="Full product description" hint="Shown when a customer opens the product. You can write several paragraphs."><textarea id="pld" rows={6} className={input} value={f.longDescription} onChange={set('longDescription')} maxLength={5000} /></Field>
        </Section>

        <Section title="6. Features">
          <p className="text-sm text-slate-600">Add each feature separately. They show as a checklist on the website.</p>
          <ul className="space-y-2">
            {features.map((ft, i) => (
              <li key={i} className="flex gap-2">
                <label className="sr-only" htmlFor={`ft${i}`}>Feature {i + 1}</label>
                <input id={`ft${i}`} className={input} value={ft} maxLength={200} placeholder={`Feature ${i + 1}, e.g. TDS controller`} onChange={(e) => setFeature(i, e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addFeature() } }} />
                <button type="button" onClick={() => removeFeature(i)} aria-label={`Remove feature ${i + 1}`} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-red-200 bg-white text-red-700 hover:bg-red-50"><Trash2 size={18} /></button>
              </li>
            ))}
          </ul>
          <button type="button" className={btnS} onClick={addFeature}><Plus size={18} /> Add feature</button>
        </Section>

        <Section title="7. More details (optional)">
          <Field id="pi" label="Specifications" hint="One per line, like “Label: Value”. Shown in the Specifications tab."><textarea id="pi" rows={4} className={input} value={f.info} onChange={set('info')} placeholder={'Brand: Dolphin\nModel: NEXT'} /></Field>
        </Section>
        {err && <p role="alert" className="flex gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800"><AlertCircle size={18} className="shrink-0" />{err}</p>}
      </form>
      {delImg && <Confirm title="Delete this photo?" text="The photo will be removed from this product." label="Delete photo" onYes={() => removeImage(delImg)} onNo={() => setDelImg(null)} />}
    </Sheet>
  )
}

// ---------- products list ----------
const listPrice = (p) => { const x = priceInfo(p); return x.kind === 'none' ? 'Contact for price' : x.mrp ? `${x.main} (MRP ${x.mrp})` : x.main }
function ProductRow({ p, onEdit, onDelete, onToggle }) {
  const active = isActive(p.status)
  return (
    <li className={`rounded-2xl border bg-white p-3 shadow-sm ${active ? 'border-slate-200' : 'border-slate-200 opacity-80'}`}>
      <div className="flex gap-3">
        <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-white">
          {p.image ? <img src={p.image} alt="" className="h-full w-full object-contain" loading="lazy" /> : <Droplets className="text-slate-300" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-snug text-slate-900">{p.name}</p>
          <p className="mt-0.5 text-sm text-slate-500">{p.category || 'No category'} · {listPrice(p)}</p>
          <p className={`mt-1 text-sm font-semibold ${!active ? 'text-slate-500' : p.status === 'out_of_stock' ? 'text-amber-700' : 'text-green-700'}`}>{statusText(p.status)}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2"><Switch checked={active} onChange={(v) => onToggle(p, v)} label={`${p.name} active`} /><span className="text-sm font-semibold text-slate-700">{active ? 'Active' : 'Inactive'}</span></div>
        <div className="flex gap-2">
          <button className={btnS} onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`}><Pencil size={16} /> Edit</button>
          <button className={btnD} onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`}><Trash2 size={16} /><span className="hidden sm:inline">Delete</span></button>
        </div>
      </div>
    </li>
  )
}

function Products({ categories, notify }) {
  const [rows, setRows] = useState(null), [edit, setEdit] = useState(null), [del, setDel] = useState(null)
  const [q, setQ] = useState(''), [flt, setFlt] = useState('all')
  const load = useCallback(() => api('/api/admin/products').then(setRows).catch((e) => notify(e.message, true)), [notify])
  useEffect(() => { load() }, [load])
  async function toggle(p, on) {
    const status = on ? 'active' : 'draft'
    setRows((r) => r.map((x) => (x.id === p.id ? { ...x, status } : x)))
    try { await api(`/api/admin/products/${p.id}/status`, { method: 'PATCH', body: { status } }); notify(on ? `“${p.name}” is now active` : `“${p.name}” is now inactive`) }
    catch (e) { notify(e.message, true); load() }
  }
  async function remove() {
    const p = del; setDel(null)
    try { await api(`/api/admin/products/${p.id}`, { method: 'DELETE' }); notify('Product deleted'); load() } catch (e) { notify(e.message, true) }
  }
  const list = (rows || []).filter((p) => (flt === 'all' || (flt === 'active') === isActive(p.status)) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
  const nActive = (rows || []).filter((p) => isActive(p.status)).length
  const chip = (k, l) => <button key={k} onClick={() => setFlt(k)} aria-pressed={flt === k} className={`min-h-[40px] rounded-full px-4 text-sm font-semibold ${flt === k ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'}`}>{l}</button>
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-xl font-bold text-slate-900">Products</h2>{rows && <p className="text-sm text-slate-500">{rows.length} total · {nActive} active · {rows.length - nActive} inactive</p>}</div>
        <button className={`${btnP} w-full sm:w-auto`} onClick={() => setEdit('new')} disabled={!categories.length}><Plus size={18} /> Add new product</button>
      </div>
      {!categories.length && <p className="mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Add a category first (Categories tab), then you can add products.</p>}
      <div className="mb-4 space-y-3">
        <div className="relative"><Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <label htmlFor="search" className="sr-only">Search products</label>
          <input id="search" className={`${input} pl-11`} placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="flex flex-wrap gap-2">{chip('all', 'All')}{chip('active', 'Active')}{chip('inactive', 'Inactive')}</div>
      </div>
      {!rows ? <p className="text-slate-500">Loading…</p> : (
        <>
          <ul className="grid gap-3 md:hidden">
            {list.map((p) => <ProductRow key={p.id} p={p} onEdit={setEdit} onDelete={setDel} onToggle={toggle} />)}
            {!list.length && <li className="rounded-2xl bg-white p-8 text-center text-slate-500">{rows.length ? 'No products match.' : 'No products yet. Press “Add new product”.'}</li>}
          </ul>
          <DataTable rows={list} rowKey={(p) => p.id} rowCls={(p) => (isActive(p.status) ? '' : 'opacity-70')} empty={rows.length ? 'No products match.' : 'No products yet. Press “Add new product”.'} cols={[
            { h: 'Product', cell: (p) => (
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-white">{p.image ? <img src={p.image} alt="" className="h-full w-full object-contain" loading="lazy" /> : <Droplets size={18} className="text-slate-300" />}</div>
                <p className="line-clamp-2 max-w-sm font-semibold leading-snug text-slate-900">{p.name}</p>
              </div>) },
            { h: 'Category', cell: (p) => p.category || '—' },
            { h: 'Price', cell: (p) => <span className="whitespace-nowrap">{listPrice(p)}</span> },
            { h: 'Status', cell: (p) => <span className={`font-semibold ${!isActive(p.status) ? 'text-slate-500' : p.status === 'out_of_stock' ? 'text-amber-700' : 'text-green-700'}`}>{statusText(p.status)}</span> },
            { h: 'Active', cell: (p) => <Switch checked={isActive(p.status)} onChange={(v) => toggle(p, v)} label={`${p.name} active`} /> },
            { h: 'Actions', cls: 'text-right', cell: (p) => (
              <div className="flex justify-end gap-2">
                <button className={btnS} onClick={() => setEdit(p)} aria-label={`Edit ${p.name}`}><Pencil size={16} /> Edit</button>
                <button className={btnD} onClick={() => setDel(p)} aria-label={`Delete ${p.name}`}><Trash2 size={16} /></button>
              </div>) },
          ]} />
        </>
      )}
      {edit && <ProductForm product={edit === 'new' ? null : edit} categories={categories} notify={notify} onClose={() => setEdit(null)} onSaved={(m) => { setEdit(null); notify(m); load() }} />}
      {del && <Confirm title="Delete this product?" text={`“${del.name}” and all its photos will be permanently deleted. If you only want to hide it, make it Inactive instead.`} label="Delete product" onYes={remove} onNo={() => setDel(null)} />}
    </section>
  )
}

// ---------- categories ----------
function CategoryRow({ c, run, onDelete }) {
  const [name, setName] = useState(c.name), [order, setOrder] = useState(c.sortOrder)
  const save = (patch = {}) => run(() => api(`/api/admin/categories/${c.id}`, { method: 'PUT', body: { name, status: c.status, sortOrder: Number(order) || 0, ...patch } }), 'Category saved')
  const on = c.status === 'active'
  return (
    <li className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <Field id={`cn${c.id}`} label="Category name"><input id={`cn${c.id}`} className={input} value={name} onChange={(e) => setName(e.target.value)} onBlur={() => name.trim() && name !== c.name && save()} /></Field>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2"><Switch checked={on} onChange={(v) => save({ status: v ? 'active' : 'hidden' })} label={`${c.name} active`} /><span className="text-sm font-semibold text-slate-700">{on ? 'Active' : 'Hidden'}</span></div>
        <span className="text-sm text-slate-500">{c.products} product{c.products === 1 ? '' : 's'}</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="w-32"><Field id={`co${c.id}`} label="Order"><input id={`co${c.id}`} type="number" inputMode="numeric" className={input} value={order} onChange={(e) => setOrder(e.target.value)} onBlur={() => Number(order) !== c.sortOrder && save()} /></Field></div>
        <button className={btnD} onClick={() => onDelete(c)}><Trash2 size={16} /> Delete</button>
      </div>
    </li>
  )
}
function CatNameCell({ c, run }) {
  const [name, setName] = useState(c.name)
  return <input aria-label={`Name of ${c.name}`} className={`${input} min-h-[40px] max-w-xs py-1.5`} value={name} onChange={(e) => setName(e.target.value)}
    onBlur={() => name.trim() && name !== c.name && run(() => api(`/api/admin/categories/${c.id}`, { method: 'PUT', body: { name, status: c.status, sortOrder: c.sortOrder } }), 'Category saved')} />
}
function CatOrderCell({ c, run }) {
  const [order, setOrder] = useState(c.sortOrder)
  return <input type="number" inputMode="numeric" aria-label={`Order of ${c.name}`} className={`${input} min-h-[40px] w-24 py-1.5`} value={order} onChange={(e) => setOrder(e.target.value)}
    onBlur={() => Number(order) !== c.sortOrder && run(() => api(`/api/admin/categories/${c.id}`, { method: 'PUT', body: { name: c.name, status: c.status, sortOrder: Number(order) || 0 } }), 'Category saved')} />
}
function Categories({ rows, reload, notify }) {
  const [name, setName] = useState(''), [del, setDel] = useState(null)
  const run = async (fn, ok) => { try { await fn(); if (ok) notify(ok); reload() } catch (e) { notify(e.message, true); reload() } }
  return (
    <section>
      <h2 className="mb-1 text-xl font-bold text-slate-900">Categories</h2>
      <p className="mb-4 text-sm text-slate-500">Categories group your products on the website. Hidden categories are not shown to customers.</p>
      <form className="mb-5 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); run(async () => { await api('/api/admin/categories', { method: 'POST', body: { name } }); setName('') }, 'Category added') }}>
        <label className="sr-only" htmlFor="cnew">New category name</label>
        <input id="cnew" className={input} placeholder="New category name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} />
        <button className={`${btnP} whitespace-nowrap`}><Plus size={18} /> Add category</button>
      </form>
      <ul className="grid gap-3 md:hidden">
        {rows.map((c) => <CategoryRow key={`${c.id}-${c.name}-${c.status}-${c.sortOrder}`} c={c} run={run} onDelete={setDel} />)}
        {!rows.length && <li className="rounded-2xl bg-white p-8 text-center text-slate-500">No categories yet.</li>}
      </ul>
      <DataTable rows={rows} rowKey={(c) => `${c.id}-${c.name}-${c.status}-${c.sortOrder}`} empty="No categories yet." cols={[
        { h: 'Category', cell: (c) => <CatNameCell c={c} run={run} /> },
        { h: 'Products', cell: (c) => c.products },
        { h: 'Status', cell: (c) => { const on = c.status === 'active'; return <div className="flex items-center gap-2"><Switch checked={on} onChange={(v) => run(() => api(`/api/admin/categories/${c.id}`, { method: 'PUT', body: { name: c.name, status: v ? 'active' : 'hidden', sortOrder: c.sortOrder } }), 'Category saved')} label={`${c.name} active`} /><span className="font-semibold">{on ? 'Active' : 'Hidden'}</span></div> } },
        { h: 'Order', cell: (c) => <CatOrderCell c={c} run={run} /> },
        { h: 'Actions', cls: 'text-right', cell: (c) => <div className="flex justify-end"><button className={btnD} onClick={() => setDel(c)} aria-label={`Delete ${c.name}`}><Trash2 size={16} /> Delete</button></div> },
      ]} />
      {del && <Confirm title="Delete this category?" text={del.products ? `“${del.name}” still has ${del.products} product(s). Move or delete them first.` : `“${del.name}” will be deleted.`} label="Delete category"
        onYes={() => { const c = del; setDel(null); run(() => api(`/api/admin/categories/${c.id}`, { method: 'DELETE' }), 'Category deleted') }} onNo={() => setDel(null)} />}
    </section>
  )
}

// ---------- dashboard overview ----------
function Greeting({ who }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t) }, [])
  const h = now.getHours()
  const hi = h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 21 ? 'Good evening' : 'Good night'
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 p-5 text-white shadow-sm">
      <div className="min-w-0"><h2 className="truncate text-2xl font-extrabold">{hi}, {who}!</h2>
        <p className="text-sm text-white/85">{now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
      <p className="text-3xl font-extrabold tabular-nums" aria-label="Current time">{now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })}</p>
    </div>
  )
}

function Dashboard({ go, who }) {
  const [prods, setProds] = useState(null), [orders, setOrders] = useState(null), [custs, setCusts] = useState(null)
  useEffect(() => {
    api('/api/admin/products').then(setProds).catch(() => setProds([]))
    api('/api/admin/orders').then(setOrders).catch(() => setOrders([]))
    api('/api/admin/customers').then(setCusts).catch(() => setCusts([]))
  }, [])
  const n = (f) => (prods ? prods.filter(f).length : '–')
  const cards = [
    ['Total orders', orders ? orders.length : '–', ShoppingBag, 'bg-violet-100 text-violet-700', 'orders'],
    ['New orders', orders ? orders.filter((o) => o.status === 'placed').length : '–', Bell, 'bg-rose-100 text-rose-700', 'orders'],
    ['Customers', custs ? custs.length : '–', Users, 'bg-teal-100 text-teal-700', 'customers'],
    ['Total products', prods ? prods.length : '–', Package, 'bg-sky-100 text-sky-700', 'products'],
    ['Active (on website)', n((p) => p.status !== 'draft'), Check, 'bg-green-100 text-green-700'],
    ['Inactive (hidden)', n((p) => p.status === 'draft'), X, 'bg-slate-200 text-slate-700'],
    ['Out of stock', n((p) => p.status === 'out_of_stock'), AlertCircle, 'bg-amber-100 text-amber-700'],
  ]
  return (
    <section>
      <Greeting who={who} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(([label, value, icon, tone, to]) => {
          const Ic = icon
          return (
            <div key={label} onClick={to ? () => go(to) : undefined} className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${to ? 'cursor-pointer transition hover:border-sky-400' : ''}`}>
              <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Ic size={20} aria-hidden="true" /></span>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">{value}</p>
              <p className="text-sm text-slate-500">{label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

// ---------- profile + password ----------
function Profile({ user, setUser, me, setMe, notify, section }) {
  const [dn, setDn] = useState(me.name), [photo, setPhoto] = useState(me.photo), [errD, setErrD] = useState('')
  async function pick(e) {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/')) { setErrD('Please choose an image file.'); return }
    try { setPhoto(await toAvatar(f)); setErrD('') } catch { setErrD('Could not read that image.') }
  }
  async function saveDetails(e) {
    e.preventDefault(); setErrD('')
    try { const d = await api('/api/auth/details', { method: 'PUT', body: { name: dn, photo } }); setMe({ name: d.name, photo: d.photo }); notify('Profile saved') } catch (x) { setErrD(x.message) }
  }
  const [name, setName] = useState(user), [pw1, setPw1] = useState(''), [err1, setErr1] = useState('')
  const [cur, setCur] = useState(''), [next, setNext] = useState(''), [confirm2, setConfirm2] = useState(''), [err2, setErr2] = useState('')
  const pwRef = useRef(null)
  useEffect(() => { if (section === 'password') pwRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [section])
  async function saveProfile(e) {
    e.preventDefault(); setErr1('')
    try { const d = await api('/api/auth/profile', { method: 'PUT', body: { username: name, current: pw1 } }); setUser(d.username); setPw1(''); notify('Profile updated') } catch (x) { setErr1(x.message) }
  }
  async function savePassword(e) {
    e.preventDefault(); setErr2('')
    if (next !== confirm2) { setErr2('The new passwords do not match.'); return }
    try { await api('/api/auth/password', { method: 'POST', body: { current: cur, next } }); notify('Password changed'); setCur(''); setNext(''); setConfirm2('') } catch (x) { setErr2(x.message) }
  }
  return (
    <section className="max-w-2xl space-y-6">
      <h2 className="text-xl font-bold text-slate-900">My profile</h2>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <form onSubmit={saveDetails} className="mb-6 space-y-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <Avatar me={{ name: dn, photo }} user={user} size="h-20 w-20" text="text-3xl" />
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap gap-2">
                <label className={`${btnS} cursor-pointer`}><ImagePlus size={16} aria-hidden="true" /> {photo ? 'Change photo' : 'Upload photo'}<input type="file" accept="image/*" className="sr-only" onChange={pick} /></label>
                {photo && <button type="button" className={btnS} onClick={() => setPhoto('')}><Trash2 size={16} aria-hidden="true" /> Remove</button>}
              </div>
              <p className="text-xs text-slate-500">Any image; it is cropped to a square.</p>
            </div>
          </div>
          <Field id="pn" label="Your name" hint="Shown in the admin header."><input id="pn" className={input} maxLength={80} value={dn} onChange={(e) => setDn(e.target.value)} placeholder="e.g. Techno Water Admin" /></Field>
          {errD && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{errD}</p>}
          <button className={btnP} disabled={dn === me.name && photo === me.photo}>Save name & photo</button>
        </form>
        <form onSubmit={saveProfile} className="space-y-4">
          <Field id="pu" label="Login username or email" hint="You use this to sign in."><input id="pu" className={input} autoCapitalize="none" value={name} onChange={(e) => setName(e.target.value)} required minLength={3} /></Field>
          <Field id="pcur" label="Current password" hint="Needed to confirm changes."><input id="pcur" type="password" className={input} autoComplete="current-password" value={pw1} onChange={(e) => setPw1(e.target.value)} required /></Field>
          {err1 && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{err1}</p>}
          <button className={btnP} disabled={name === user}>Save profile</button>
        </form>
      </div>

      <div ref={pwRef} id="password-section" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-1 flex items-center gap-2 text-lg font-bold text-slate-900"><KeyRound size={20} className="text-sky-600" /> Change password</h3>
        <p className="mb-4 text-sm text-slate-500">Use at least 8 characters. Pick something others cannot guess.</p>
        <form onSubmit={savePassword} className="space-y-4">
          <Field id="cp" label="Current password"><input id="cp" type="password" className={input} autoComplete="current-password" value={cur} onChange={(e) => setCur(e.target.value)} required /></Field>
          <Field id="np" label="New password"><input id="np" type="password" className={input} autoComplete="new-password" minLength={8} value={next} onChange={(e) => setNext(e.target.value)} required /></Field>
          <Field id="np2" label="Confirm new password"><input id="np2" type="password" className={input} autoComplete="new-password" minLength={8} value={confirm2} onChange={(e) => setConfirm2(e.target.value)} required /></Field>
          {err2 && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{err2}</p>}
          <button className={btnP}>Update password</button>
        </form>
      </div>
    </section>
  )
}

// ---------- shell: sidebar + header ----------
const MENU = [['dashboard', 'Dashboard', LayoutDashboard], ['products', 'Products', Package], ['categories', 'Categories', Tags], ['orders', 'Orders', ShoppingBag], ['customers', 'Customers', Users], ['payment', 'Payment settings', Wallet], ['profile', 'My profile', UserCircle]]
const TITLES = { dashboard: 'Dashboard', products: 'Products', categories: 'Categories', orders: 'Orders', customers: 'Customers', payment: 'Payment settings', profile: 'My profile' }

function ProfileMenu({ user, me, go, onLogout }) {
  const [open, setOpen] = useState(false), ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const off = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', off); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc) }
  }, [open])
  const item = 'flex min-h-[48px] w-full items-center gap-3 px-4 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50'
  const pick = (fn) => () => { setOpen(false); fn() }
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open} className="flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 hover:bg-slate-50">
        <Avatar me={me} user={user} />
        <span className="hidden max-w-[10rem] truncate text-sm font-semibold text-slate-800 sm:block">{me.name || user}</span><ChevronDown size={16} className="text-slate-500" aria-hidden="true" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-3"><Avatar me={me} user={user} size="h-10 w-10" /><div className="min-w-0"><p className="truncate font-bold text-slate-900">{me.name || user}</p><p className="truncate text-xs text-slate-500">{user}</p></div></div>
          <button role="menuitem" className={item} onClick={pick(() => go('profile'))}><UserCircle size={18} aria-hidden="true" /> My profile</button>
          <button role="menuitem" className={item} onClick={pick(() => go('profile', 'password'))}><KeyRound size={18} aria-hidden="true" /> Change password</button>
          <a role="menuitem" className={item} href="/" target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" /> View website</a>
          <button role="menuitem" className={`${item} border-t border-slate-100 text-red-700`} onClick={pick(onLogout)}><LogOut size={18} aria-hidden="true" /> Sign out</button>
        </div>
      )}
    </div>
  )
}

export default function Admin() {
  const valid = Object.keys(TITLES)
  const initial = valid.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'dashboard'
  const [user, setUser] = useState(undefined), [me, setMe] = useState({ name: '', photo: '' }), [tab, setTab] = useState(initial), [section, setSection] = useState(null)
  const [cats, setCats] = useState([]), [toast, setToast] = useState(null), [drawer, setDrawer] = useState(false)
  const timer = useRef(0)
  const notify = useCallback((text, error = false) => { setToast({ text, error }); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), 3000) }, [])
  const go = useCallback((t, sec = null) => { setTab(t); setSection(sec); setDrawer(false); history.replaceState(null, '', `#${t}`); window.scrollTo(0, 0) }, [])
  useEffect(() => {
    document.title = `Admin | ${site.name}`
    // The admin area is always light: don't inherit the website's dark theme.
    const root = document.documentElement, wasDark = root.classList.contains('dark')
    root.classList.remove('dark')
    root.classList.add('admin-area') // normal mouse cursor (the droplet cursor is for the public site)
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex,nofollow'; document.head.appendChild(m)
    return () => { m.remove(); root.classList.remove('admin-area'); if (wasDark) root.classList.add('dark') }
  }, [])
  const check = useCallback(() => api('/api/auth/me').then((d) => { setUser(d.username); setMe({ name: d.name || '', photo: d.photo || '' }) }).catch(() => setUser(null)), [])
  useEffect(() => { check() }, [check])
  const loadCats = useCallback(() => api('/api/admin/categories').then(setCats).catch(() => {}), [])
  useEffect(() => { if (user) loadCats() }, [user, loadCats])
  useEffect(() => {
    if (!drawer) return
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && setDrawer(false)
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [drawer])

  if (user === undefined) return <p className="p-8 text-center text-slate-500">Loading…</p>
  if (!user) return <main className="min-h-screen bg-slate-100"><AdminLoginModal onDone={check} onClose={() => window.location.assign('/')} /></main>
  const logout = async () => { await api('/api/auth/logout', { method: 'POST' }).catch(() => {}); window.location.assign('/') }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      {drawer && <div className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden" onClick={() => setDrawer(false)} aria-hidden="true" />}
      <aside id="admin-sidebar" aria-label="Admin menu" className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-900 text-slate-200 transition-transform duration-200 lg:w-64 lg:translate-x-0 ${drawer ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4">
          <div className="flex min-w-0 items-center gap-2 font-bold text-white"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-500"><Droplets size={18} /></span><span className="truncate">{site.name}</span></div>
          <button onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10 lg:hidden"><X /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Menu</p>
          {MENU.map(([k, label, icon]) => {
            const Ic = icon
            return (
              <button key={k} onClick={() => go(k)} aria-current={tab === k ? 'page' : undefined}
                className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl px-3 text-left text-base font-semibold transition ${tab === k ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}>
                <Ic size={20} aria-hidden="true" />{label}
              </button>
            )
          })}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <a href="/" target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-semibold text-slate-300 hover:bg-white/10"><Eye size={18} aria-hidden="true" /> View website</a>
          <button onClick={logout} className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-red-300 hover:bg-white/10"><LogOut size={18} aria-hidden="true" /> Sign out</button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4">
          <div className="flex min-w-0 items-center gap-2">
            <button onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer} aria-controls="admin-sidebar" className="grid h-11 w-11 place-items-center rounded-xl hover:bg-slate-100 lg:hidden"><Menu /></button>
            <h1 className="truncate text-lg font-bold text-slate-900">{TITLES[tab]}</h1>
          </div>
          <ProfileMenu user={user} me={me} go={go} onLogout={logout} />
        </header>
        <main className="mx-auto max-w-6xl p-4 pb-24 lg:p-6">
          {tab === 'dashboard' && <Dashboard go={go} who={me.name || user} />}
          {tab === 'products' && <Products categories={cats} notify={notify} />}
          {tab === 'categories' && <Categories rows={cats} reload={loadCats} notify={notify} />}
          {tab === 'orders' && <Orders notify={notify} />}
          {tab === 'customers' && <Customers notify={notify} />}
          {tab === 'payment' && <Payment notify={notify} />}
          {tab === 'profile' && <Profile user={user} setUser={setUser} me={me} setMe={setMe} notify={notify} section={section} />}
        </main>
      </div>
      <Toast t={toast} />
    </div>
  )
}
