import { lazy, Suspense, useState } from 'react'
import { ScrollProgress } from './components/ui'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from './lib/whatsapp'
import NotFound from './components/NotFound'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import Offers from './components/Offers'
import Products from './components/Products'
import { Services, WhyUs, HowItWorks } from './components/Services'
import { Signs, TdsGuide } from './components/Guide'
import MobileBar from './components/MobileBar'
import BookingForm from './components/BookingForm'
import ProductPage from './components/ProductPage'
import Checkout from './components/Checkout'
import Account from './components/Account'
import { About, Testimonials, FAQ, Contact, Footer } from './components/Info'

const Admin = lazy(() => import('./components/Admin'))

const route = () => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const path = window.location.pathname.replace(base, '').replace(/\/(index\.html)?$/, '')
  return path === '' ? 'home' : path === '/admin' ? 'admin' : path
}

export default function App() {
  const [service, setService] = useState('')
  const r = route()
  if (r === 'admin') return <Suspense fallback={<p className="p-8 text-center">Loading…</p>}><Admin /></Suspense>
  let m
  if ((m = /^\/product\/([\w-]+)$/.exec(r))) return <ProductPage id={m[1]} />
  if ((m = /^\/checkout\/([\w-]+)$/.exec(r))) return <Checkout id={m[1]} />
  if (r === '/orders' || r === '/profile') return <Account view={r.slice(1)} />
  if (r !== 'home') return <><Cursor /><NotFound /></>
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <a href="#products" className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:bg-white focus:p-3">Skip to products</a>
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <Products />
        <Offers />
        <Services onBook={setService} />
        <Signs onBook={setService} />
        <WhyUs />
        <HowItWorks />
        <TdsGuide />
        <BookingForm service={service} setService={setService} />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <a href={whatsappLink('Hello, I would like to enquire about your water purifiers.')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fab btn-lift hidden items-center lg:flex gap-2 rounded-full bg-[#128c4a] px-4 py-3.5 font-semibold text-white shadow-xl"><MessageCircle className="relative" aria-hidden="true" /><span className="relative hidden text-sm sm:inline">Chat on WhatsApp</span></a>
    </>
  )
}
