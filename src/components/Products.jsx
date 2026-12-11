import { useState } from 'react'
import { Check, MessageCircle, X } from 'lucide-react'
import { categories, products } from '../config/site'
import { SectionHeading, Reveal, PurifierIllustration } from './ui'
import { btn } from './styles'
import { whatsappLink, productMessage } from '../lib/whatsapp'

export function ProductCard({ product, onDetails }) {
  return (
    <article className="card-tilt flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
      <div className="grid h-64 place-items-center overflow-hidden" style={{ background: product.image ? '#fff' : undefined }}>
        {product.image
          ? <img src={product.image} alt={product.name} loading="lazy" decoding="async" className="img-zoom h-full w-full object-contain p-2" />
          : <div className="grid h-full w-full place-items-center bg-aqua-50"><PurifierIllustration className="img-zoom h-40" /></div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 w-fit rounded-full bg-aqua-100 px-3 py-0.5 text-xs font-semibold text-navy-800">{product.category}</span>
        <h3 className="text-lg font-bold text-navy-900">{product.name}</h3>
        <p className="mt-1 text-sm text-navy-700/80">{product.description}</p>
        <ul className="mt-3 space-y-1.5 text-sm">
          {product.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-aqua-500" aria-hidden="true" />{f}</li>)}
        </ul>
        <p className="mt-4 font-bold text-navy-900">{product.price || 'Contact for Price'}{product.priceNote && <span className="block text-xs font-normal text-navy-700/70">Max. sales price, incl. taxes</span>}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button onClick={() => onDetails(product)} className={`${btn.base} ${btn.outline}`}>View Details</button>
          <a href={whatsappLink(productMessage(product.name))} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}>
            <MessageCircle size={16} aria-hidden="true" /> Enquire
            <span className="sr-only"> on WhatsApp about {product.name}</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function Table({ title, rows }) {
  return (
    <section className="mt-5">
      <h4 className="mb-2 font-bold text-navy-900">{title}</h4>
      <dl className="divide-y divide-navy-900/10 rounded-xl border border-navy-900/10 text-sm">
        {rows.map(([k, v]) => <div key={k} className="grid gap-1 p-3 sm:grid-cols-5"><dt className="font-semibold text-navy-800 sm:col-span-2">{k}</dt><dd className="text-navy-700 sm:col-span-3">{v}</dd></div>)}
      </dl>
    </section>
  )
}

function Details({ d }) {
  return (
    <>
      {d.description && <p className="mt-4 text-navy-700">{d.description}</p>}
      {d.info && <Table title="Product information" rows={d.info} />}
      {d.featureList && (
        <section className="mt-5"><h4 className="mb-2 font-bold text-navy-900">Key features</h4>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">{d.featureList.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-aqua-500" aria-hidden="true" />{f}</li>)}</ul></section>
      )}
      {d.colours && (
        <section className="mt-5"><h4 className="mb-2 font-bold text-navy-900">Available colours</h4>
          <ul className="flex flex-wrap gap-3 text-sm">{d.colours.map(([n, c]) => <li key={n} className="flex items-center gap-2 rounded-full border border-navy-900/10 px-3 py-1"><span className="h-4 w-4 rounded-full border border-black/10" style={{ background: c }} aria-hidden="true" />{n}</li>)}</ul></section>
      )}
      {d.features && <Table title="Key features" rows={d.features} />}
      {d.filters && <Table title="Filter functions (as advertised)" rows={d.filters} />}
      {d.specs && <Table title="Specifications" rows={d.specs} />}
      {d.notSpecified && <p className="mt-3 text-sm text-navy-700/80"><strong>Not specified in the information we have:</strong> {d.notSpecified.join(', ')}. Message us to ask about these.</p>}
      {d.website && <p className="mt-3 text-sm">Product website: <a className="font-semibold text-aqua-500 underline" href={`https://${d.website}`} target="_blank" rel="noopener noreferrer">{d.website}</a></p>}
    </>
  )
}

function DetailsModal({ product, onClose }) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/70 p-4" role="dialog" aria-modal="true" aria-labelledby="pd-title" onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-auto rounded-3xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <button autoFocus onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 hover:bg-aqua-50" aria-label="Close details"><X /></button>
        {product.image && <img src={product.image} alt={product.name} className="mx-auto mb-4 max-h-72 rounded-xl bg-white object-contain" />}
        <h3 id="pd-title" className="pr-10 text-2xl font-bold text-navy-900">{product.name}</h3>
        <p className="mt-2 text-navy-700">{product.description}</p>
        <ul className="mt-4 space-y-2">{product.features.map((f) => <li key={f} className="flex gap-2"><Check size={18} className="text-aqua-500" aria-hidden="true" />{f}</li>)}</ul>
        {product.details ? <Details d={product.details} /> : <p className="mt-4 text-sm text-navy-700/80">Exact specifications, models and availability vary. Message us for the details of the products we currently stock.</p>}
        <p className="mt-4 text-xl font-bold">{product.price || 'Contact for Price'}</p>
        {product.priceNote && <p className="text-xs text-navy-700/70">{product.priceNote}</p>}
        <a href={whatsappLink(productMessage(product.name))} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp} mt-5 w-full`}>
          <MessageCircle size={16} aria-hidden="true" /> Enquire on WhatsApp
        </a>
      </div>
    </div>
  )
}

export default function Products() {
  const [cat, setCat] = useState('All')
  const [selected, setSelected] = useState(null)
  const list = cat === 'All' ? products : products.filter((p) => p.category === cat)
  return (
    <section id="products" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Water Purifiers" title="Find the Right Water Purifier for Your Home."
          subtitle="Message us for pricing, models and availability." />
        <div className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter products by category">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-navy-900 text-white' : 'bg-aqua-50 text-navy-800 hover:bg-aqua-100'}`}>{c}</button>
          ))}
        </div>
        {cat === 'Dispensers' && <p className="-mt-4 mb-8 text-center font-semibold text-navy-800">Water dispensers for schools and colleges. Message us for capacity, pricing and availability.</p>}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-live="polite">
          {list.map((p, i) => <Reveal key={`${cat}-${p.id}`} variant={i % 2 ? 'from-right' : 'from-left'} delay={i * 80}><ProductCard product={p} onDetails={setSelected} /></Reveal>)}
        </div>
      </div>
      {selected && <DetailsModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
