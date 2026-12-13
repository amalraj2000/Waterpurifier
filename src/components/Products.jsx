import { useState } from 'react'
import { MessageCircle, ShoppingCart } from 'lucide-react'
import { useCatalog } from '../lib/useCatalog'
import { SectionHeading, Reveal, PurifierIllustration } from './ui'
import { btn } from './styles'
import { whatsappLink, productMessage } from '../lib/whatsapp'
import ProductModal from './ProductModal'
import { priceInfo, clip } from '../lib/price'

function PriceBlock({ product }) {
  const pr = priceInfo(product)
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-2xl font-extrabold text-navy-900">{pr.main}</span>
        {pr.mrp && <span className="text-base font-medium text-red-500/80 line-through decoration-2" aria-label={`MRP ${pr.mrp}`}>{pr.mrp}</span>}
        {pr.off > 0 && <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">{pr.off}% OFF</span>}
      </div>
    </div>
  )
}

export function ProductCard({ product, onDetails }) {
  const out = product.status === 'out_of_stock'
  const desc = clip(product.description, 100)
  return (
    <article onClick={() => onDetails(product)} className="card-tilt flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
      <button type="button" onClick={(e) => { e.stopPropagation(); onDetails(product) }} aria-label={`View details of ${product.name}`} className="relative grid w-full place-items-center overflow-hidden bg-white" style={{ background: product.images?.[0] ? '#fff' : undefined }}>
        {product.images?.[0]?.url
          ? <img src={product.images[0].url} alt="" loading="lazy" decoding="async" className="block h-auto max-h-80 w-full object-contain" />
          : <span className="grid h-56 w-full place-items-center bg-aqua-50"><PurifierIllustration className="img-zoom h-36" /></span>}
        {out && <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 shadow">Out of stock</span>}
      </button>
      <div className="flex flex-1 flex-col p-5">
        {product.category && <span className="mb-2 w-fit rounded-full bg-aqua-100 px-3 py-0.5 text-xs font-semibold text-navy-800">{product.category}</span>}
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-navy-900" title={product.name}>{clip(product.name, 100)}</h3>
        {desc && <p className="mt-1.5 text-sm text-navy-700/80">{desc}</p>}
        <div className="mt-auto pt-4">
          <PriceBlock product={product} />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button onClick={(e) => { e.stopPropagation(); onDetails(product) }} className={`${btn.base} ${btn.primary}`}><ShoppingCart size={16} aria-hidden="true" /> Buy Now</button>
            <a href={whatsappLink(productMessage(product.name))} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}>
              <MessageCircle size={16} aria-hidden="true" /> Enquire
              <span className="sr-only"> on WhatsApp about {product.name}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Products() {
  const { products, categories: cats, loading } = useCatalog()
  const [cat, setCat] = useState('All')
  const [selected, setSelected] = useState(null)
  const categories = ['All', ...cats.map((c) => c.name).filter((n) => products.some((p) => p.category === n))]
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
        {loading && <p className="text-center text-navy-700" role="status">Loading products…</p>}
        {!loading && !list.length && <p className="text-center text-navy-700">No products to show yet. Message us and we will help you choose.</p>}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" aria-live="polite">
          {list.map((p, i) => <Reveal key={`${cat}-${p.id}`} variant={i % 2 ? 'from-right' : 'from-left'} delay={i * 80}><ProductCard product={p} onDetails={setSelected} /></Reveal>)}
        </div>
      </div>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
