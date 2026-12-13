import { useState } from 'react'
import { Package, UserCircle, LogOut } from 'lucide-react'
import { api } from '../lib/api'
import { rupees } from '../lib/price'
import { useCustomer, customerLogout, setCustomer } from '../lib/customer'
import { ORDER_STEPS, ORDER_LABEL, ORDER_TONE, payLabel, fmtDate } from '../lib/orders'
import { useEffect } from 'react'
import { btn, field } from './styles'
import PageShell from './PageShell'
import AuthPanel from './AuthPanel'

function Steps({ status }) {
  if (status === 'cancelled') return null
  const at = ORDER_STEPS.indexOf(status)
  return (
    <ol className="mt-4 grid grid-cols-4 gap-1 text-center text-[11px] font-semibold sm:text-xs" aria-label="Order progress">
      {ORDER_STEPS.map((s, i) => (
        <li key={s}><div className={`mb-1 h-1.5 rounded-full ${i <= at ? 'bg-aqua-500' : 'bg-navy-900/10'}`} /><span className={i <= at ? 'text-navy-900' : 'text-navy-700/60'}>{s[0].toUpperCase() + s.slice(1)}</span></li>
      ))}
    </ol>
  )
}

function Orders() {
  const [rows, setRows] = useState(null), [err, setErr] = useState('')
  useEffect(() => { api('/api/customer/orders').then(setRows).catch((e) => setErr(e.message)) }, [])
  if (err) return <p className="rounded-2xl bg-red-50 p-4 text-red-800">{err}</p>
  if (!rows) return <p className="py-10 text-center text-navy-700">Loading…</p>
  if (!rows.length) return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-sm"><Package className="mx-auto text-aqua-500" size={40} aria-hidden="true" />
      <p className="mt-3 text-lg font-bold text-navy-900">No orders yet</p><a href="/#products" className={`${btn.base} ${btn.primary} mt-4`}>Browse products</a></div>
  )
  return (
    <ul className="grid gap-4">
      {rows.map((o) => (
        <li key={o.id} className="rounded-3xl bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-semibold text-navy-700">Order #{o.id} · {fmtDate(o.createdAt)}</p>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${ORDER_TONE[o.status]}`}>{ORDER_LABEL[o.status]}</span></div>
          <div className="mt-3 flex gap-4">
            <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl" style={{ background: '#fff' }}>{o.image && <img src={o.image} alt="" className="h-full w-full object-contain" />}</div>
            <div className="min-w-0"><a href={o.productId ? `/product/${o.productId}` : undefined} className="line-clamp-2 font-bold leading-snug text-navy-900 hover:text-aqua-500">{o.productName}</a>
              <p className="mt-1 text-sm text-navy-700">{o.qty} × {rupees(o.unitPrice)}</p>
              <p className="text-lg font-extrabold text-navy-900">{rupees(o.total)}</p></div>
          </div>
          <Steps status={o.status} />
          <dl className="mt-4 grid gap-2 border-t border-navy-900/10 pt-3 text-sm text-navy-800 sm:grid-cols-2">
            <div><dt className="font-semibold text-navy-900">Payment</dt><dd>{payLabel(o)}{o.paymentRef && <span className="block text-xs text-navy-700">Ref: {o.paymentRef}</span>}</dd></div>
            <div><dt className="font-semibold text-navy-900">Delivery to</dt><dd>{o.name}, {o.address} – {o.pincode}</dd></div>
          </dl>
        </li>
      ))}
    </ul>
  )
}

function Profile({ user }) {
  const [f, setF] = useState({ name: user.name, address: user.address || '' })
  const [msg, setMsg] = useState(''), [err, setErr] = useState('')
  const run = async (fn, ok) => { setMsg(''); setErr(''); try { await fn(); setMsg(ok) } catch (e) { setErr(e.message) } }
  return (
    <div className="grid max-w-xl gap-6">
      <form className="space-y-4 rounded-3xl bg-white p-5 shadow-sm" onSubmit={(e) => { e.preventDefault(); run(async () => setCustomer(await api('/api/customer/profile', { method: 'PUT', body: f })), 'Profile saved') }}>
        <h2 className="text-lg font-extrabold text-navy-900">My details</h2>
        <div><label htmlFor="pf-phone" className="mb-1 block text-sm font-semibold text-navy-900">Mobile number</label><input id="pf-phone" className={`${field} opacity-70`} value={`+91 ${user.phone}`} disabled /></div>
        <div><label htmlFor="pf-name" className="mb-1 block text-sm font-semibold text-navy-900">Name</label><input id="pf-name" className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></div>
        <div><label htmlFor="pf-addr" className="mb-1 block text-sm font-semibold text-navy-900">Delivery address</label><textarea id="pf-addr" rows={3} className={field} value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></div>
        <button className={`${btn.base} ${btn.primary}`}>Save</button>
      </form>
      {(msg || err) && <p role="status" className={`rounded-xl px-4 py-3 text-sm font-semibold lg:col-span-2 ${err ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>{err || msg}</p>}
    </div>
  )
}

export default function Account({ view }) {
  const user = useCustomer()
  const tab = (href, label, Icon, on) => <a href={href} aria-current={on ? 'page' : undefined} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold ${on ? 'bg-navy-900 text-white' : 'bg-white text-navy-800 shadow-sm'}`}><Icon size={18} aria-hidden="true" />{label}</a>
  return (
    <PageShell title={view === 'orders' ? 'My orders' : 'Profile'}>
      {user === undefined ? <p className="py-20 text-center text-navy-700">Loading…</p> : !user ? (
        <div className="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-sm"><h1 className="mb-3 text-2xl font-extrabold text-navy-900">Your mobile number</h1><AuthPanel intro="Enter the mobile number you ordered with to see your orders." /></div>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">{tab('/orders', 'My orders', Package, view === 'orders')}{tab('/profile', 'Profile', UserCircle, view === 'profile')}</div>
            <button onClick={async () => { await customerLogout(); window.location.assign('/') }} className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-sm font-semibold text-red-600 hover:bg-white"><LogOut size={18} aria-hidden="true" /> Logout</button>
          </div>
          <h1 className="mb-4 text-2xl font-extrabold text-navy-900 sm:text-3xl">{view === 'orders' ? 'My orders' : 'My profile'}</h1>
          {view === 'orders' ? <Orders /> : <Profile user={user} />}
        </>
      )}
    </PageShell>
  )
}
