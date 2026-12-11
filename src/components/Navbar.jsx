import { useEffect, useState } from 'react'
import { Menu, X, Droplets } from 'lucide-react'
import { site } from '../config/site'
import { btn } from './styles'
import ThemeToggle from './ThemeToggle'

const links = [
  ['Home', '#home'], ['Water Purifiers', '#products'], ['Our Services', '#services'],
  ['About Us', '#about'], ['Customer Reviews', '#reviews'], ['Contact', '#contact'],
]

export function Logo({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-2 font-bold" aria-label={`${site.name} home`}>
      {site.logoUrl
        ? <img src={site.logoUrl} alt="" className="h-9 w-9 object-contain" />
        : <span className="grid h-9 w-9 place-items-center rounded-full bg-aqua-500 text-white transition-transform hover:rotate-[360deg] duration-700"><Droplets size={20} /></span>}
      <span className={light ? 'text-white' : 'text-navy-900'}>{site.name}</span>
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`sticky top-0 z-50 border-b border-navy-900/5 bg-white/90 backdrop-blur transition-all duration-300 ${scrolled ? 'shadow-lg shadow-navy-900/10' : ''}`}>
      <nav className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${scrolled ? 'py-2' : 'py-3.5'}`} aria-label="Primary">
        <Logo />
        <ul className="hidden items-center gap-6 text-sm font-medium text-navy-800 lg:flex">
          {links.map(([l, h]) => <li key={h}><a href={h} className="relative py-1 transition-colors hover:text-aqua-500 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-aqua-500 after:transition-transform hover:after:scale-x-100">{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#booking" className={`${btn.base} ${btn.primary} hidden lg:inline-flex`}>Book a Service</a>
          <button className="rounded-lg p-2 text-navy-900 lg:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="anim-slide-in border-t border-navy-900/5 bg-white px-4 pb-5 lg:hidden">
          <ul className="flex flex-col py-2">
            {links.map(([l, h]) => (
              <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-3 font-medium text-navy-800">{l}</a></li>
            ))}
          </ul>
          <a href="#booking" onClick={() => setOpen(false)} className={`${btn.base} ${btn.primary} w-full`}>Book a Service</a>
        </div>
      )}
    </header>
  )
}
