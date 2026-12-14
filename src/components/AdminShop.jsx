import { useCallback, useEffect, useState } from 'react'
import { Phone, Search, Trash2, ImagePlus, Save, Eye, X } from 'lucide-react'
import { api } from '../lib/api'
import { rupees } from '../lib/price'
import DataTable from './DataTable'
import { ORDER_LABEL, ORDER_TONE, payLabel, fmtDate } from '../lib/orders'

const input = 'w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
const btnBase = 'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-[13px] font-semibold sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm transition disabled:opacity-60'
const btnP = `${btnBase} bg-sky-600 text-white hover:bg-sky-700`
const btnS = `${btnBase} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`
const STATUSES = ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled']

function Search_({ q, setQ, label }) {
  return (
    <div className="relative mb-4"><Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
      <label htmlFor="adm-search" className="sr-only">{label}</label>
      <input id="adm-search" className={`${input} pl-11`} placeholder={label} value={q} onChange={(e) => setQ(e.target.value)} /></div>
  )
}

function OrderView({ o, onClose, statusSel, payBtn }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  const row = (k, v) => v ? <div className="grid gap-0.5 py-2.5 sm:grid-cols-3"><dt className="text-sm font-semibold text-slate-500">{k}</dt><dd className="break-words text-slate-900 sm:col-span-2">{v}</dd></div> : null
  return (
    <div className="fixed inset-0 z-[80] grid place-items-end bg-slate-900/60 sm:place-items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Order ${o.id} details`}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7" style={{ background: '#fff', color: '#0f172a' }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div><h3 className="text-xl font-bold">Order #{o.id}</h3><p className="text-sm text-slate-500">{fmtDate(o.createdAt)}</p></div>
          <div className="flex items-center gap-2"><span className={`rounded-full px-3 py-1 text-xs font-bold ${ORDER_TONE[o.status]}`}>{ORDER_LABEL[o.status]}</span>
            <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate-600 hover:bg-slate-100"><X size={20} /></button></div>
        </div>
        <div className="mt-4 flex gap-4 rounded-2xl bg-slate-50 p-3">
          <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl ring-1 ring-slate-200" style={{ background: '#fff' }}>{o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}</div>
          <div className="min-w-0"><p className="font-semibold leading-snug">{o.productName}</p>
            <p className="mt-1 text-sm text-slate-600">{o.qty} × {rupees(o.unitPrice)}</p>
            <p className="mt-1 text-lg font-bold">{rupees(o.total)}</p></div>
        </div>
        <dl className="mt-3 divide-y divide-slate-100">
          {row('Customer', o.name)}
          {row('Phone', <a href={`tel:+91${o.phone}`} className="font-semibold text-sky-700">{o.phone}</a>)}
          {row('Delivery address', `${o.address} – ${o.pincode}`)}
          {row('Payment', payLabel(o))}
          {row('UTR / Ref', o.paymentRef)}
          {row('Note', o.note)}
        </dl>
        <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-slate-100 pt-4">
          <div className="min-w-[10rem] flex-1"><label htmlFor={`vs-${o.id}`} className="mb-1 block text-xs font-semibold text-slate-600">Order status</label>{statusSel(o, 'vs')}</div>
          {payBtn(o)}
          <a href={`https://wa.me/91${o.phone}`} target="_blank" rel="noopener noreferrer" className={btnS}>WhatsApp customer</a>
        </div>
      </div>
    </div>
  )
}

export function Orders({ notify }) {
  const [rows, setRows] = useState(null), [q, setQ] = useState(''), [flt, setFlt] = useState('all'), [view, setView] = useState(null)
  const load = useCallback(() => api('/api/admin/orders').then(setRows).catch((e) => notify(e.message, true)), [notify])
  useEffect(() => { load() }, [load])
  async function update(o, patch, ok) {
    setRows((r) => r.map((x) => (x.id === o.id ? { ...x, ...patch } : x)))
    try { await api(`/api/admin/orders/${o.id}`, { method: 'PUT', body: patch }); notify(ok) } catch (e) { notify(e.message, true); load() }
  }
  const statusSel = (o, pre, cls = '') => (
    <select aria-label={`Status of order ${o.id}`} id={`${pre}-${o.id}`} className={`${input} ${cls}`} value={o.status} onChange={(e) => update(o, { status: e.target.value }, `Order #${o.id}: ${ORDER_LABEL[e.target.value]}`)}>{STATUSES.map((s) => <option key={s} value={s}>{ORDER_LABEL[s]}</option>)}</select>
  )
  const payBtn = (o) => (o.paymentStatus === 'paid'
    ? <button className={btnS} onClick={() => update(o, { paymentStatus: 'pending' }, 'Marked as not paid')}>Mark unpaid</button>
    : <button className={btnP} onClick={() => update(o, { paymentStatus: 'paid' }, 'Marked as paid')}>Mark as paid</button>)
  const list = (rows || []).filter((o) => (flt === 'all' || o.status === flt) && `${o.id} ${o.productName} ${o.name} ${o.phone} ${o.customerPhone}`.toLowerCase().includes(q.trim().toLowerCase()))
  const chip = (k, l) => <button key={k} onClick={() => setFlt(k)} aria-pressed={flt === k} className={`min-h-[40px] shrink-0 rounded-full px-4 text-sm font-semibold ${flt === k ? 'bg-sky-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'}`}>{l}{rows && k !== 'all' ? ` (${rows.filter((o) => o.status === k).length})` : ''}</button>
  return (
    <section>
      <div className="mb-4"><h2 className="text-xl font-bold text-slate-900">Orders</h2>{rows && <p className="text-sm text-slate-500">{rows.length} total · {rows.filter((o) => o.status === 'placed').length} new</p>}</div>
      <Search_ q={q} setQ={setQ} label="Search order no, product, customer or phone" />
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">{chip('all', 'All')}{STATUSES.map((s) => chip(s, ORDER_LABEL[s]))}</div>
      {!rows && <p className="py-10 text-center text-slate-500">Loading…</p>}
      <ul className="grid gap-3 md:hidden">
        {list.map((o) => (
          <li key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-slate-900">Order #{o.id} <span className="text-sm font-normal text-slate-500">· {fmtDate(o.createdAt)}</span></p>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${ORDER_TONE[o.status]}`}>{ORDER_LABEL[o.status]}</span>
            </div>
            <div className="mt-3 flex gap-3">
              <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">{o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}</div>
              <div className="min-w-0"><p className="line-clamp-2 font-semibold leading-snug text-slate-900">{o.productName}</p>
                <p className="text-sm text-slate-600">{o.qty} × {rupees(o.unitPrice)} = <strong className="text-slate-900">{rupees(o.total)}</strong></p></div>
            </div>
            <div className="mt-3 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <div><p className="font-semibold text-slate-900">{o.name}</p>
                <a href={`tel:+91${o.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-sky-700"><Phone size={14} aria-hidden="true" /> {o.phone}</a>
                <p className="mt-1">{o.address} – {o.pincode}</p></div>
              <div><p className="font-semibold text-slate-900">Payment</p><p>{payLabel(o)}</p>{o.paymentRef && <p className="break-all text-xs text-slate-500">UTR / Ref: {o.paymentRef}</p>}</div>
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-slate-100 pt-3">
              <div className="min-w-[10rem] flex-1"><label htmlFor={`st-${o.id}`} className="mb-1 block text-xs font-semibold text-slate-600">Order status</label>
                {statusSel(o, 'st')}</div>
              <button className={btnS} onClick={() => setView(o.id)}><Eye size={16} aria-hidden="true" /> View</button>
              {payBtn(o)}
            </div>
          </li>
        ))}
        {rows && !list.length && <li className="rounded-2xl bg-white p-8 text-center text-slate-500">No orders found.</li>}
      </ul>
      {rows && <DataTable rows={list} rowKey={(o) => o.id} empty="No orders found." cols={[
        { h: 'Order', cell: (o) => <div className="whitespace-nowrap"><p className="font-bold text-slate-900">#{o.id}</p><p className="text-xs text-slate-500">{fmtDate(o.createdAt)}</p></div> },
        { h: 'Product', cell: (o) => (
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">{o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}</div>
            <div className="min-w-0"><p className="line-clamp-2 max-w-[14rem] font-semibold leading-snug text-slate-900">{o.productName}</p><p className="text-xs text-slate-500">{o.qty} × {rupees(o.unitPrice)}</p></div>
          </div>) },
        { h: 'Customer', cell: (o) => <div><p className="font-semibold text-slate-900">{o.name}</p><a href={`tel:+91${o.phone}`} className="font-semibold text-sky-700">{o.phone}</a><p className="line-clamp-2 max-w-[14rem] text-xs text-slate-500">{o.address} – {o.pincode}</p></div> },
        { h: 'Payment', cell: (o) => <div className="max-w-[12rem]"><p>{payLabel(o)}</p>{o.paymentRef && <p className="break-all text-xs text-slate-500">UTR: {o.paymentRef}</p>}</div> },
        { h: 'Total', cell: (o) => <span className="whitespace-nowrap font-bold text-slate-900">{rupees(o.total)}</span> },
        { h: 'Status', cell: (o) => statusSel(o, 'tst', 'min-h-[40px] w-44 px-3 py-1.5') },
        { h: 'Actions', cls: 'text-right', cell: (o) => <div className="flex justify-end gap-2"><button className={btnS} onClick={() => setView(o.id)}><Eye size={16} aria-hidden="true" /> View</button>{payBtn(o)}</div> },
      ]} />}
      {view && rows?.find((x) => x.id === view) && <OrderView o={rows.find((x) => x.id === view)} onClose={() => setView(null)} statusSel={statusSel} payBtn={payBtn} />}
    </section>
  )
}

function CustomerView({ c, orders, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  const mine = (orders || []).filter((o) => o.customerId === c.id)
  const row = (k, v) => <div className="grid gap-0.5 py-2.5 sm:grid-cols-3"><dt className="text-sm font-semibold text-slate-500">{k}</dt><dd className="break-words text-slate-900 sm:col-span-2">{v || '—'}</dd></div>
  return (
    <div className="fixed inset-0 z-[80] grid place-items-end bg-slate-900/60 sm:place-items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Customer ${c.name || c.phone}`}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl p-5 shadow-2xl sm:rounded-3xl sm:p-7" style={{ background: '#fff', color: '#0f172a' }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sky-600 text-xl font-bold uppercase text-white">{(c.name || c.phone)[0]}</span>
            <div className="min-w-0"><h3 className="truncate text-xl font-bold">{c.name || 'No name yet'}</h3><p className="text-sm text-slate-500">Customer #{c.id} · joined {fmtDate(c.createdAt)}</p></div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate-600 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-3"><p className="text-2xl font-extrabold">{c.orders}</p><p className="text-sm text-slate-500">Orders</p></div>
          <div className="rounded-2xl bg-slate-50 p-3"><p className="text-2xl font-extrabold">{rupees(c.spent)}</p><p className="text-sm text-slate-500">Total spent</p></div>
        </div>
        <dl className="mt-3 divide-y divide-slate-100">
          {row('Mobile', <a href={`tel:+91${c.phone}`} className="font-semibold text-sky-700">+91 {c.phone}</a>)}
          {row('Address', c.address)}
        </dl>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={`tel:+91${c.phone}`} className={btnS}><Phone size={16} aria-hidden="true" /> Call</a>
          <a href={`https://wa.me/91${c.phone}`} target="_blank" rel="noopener noreferrer" className={btnS}>WhatsApp</a>
        </div>
        <h4 className="mt-5 font-bold">Orders</h4>
        {!orders && <p className="py-3 text-sm text-slate-500">Loading…</p>}
        {orders && !mine.length && <p className="py-3 text-sm text-slate-500">No orders yet.</p>}
        <ul className="mt-2 space-y-2">
          {mine.map((o) => (
            <li key={o.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3">
              <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg ring-1 ring-slate-200" style={{ background: '#fff' }}>{o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}</div>
              <div className="min-w-0 flex-1"><p className="line-clamp-1 font-semibold">{o.productName}</p><p className="text-xs text-slate-500">#{o.id} · {fmtDate(o.createdAt)} · {payLabel(o)}</p></div>
              <div className="shrink-0 text-right"><p className="font-bold">{rupees(o.total)}</p><span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${ORDER_TONE[o.status]}`}>{ORDER_LABEL[o.status]}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Customers({ notify }) {
  const [rows, setRows] = useState(null), [q, setQ] = useState(''), [orders, setOrders] = useState(null), [view, setView] = useState(null)
  useEffect(() => { api('/api/admin/customers').then(setRows).catch((e) => notify(e.message, true)); api('/api/admin/orders').then(setOrders).catch(() => setOrders([])) }, [notify])
  const list = (rows || []).filter((c) => `${c.name} ${c.phone}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <section>
      <div className="mb-4"><h2 className="text-xl font-bold text-slate-900">Customers</h2>{rows && <p className="text-sm text-slate-500">{rows.length} registered</p>}</div>
      <Search_ q={q} setQ={setQ} label="Search by name or phone" />
      {!rows && <p className="py-10 text-center text-slate-500">Loading…</p>}
      <ul className="grid gap-3 md:hidden">
        {list.map((c) => (
          <li key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0"><p className="truncate font-bold text-slate-900">{c.name || "No name yet"}</p>
                <a href={`tel:+91${c.phone}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700"><Phone size={14} aria-hidden="true" /> +91 {c.phone}</a></div>
              <div className="shrink-0 text-right"><p className="text-sm font-semibold text-slate-900">{c.orders} order{c.orders === 1 ? '' : 's'}</p><p className="text-xs text-slate-500">{rupees(c.spent)}</p></div>
            </div>
            {c.address && <p className="mt-2 text-sm text-slate-600">{c.address}</p>}
            <div className="mt-3 flex items-center justify-between gap-2"><p className="text-xs text-slate-400">Joined {fmtDate(c.createdAt)}</p>
              <button className={btnS} onClick={() => setView(c.id)}><Eye size={16} aria-hidden="true" /> View</button></div>
          </li>
        ))}
        {rows && !list.length && <li className="rounded-2xl bg-white p-8 text-center text-slate-500">No customers yet.</li>}
      </ul>
      {rows && <DataTable rows={list} rowKey={(c) => c.id} empty="No customers yet." cols={[
        { h: 'Customer', cell: (c) => <span className="font-semibold text-slate-900">{c.name || '—'}</span> },
        { h: 'Mobile', cell: (c) => <a href={`tel:+91${c.phone}`} className="whitespace-nowrap font-semibold text-sky-700">+91 {c.phone}</a> },
        { h: 'Address', cell: (c) => <span className="line-clamp-2 max-w-xs">{c.address || '—'}</span> },
        { h: 'Orders', cell: (c) => c.orders },
        { h: 'Total spent', cell: (c) => <span className="whitespace-nowrap">{rupees(c.spent)}</span> },
        { h: 'Joined', cell: (c) => <span className="whitespace-nowrap text-slate-500">{fmtDate(c.createdAt)}</span> },
        { h: 'Actions', cls: 'text-right', cell: (c) => <div className="flex justify-end"><button className={btnS} onClick={() => setView(c.id)}><Eye size={16} aria-hidden="true" /> View</button></div> },
      ]} />}
      {view && rows?.find((x) => x.id === view) && <CustomerView c={rows.find((x) => x.id === view)} orders={orders} onClose={() => setView(null)} />}
    </section>
  )
}

async function qrToDataUrl(file) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, 700 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(bmp, 0, 0, c.width, c.height)
  return c.toDataURL('image/png')
}

export function Payment({ notify }) {
  const [f, setF] = useState(null), [qr, setQr] = useState(''), [qrChanged, setQrChanged] = useState(false), [busy, setBusy] = useState(false)
  useEffect(() => { api('/api/admin/payment').then((d) => { setF({ upiId: d.upiId, upiName: d.upiName }); setQr(d.qr) }).catch((e) => notify(e.message, true)) }, [notify])
  if (!f) return <p className="py-10 text-center text-slate-500">Loading…</p>
  async function pick(e) {
    const file = e.target.files?.[0]; e.target.value = ''
    if (!file) return
    try { setQr(await qrToDataUrl(file)); setQrChanged(true) } catch { notify('Could not read that image', true) }
  }
  async function save(e) {
    e.preventDefault(); setBusy(true)
    try {
      const body = { upiId: f.upiId, upiName: f.upiName }
      if (qrChanged) body.qr = qr || null
      const d = await api('/api/admin/payment', { method: 'PUT', body })
      setF({ upiId: d.upiId, upiName: d.upiName }); setQr(d.qr); setQrChanged(false); notify('Payment settings saved')
    } catch (x) { notify(x.message, true) } finally { setBusy(false) }
  }
  return (
    <section className="max-w-xl">
      <h2 className="mb-1 text-xl font-bold text-slate-900">Payment settings</h2>
      <p className="mb-4 text-sm text-slate-500">Customers who choose Online payment see this UPI ID and QR code at checkout. Leave the UPI ID empty to switch online payment off (Cash on delivery stays).</p>
      <form onSubmit={save} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div><label htmlFor="upi-id" className="mb-1 block text-sm font-semibold text-slate-800">UPI ID</label>
          <input id="upi-id" className={input} value={f.upiId} onChange={(e) => setF({ ...f, upiId: e.target.value.trim() })} placeholder="name@bank" maxLength={80} autoCapitalize="none" /></div>
        <div><label htmlFor="upi-name" className="mb-1 block text-sm font-semibold text-slate-800">Account name <span className="font-normal text-slate-500">(optional)</span></label>
          <input id="upi-name" className={input} value={f.upiName} onChange={(e) => setF({ ...f, upiName: e.target.value })} placeholder="Techno Water Solution" maxLength={80} /></div>
        <div>
          <p className="mb-1 text-sm font-semibold text-slate-800">UPI QR code <span className="font-normal text-slate-500">(optional)</span></p>
          {qr ? <img src={qr} alt="UPI QR code" className="mb-3 h-48 w-48 rounded-xl border border-slate-200 bg-white object-contain p-2" /> : <p className="mb-3 rounded-xl border-2 border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">No QR uploaded</p>}
          <div className="flex flex-wrap gap-2">
            <label className={`${btnS} cursor-pointer`}><ImagePlus size={18} aria-hidden="true" /> {qr ? 'Change QR' : 'Upload QR'}<input type="file" accept="image/*" className="hidden" onChange={pick} /></label>
            {qr && <button type="button" onClick={() => { setQr(''); setQrChanged(true) }} className={`${btnBase} border border-red-200 bg-white text-red-700 hover:bg-red-50`}><Trash2 size={18} aria-hidden="true" /> Remove</button>}
          </div>
        </div>
        <button disabled={busy} className={btnP}><Save size={18} aria-hidden="true" /> {busy ? 'Saving…' : 'Save settings'}</button>
      </form>
    </section>
  )
}
