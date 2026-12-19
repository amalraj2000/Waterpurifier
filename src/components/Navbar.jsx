import { Fragment, useEffect, useState } from 'react'
import { Menu, X, Droplets, Phone } from 'lucide-react'
import { site } from '../config/site'
import { telLink } from '../lib/whatsapp'
import { btn } from './styles'
import ThemeToggle from './ThemeToggle'
import CustomerMenu, { MobileAccountLinks, MobileAvatar } from './CustomerMenu'
import { useCustomer } from '../lib/customer'
import { useCatalog } from '../lib/useCatalog'

// On other pages (product, orders…) the section links must point back to the home page.
const pre = () => (window.location.pathname === import.meta.env.BASE_URL ? '' : import.meta.env.BASE_URL)

// Hash links scroll on the home page; the rest are separate pages.
const links = [
  ['Home', '#home'], ['Water Purifiers', '#products'], ['Our Services', 'services'],
  ['About Us', 'about'], ['FAQ', 'faq'], ['Contact', 'contact'],
]
const href = (h) => (h.startsWith('#') ? pre() + h : import.meta.env.BASE_URL + h)

export function Logo({ light = false }) {
  if (site.logoUrl) {
    return (
      <a href={`${pre()}#home`} className="flex items-center" aria-label={`${site.name} home`}>
        {/* White chip keeps the logo readable on dark backgrounds / dark theme */}
        <span className="rounded-xl px-1.5 py-0.5" style={{ background: '#fff' }}>
          <img src={site.logoUrl} alt={site.name} className={`w-auto object-contain ${light ? 'h-14' : 'h-11 sm:h-12'}`} />
        </span>
      </a>
    )
  }
  return (
    <a href={`${pre()}#home`} className="flex items-center gap-2 font-bold" aria-label={`${site.name} home`}>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-aqua-500 text-white"><Droplets size={20} /></span>
      <span className={light ? 'text-white' : 'text-navy-900'}>{site.name}</span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const customer = useCustomer()
  const { categories: cats, products, loading } = useCatalog()
  const catNames = loading ? [] : cats.map((c) => c.name).filter((n) => products.some((p) => p.category === n))
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`sticky top-0 z-50 border-b border-navy-900/5 bg-white/95 transition-shadow duration-300 ${scrolled ? 'shadow-lg shadow-navy-900/10' : ''}`}>
      <nav className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${scrolled ? 'py-2' : 'py-3.5'}`} aria-label="Primary">
        <Logo />
        <ul className="hidden items-center gap-6 text-sm font-medium text-navy-800 lg:flex">
          {links.map(([l, h]) => <li key={h}><a href={href(h)} className="relative py-1 transition-colors hover:text-aqua-500 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-aqua-500 after:transition-transform hover:after:scale-x-100">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href={telLink()} className="hidden items-center gap-2 text-sm font-semibold text-navy-900 hover:text-aqua-500 xl:inline-flex"><Phone size={16} aria-hidden="true" />{site.phone}</a>
          <div className="hidden lg:block"><CustomerMenu /></div>
          <a href={`${pre()}#booking`} className={`${btn.base} ${btn.primary} hidden whitespace-nowrap lg:inline-flex`}>Book a Service</a>
          <button className="rounded-lg p-2 text-navy-900 lg:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : customer ? 'Open menu and account' : 'Open menu'}>
            {open ? <X /> : customer ? <MobileAvatar /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="anim-slide-in border-t border-navy-900/5 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {links.map(([l, h]) => (
              <Fragment key={h}>
                <li><a href={href(h)} onClick={() => setOpen(false)} className="block py-3 font-medium text-navy-800">{l}</a></li>
                {h === '#products' && catNames.map((n) => (
                  <li key={n}><a href={`${pre()}#products?cat=${encodeURIComponent(n)}`} onClick={() => setOpen(false)} className="block py-2.5 pl-6 text-sm font-medium text-navy-700">{n}</a></li>
                ))}
              </Fragment>
            ))}
            <MobileAccountLinks onNavigate={() => setOpen(false)} />
          </ul>
          <a href={`${pre()}#booking`} onClick={() => setOpen(false)} className={`${btn.base} ${btn.primary} w-full`}>Book a Service</a>
        </div>
      )}
    </header>
  )
}
