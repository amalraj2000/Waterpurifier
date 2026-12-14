import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { Footer, About, Testimonials, FAQ, Contact } from './Info'
import { Services, WhyUs, HowItWorks } from './Services'
import { Signs, TdsGuide } from './Guide'
import BookingForm from './BookingForm'

// Full-width frame for the standalone content pages (services, about, faq, contact).
function Page({ title, children }) {
  useEffect(() => { document.title = `${title} | Techno Water Solution`; window.scrollTo(0, 0) }, [title])
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export function ServicesPage() {
  const [service, setService] = useState('')
  return (
    <Page title="Our Services">
      <Services onBook={setService} />
      <Signs onBook={setService} />
      <HowItWorks />
      <TdsGuide />
      <BookingForm service={service} setService={setService} />
    </Page>
  )
}

export function AboutPage() {
  return <Page title="About Us"><About /><WhyUs /><Testimonials /></Page>
}

export function FaqPage() {
  return <Page title="FAQ"><FAQ /></Page>
}

export function ContactPage() {
  const [service, setService] = useState('')
  return <Page title="Contact"><Contact /><BookingForm service={service} setService={setService} /></Page>
}
