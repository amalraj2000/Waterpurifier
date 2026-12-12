import { useEffect, useRef } from 'react'
import { Wrench, Stethoscope, Filter, ClipboardCheck, CalendarCheck, Settings, UserCheck, BadgeIndianRupee, PackageCheck, CalendarClock, Building2, HeartHandshake, Landmark, CreditCard, Truck, Droplet as DropletIcon } from 'lucide-react'

const icons = { Wrench, Stethoscope, Filter, ClipboardCheck, CalendarCheck, Settings, UserCheck, BadgeIndianRupee, PackageCheck, CalendarClock, Building2, HeartHandshake, Landmark, CreditCard, Truck }

export function Icon({ name, ...props }) {
  const C = icons[name] || DropletIcon
  return <C aria-hidden="true" {...props} />
}

export function Reveal({ children, className = '', delay = 0, variant = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { el?.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${variant} ${className}`}>{children}</div>
}

export function SectionHeading({ eyebrow, title, subtitle, light = false }) {
  return (
    <Reveal className="h-underline mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className={`mb-2 text-sm font-semibold uppercase tracking-widest ${light ? 'text-aqua-300' : 'text-aqua-500'}`}>{eyebrow}</p>}
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {subtitle && <p className={`mt-3 ${light ? 'text-aqua-100' : 'text-navy-700/80'}`}>{subtitle}</p>}
    </Reveal>
  )
}

export function Wave({ fill = '#fff', flip = false, className = '' }) {
  return (
    <div className={`pointer-events-none overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden="true">
      <svg className="animate-wave block h-12 w-[200%] sm:h-16" viewBox="0 0 2400 100" preserveAspectRatio="none">
        <path fill={fill} d="M0 50 Q150 0 300 50 T600 50 T900 50 T1200 50 T1500 50 T1800 50 T2100 50 T2400 50 V100 H0Z" />
      </svg>
    </div>
  )
}

export function Droplet({ className = '' }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true">
      <path d="M12 1C12 1 2 14 2 21a10 10 0 0020 0C22 14 12 1 12 1z" fill="currentColor" />
    </svg>
  )
}

// Neutral illustration used until real product photography is supplied.
export function PurifierIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 240 300" className={className} role="img" aria-label="Illustration of a water purifier">
      <defs>
        <linearGradient id="pbody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9f5fd" />
        </linearGradient>
        <linearGradient id="ptank" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#67dcf7" /><stop offset="1" stopColor="#0aa5d6" />
        </linearGradient>
      </defs>
      <rect x="40" y="20" width="160" height="240" rx="26" fill="url(#pbody)" stroke="#0b2a57" strokeWidth="3" />
      <rect x="62" y="44" width="116" height="104" rx="16" fill="#071d3f" />
      <rect x="68" y="78" width="104" height="64" rx="10" fill="url(#ptank)" opacity=".9" />
      <clipPath id="tankclip"><rect x="68" y="78" width="104" height="64" rx="10" /></clipPath>
      <g clipPath="url(#tankclip)"><g className="water-slosh"><path d="M60 100 q13 -9 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V150 H60Z" fill="#fff" opacity=".4" /><path d="M60 110 q13 8 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V150 H60Z" fill="#fff" opacity=".25" /></g></g>
      <circle cx="84" cy="62" r="5" fill="#22c3ee" /><circle cx="102" cy="62" r="5" fill="#67dcf7" opacity=".7" />
      <rect x="86" y="168" width="68" height="22" rx="8" fill="#0b2a57" />
      <rect x="112" y="190" width="16" height="18" fill="#0b2a57" />
      <path d="M120 214 C120 214 112 226 112 232 a8 8 0 0016 0 C128 226 120 214 120 214z" fill="#22c3ee" className="animate-drip" />
      <rect x="70" y="248" width="100" height="6" rx="3" fill="#0b2a57" opacity=".15" />
    </svg>
  )
}

export function Instagram({ size = 18 }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>)
}
export function Facebook({ size = 18 }) {
  return (<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>)
}

export function Bubbles({ count = 14, dark = false }) {
  const items = Array.from({ length: count }, (_, i) => {
    const r = (n) => ((i * 9301 + n * 49297) % 233280) / 233280
    return { left: `${r(1) * 100}%`, size: 8 + r(2) * 26, t: 9 + r(3) * 10, dl: -r(4) * 14, sway: (r(5) - 0.5) * 80 }
  })
  return (
    <div className={`bubbles ${dark ? 'dark' : ''}`} aria-hidden="true">
      {items.map((b, i) => <i key={i} style={{ left: b.left, width: b.size, height: b.size, '--t': `${b.t}s`, '--dl': `${b.dl}s`, '--sway': `${b.sway}px` }} />)}
    </div>
  )
}

export function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    let busy = false
    const draw = () => {
      busy = false
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const on = () => { if (!busy) { busy = true; requestAnimationFrame(draw) } }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return <div ref={ref} className="progress" aria-hidden="true" />
}
