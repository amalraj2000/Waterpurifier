import { site } from '../config/site'

// WhatsApp number is derived from site.phone (international format, digits only).
export function whatsappNumber() {
  let d = site.phone.replace(/\D/g, '')
  if (!d) return ''
  if (!site.phone.trim().startsWith('+')) {
    d = d.replace(/^0+/, '')
    if (site.countryCode && d.length <= 11 && !d.startsWith(site.countryCode)) d = site.countryCode + d
  }
  return /^\d{8,15}$/.test(d) ? d : ''
}
export const hasWhatsApp = () => !!whatsappNumber()

export function whatsappLink(message) {
  const text = encodeURIComponent(message)
  return hasWhatsApp()
    ? `https://wa.me/${whatsappNumber()}?text=${text}`
    : `https://wa.me/?text=${text}` // no number configured: user picks the contact
}

export const productMessage = (name) =>
  `Hello, I am interested in your ${name}. Please share the price, specifications, and availability.`

export const serviceMessage = ({ name = '[CUSTOMER NAME]', location = '[LOCATION]', service = '[SERVICE TYPE]' } = {}) =>
  `Hello, I would like to book a water purifier service. My name is ${name}, my location is ${location}, and the service required is ${service}. Please contact me with the details.`

export const telLink = () => `tel:${site.phone.replace(/[^\d+]/g, '')}`
