import { MessageCircle, Phone, CalendarCheck } from 'lucide-react'
import { whatsappLink, telLink } from '../lib/whatsapp'

export default function MobileBar() {
  const item = 'flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-semibold'
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-[55] flex border-t border-navy-900/10 bg-white shadow-[0_-6px_20px_rgba(7,29,63,.12)] lg:hidden">
      <a href={telLink()} className={`${item} text-navy-900`}><Phone size={20} aria-hidden="true" />Call now</a>
      <a href={whatsappLink('Hello, I would like to enquire about your water purifiers and services.')} target="_blank" rel="noopener noreferrer" className={`${item} text-[#128c4a]`}><MessageCircle size={20} aria-hidden="true" />WhatsApp</a>
      <a href="#booking" className={`${item} bg-aqua-500 text-white`}><CalendarCheck size={20} aria-hidden="true" />Book a Service</a>
    </nav>
  )
}
