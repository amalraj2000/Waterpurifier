import { useState } from 'react'
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react'
import { site, services, brands } from '../config/site'
import { SectionHeading } from './ui'
import { btn } from './styles'
import { whatsappLink, serviceMessage } from '../lib/whatsapp'

const empty = { name: '', phone: '', address: '', city: '', service: '', brand: '', date: '', problem: '' }
const phoneOk = (v) => /^\+?[\d\s-]{10,15}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 10

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!phoneOk(f.phone)) e.phone = 'Enter a valid phone number (10–15 digits).'
  if (!f.address.trim()) e.address = 'Please enter the service address.'
  if (!f.city.trim()) e.city = 'Please enter your city or location.'
  if (!f.service) e.service = 'Please choose a service.'
  return e
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-navy-800">{label}{required && <span className="text-red-600" aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  )
}

const input = 'w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-700/50 focus:border-aqua-500'

export default function BookingForm({ service, setService }) {
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle' })
  const current = { ...f, service: service || f.service }
  const set = (k) => (e) => { if (k === 'service') setService(e.target.value); setF({ ...f, [k]: e.target.value }) }
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  const waText = () => serviceMessage({
    name: current.name || undefined, location: current.city || undefined, service: current.service || undefined,
  }) + (current.phone ? ` Phone: ${current.phone}.` : '') + (current.address ? ` Address: ${current.address}.` : '') + (current.problem ? ` Details: ${current.problem}` : '') + (current.brand ? ` Brand: ${current.brand}.` : '') + (current.date ? ` Preferred date: ${current.date}.` : '')

  async function submit(e) {
    e.preventDefault()
    const errs = validate(current)
    setErrors(errs)
    if (Object.keys(errs).length) { setStatus({ type: 'error', msg: 'Please fix the highlighted fields and try again.' }); return }
    if (!site.formEndpoint) {
      const w = window.open(whatsappLink(waText()), '_blank', 'noopener,noreferrer')
      setStatus({ type: 'whatsapp', blocked: !w })
      return
    }
    setStatus({ type: 'sending' })
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(current) })
      if (!res.ok) throw new Error(String(res.status))
      setStatus({ type: 'success' }); setF(empty); setService('')
    } catch {
      setStatus({ type: 'error', msg: 'We could not send your request. Please try again, or send it on WhatsApp instead.', fallback: true })
    }
  }

  return (
    <section id="booking" className="bg-aqua-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Book a Service" title="Need a Water Purifier Service?"
          subtitle="Send your details and the team will contact you. Appointments are confirmed only after the company replies." />
        <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl bg-white p-6 shadow-xl sm:grid-cols-2 sm:p-8">
          <Field id="name" label="Customer Name" required error={errors.name}>
            <input id="name" autoComplete="name" className={input} value={f.name} onChange={set('name')} {...aria('name')} />
          </Field>
          <Field id="phone" label="Phone Number" required error={errors.phone}>
            <input id="phone" type="tel" autoComplete="tel" inputMode="tel" className={input} value={f.phone} onChange={set('phone')} {...aria('phone')} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="address" label="Service Address" required error={errors.address}>
              <input id="address" autoComplete="street-address" className={input} value={f.address} onChange={set('address')} {...aria('address')} />
            </Field>
          </div>
          <Field id="city" label="City or Location" required error={errors.city}>
            <input id="city" autoComplete="address-level2" className={input} value={f.city} onChange={set('city')} {...aria('city')} />
          </Field>
          <Field id="service" label="Service Required" required error={errors.service}>
            <select id="service" className={input} value={current.service} onChange={set('service')} {...aria('service')}>
              <option value="">Select a service</option>
              {services.map((s) => <option key={s.id}>{s.title}</option>)}
              <option>Other / Not sure</option>
            </select>
          </Field>
          <Field id="brand" label="Water Purifier Brand">
            <input id="brand" list="brand-list" className={input} value={f.brand} onChange={set('brand')} />
            <datalist id="brand-list">{brands.map((b) => <option key={b} value={b} />)}</datalist>
          </Field>
          <Field id="date" label="Preferred Appointment Date">
            <input id="date" type="date" min={new Date().toISOString().slice(0, 10)} className={input} value={f.date} onChange={set('date')} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="problem" label="Description of the Problem">
              <textarea id="problem" rows={4} className={input} value={f.problem} onChange={set('problem')} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={status.type === 'sending'} className={`${btn.base} ${btn.primary} w-full disabled:opacity-60`}>
              <Send size={18} aria-hidden="true" /> {status.type === 'sending' ? 'Sending…' : 'Submit Service Request'}
            </button>
            <div aria-live="polite" className="mt-4">
              {status.type === 'error' && (
                <div role="alert" className="flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-800"><AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                  <div>{status.msg}
                    {status.fallback && <a href={whatsappLink(waText())} target="_blank" rel="noopener noreferrer" className="mt-2 block font-semibold underline">Send on WhatsApp instead</a>}
                  </div></div>
              )}
              {status.type === 'success' && (
                <div className="flex gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-900"><CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
                  Your request has been sent. This is not a confirmed appointment; the team will contact you to confirm availability.</div>
              )}
              {status.type === 'whatsapp' && (
                <div className="rounded-xl bg-aqua-50 p-4 text-sm text-navy-900">
                  <p>{status.blocked ? 'Your browser blocked WhatsApp from opening. ' : 'WhatsApp is opening with your details. '}Your request is <strong>sent only after you press Send in WhatsApp</strong>.</p>
                  <a href={whatsappLink(waText())} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp} mt-3`}><MessageCircle size={16} aria-hidden="true" /> Open WhatsApp again</a>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
