import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Droplets, X } from 'lucide-react'
import { api } from '../lib/api'
import { site } from '../config/site'

const input = 'w-full min-h-[48px] rounded-xl border border-slate-300 px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500'

// Admin sign-in as a pop-up (used from the website footer and on /admin when signed out).
export default function AdminLoginModal({ onDone, onClose }) {
  const [u, setU] = useState(''), [p, setP] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const first = useRef(null)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    first.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [onClose])
  async function submit(e) {
    e.preventDefault(); setBusy(true); setErr('')
    try { await api('/api/auth/login', { method: 'POST', body: { username: u, password: p } }); onDone() }
    catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return createPortal(
    <div className="modal-fade fixed inset-0 z-[80] grid place-items-center bg-slate-900/70 p-4" role="dialog" aria-modal="true" aria-labelledby="al-title" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="modal-pop relative w-full max-w-sm space-y-4 rounded-2xl p-6 shadow-2xl sm:p-8" style={{ background: '#fff', color: '#0f172a' }}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-slate-600 hover:bg-slate-100"><X /></button>
        <div className="flex items-center gap-3 pr-8"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky-600 text-white"><Droplets size={22} /></span>
          <div><h2 id="al-title" className="text-xl font-bold text-slate-900">Admin login</h2><p className="text-sm text-slate-500">{site.name}</p></div></div>
        <div><label htmlFor="al-u" className="mb-1 block text-sm font-semibold text-slate-800">Username or email</label>
          <input ref={first} id="al-u" className={input} style={{ background: '#fff' }} autoComplete="username" autoCapitalize="none" value={u} onChange={(e) => setU(e.target.value)} required /></div>
        <div><label htmlFor="al-p" className="mb-1 block text-sm font-semibold text-slate-800">Password</label>
          <input id="al-p" type="password" className={input} style={{ background: '#fff' }} autoComplete="current-password" value={p} onChange={(e) => setP(e.target.value)} required /></div>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{err}</p>}
        <button disabled={busy} className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-sky-600 px-4 text-base font-semibold text-white hover:bg-sky-700 disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>, document.body)
}
