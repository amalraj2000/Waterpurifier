import { useState } from 'react'
import { ArrowLeft, MessageCircle, ShoppingCart, Truck, Banknote, ShieldCheck } from 'lucide-react'
import { useProduct } from '../lib/useProduct'
import { priceInfo } from '../lib/price'
import { whatsappLink, productMessage } from '../lib/whatsapp'
import { btn } from './styles'
import PageShell from './PageShell'
import { Gallery, DetailsBody } from './ProductParts'

export function NotAvailable() {
  return (
    <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
      <h1 className="text-2xl font-extrabold text-navy-900">This product is not available</h1>
      <p className="mt-2 text-navy-700">It may have been removed or hidden.</p>
      <a href="/#products" className={`${btn.base} ${btn.primary} mt-6`}>See all products</a>
    </div>
  )
}

export default function ProductPage({ id }) {
  const { product, loading } = useProduct(id)
  const [tab, setTab] = useState('overview')
  if (!product) return <PageShell title="Product">{loading ? <p className="py-20 text-center text-navy-700">Loading…</p> : <NotAvailable />}</PageShell>
  const d = product.details || {}
  const hasSpecs = !!(d.info || d.features || d.filters || d.specs || d.notSpecified || d.website)
  const pr = priceInfo(product), out = product.status === 'out_of_stock'
  const buyable = !out && (pr.kind === 'offer' || pr.kind === 'mrp')
  return (
    <PageShell title={product.name} pad>
      <a href="/#products" className="mb-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-800 hover:text-aqua-500"><ArrowLeft size={18} aria-hidden="true" /> All products</a>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="self-start overflow-hidden rounded-3xl lg:sticky lg:top-24"><Gallery product={product} /></div>
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            {product.category && <span className="rounded-full bg-aqua-100 px-3 py-1 text-xs font-bold text-navy-800">{product.category}</span>}
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${out ? 'bg-amber-100 text-amber-900' : 'bg-green-100 text-green-800'}`}>
              <span className={`h-2 w-2 rounded-full ${out ? 'bg-amber-500' : 'bg-green-500'}`} aria-hidden="true" />{out ? 'Out of stock' : 'In stock'}
            </span>
          </div>
          <h1 className="text-2xl font-extrabold leading-snug text-navy-900 sm:text-3xl">{product.name}</h1>
          <div className="mt-5 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-700 p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-aqua-300">{pr.off > 0 ? 'Offer price' : 'Price'}</p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-3xl font-extrabold">{pr.main}</p>
              {pr.mrp && <p className="text-lg text-aqua-100/70 line-through" aria-label={`MRP ${pr.mrp}`}>{pr.mrp}</p>}
              {pr.off > 0 && <span className="rounded-md bg-green-400 px-2 py-0.5 text-xs font-extrabold text-navy-950">{pr.off}% OFF</span>}
            </div>
            {pr.saving && <p className="mt-1 text-sm font-semibold text-green-300">You save {pr.saving}</p>}
          </div>
          <div className="mt-4 hidden gap-3 lg:grid lg:grid-cols-2">
            {buyable
              ? <a href={`/checkout/${product.id}`} className={`${btn.base} ${btn.primary} min-h-[46px] text-sm sm:min-h-[52px] sm:text-base`}><ShoppingCart size={20} aria-hidden="true" /> Buy Now</a>
              : <span className={`${btn.base} min-h-[46px] cursor-not-allowed sm:min-h-[52px] bg-navy-900/10 text-navy-700`}>{out ? 'Out of stock' : 'Price on request'}</span>}
            <a href={whatsappLink(productMessage(product.name))} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp} min-h-[46px] text-sm sm:min-h-[52px] sm:text-base`}><MessageCircle size={20} aria-hidden="true" /> Enquire on WhatsApp</a>
          </div>
          <ul className="mt-4 grid gap-2 text-sm text-navy-800 sm:grid-cols-3">
            {[[Banknote, 'Cash on delivery or UPI'], [Truck, 'Door delivery'], [ShieldCheck, 'Sales & service support']].map(([I, t]) => { const Ic = I; return <li key={t} className="flex items-center gap-2 rounded-xl bg-white p-3 shadow-sm"><Ic size={18} className="shrink-0 text-aqua-500" aria-hidden="true" />{t}</li> })}
          </ul>
          <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
            {hasSpecs && (
              <div role="tablist" aria-label="Product information" className="mb-4 grid grid-cols-2 rounded-xl bg-aqua-50 p-1">
                {[['overview', 'Overview'], ['specs', 'Specifications']].map(([k, l]) => (
                  <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-lg py-2 text-sm font-bold transition ${tab === k ? 'bg-white text-navy-900 shadow' : 'text-navy-700/80 hover:text-navy-900'}`}>{l}</button>
                ))}
              </div>
            )}
            <DetailsBody product={product} tab={tab} />
          </section>
        </div>
      </div>
      {/* phones/tablets: Buy Now + WhatsApp stay pinned to the bottom */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-white p-3 shadow-[0_-8px_20px_rgba(7,29,63,.12)] lg:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <div className="mx-auto grid max-w-xl grid-cols-2 gap-2">
          {buyable
            ? <a href={`/checkout/${product.id}`} className={`${btn.base} ${btn.primary}`}><ShoppingCart size={18} aria-hidden="true" /> Buy Now</a>
            : <span className={`${btn.base} cursor-not-allowed bg-navy-900/10 text-navy-700`}>{out ? 'Out of stock' : 'Price on request'}</span>}
          <a href={whatsappLink(productMessage(product.name))} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}><MessageCircle size={18} aria-hidden="true" /> Enquire</a>
        </div>
      </div>
    </PageShell>
  )
}
