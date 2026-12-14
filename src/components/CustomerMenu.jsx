import { useEffect, useRef, useState } from 'react'
import { ChevronDown, LogOut, Package, User, UserCircle } from 'lucide-react'
import { useCustomer, customerLogout } from '../lib/customer'
import { AuthModal } from './AuthPanel'

// Header button: "Login" when signed out; My orders / Profile / Logout when signed in.
export default function CustomerMenu() {
  const user = useCustomer()
  const [open, setOpen] = useState(false), [auth, setAuth] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const off = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', off); window.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', off); window.removeEventListener('keydown', esc) }
  }, [open])
  if (user === undefined) return null
  const item = 'flex min-h-[44px] w-full items-center gap-3 px-4 text-sm font-semibold text-navy-800 hover:bg-aqua-50'
  if (!user) return (
    <>
      <button onClick={() => setAuth(true)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-navy-900/15 px-3 text-sm font-semibold text-navy-900 hover:border-aqua-500 sm:px-4"><User size={18} aria-hidden="true" /><span className="hidden sm:inline">Login</span><span className="sr-only sm:hidden">Login</span></button>
      {auth && <AuthModal onClose={() => setAuth(false)} />}
    </>
  )
  return (
    <div ref={box} className="relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-haspopup="menu" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-navy-900/15 pl-1.5 pr-3 text-sm font-semibold text-navy-900 hover:border-aqua-500">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-aqua-500 text-sm font-bold text-white" aria-hidden="true">{(user.name || user.phone || '?').trim()[0]?.toUpperCase()}</span>
        <span className="hidden max-w-[7rem] truncate sm:inline">{user.name ? user.name.split(' ')[0] : 'Account'}</span><ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <div role="menu" className="fixed right-3 top-[4.5rem] z-50 w-60 overflow-hidden sm:absolute sm:right-0 sm:top-auto sm:mt-2 rounded-2xl border border-navy-900/10 bg-white py-1 shadow-xl">
          <div className="border-b border-navy-900/10 px-4 py-3"><p className="truncate font-bold text-navy-900">{user.name || 'Customer'}</p><p className="text-xs text-navy-700">+91 {user.phone}</p></div>
          <a role="menuitem" href="/orders" className={item}><Package size={18} aria-hidden="true" /> My orders</a>
          <a role="menuitem" href="/profile" className={item}><UserCircle size={18} aria-hidden="true" /> Profile</a>
          <button role="menuitem" onClick={async () => { setOpen(false); await customerLogout() }} className={`${item} text-red-600`}><LogOut size={18} aria-hidden="true" /> Logout</button>
        </div>
      )}
    </div>
  )
}

// Account links as plain rows of the mobile hamburger menu: exactly the same look as the other links.
export function MobileAccountLinks({ onNavigate }) {
  const user = useCustomer()
  const [auth, setAuth] = useState(false)
  if (user === undefined) return null
  const row = 'block w-full py-3 text-left font-medium text-navy-800'
  if (!user) return (
    <li>
      <button onClick={() => setAuth(true)} className={row}>Login</button>
      {auth && <AuthModal onClose={() => { setAuth(false); onNavigate?.() }} />}
    </li>
  )
  return (
    <>
      <li><a href="/orders" onClick={onNavigate} className={row}>My Orders</a></li>
      <li><a href="/profile" onClick={onNavigate} className={row}>Profile</a></li>
      <li><button onClick={async () => { onNavigate?.(); await customerLogout() }} className={row}>Logout</button></li>
    </>
  )
}

// Round profile button that replaces the hamburger icon on mobile once signed in.
export function MobileAvatar() {
  const user = useCustomer()
  return <span className="grid h-9 w-9 place-items-center rounded-full bg-aqua-500 text-sm font-bold text-white" aria-hidden="true">{(user?.name || user?.phone || '?').trim()[0]?.toUpperCase()}</span>
}
