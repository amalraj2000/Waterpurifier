import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, select, summary, [role="button"], label, input[type="date"]'
const TEXT = 'input:not([type="date"]), textarea'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const fine = !window.matchMedia('(pointer: coarse)').matches
    if (!fine) return
    const root = document.documentElement
    root.classList.add('custom-cursor')

    const pos = { x: -100, y: -100 }
    const lag = { x: -100, y: -100 }
    let raf, hover = false, text = false

    const move = (e) => {
      pos.x = e.clientX; pos.y = e.clientY
      wake()
      const t = e.target instanceof Element ? e.target : null
      hover = !!t?.closest(INTERACTIVE)
      text = !!t?.closest(TEXT)
      ring.current?.classList.toggle('is-hover', hover)
      dot.current?.classList.toggle('is-text', text)
      ring.current?.classList.toggle('is-text', text)
    }
    const ripple = (e) => {
      const r = document.createElement('span')
      r.className = 'cursor-ripple'
      r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'
      document.body.appendChild(r)
      r.addEventListener('animationend', () => r.remove())
    }
    const leave = () => { pos.x = pos.y = -100 }

    const tick = () => {
      lag.x += (pos.x - lag.x) * 0.2
      lag.y += (pos.y - lag.y) * 0.2
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`
      if (ring.current) ring.current.style.transform = `translate3d(${lag.x}px,${lag.y}px,0)`
      // stop the loop once the ring has caught up (no work while idle / scrolling)
      raf = Math.abs(pos.x - lag.x) + Math.abs(pos.y - lag.y) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick) }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', ripple)
    document.addEventListener('mouseleave', leave)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      root.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', ripple)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span /></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true"><span /></div>
    </>
  )
}
