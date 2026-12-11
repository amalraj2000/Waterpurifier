// ============================================================
//  EDIT THIS FILE to customise the website.
//  Everything marked [YOUR ...] is a placeholder.
// ============================================================

export const site = {
  name: '[YOUR COMPANY NAME]',
  tagline: 'Pure Water. Healthy Living.',
  logoUrl: '', // e.g. '/logo.png' (place file in /public). Empty = droplet icon.

  // One number is used for calls AND WhatsApp. Enter it as you'd dial it,
  // e.g. '+91 98765 43210' (with country code) or '98765 43210'.
  phone: '[YOUR PHONE NUMBER]',
  // Only needed if the phone above has no country code (digits only, e.g. '91').
  countryCode: '',
  email: '[YOUR EMAIL ADDRESS]',
  address: '[YOUR BUSINESS ADDRESS]',
  serviceAreas: '[YOUR SERVICE LOCATIONS]',
  hours: '[YOUR BUSINESS HOURS]',

  // Paste a Google Maps *embed* URL here once the real location is known.
  mapEmbedUrl: '',
  // Optional direct maps link; falls back to a search of the address.
  mapsLink: '',

  social: {
    instagram: '', // e.g. 'https://instagram.com/yourpage'
    facebook: '',
  },
  privacyUrl: '',
  termsUrl: '',

  // Optional form backend (Formspree, Getform, Web3Forms, your own API...).
  // POST endpoint receiving JSON. Leave empty to use the WhatsApp fallback.
  formEndpoint: '',
}

export const categories = [
  'All',
  'RO',
  'UV',
  'UF',
  'RO + UV',
  'Commercial',
  'Accessories',
]

// Sample data. Prices are PLACEHOLDERS; set price: '' to show "Contact for Price".
// Images: set image to a URL or a file in /public to replace the illustration.
export const products = [
  {
    id: 'ro',
    category: 'RO',
    name: 'RO Water Purifiers',
    description: 'Reverse osmosis purifiers for homes with high-TDS water.',
    features: ['Multi-stage purification', 'Suited to high-TDS water', 'Wall-mount / counter-top options'],
    price: '₹ 00,000 (sample price)',
    image: '',
  },
  {
    id: 'uv',
    category: 'UV',
    name: 'UV Water Purifiers',
    description: 'Ultraviolet purifiers for microbiologically-contaminated, low-TDS water.',
    features: ['UV disinfection stage', 'Chemical-free treatment', 'Compact designs'],
    price: '',
    image: '',
  },
  {
    id: 'uf',
    category: 'UF',
    name: 'UF Water Purifiers',
    description: 'Ultrafiltration purifiers that work without electricity in many models.',
    features: ['Membrane filtration', 'Low maintenance', 'Gravity-based options'],
    price: '₹ 00,000 (sample price)',
    image: '',
  },
  {
    id: 'rouv',
    category: 'RO + UV',
    name: 'RO + UV Combination Purifiers',
    description: 'Combined RO and UV stages for varied water sources.',
    features: ['RO + UV stages', 'Versatile across water sources', 'Multiple capacities'],
    price: '',
    image: '',
  },
  {
    id: 'commercial',
    category: 'Commercial',
    name: 'Commercial Water Purification Systems',
    description: 'Higher-capacity systems for offices, shops, clinics and institutions.',
    features: ['Higher-capacity options', 'Sized to your requirement', 'Site assessment available'],
    price: '',
    image: '',
  },
  {
    id: 'accessories',
    category: 'Accessories',
    name: 'Accessories & Replacement Filters',
    description: 'Compatible filters, membranes, pumps and other spare parts.',
    features: ['Compatible spare parts', 'Filters & membranes', 'Share your model for matching'],
    price: '₹ 000 onwards (sample price)',
    image: '',
  },
]

export const services = [
  { id: 'installation', icon: 'Wrench', title: 'Installation', description: 'Professional installation of compatible water purifiers.' },
  { id: 'repair', icon: 'Stethoscope', title: 'Repair and Troubleshooting', description: 'Diagnosis and repair of water purifier issues.' },
  { id: 'filter', icon: 'Filter', title: 'Filter Replacement', description: 'Replacement of compatible filters and other required components.' },
  { id: 'maintenance', icon: 'ClipboardCheck', title: 'Regular Maintenance', description: 'Routine inspection, cleaning, and performance checks.' },
  { id: 'amc', icon: 'CalendarCheck', title: 'Annual Maintenance Contracts', description: 'Maintenance plans based on customer requirements and product eligibility.' },
  { id: 'servicing', icon: 'Settings', title: 'Water Purifier Servicing', description: 'General servicing to help maintain reliable purifier operation.' },
]

export const whyUs = [
  { icon: 'UserCheck', title: 'Experienced Service Technicians', description: 'Trained technicians who handle installation, repair and upkeep.' },
  { icon: 'BadgeIndianRupee', title: 'Transparent Pricing', description: 'Clear information on charges before work begins.' },
  { icon: 'PackageCheck', title: 'Genuine Compatible Spare Parts', description: 'Parts matched to your purifier model.' },
  { icon: 'CalendarClock', title: 'Convenient Service Booking', description: 'Book online, by phone or on WhatsApp.' },
  { icon: 'Building2', title: 'Residential and Commercial Support', description: 'Solutions for homes, offices and businesses.' },
  { icon: 'HeartHandshake', title: 'Customer-Focused Service', description: 'We listen first and recommend what fits your needs.' },
]

export const steps = [
  { n: '01', title: 'Choose Your Service', description: 'Select a purifier or the type of service you need.' },
  { n: '02', title: 'Send Your Enquiry', description: 'Share your contact information, location, and service requirements.' },
  { n: '03', title: 'Get Assistance', description: 'The company contacts you to discuss availability, pricing, and the next steps.' },
]

// SAMPLE placeholders only. Replace with real customer reviews, then set isSample: false.
export const testimonials = [
  { name: 'Sample Customer 1', location: '[Location]', rating: 5, text: 'Sample placeholder text. Replace this with a real customer review.', isSample: true },
  { name: 'Sample Customer 2', location: '[Location]', rating: 4, text: 'Sample placeholder text. Replace this with a real customer review.', isSample: true },
  { name: 'Sample Customer 3', location: '[Location]', rating: 5, text: 'Sample placeholder text. Replace this with a real customer review.', isSample: true },
]

export const faqs = [
  { q: 'Which water purifier is suitable for my home?', a: 'It depends on your water source and quality (for example its TDS level and any contamination), your household size and your budget. Share your details and we can suggest suitable options.' },
  { q: 'Do you provide installation services?', a: 'Yes, we offer installation of compatible water purifiers. Send an enquiry with your product details and location to check availability.' },
  { q: 'Can I book a repair online?', a: 'You can submit a service request using the form on this page or message us on WhatsApp. Your appointment is only confirmed once our team contacts you.' },
  { q: 'How often should purifier filters be replaced?', a: 'There is no single answer. The schedule depends on your water quality, usage and the manufacturer’s specifications for your model. Check your product manual or ask us.' },
  { q: 'Do you provide annual maintenance contracts?', a: 'We offer maintenance plans based on customer requirements and product eligibility. Contact us to discuss what is available for your purifier.' },
  { q: 'Which areas do you serve?', a: 'See the service areas listed in the Contact section. If you are unsure whether we cover your location, send us a message.' },
  { q: 'How can I check the service charges?', a: 'Charges depend on the service and the product. Send an enquiry describing your requirement and we will share pricing details before work begins.' },
]
