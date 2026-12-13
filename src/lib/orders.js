export const ORDER_STEPS = ['placed', 'confirmed', 'shipped', 'delivered']
export const ORDER_LABEL = { placed: 'Order placed', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' }
export const ORDER_TONE = {
  placed: 'bg-amber-100 text-amber-900', confirmed: 'bg-sky-100 text-sky-900', shipped: 'bg-indigo-100 text-indigo-900',
  delivered: 'bg-green-100 text-green-800', cancelled: 'bg-red-100 text-red-800',
}
export const payLabel = (o) => (o.paymentMethod === 'cod' ? 'Cash on delivery' : 'Online payment (UPI)') + (o.paymentStatus === 'paid' ? ' · Paid' : o.paymentMethod === 'upi' ? ' · Awaiting verification' : ' · Pay on delivery')
export const fmtDate = (s) => { const d = new Date(`${String(s).replace(' ', 'T')}Z`); return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) }
