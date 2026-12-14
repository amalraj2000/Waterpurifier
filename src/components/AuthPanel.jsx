import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { customerContinue } from '../lib/customer'
import { btn, field } from './styles'

// Just a mobile number: a known number brings back the saved details, a new one is registered automatically.
export default function AuthPanel({ onDone, intro }) {
  const [phone, setPhone] = useState('')
  const [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault(); setErr(''); setBusy(true)
    try { onDone?.(await customerContinue(phone)) } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      {intro && <p className="text-sm text-navy-700">{intro}</p>}
      <div><label htmlFor="au-phone" className="mb-1 block text-sm font-semibold text-navy-900">Mobile number</label>
        <input id="au-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" maxLength={10} pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" className={field} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} required /></div>
      {err && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{err}</p>}
      <button disabled={busy} className={`${btn.base} ${btn.primary} w-full disabled:opacity-60`}>{busy ? 'Please wait…' : 'Continue'}</button>
    </form>
  )
}

export function AuthModal({ onClose, onDone }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [onClose])
  return createPortal(
    <div className="modal-fade fixed inset-0 z-[70] grid place-items-end bg-navy-950/75 sm:place-items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Enter mobile number" onClick={onClose}>
      <div className="modal-pop relative w-full max-w-md rounded-t-[2rem] bg-white p-6 shadow-2xl sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-navy-900 hover:bg-aqua-50"><X /></button>
        <h2 className="mb-4 text-2xl font-extrabold text-navy-900">Your mobile number</h2>
        <AuthPanel onDone={(u) => { onDone?.(u); onClose() }} intro="Enter your number to place and track orders. No password needed." />
      </div>
    </div>, document.body)
}
