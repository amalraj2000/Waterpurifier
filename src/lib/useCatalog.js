import { useEffect, useState } from 'react'
import { products as sampleProducts, categories as sampleCategories } from '../config/site'
import { api } from './api'

// Falls back to the sample data in site.js when the API is not reachable
// (for example on plain static hosting), so the page never shows empty.
const fallback = {
  categories: sampleCategories.filter((c) => c !== 'All').map((name, id) => ({ id, name })),
  products: sampleProducts.map((p, i) => ({ ...p, id: `s${i}`, status: 'active', images: p.image ? [{ id: 0, url: p.image }] : [] })),
}

let cache = null
export function useCatalog() {
  const [state, setState] = useState(cache ? { ...cache, loading: false } : { loading: true, ...fallback })
  useEffect(() => {
    if (cache) return
    let live = true
    api('/api/catalog')
      .then((d) => { cache = { categories: d.categories, products: d.products }; if (live) setState({ ...cache, loading: false }) })
      .catch(() => { if (live) setState({ ...fallback, loading: false, offline: true }) })
    return () => { live = false }
  }, [])
  return state
}
