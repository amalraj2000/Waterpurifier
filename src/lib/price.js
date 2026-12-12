// One place that decides how a product's price is shown.
export const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`

export function priceInfo(p) {
  const offer = p.offerPrice != null ? Number(p.offerPrice) : null
  const mrp = p.mrp != null ? Number(p.mrp) : null
  if (offer != null) {
    const off = mrp && mrp > offer ? Math.round(((mrp - offer) / mrp) * 100) : 0
    return { kind: 'offer', main: rupees(offer), mrp: mrp && mrp > offer ? rupees(mrp) : '', off, saving: mrp && mrp > offer ? rupees(mrp - offer) : '' }
  }
  if (mrp != null) return { kind: 'mrp', main: rupees(mrp), mrp: '', off: 0, saving: '' }
  if (p.price) {
    const t = String(p.price).trim()
    return { kind: 'text', main: /^\d[\d,.]*$/.test(t) ? rupees(t.replace(/,/g, '')) : t, mrp: '', off: 0, saving: '' } // older entries
  }
  return { kind: 'none', main: 'Contact for Price', mrp: '', off: 0, saving: '' }
}

// Cut text to a character limit, adding … when shortened.
export const clip = (t, n) => { const s = String(t || '').replace(/\s+/g, ' ').trim(); return s.length > n ? `${s.slice(0, n).trimEnd()}…` : s }
