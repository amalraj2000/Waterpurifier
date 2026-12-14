import { useEffect, useState } from 'react'
import { ArrowLeft, Info, X, Banknote, Check, Copy, Smartphone, Package, MessageCircle } from 'lucide-react'
import { api } from '../lib/api'
import { priceInfo, rupees } from '../lib/price'
import { useCustomer, customerLogout } from '../lib/customer'
import { whatsappLink } from '../lib/whatsapp'
import { site } from '../config/site'
import { btn, field } from './styles'
import PageShell from './PageShell'
import AuthPanel from './AuthPanel'
import { NotAvailable } from './ProductPage'
import OrderLoader from './OrderLoader'
import { useProduct } from '../lib/useProduct'

function Summary({ product, qty, setQty }) {
  const pr = priceInfo(product), unit = product.offerPrice ?? product.mrp ?? 0
  return (
    <aside className="self-start rounded-3xl bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <h2 className="mb-4 text-lg font-extrabold text-navy-900">Order summary</h2>
      <div className="flex gap-4">
        <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-2xl" style={{ background: '#fff' }}>
          {product.images?.[0] && <img src={product.images[0].url} alt="" className="h-full w-full object-contain" />}
        </div>
        <div className="min-w-0"><p className="line-clamp-3 font-bold leading-snug text-navy-900">{product.name}</p>
          <p className="mt-1 text-sm text-navy-700">{pr.main}{pr.mrp && <span className="ml-2 text-red-500/80 line-through">{pr.mrp}</span>}</p></div>
      </div>
      {setQty && (
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-navy-900">Quantity</span>
          <div className="flex items-center rounded-full border-2 border-navy-900/15">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity" className="h-10 w-10 text-xl font-bold text-navy-900">−</button>
            <span className="w-8 text-center font-bold text-navy-900" aria-live="polite">{qty}</span>
            <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase quantity" className="h-10 w-10 text-xl font-bold text-navy-900">+</button>
          </div>
        </div>
      )}
      <div className="mt-4 flex items-center justify-between border-t border-navy-900/10 pt-4 text-navy-900"><span className="font-semibold">Total</span><span className="text-2xl font-extrabold">{rupees(unit * qty)}</span></div>
      <p className="mt-1 text-xs text-navy-700">Delivery charges, if any, will be confirmed by our team.</p>
    </aside>
  )
}

const UTR_HELP = [
  ['Google Pay', 'Open Google Pay → tap the payment in your history → see "UPI transaction ID" (12 digits).'],
  ['PhonePe', 'Open PhonePe → History → tap the payment → see "UTR" or "Transaction ID".'],
  ['Paytm', 'Open Paytm → Balance & History → tap the payment → "View Details" → see "UPI Reference No." / UTR.'],
  ['BHIM / bank app', 'Open the app → Transaction history → tap the payment → look for "UPI Ref No." or "UTR".'],
]

function UtrHelp() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="How to find the UTR number"
        className="inline-grid h-6 w-6 place-items-center rounded-full bg-aqua-500 text-white hover:bg-aqua-400"><Info size={14} aria-hidden="true" /></button>
      {open && (
        <div className="w-full rounded-xl p-3 text-sm text-navy-900 shadow-sm ring-1 ring-navy-900/10" style={{ background: '#fff' }}>
          <div className="mb-1 flex items-center justify-between"><p className="font-bold">Where to find the UTR number</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close help" className="rounded-full p-1 hover:bg-navy-900/5"><X size={16} /></button></div>
          <p className="mb-2 text-xs text-navy-700">It is a 12-digit number (sometimes with letters) shown after a successful payment.</p>
          <ul className="space-y-2">{UTR_HELP.map(([a, t]) => <li key={a}><strong>{a}:</strong> {t}</li>)}</ul>
        </div>
      )}
    </>
  )
}

function UpiBox({ pay, total, ref_, setRef, bad }) {
  const [copied, setCopied] = useState(false)
  const link = `upi://pay?pa=${encodeURIComponent(pay.upiId)}&pn=${encodeURIComponent(pay.upiName || site.name)}&am=${total}&cu=INR&tn=${encodeURIComponent('Order payment')}`
  const copy = async () => { try { await navigator.clipboard.writeText(pay.upiId); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ } }
  return (
    <div className="mt-3 rounded-2xl bg-aqua-50 p-4">
      <p className="text-sm text-navy-800">Pay <strong>{rupees(total)}</strong> to this UPI ID, then enter the transaction (UTR) number below.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <code className="rounded-lg bg-white px-3 py-2 text-base font-bold text-navy-900">{pay.upiId}</code>
        <button type="button" onClick={copy} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-navy-900/15 px-3 text-sm font-semibold text-navy-900 hover:border-aqua-500">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy'}</button>
      </div>
      {pay.upiName && <p className="mt-1 text-xs text-navy-700">Name: {pay.upiName}</p>}
      {pay.qr && <img src={pay.qr} alt="UPI QR code" className="mt-3 h-48 w-48 rounded-xl bg-white object-contain p-2" />}
      <a href={link} className={`${btn.base} ${btn.dark} mt-3 w-full sm:hidden`}><Smartphone size={18} aria-hidden="true" /> Open UPI app</a>
      <div className="mt-4 flex flex-wrap items-center gap-2"><label htmlFor="co-ref" className="block text-sm font-semibold text-navy-900">Transaction / UTR number <span className="text-red-600" aria-hidden="true">*</span> <span className="font-normal text-navy-700">(required, after paying)</span></label><UtrHelp /></div>
      <input id="co-ref" inputMode="text" autoComplete="off" className={`${field} mt-1 ${bad ? '!border-red-500 ring-2 ring-red-300' : ''}`} value={ref_} onChange={(e) => setRef(e.target.value.replace(/[^A-Za-z0-9]/g, ''))} maxLength={40} placeholder="e.g. 412345678901 (12-digit UTR)" aria-required="true" />
      <p className="mt-1 text-xs text-navy-700">You can find it in your UPI app under the payment details. Without it, the order cannot be placed with online payment; you can choose Cash on Delivery instead.</p>
    </div>
  )
}

export default function Checkout({ id }) {
  const user = useCustomer()
  const { product, loading } = useProduct(id)
  const [pay, setPay] = useState(null)
  const [f, setF] = useState({ name: '', phone: '', address: '', pincode: '' })
  const [qty, setQty] = useState(1), [method, setMethod] = useState('cod'), [ref_, setRef] = useState('')
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false), [done, setDone] = useState(null), [welcome, setWelcome] = useState(''), [stage, setStage] = useState(null), [bad, setBad] = useState('')
  useEffect(() => { api('/api/payment').then(setPay).catch(() => setPay({ upiId: '' })) }, [])
  useEffect(() => {
    if (user) setF({ name: user.name || '', phone: user.phone, address: user.address || '', pincode: user.address?.match(/\b\d{6}\b/)?.[0] ?? '' })
  }, [user])
  const set = (k) => (e) => { setBad(''); setErr(''); setF({ ...f, [k]: e.target.value }) }

  const overlay = stage && (
    <div className="modal-fade fixed inset-0 z-[90] grid place-items-center bg-navy-950/80 p-6" role="alertdialog" aria-live="assertive" aria-label={stage === 'tick' ? 'Order confirmed' : 'Placing your order'}>
      <div className="modal-pop flex w-full max-w-xs flex-col items-center rounded-3xl bg-white p-8 text-center shadow-2xl">
        <OrderLoader done={stage === 'tick'} />
        <p className="mt-4 text-xl font-extrabold text-navy-900">{stage === 'tick' ? 'Order confirmed!' : 'Placing your order…'}</p>
        <p className="mt-1 text-sm text-navy-700">{stage === 'tick' ? 'Thank you for your order.' : 'Please wait a moment.'}</p>
      </div>
    </div>
  )

  if (!product) return <PageShell title="Checkout">{loading ? <p className="py-20 text-center text-navy-700">Loading…</p> : <NotAvailable />}</PageShell>
  const unit = product.offerPrice ?? product.mrp ?? 0, total = unit * qty
  const out = product.status === 'out_of_stock'

  if (done) {
    return (
      <PageShell title="Order placed">
        {overlay}
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm">
          <OrderLoader done className="mx-auto h-20 w-20" />
          <h1 className="mt-4 text-2xl font-extrabold text-navy-900">Thank you! Order placed</h1>
          <p className="mt-1 text-navy-700">Order number <strong>#{done.id}</strong> · {rupees(done.total)}</p>
          <p className="mt-3 text-sm text-navy-700">{method === 'upi' ? 'We will verify your payment and confirm the order shortly.' : 'Please keep the amount ready. You pay when the product is delivered.'}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href="/orders" className={`${btn.base} ${btn.primary}`}><Package size={18} aria-hidden="true" /> My orders</a>
            <a href={whatsappLink(`Hello, I placed order #${done.id} for ${product.name}.`)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}><MessageCircle size={18} aria-hidden="true" /> Message us</a>
          </div>
          <a href="/#products" className="mt-4 inline-block text-sm font-semibold text-navy-800 underline">Continue shopping</a>
        </div>
      </PageShell>
    )
  }

  async function submit(e) {
    e.preventDefault(); setErr('')
    // Tapping the bottom button with something missing jumps to that field.
    const missing = [['co-name', f.name.trim().length >= 2, 'Please enter your name'], ['co-addr', f.address.trim().length >= 10, 'Please enter your full delivery address'], ['co-pin', /^\d{6}$/.test(f.pincode.trim()), 'Enter a 6-digit pincode'], ...(method === 'upi' ? [['co-ref', /^[A-Za-z0-9]{6,40}$/.test(ref_), 'Enter the transaction / UTR number after paying, or choose Cash on Delivery']] : [])].find((x) => !x[1])
    if (missing) {
      setBad(missing[0]); setErr(missing[2])
      const el = document.getElementById(missing[0]); el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => el?.focus({ preventScroll: true }), 350)
      return
    }
    setBad(''); setBusy(true); setStage('loading')
    const wait = (ms) => new Promise((res) => setTimeout(res, ms))
    try {
      const [r] = await Promise.all([api('/api/customer/orders', { method: 'POST', body: { productId: product.id, qty, ...f, paymentMethod: method, paymentRef: method === 'upi' ? ref_ : '' } }), wait(900)])
      setDone(r); setStage('tick')
      await wait(1700)
    } catch (x) { setErr(x.message) } finally { setStage(null); setBusy(false) }
  }
  const upiOn = !!pay?.upiId
  const radio = (k, icon, title, sub, disabled) => {
    const Ic = icon
    return (
      <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${method === k ? 'border-aqua-500 bg-aqua-50' : 'border-navy-900/10'} ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}>
        <input type="radio" name="pay" className="mt-1 h-5 w-5 accent-[#0aa5d6]" checked={method === k} disabled={disabled} onChange={() => setMethod(k)} />
        <span><span className="flex items-center gap-2 font-bold text-navy-900"><Ic size={18} aria-hidden="true" />{title}</span><span className="block text-sm text-navy-700">{sub}</span></span>
      </label>
    )
  }

  return (
    <PageShell title="Checkout" pad>
      {overlay}
      <a href={`/product/${product.id}`} className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-800 hover:text-aqua-500"><ArrowLeft size={18} aria-hidden="true" /> Back to product</a>
      <h1 className="mb-5 text-2xl font-extrabold text-navy-900 sm:text-3xl">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="order-2 lg:order-1">
          {out ? <p className="rounded-3xl bg-amber-50 p-6 font-semibold text-amber-900">Sorry, this product is out of stock right now.</p>
            : user === undefined ? <p className="py-10 text-center text-navy-700">Loading…</p>
            : !user ? (
              <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
                <h2 className="mb-1 text-lg font-extrabold text-navy-900">Enter your mobile number</h2>
                <div className="mt-3 max-w-md"><AuthPanel onDone={(u) => setWelcome(u.existing ? (u.address ? 'Welcome back! We filled in your saved address.' : 'Welcome back!') : 'New number — please add your name and delivery address.')} intro="We use it to deliver your order and show your order status. No password needed." /></div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6" noValidate>
                <section className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-1 text-lg font-extrabold text-navy-900">Delivery address</h2>
                  <p className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-navy-700">{welcome && <span className="font-semibold text-green-700">{welcome}</span>}<span>Ordering with +91 {user.phone}. <button type="button" onClick={() => customerLogout()} className="font-semibold text-navy-900 underline">Change number</button></span></p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label htmlFor="co-name" className="mb-1 block text-sm font-semibold text-navy-900">Full name</label><input id="co-name" autoComplete="name" className={`${field} ${bad === 'co-name' ? '!border-red-500 ring-2 ring-red-300' : ''}`} value={f.name} onChange={set('name')} required /></div>
                    <div><label htmlFor="co-phone" className="mb-1 block text-sm font-semibold text-navy-900">Mobile number</label><input id="co-phone" type="tel" className={`${field} opacity-70`} value={f.phone} readOnly /></div>
                    <div className="sm:col-span-2"><label htmlFor="co-addr" className="mb-1 block text-sm font-semibold text-navy-900">Address (house, street, area, landmark)</label><textarea id="co-addr" rows={3} autoComplete="street-address" className={`${field} ${bad === 'co-addr' ? '!border-red-500 ring-2 ring-red-300' : ''}`} value={f.address} onChange={set('address')} required /></div>
                    <div><label htmlFor="co-pin" className="mb-1 block text-sm font-semibold text-navy-900">Pincode</label><input id="co-pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} className={`${field} ${bad === 'co-pin' ? '!border-red-500 ring-2 ring-red-300' : ''}`} value={f.pincode} onChange={set('pincode')} required /></div>
                  </div>
                </section>
                <section className="rounded-3xl bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="mb-4 text-lg font-extrabold text-navy-900">Payment</h2>
                  <div className="grid gap-3">
                    {radio('cod', Banknote, 'Cash on delivery', 'Pay in cash when the product reaches you.')}
                    {radio('upi', Smartphone, 'Online payment (UPI)', upiOn ? 'Pay by UPI ID or QR code.' : 'Not available right now.', !upiOn)}
                  </div>
                  {method === 'upi' && upiOn && <UpiBox pay={pay} total={total} ref_={ref_} setRef={setRef} bad={bad === 'co-ref'} />}
                </section>
                {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{err}</p>}
                {/* phones: the order button stays pinned to the bottom of the screen */}
                <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-white p-3 shadow-[0_-8px_20px_rgba(7,29,63,.12)] lg:static lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
                  <button disabled={busy} className={`${btn.base} ${btn.primary} min-h-[48px] w-full text-sm disabled:opacity-60 sm:text-base lg:min-h-[52px]`}>{busy ? 'Placing order…' : `Place order · ${rupees(total)}`}</button>
                </div>
              </form>
            )}
        </div>
        <div className="order-1 lg:order-2"><Summary product={product} qty={qty} setQty={user ? setQty : null} /></div>
      </div>
    </PageShell>
  )
}
