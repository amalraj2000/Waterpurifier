// Round loader that turns into a drawn tick mark when the order is confirmed.
export default function OrderLoader({ done, className = 'h-28 w-28' }) {
  return (
    <svg viewBox="0 0 120 120" className={`${className} ${done ? 'oc-pop' : ''}`} role="img" aria-label={done ? 'Order confirmed' : 'Placing your order'}>
      <circle cx="60" cy="60" r="52" fill="none" stroke="#0aa5d6" strokeOpacity=".2" strokeWidth="8" />
      {done ? (
        <>
          <circle className="oc-ring" cx="60" cy="60" r="52" fill="#dcfce7" stroke="#16a34a" strokeWidth="8" strokeLinecap="round" pathLength="1" />
          <path className="oc-tick" d="M38 62 L54 78 L84 44" fill="none" stroke="#15803d" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </>
      ) : (
        <circle className="oc-spin" cx="60" cy="60" r="52" fill="none" stroke="#0aa5d6" strokeWidth="8" strokeLinecap="round" strokeDasharray="95 240" />
      )}
    </svg>
  )
}
