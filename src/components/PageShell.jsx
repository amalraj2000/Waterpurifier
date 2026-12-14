import { useEffect } from 'react'
import Navbar from './Navbar'
import { Footer } from './Info'

// Shared frame for the shop pages (product, checkout, orders, profile).
export default function PageShell({ title, children, pad }) {
  useEffect(() => { document.title = `${title} | Techno Water Solution`; window.scrollTo(0, 0) }, [title])
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] bg-aqua-50"><div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">{children}</div></main>
      <div className={pad ? 'pb-20 lg:pb-0' : ''}><Footer /></div>
    </>
  )
}
