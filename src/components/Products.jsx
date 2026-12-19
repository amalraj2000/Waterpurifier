import { useEffect, useState } from 'react'
import { MessageCircle, ShoppingCart } from 'lucide-react'
import { useCatalog } from '../lib/useCatalog'
import { SectionHeading, Reveal, PurifierIllustration } from './ui'
import { btn } from './styles'
import { whatsappLink, productMessage } from '../lib/whatsapp'
import { priceInfo, clip } from '../lib/price'

function PriceBlock({ product }) {
  const pr = priceInfo(product)
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-base font-extrabold text-navy-900 sm:text-2xl">{pr.main}</span>
        {pr.mrp && <span className="text-xs font-medium text-red-500/80 line-through decoration-2 sm:text-base" aria-label={`MRP ${pr.mrp}`}>{pr.mrp}</span>}
        {pr.off > 0 && <span className="rounded-md bg-green-100 px-1.5 py-0.5 text-[10px] font-bold text-green-800 sm:px-2 sm:text-xs">{pr.off}% OFF</span>}
      </div>
    </div>
  )
}

export function ProductCard({ product }) {
  const href = `/product/${product.id}`
  const out = product.status === 'out_of_stock'
  const desc = clip(product.description, 100)
  return (
    <article onClick={() => window.location.assign(href)} className="card-tilt flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-sm">
      <a href={href} onClick={(e) => e.stopPropagation()} aria-label={`View details of ${product.name}`} className="relative grid aspect-square w-full place-items-center overflow-hidden bg-white" style={{ background: product.images?.[0] ? '#fff' : undefined }}>
        {product.images?.[0]?.url
          ? <img src={product.images[0].url} alt="" loading="lazy" decoding="async" className="block h-full w-full object-cover" />
          : <span className="grid h-full w-full place-items-center bg-aqua-50"><PurifierIllustration className="img-zoom h-36" /></span>}
        {out && <span className="absolute left-2 top-2 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 shadow sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">Out of stock</span>}
      </a>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        {product.category && <span className="mb-1.5 w-fit max-w-full truncate rounded-full bg-aqua-100 px-2 py-0.5 text-[10px] font-semibold text-navy-800 sm:mb-2 sm:px-3 sm:text-xs">{product.category}</span>}
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-navy-900 sm:text-lg" title={product.name}>{clip(product.name, 100)}</h3>
        {desc && <p className="mt-1.5 hidden text-sm text-navy-700/80 sm:block">{desc}</p>}
        <div className="mt-auto pt-2 sm:pt-4">
          <PriceBlock product={product} />
          <div className="mt-2.5 flex gap-1.5 sm:mt-4 sm:grid sm:grid-cols-2 sm:gap-2">
            <a href={href} onClick={(e) => e.stopPropagation()} className={`${btn.base} ${btn.primary} min-w-0 flex-1 !px-2 sm:!px-5`}><ShoppingCart size={15} aria-hidden="true" /> Buy Now</a>
            <a href={whatsappLink(productMessage(product.name))} onClick={(e) => e.stopPropagation()} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp} shrink-0 !px-3 sm:!px-5`}>
              <MessageCircle size={16} aria-hidden="true" /><span className="hidden sm:inline"> Enquire</span>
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
  // Category links (e.g. the mobile menu) set the filter via a hash like #products?cat=Name or an event.
  useEffect(() => {
    const read = () => {
      const m = window.location.hash.match(/^#products\?cat=(.+)$/)
      if (m) { setCat(decodeURIComponent(m[1])); document.getElementById('products')?.scrollIntoView() }
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [])
  const categories = loading ? ['All'] : ['All', ...cats.map((c) => c.name).filter((n) => products.some((p) => p.category === n))]
  const list = loading ? [] : cat === 'All' ? products : products.filter((p) => p.category === cat)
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
        <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4" aria-live="polite">
          {list.map((p, i) => <Reveal key={`${cat}-${p.id}`} variant={i % 2 ? 'from-right' : 'from-left'} delay={i * 80}><ProductCard product={p} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
