import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react'
import { PurifierIllustration, Droplet } from './ui'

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

export function DetailsBody({ product, tab }) {
  const d = product.details || {}
  const hasSpecs = !!(d.info || d.features || d.filters || d.specs || d.notSpecified || d.website)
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
