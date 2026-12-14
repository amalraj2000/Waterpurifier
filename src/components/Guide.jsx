import { useState } from 'react'
import { AlertTriangle, MessageCircle } from 'lucide-react'
import { symptoms } from '../config/site'
import { Reveal, SectionHeading } from './ui'
import { btn } from './styles'
import { whatsappLink } from '../lib/whatsapp'

export function Signs({ onBook }) {
  return (
    <section id="signs" className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Know the Signs" title="Not sure what is wrong with your purifier?"
          subtitle="Pick what you notice and we will point you to the right service." />
        <ul className="grid gap-3 sm:grid-cols-2">
          {symptoms.map((s, i) => (
            <Reveal key={s.sign} delay={i * 60} variant={i % 2 ? 'from-right' : 'from-left'}>
              <li className="card-tilt flex items-center justify-between gap-3 rounded-2xl border border-navy-900/10 bg-white p-4">
                <span className="flex items-center gap-3 font-medium text-navy-900"><AlertTriangle size={18} className="shrink-0 text-aqua-500" aria-hidden="true" />{s.sign}</span>
                <a href="#booking" onClick={() => onBook(s.service)} className="shrink-0 rounded-full bg-aqua-100 px-3 py-1.5 text-xs font-semibold text-navy-800 hover:bg-aqua-400 hover:text-white">
                  Book<span className="sr-only"> {s.service}</span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

// General guidance only. Bands follow the BIS drinking-water standard (IS 10500):
// acceptable limit 500 mg/L, permissible limit 2000 mg/L where no alternate source exists.
function advice(v) {
  if (v < 150) return { tone: 'Low TDS', text: 'TDS is already low. Many homes with water like this may not need RO; other purifier types can suit, depending on other contaminants.' }
  if (v <= 500) return { tone: 'Within the acceptable limit', text: 'This is within the 500 mg/L acceptable limit. The right purifier depends on taste, hardness and any other contaminants.' }
  if (v <= 2000) return { tone: 'Above the acceptable limit', text: 'Above 500 mg/L. RO purification is commonly chosen for water in this range.' }
  return { tone: 'Very high TDS', text: 'Very high TDS. Get the water tested and talk to us about a suitably sized RO solution.' }
}

export function TdsGuide() {
  const [v, setV] = useState(350)
  const a = advice(v)
  const pct = (v / 3000) * 100
  return (
    <section id="tds" className="bg-aqua-50 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="Know Your Water" title="Have a TDS reading? Slide to it."
          subtitle="A quick, general guide to what your TDS level may mean for choosing a purifier." />
        <Reveal variant="zoom">
          <div className="rounded-3xl bg-white p-6 shadow-xl sm:p-8">
            <div className="flex items-end justify-between">
              <label htmlFor="tds" className="font-semibold text-navy-800">Your water TDS</label>
              <p className="text-3xl font-extrabold text-aqua-500" aria-live="polite">{v} <span className="text-base font-semibold text-navy-700">mg/L</span></p>
            </div>
            <input id="tds" type="range" min="0" max="3000" step="10" value={v} onChange={(e) => setV(+e.target.value)}
              className="mt-4 w-full accent-[#0aa5d6]" style={{ background: `linear-gradient(90deg,#22c3ee ${pct}%,#d9f5fd ${pct}%)`, height: 8, borderRadius: 8, appearance: 'none' }} />
            <div className="mt-1 flex justify-between text-xs text-navy-700/70"><span>0</span><span>500 (acceptable limit)</span><span>3000</span></div>
            <div className="mt-6 rounded-2xl bg-aqua-50 p-4">
              <p className="font-bold text-navy-900">{a.tone}</p>
              <p className="mt-1 text-sm text-navy-700">{a.text}</p>
            </div>
            <p className="mt-3 text-xs text-navy-700/70">General guidance only. TDS does not show bacteria or specific contaminants, so the right purifier depends on a full water test and your needs.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={whatsappLink(`Hello, the TDS of my water is about ${v} mg/L. Please suggest a suitable water purifier.`)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}>
                <MessageCircle size={16} aria-hidden="true" /> Ask us which purifier suits me
              </a>
              <a href="/#products" className={`${btn.base} ${btn.outline}`}>See purifiers</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
