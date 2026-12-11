import { services, whyUs, steps } from '../config/site'
import { Bubbles, Icon, Reveal, SectionHeading, Wave } from './ui'
import { btn } from './styles'

export function ServiceCard({ service, onBook }) {
  return (
    <article className="card-tilt flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-6 shadow-sm">
      <span className="icon-wiggle mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-aqua-100 text-aqua-500"><Icon name={service.icon} size={28} /></span>
      <h3 className="text-lg font-bold text-navy-900">{service.title}</h3>
      <p className="mt-2 flex-1 text-sm text-navy-700/80">{service.description}</p>
      <a href="#booking" onClick={() => onBook(service.title)} className={`${btn.base} ${btn.outline} mt-5`}>Book This Service</a>
    </article>
  )
}

export function Services({ onBook }) {
  return (
    <section id="services" className="bg-aqua-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Services" title="Complete Water Purifier Care, All in One Place." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <Reveal key={s.id} variant="zoom" delay={i * 90}><ServiceCard service={s} onBook={onBook} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
      <Bubbles count={12} dark />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading light eyebrow="Why Choose Us?" title="Water care you can rely on." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} variant={i % 2 ? 'from-right' : 'from-left'} delay={i * 90}>
              <div className="card-tilt h-full rounded-3xl border border-white/10 bg-white/5 p-6 hover:bg-white/10">
                <span className="icon-wiggle mb-4 grid h-12 w-12 place-items-center rounded-xl bg-aqua-500/20 text-aqua-300"><Icon name={w.icon} size={24} /></span>
                <h3 className="font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-aqua-100/80">{w.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="How It Works" title="Three simple steps." />
        <ol className="relative grid gap-10 md:grid-cols-3">
          <Reveal className="absolute left-[16%] right-[16%] top-8 hidden md:block"><div className="line-draw border-t-2 border-dashed border-aqua-400" /></Reveal>
          {steps.map((s, i) => (
            <Reveal key={s.n} variant="zoom" delay={i * 250}>
              <li className="relative text-center">
                <span className="step-ping relative z-0 mx-auto grid h-16 w-16 place-items-center rounded-full bg-aqua-500 text-xl font-bold text-white shadow-lg shadow-aqua-500/30 ring-8 ring-white">{s.n}</span>
                <h3 className="mt-4 text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-1 text-sm text-navy-700/80">{s.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
