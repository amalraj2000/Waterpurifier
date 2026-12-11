import { brands } from '../config/site'
import { Reveal } from './ui'

export default function Brands() {
  const pill = 'whitespace-nowrap rounded-full border border-navy-900/10 bg-white px-6 py-3 text-lg font-bold text-navy-800 shadow-sm transition hover:-translate-y-1 hover:border-aqua-400 hover:text-aqua-500'
  return (
    <section aria-labelledby="brands-title" className="bg-white py-14">
      <Reveal className="mx-auto max-w-3xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-aqua-500">Sales &amp; Service</p>
        <h2 id="brands-title" className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">Brands we sell and service</h2>
      </Reveal>
      <div className="brand-marquee mt-8 overflow-hidden">
        <ul className="brand-track flex w-max gap-4 px-2">
          {brands.map((b) => <li key={b} className={pill}>{b}</li>)}
          {brands.map((b) => <li key={`${b}-dup`} className={pill} aria-hidden="true">{b}</li>)}
        </ul>
      </div>
      <p className="mx-auto mt-6 max-w-xl px-4 text-center text-xs text-navy-700/70">
        Brand names belong to their respective owners. Listing a brand does not imply affiliation or authorisation.
      </p>
    </section>
  )
}
