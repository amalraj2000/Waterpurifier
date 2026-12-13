import { useCatalog } from './useCatalog'

// One visible product by id (hidden/draft ones are treated as missing).
export function useProduct(id) {
  const { products, loading } = useCatalog()
  return { loading, product: products.find((p) => String(p.id) === String(id) && p.status !== 'draft') }
}
