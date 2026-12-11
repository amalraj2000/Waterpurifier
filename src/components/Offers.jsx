import { offers, offersNote } from '../config/site'
import { Icon, Reveal, SectionHeading, Bubbles } from './ui'

export default function Offers() {
  return (
    <section id="offers" className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 bg-flow py-20 text-white">
      <Bubbles count={10} dark />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading light eyebrow="Special Offers" title="Clean water that fits your budget." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, i) => (
            <Reveal key={o.title} variant="zoom" delay={i * 100}>
              <div className="card-tilt h-full rounded-3xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur hover:bg-white/15">
                <span className="icon-wiggle mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-aqua-500/25 text-aqua-300"><Icon name={o.icon} size={28} /></span>
                <h3 className="text-lg font-bold">{o.title}</h3>
                <p className="mt-1 text-sm text-aqua-100/85">{o.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-aqua-100/70">{offersNote}</p>
      </div>
    </section>
  )
}
