import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronLeft, ChevronRight, MessageCircle, Phone, X, ExternalLink, Info, ShoppingCart } from 'lucide-react'
import { PurifierIllustration, Droplet } from './ui'
import { btn } from './styles'
import { priceInfo } from '../lib/price'
import { whatsappLink, productMessage } from '../lib/whatsapp'

export function Table({ title, rows }) {
  return (
    <section className="mt-5 first:mt-0">
      <h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-aqua-500">{title}</h4>
      <dl className="overflow-hidden rounded-2xl border border-navy-900/10 text-sm">
        {rows.map(([k, v], i) => (
          <div key={k} className={`grid gap-1 px-4 py-3 sm:grid-cols-5 ${i % 2 ? 'bg-aqua-50/60' : ''}`}>
            <dt className="font-semibold text-navy-800 sm:col-span-2">{k}</dt><dd className="text-navy-700 sm:col-span-3">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Gallery({ product }) {
  const imgs = product.images || []
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const [ratios, setRatios] = useState({}) // width/height of each photo, so the box matches the current one
  const go = (n) => { const el = ref.current; if (el) el.scrollTo({ left: ((n + imgs.length) % imgs.length) * el.clientWidth, behavior: 'smooth' }) }
  const onScroll = () => { const el = ref.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)) }
  useEffect(() => {
    if (imgs.length < 2) return
    const k = (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  return (
    <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-aqua-50 to-aqua-100 p-2 sm:p-6 md:flex md:flex-col md:justify-center">
      <Droplet className="animate-float absolute -left-3 top-6 h-12 w-12 text-aqua-300/40" />
      <Droplet className="animate-float absolute -right-2 bottom-24 h-16 w-16 text-aqua-300/30 [animation-delay:-2s]" />
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5" style={{ background: '#fff' }}>
        {imgs.length ? (
          <div ref={ref} onScroll={onScroll} className="no-scrollbar flex max-h-[55vh] snap-x snap-mandatory overflow-x-auto scroll-smooth transition-[aspect-ratio] md:max-h-[28rem]" style={{ aspectRatio: ratios[i] || 1 }} role="group" aria-roledescription="carousel" aria-label={`${product.name} photos`}>
            {imgs.map((m, k) => (
              <div key={m.id} className="grid h-full w-full shrink-0 snap-center place-items-center" role="group" aria-roledescription="slide" aria-label={`Photo ${k + 1} of ${imgs.length}`}>
                <img src={m.url} alt={k === 0 ? product.name : `${product.name}, photo ${k + 1}`} loading={k === 0 ? 'eager' : 'lazy'} className="block h-full w-full object-contain" draggable="false" onLoad={(e) => { const { naturalWidth: w, naturalHeight: h } = e.currentTarget; if (w && h) setRatios((r) => (r[k] ? r : { ...r, [k]: w / h })) }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid aspect-square place-items-center sm:aspect-auto sm:h-72 md:h-[24rem]"><PurifierIllustration className="h-4/5" /></div>
        )}
        {imgs.length > 1 && (
          <>
            <button onClick={() => go(i - 1)} aria-label="Previous photo" className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow hover:bg-white"><ChevronLeft /></button>
            <button onClick={() => go(i + 1)} aria-label="Next photo" className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-navy-900 shadow hover:bg-white"><ChevronRight /></button>
            <span className="absolute bottom-2 right-3 rounded-full bg-navy-950/70 px-2.5 py-0.5 text-xs font-semibold text-white" aria-live="polite">{i + 1} / {imgs.length}</span>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden="true">
              {imgs.map((m, k) => <span key={m.id} className={`h-2 rounded-full transition-all ${k === i ? 'w-5 bg-aqua-500' : 'w-2 bg-navy-900/25'}`} />)}
            </div>
          </>
        )}
      </div>
      {imgs.length > 1 && (
        <div className="relative mt-3 flex justify-center gap-2 overflow-x-auto pb-1">
          {imgs.map((m, k) => (
            <button key={m.id} onClick={() => go(k)} aria-label={`Show photo ${k + 1}`} aria-current={k === i}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition ${k === i ? 'scale-105 border-aqua-500 shadow' : 'border-transparent opacity-70 hover:opacity-100'}`} style={{ background: '#fff' }}>
              <img src={m.url} alt="" className="h-full w-full object-contain" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const hasSpecsOf = (product) => { const d = product.details || {}; return !!(d.info || d.features || d.filters || d.specs || d.notSpecified || d.website) }

export function DetailsBody({ product, tab }) {
  const d = product.details || {}
  const hasSpecs = hasSpecsOf(product)
  const featureList = product.features?.length ? product.features : d.featureList || []
  return tab === 'overview' ? (
                <div className="space-y-5">
                  {(product.longDescription || d.description || product.description) && <p className="whitespace-pre-line text-navy-700">{product.longDescription || d.description || product.description}</p>}
                  {featureList.length > 0 && (
                    <section><h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-aqua-500">Key features</h4>
                      <ul className="grid gap-2 sm:grid-cols-1">{featureList.map((f) => <li key={f} className="flex gap-2.5 text-navy-800"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aqua-100 text-aqua-500"><Check size={13} aria-hidden="true" /></span>{f}</li>)}</ul></section>
                  )}
                  {d.colours && (
                    <section><h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-aqua-500">Available colours</h4>
                      <ul className="flex flex-wrap gap-2">{d.colours.map(([n, c]) => <li key={n} className="flex items-center gap-2 rounded-full border border-navy-900/10 px-3 py-1.5 text-sm"><span className="h-5 w-5 rounded-full border border-black/10" style={{ background: c }} aria-hidden="true" />{n}</li>)}</ul></section>
                  )}
                  {!hasSpecs && <p className="flex gap-2 rounded-xl bg-aqua-50 p-3 text-sm text-navy-700"><Info size={16} className="mt-0.5 shrink-0 text-aqua-500" aria-hidden="true" />Exact specifications, models and availability vary. Message us for details of what we currently stock.</p>}
                </div>
  ) : (
                <div>
                  {d.info && <Table title="Product information" rows={d.info} />}
                  {d.features && <Table title="Key features" rows={d.features} />}
                  {d.filters && <Table title="Filter functions (as advertised)" rows={d.filters} />}
                  {d.specs && <Table title="Specifications" rows={d.specs} />}
                  {d.notSpecified && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900"><strong>Not specified in the information we have:</strong> {d.notSpecified.join(', ')}. Message us to ask about these.</p>}
                  {d.website && <a className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-aqua-500 underline" href={`https://${d.website}`} target="_blank" rel="noopener noreferrer">{d.website} <ExternalLink size={14} aria-hidden="true" /></a>}
                </div>
  )
}

export default function ProductModal({ product, onClose }) {
  const d = product.details || {}
  const hasSpecs = hasSpecsOf(product)
  const [tab, setTab] = useState('overview')
  const closeRef = useRef(null)
  const chips = (d.info || []).filter(([k]) => /^(brand|model|product type|type)/i.test(k)).slice(0, 3)
  const out = product.status === 'out_of_stock'
  const pr = priceInfo(product)
  const buyable = !out && (pr.kind === 'offer' || pr.kind === 'mrp')

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k) }
  }, [onClose])

  return createPortal(
    <div className="modal-fade fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/75 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="pd-title" onClick={onClose}>
      <div className="modal-pop relative flex h-[94dvh] w-full flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-5xl sm:rounded-[2rem] md:grid md:h-[min(88vh,44rem)] md:grid-cols-[1.05fr_1fr] md:grid-rows-1" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} onClick={onClose} aria-label="Close details" className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white text-navy-900 shadow-lg hover:bg-aqua-50"><X /></button>

        <div className="flex min-h-0 flex-col overflow-y-auto md:contents">
          <Gallery product={product} />
          <div className="flex min-h-0 flex-col md:overflow-hidden">
            <div className="shrink-0 px-5 pb-3 pt-5 sm:px-7">
              <div className="mb-2 flex flex-wrap gap-2 pr-12">
                {product.category && <span className="rounded-full bg-aqua-100 px-3 py-1 text-xs font-bold text-navy-800">{product.category}</span>}
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${out ? 'bg-amber-100 text-amber-900' : 'bg-green-100 text-green-800'}`}>
                  <span className={`h-2 w-2 rounded-full ${out ? 'bg-amber-500' : 'bg-green-500'}`} aria-hidden="true" />{out ? 'Out of stock' : 'In stock'}
                </span>
              </div>
              <h3 id="pd-title" className="text-xl font-extrabold leading-snug text-navy-900 sm:text-2xl">{product.name}</h3>
              {chips.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{chips.map(([k, v]) => <span key={k} className="rounded-lg bg-aqua-50 px-3 py-1 text-xs text-navy-700"><span className="font-semibold text-navy-800">{k}:</span> {v}</span>)}</div>}
              <div className="mt-4 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-700 p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-aqua-300">{pr.off > 0 ? 'Offer price' : 'Price'}</p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="text-2xl font-extrabold sm:text-3xl">{pr.main}</p>
                  {pr.mrp && <p className="text-base text-aqua-100/70 line-through" aria-label={`MRP ${pr.mrp}`}>{pr.mrp}</p>}
                  {pr.off > 0 && <span className="rounded-md bg-green-400 px-2 py-0.5 text-xs font-extrabold text-navy-950">{pr.off}% OFF</span>}
                </div>
                {pr.saving && <p className="mt-1 text-sm font-semibold text-green-300">You save {pr.saving}</p>}
                <p className="mt-0.5 text-xs text-aqua-100/80">{pr.kind === 'none' ? 'Message us for today’s price and availability.' : ''}</p>
              </div>
              {hasSpecs && (
                <div role="tablist" aria-label="Product information" className="mt-4 grid grid-cols-2 rounded-xl bg-aqua-50 p-1">
                  {[['overview', 'Overview'], ['specs', 'Specifications']].map(([k, l]) => (
                    <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                      className={`rounded-lg py-2 text-sm font-bold transition ${tab === k ? 'bg-white text-navy-900 shadow' : 'text-navy-700/80 hover:text-navy-900'}`}>{l}</button>
                  ))}
                </div>
              )}
            </div>

            <div className="px-5 pb-4 sm:px-7 md:flex-1 md:overflow-y-auto" role="tabpanel">
              <DetailsBody product={product} tab={tab} />
            </div>

            <div className="sticky bottom-0 z-10 shrink-0 border-t border-navy-900/10 bg-white p-4 shadow-[0_-8px_20px_rgba(7,29,63,.08)] sm:px-7 md:static md:shadow-none" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
              <div className="grid grid-cols-5 gap-3">
                {buyable
                  ? <a href={`/product/${product.id}`} className={`${btn.base} ${btn.primary} col-span-3`}><ShoppingCart size={18} aria-hidden="true" /> Buy Now</a>
                  : <span className={`${btn.base} col-span-3 cursor-not-allowed bg-navy-900/10 text-navy-700`}>{out ? 'Out of stock' : 'Price on request'}</span>}
                <a href={whatsappLink(productMessage(product.name))} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp} col-span-2`}><MessageCircle size={18} aria-hidden="true" /> Enquire</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
