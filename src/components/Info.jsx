/* eslint-disable no-unused-vars -- JSX usage of destructured icon components */
import { useState } from 'react'
import { Lock, ChevronDown, ChevronLeft, ChevronRight, MapPin, Phone, Mail, Clock, Navigation, MessageCircle, Send, Star } from 'lucide-react'
import { site, testimonials, faqs, services } from '../config/site'
import { Bubbles, SectionHeading, Reveal, Droplet, PurifierIllustration, Facebook, Instagram } from './ui'
import { btn } from './styles'
import { Logo } from './Navbar'
import AdminLoginModal from './AdminLoginModal'
import InstallButton from './InstallButton'
import { whatsappLink, telLink } from '../lib/whatsapp'

export function About() {
  const rows = [['Company Name', site.name], ['Business Location', site.address], ['Service Coverage Area', site.serviceAreas],
    ['Contact Details', `${[site.phone, site.phone2].filter(Boolean).join(' · ')} · ${site.email}`], ['Business Hours', site.hours]]
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal variant="from-left" className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-4 rounded-[3rem] bg-aqua-100" aria-hidden="true" />
          <PurifierIllustration className="animate-float relative w-full" />
          <p className="relative mt-2 text-center text-xs text-navy-700/60">Placeholder illustration. Replace with a photo of your team or setup.</p>
        </Reveal>
        <Reveal variant="from-right">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-aqua-500">About Us</p>
          <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">Your Trusted Partner for Better Water.</h2>
          <p className="mt-4 text-navy-700/90">We provide domestic, commercial and industrial water purification solutions: water purifier sales, installation, repair, maintenance and customer support, helping homes and businesses get clean, safe drinking water.</p>
          <dl className="mt-6 divide-y divide-navy-900/10 rounded-2xl border border-navy-900/10">
            {rows.map(([k, v]) => <div key={k} className="grid gap-1 p-4 sm:grid-cols-3"><dt className="font-semibold text-navy-800">{k}</dt><dd className="sm:col-span-2 text-navy-700">{v}</dd></div>)}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export function Testimonials() {
  const [i, setI] = useState(0)
  const n = testimonials.length
  const t = testimonials[i]
  return (
    <section id="reviews" className="bg-aqua-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Customer Reviews" title="What our customers say." />
        <figure key={i} className="anim-slide-in rounded-3xl bg-white p-8 text-center shadow-xl" aria-live="polite">
          {t.rating && <div className="mb-3 flex justify-center gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={20} className={s <= t.rating ? 'fill-amber-400 text-amber-400' : 'text-navy-900/20'} />)}</div>}
          <blockquote className="text-lg text-navy-800">“{t.text}”</blockquote>
          <figcaption className="mt-4 font-semibold text-navy-900">{t.name}<span className="font-normal text-navy-700/70"> · {t.location}</span></figcaption>
        </figure>
        <div className="mt-6 flex items-center justify-center gap-4">
          <button onClick={() => setI((i - 1 + n) % n)} className="rounded-full bg-white p-3 shadow" aria-label="Previous review"><ChevronLeft /></button>
          <span className="text-sm text-navy-700">{i + 1} / {n}</span>
          <button onClick={() => setI((i + 1) % n)} className="rounded-full bg-white p-3 shadow" aria-label="Next review"><ChevronRight /></button>
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-white py-20" id="faq">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions." />
        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <Reveal key={f.q} delay={idx * 70} variant="from-left"><div className="rounded-2xl border border-navy-900/10 transition-colors hover:border-aqua-300">
              <h3>
                <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-navy-900" aria-expanded={open === idx}
                  aria-controls={`faq-${idx}`} id={`faq-btn-${idx}`} onClick={() => setOpen(open === idx ? -1 : idx)}>
                  {f.q}<ChevronDown aria-hidden="true" className={`shrink-0 text-aqua-500 transition ${open === idx ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <div id={`faq-${idx}`} role="region" aria-labelledby={`faq-btn-${idx}`} aria-hidden={open !== idx} className={`faq-panel ${open === idx ? 'open' : ''}`}><div><p className="px-5 pb-5 text-navy-700/90">{f.a}</p></div></div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const mapsHref = site.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`
  const items = [[Phone, 'Phone', [site.phone, site.phone2].filter(Boolean).join(' · ')], [MessageCircle, 'WhatsApp', site.phone],
    [Mail, 'Email', <a key="m" className="underline hover:text-aqua-500" href={`mailto:${site.email}`}>{site.email}</a>], [MapPin, 'Address', site.address], [Navigation, 'Service Areas', site.serviceAreas], [Clock, 'Opening Hours', site.hours]]
  return (
    <section id="contact" className="bg-aqua-50 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Contact" title="Let's Make Every Drop Count." />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <ul className="space-y-4 rounded-3xl bg-white p-6 shadow">
              {items.map(([I, k, v]) => (
                <li key={k} className="card-tilt flex gap-3 rounded-xl p-1"><span className="icon-wiggle grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua-100 text-aqua-500"><I size={20} aria-hidden="true" /></span>
                  <div><p className="text-sm font-semibold text-navy-800">{k}</p><p className="text-navy-700">{v}</p></div></li>
              ))}
            </ul>
            <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {[
                [telLink(), 'Call Now', 'Call', Phone, 'bg-navy-900 text-white', 'bg-white/15'],
                [whatsappLink('Hello, I would like to know more about your water purifier products and services.'), 'WhatsApp Us', 'WhatsApp', MessageCircle, 'bg-[#128c4a] text-white', 'bg-white/20', true],
                [mapsHref, 'Get Directions', 'Directions', Navigation, 'bg-white text-navy-900 ring-1 ring-navy-900/10', 'bg-aqua-100 text-aqua-500', true],
                ['#booking', 'Send an Enquiry', 'Enquiry', Send, 'bg-aqua-500 text-white shadow-lg shadow-aqua-500/30', 'bg-white/25'],
              ].map(([h, full, short, I, tone, chip, ext]) => (
                <a key={full} href={h} aria-label={full} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`btn-lift flex flex-col items-center gap-1.5 rounded-2xl px-1 py-3 text-[11px] font-bold shadow-sm sm:flex-row sm:justify-center sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 sm:text-sm sm:font-semibold ${tone}`}>
                  <span className={`grid h-9 w-9 place-items-center rounded-full sm:h-auto sm:w-auto sm:bg-transparent ${chip}`}><I size={18} aria-hidden="true" /></span>
                  <span className="sm:hidden">{short}</span><span className="hidden sm:inline">{full}</span>
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal>
            {site.mapEmbedUrl
              ? <iframe title="Business location map" src={site.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-80 w-full rounded-3xl border-0 shadow" />
              : <div className="grid h-full min-h-80 place-items-center rounded-3xl border-2 border-dashed border-aqua-300 bg-white p-6 text-center text-navy-700"><div><MapPin className="mx-auto mb-2 text-aqua-500" aria-hidden="true" />Map appears here once the business location is added in <code>src/config/site.js</code>.</div></div>}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const [adminLogin, setAdminLogin] = useState(false)
  const social = [[Instagram, 'Instagram', site.social.instagram], [Facebook, 'Facebook', site.social.facebook]]
  const col = 'mb-3 font-bold text-white'
  const a = 'text-aqua-100/80 hover:text-aqua-300'
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <Bubbles count={4} dark />
      <Droplet className="animate-float absolute -right-4 -top-4 h-32 w-32 text-aqua-500/10" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div><Logo light /><p className="mt-3 text-sm text-aqua-300">{site.tagline}</p>
          <div className="mt-4 flex gap-3">
            {social.map(([I, label, href]) => href
              ? <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full bg-white/10 p-2 hover:bg-aqua-500"><I size={18} /></a>
              : <span key={label} title={`${label} link not set`} className="rounded-full bg-white/5 p-2 opacity-50"><I size={18} aria-label={`${label} (not set)`} /></span>)}
          </div></div>
        <div><h3 className={col}>Quick Links</h3><ul className="space-y-2 text-sm">
          {[['Home', '/'], ['Water Purifiers', '/#products'], ['Our Services', '/services'], ['About Us', '/about'], ['Customer Reviews', '/#reviews'], ['FAQ', '/faq'], ['Contact', '/contact']].map(([l, h]) => <li key={h}><a className={a} href={h}>{l}</a></li>)}</ul></div>
        <div><h3 className={col}>Products & Services</h3><ul className="space-y-2 text-sm">
          {['Domestic Water Purifiers', 'Commercial & Industrial Systems', 'RO Plants', 'Water Dispensers'].map((n) => <li key={n}><a className={a} href="/#products">{n}</a></li>)}
          {services.slice(0, 3).map((s) => <li key={s.id}><a className={a} href="/services">{s.title}</a></li>)}</ul></div>
        <div><h3 className={col}>Contact</h3><ul className="space-y-2 text-sm text-aqua-100/80">
          <li>{[site.phone, site.phone2].filter(Boolean).join(' · ')}</li><li>{site.email}</li><li>{site.address}</li><li>{site.hours}</li></ul></div>
      </div>
      <div className="relative border-t border-white/10 px-4 py-5 pb-24 text-center lg:pb-5 text-sm text-aqua-100/70">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.
          {site.privacyUrl && <> · <a className="hover:text-aqua-300" href={site.privacyUrl}>Privacy Policy</a></>}
          {site.termsUrl && <> · <a className="hover:text-aqua-300" href={site.termsUrl}>Terms</a></>}</p>
        <InstallButton className="mt-3" />
        <button type="button" onClick={() => setAdminLogin(true)} className="mt-3 inline-flex items-center gap-2 rounded-full border border-aqua-300/40 px-4 py-1.5 text-xs font-semibold text-aqua-100 transition hover:bg-aqua-500 hover:text-white"><Lock size={14} aria-hidden="true" /> Admin Login</button>
        {adminLogin && <AdminLoginModal onClose={() => setAdminLogin(false)} onDone={() => window.location.assign('/admin')} />}
      </div>
    </footer>
  )
}
