/* eslint-disable no-unused-vars -- JSX usage of destructured icon components */
import { MessageCircle, ShieldCheck, Wrench, Headset } from 'lucide-react'
import { site } from '../config/site'
import { Bubbles, Droplet, PurifierIllustration, Wave } from './ui'
import { btn } from './styles'
import { whatsappLink } from '../lib/whatsapp'

const benefits = [[ShieldCheck, 'Quality Products'], [Wrench, 'Professional Installation'], [Headset, 'Reliable After-Sales Support']]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-aqua-50 to-white">
      <Bubbles count={16} />
      <Droplet className="animate-float absolute left-[6%] top-24 h-10 w-10 text-aqua-300/50" />
      <Droplet className="animate-float absolute bottom-40 right-[8%] h-14 w-14 text-aqua-300/40 [animation-delay:-3s]" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-24 pt-12 sm:px-6 lg:grid-cols-2 lg:pt-20">
        <div>
          <p style={{ '--d': '0ms' }} className="anim-pop mb-4 inline-block rounded-full bg-aqua-100 px-4 py-1 text-sm font-semibold text-navy-800">{site.tagline}</p>
          <h1 style={{ '--d': '150ms' }} className="anim-left text-4xl font-extrabold leading-tight text-navy-900 sm:text-5xl lg:text-6xl">Pure Water for Every Home.</h1>
          {site.sloganMl && <p lang="ml" style={{ '--d': '250ms' }} className="anim-up mt-3 text-lg font-semibold text-aqua-500">{site.sloganMl}</p>}
          <p style={{ '--d': '350ms' }} className="anim-up mt-5 max-w-xl text-lg text-navy-700/85">
            Discover reliable water purification solutions, expert installation, and dependable after-sales service for your family's everyday needs.
          </p>
          <div style={{ '--d': '550ms' }} className="anim-up mt-8 flex flex-wrap gap-3">
            <a href="#products" className={`${btn.base} ${btn.dark}`}>Explore Water Purifiers</a>
            <a href="#booking" className={`${btn.base} ${btn.primary}`}>Book a Service</a>
            <a href={whatsappLink('Hello, I would like to enquire about your water purifiers.')} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}>
              <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {benefits.map(([I, t], i) => (
              <li key={t} style={{ '--d': `${800 + i * 150}ms` }} className="anim-pop flex items-center gap-3 text-sm font-semibold text-navy-800">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-aqua-500 shadow"><I size={20} aria-hidden="true" /></span>{t}
              </li>
            ))}
          </ul>
        </div>
        <div style={{ '--d': '300ms' }} className="anim-right relative mx-auto w-full max-w-md">
          <div className="spin-slow absolute -inset-6 rounded-full border-2 border-dashed border-aqua-300/60" aria-hidden="true" />
          <div className="absolute inset-6 rounded-[3rem] bg-gradient-to-br from-aqua-300/50 to-aqua-500/30 blur-2xl glow-pulse" aria-hidden="true" />
          <PurifierIllustration className="animate-float relative w-full drop-shadow-2xl" />
        </div>
      </div>
      <Wave fill="#bfeefb" className="absolute inset-x-0 bottom-2 opacity-60" />
      <Wave fill="#fff" className="absolute inset-x-0 bottom-0" />
    </section>
  )
}
