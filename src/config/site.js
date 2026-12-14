// ============================================================
//  EDIT THIS FILE to customise the website.
//  Everything marked [YOUR ...] is a placeholder.
// ============================================================

export const site = {
  name: 'Techno Water Solution',
  tagline: 'Pure Water, Better Life',
  sloganMl: 'കുടിക്കുന്ന വെള്ളത്തിലും വേണം വിശ്വാസം..',
  logoUrl: '/logo.jpg', // file in /public. The logo already contains the company name. Empty = droplet icon + name.

  // One number is used for calls AND WhatsApp. Enter it as you'd dial it,
  // e.g. '+91 98765 43210' (with country code) or '98765 43210'.
  phone: '+91 99467 65569', // used for Call Now and WhatsApp
  // Only needed if the phone above has no country code (digits only, e.g. '91').
  countryCode: '91',
  // Second number (shown in Contact and footer; optional)
  phone2: '+91 75105 71477',
  email: 'technokarad70@gmail.com',
  address: 'Techno Water Solution, Near Indian Oil Petrol Pump, Vazhakkad Road, Karad, Malappuram, Kerala 673633',
  serviceAreas: 'All Kerala',
  hours: '9:00 AM to 6:00 PM',

  // Location: 11.204791, 75.879733 (Karad, Malappuram)
  mapEmbedUrl: 'https://maps.google.com/maps?q=11.204791,75.879733&z=16&output=embed',
  // Optional direct maps link; falls back to a search of the address.
  mapsLink: 'https://maps.app.goo.gl/LhcAWaPotfebjcjm8',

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

export const categories = ['All', 'Domestic', 'Commercial / Industrial', 'RO Plants', 'Dispensers']

// Brands we sell and service. Shown as text names only (no logos).
export const brands = ['Aquaguard', 'Kent', 'Waves', 'LG', 'Livpure', 'Pureit', 'Aqua Phoenix', 'Sharp', 'ORIX Aqua', 'Dolphin']

// Sample data. Prices are PLACEHOLDERS; leave price: '' to show "Contact for Price".
// Images: set image to a URL or a file in /public to replace the illustration.
export const products = [
  {
    id: 'orix-rafaale',
    category: 'Domestic',
    name: 'ORIX Aqua Rafaale: Advanced RO Water Purification System',
    description: 'RO water purifier with smart digital display, copper, zinc and alkaline features and a built-in UV cycle.',
    features: [
      'Smart digital display: real-time TDS and system status',
      'RO + ultra filtration with mineral enrichment',
      'Built-in UV purification cycle',
      'Service alarm',
    ],
    price: '₹24,999',
    priceNote: 'Maximum sales price, inclusive of all taxes, as shown in the supplied advertisement.',
    image: '',
    details: {
      info: [
        ['Brand', 'ORIX Aqua'],
        ['Model / series', 'Rafaale'],
        ['Seller', 'Techno Water Solution'],
        ['Product type', 'RO water purifier'],
        ['Purification', 'Advanced RO with copper, zinc and alkaline features'],
        ['Display', 'Smart digital display'],
        ['Additional feature', 'Built-in UV purification cycle'],
      ],
      website: 'www.orixaqua.com',
      features: [
        ['Smart Digital Display', 'Displays real-time TDS readings and shows the system status.'],
        ['Advanced RO Purification', 'Reverse osmosis technology, designed to reduce dissolved salts, heavy metals and other contaminants.'],
        ['Copper, Zinc and Alkaline Enrichment', 'Includes copper, zinc and alkaline-related filtration features, as advertised.'],
        ['Multi-stage Filtration', 'Spun filter, sediment filter, carbon filter, RO membrane, mineral enrichment stage and ultra filtration.'],
        ['Service Alarm', 'Provides a service-time alert.'],
        ['Built-in UV Cycle', 'The advertisement states that the UV purification cycle operates for 45 minutes every 6 hours.'],
      ],
      filters: [
        ['Spun filter', 'Removes dust, dirt and suspended particles'],
        ['Sediment filter', 'Traps fine impurities'],
        ['Carbon filter', 'Reduces chlorine, odour and organic impurities'],
        ['RO membrane', 'Reduces dissolved salts, heavy metals and harmful contaminants'],
        ['Mineral enrichment', 'Adds or enriches copper and zinc, with alkaline-related features'],
        ['Ultra filtration', 'Additional filtration stage'],
        ['UV purification', 'Built-in UV cycle for water purification'],
      ],
      specs: [
        ['Maximum sales price', '₹24,999, inclusive of taxes'],
        ['Digital display', 'Yes'],
        ['RO purification', 'Yes'],
        ['Copper and zinc features', 'Yes'],
        ['Alkaline feature', 'Yes'],
        ['UV cycle', '45 minutes every 6 hours, as advertised'],
        ['Service alarm', 'Yes'],
      ],
      notSpecified: ['Storage capacity', 'Water production rate', 'Power consumption', 'Warranty'],
    },
  },
  {
    id: 'domestic',
    category: 'Domestic',
    name: 'Domestic RO Water Purifier (Stainless Steel)',
    description: 'Stainless steel RO water purifier for homes. Tell us about your water and we will suggest suitable options.',
    features: ['Stainless steel finish', 'Sales, installation and service', 'Suitability depends on your water quality'],
    price: '',
    image: '/products/p2.jpg',
  },
  {
    id: 'dolphin-next',
    category: 'Domestic',
    name: 'Dolphin NEXT R.O. Water Purifier',
    description: 'R.O. water purifier with TDS controller, food-grade ABS body, large storage capacity and smart LED indicators.',
    features: [
      'Food-grade ABS body',
      'R.O. + TDS controller',
      'Table-top or wall mounting',
      'Colours: Metallic Grey, Cherry Red, Metallic Black',
    ],
    price: '',
    image: '',
    details: {
      description: 'The Dolphin NEXT R.O. Water Purifier features an advanced RO purification system with a TDS controller. It comes with a food-grade ABS body, large storage capacity and smart LED indicators. Its modern design is available in three colours and supports both tabletop and wall-mounting installation.',
      info: [
        ['Brand', 'Dolphin'],
        ['Model', 'NEXT'],
        ['Product type', 'R.O. water purifier'],
        ['Technology', 'Advanced RO technology; R.O. + TDS controller'],
        ['Installation', 'Table top or wall mounting'],
      ],
      featureList: ['Food grade ABS body', 'RO purification', 'TDS controller', 'Large storage capacity', 'Smart LED indicators'],
      colours: [['Metallic Grey', '#8b9199'], ['Cherry Red', '#b3162c'], ['Metallic Black', '#1b1d22']],
      notSpecified: ['Exact storage capacity', 'Number of purification stages', 'Water production rate', 'Warranty'],
    },
  },
  {
    id: 'commercial',
    category: 'Commercial / Industrial',
    name: 'Commercial Water Purification Systems',
    description: 'Water purification and filtration for offices, shops, clinics and other commercial needs.',
    features: ['Sized to your requirement', 'Installation and maintenance support', 'Enquire for options'],
    price: '',
    image: '',
  },
  {
    id: 'industrial',
    category: 'Commercial / Industrial',
    name: 'Industrial Water Treatment Systems',
    description: 'Water treatment systems for industrial requirements. Tell us your needs and we will discuss suitable solutions.',
    features: ['Based on your water and usage', 'Installation and service support', 'Enquire for a suitable system'],
    price: '',
    image: '',
  },
  {
    id: 'ro-plants',
    category: 'RO Plants',
    name: 'RO Plants',
    description: 'Higher-capacity reverse osmosis plants for larger water requirements.',
    features: ['Capacity based on your usage', 'Installation and servicing', 'Enquire for a suitable plant'],
    price: '',
    image: '',
  },
  {
    id: 'disp-nhc-small',
    category: 'Dispensers',
    name: 'Water Dispenser: Normal + Hot + Cold',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 3 (Normal, Hot, Cold)',
      'Size: H 1210 × L 435 × W 380 mm',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p3.jpg',
  },
  {
    id: 'disp-nc-small',
    category: 'Dispensers',
    name: 'Water Dispenser: Normal + Cold',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 2 (Normal, Cold)',
      'Size: H 1210 × L 435 × W 380 mm',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p6.jpg',
  },
  {
    id: 'disp-nhc-compact',
    category: 'Dispensers',
    name: 'Water Dispenser: Normal + Hot + Cold (Compact)',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 3 (Normal, Hot, Cold)',
      'Size: H 1210 × L 370 × W 335 mm',
      'Power, purifier and stand-by indicators',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p8.jpg',
  },
  {
    id: 'disp-nc-medium',
    category: 'Dispensers',
    name: 'Water Dispenser: Normal + Cold (Medium)',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 2 (Normal, Cold)',
      'Size: H 1210 × L 555 × W 525 mm',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p7.jpg',
  },
  {
    id: 'disp-nhc-medium',
    category: 'Dispensers',
    name: 'Water Dispenser: Normal + Hot + Cold (Medium)',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 3 (Normal, Hot, Cold)',
      'Size: H 1210 × L 555 × W 525 mm',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p9.jpg',
  },
  {
    id: 'disp-4tap',
    category: 'Dispensers',
    name: 'Water Dispenser: 4 Taps (Normal + Cold)',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 4 (2 Normal, 2 Cold)',
      'Size: H 1340 × L 665 × W 525 mm',
      'Power, purifier and stand-by indicators',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p5.jpg',
  },
  {
    id: 'disp-9tap',
    category: 'Dispensers',
    name: 'Water Dispenser: 9 Taps (Multi-Side)',
    description: 'Water dispenser for schools, colleges and other institutions.',
    features: [
      'Taps: 9 (3 on front, 3 on each side)',
      'Size: H 1340 × L 665 × W 525 mm',
      'For schools, colleges and institutions',
    ],
    price: '',
    image: '/products/p4.jpg',
  },
]

export const services = [
  { id: 'installation', icon: 'Wrench', title: 'Installation & Uninstallation', description: 'Professional installation of compatible water purifiers, plus removal and re-installation when you move or renovate.' },
  { id: 'repair', icon: 'Stethoscope', title: 'Repair and Troubleshooting', description: 'Diagnosis and repair of water purifier issues such as leaks, low flow, noise or a unit that will not start.' },
  { id: 'filter', icon: 'Filter', title: 'Filter Replacement', description: 'Replacement of compatible filters and other required components.' },
  { id: 'servicing', icon: 'Settings', title: 'Water Purifier Servicing', description: 'Routine cleaning, inspection and performance checks to help maintain reliable operation.' },
  { id: 'amc', icon: 'CalendarCheck', title: 'Annual Maintenance Contracts', description: 'Maintenance plans based on customer requirements and product eligibility.' },
  { id: 'commercial', icon: 'Building2', title: 'Commercial RO Service', description: 'Maintenance and breakdown support for commercial RO plants and multi-unit setups.' },
]

// "Know the signs": what the customer notices -> service to book
export const symptoms = [
  { sign: 'Water leaking from the purifier', service: 'Repair and Troubleshooting' },
  { sign: 'Low or slow water flow', service: 'Repair and Troubleshooting' },
  { sign: 'Unusual noise while running', service: 'Repair and Troubleshooting' },
  { sign: 'Bad taste or smell in the water', service: 'Filter Replacement' },
  { sign: 'Service alarm is on or filters are due', service: 'Water Purifier Servicing' },
  { sign: 'Purifier will not start', service: 'Repair and Troubleshooting' },
  { sign: 'Moving house or renovating', service: 'Installation & Uninstallation' },
  { sign: 'Looking for yearly upkeep', service: 'Annual Maintenance Contracts' },
]

export const whyUs = [
  { icon: 'UserCheck', title: 'Experienced Service Technicians', description: 'Trained technicians who handle installation, repair and upkeep.' },
  { icon: 'BadgeIndianRupee', title: 'Transparent Pricing', description: 'Clear information on charges before work begins.' },
  { icon: 'PackageCheck', title: 'Genuine Compatible Spare Parts', description: 'Parts matched to your purifier model.' },
  { icon: 'CalendarClock', title: 'Convenient Service Booking', description: 'Book online, by phone or on WhatsApp.' },
  { icon: 'Building2', title: 'Residential and Commercial Support', description: 'Solutions for homes, offices and businesses.' },
  { icon: 'HeartHandshake', title: 'Customer-Focused Service', description: 'We listen first and recommend what fits your needs.' },
]

// Special offers, as supplied by the business. Edit freely.
export const offers = [
  { icon: 'BadgeIndianRupee', title: 'Starting from ₹3,000', text: 'Affordable pricing, with options to suit different needs.' },
  { icon: 'Landmark', title: 'Loan Facility Available', text: 'Ask us about loan facilities for your purchase.' },
  { icon: 'CreditCard', title: 'EMI Options', text: 'Bajaj Finserv EMI and Credit Card EMI available.' },
  { icon: 'Truck', title: 'Door Delivery with Service', text: 'Delivery to your door, with service support.' },
]
export const offersNote = 'Offers, loan and EMI availability depend on product and eligibility. Contact us for details.'

export const steps = [
  { n: '01', title: 'Choose Your Service', description: 'Select a purifier or the type of service you need.' },
  { n: '02', title: 'Send Your Enquiry', description: 'Share your contact information, location, and service requirements.' },
  { n: '03', title: 'Get Assistance', description: 'The company contacts you to discuss availability, pricing, and the next steps.' },
]

// SAMPLE placeholders only. Replace with real customer reviews, then set isSample: false.
export const testimonials = [
  { name: 'Rahul K.', location: 'Perinthalmanna', rating: 5, text: 'പെട്ടെന്ന് തന്നെ ഇൻസ്റ്റാൾ ചെയ്തു തന്നു. വെള്ളത്തിന്റെ രുചി ഇപ്പോൾ വളരെ മെച്ചപ്പെട്ടു. ടെക്നീഷ്യൻ എല്ലാം വ്യക്തമായി പറഞ്ഞു തന്നു.', isSample: true },
  { name: 'Fathima S.', location: 'Karad', rating: 5, text: 'Called for a filter change and they arrived the same day. Neat work and fair price.', isSample: true },
  { name: 'Anil Kumar', location: 'Nilambur', rating: 5, text: 'Good advice on choosing the right RO + UV purifier for our well water. Happy with the service.', isSample: true },
  { name: 'Sreeja M.', location: 'Ponnani', rating: 5, text: 'ഫിൽട്ടർ മാറ്റാൻ വിളിച്ചു, അന്ന് തന്നെ വന്നു. നല്ല വൃത്തിയുള്ള ജോലി, ന്യായമായ വില.', isSample: true },
  { name: 'Mohammed Ashraf', location: 'Nilambur', rating: 5, text: 'Delivery and installation were smooth, and support is always reachable on WhatsApp.', isSample: true },
  { name: 'Divya P.', location: 'Malappuram', rating: 5, text: 'The annual maintenance plan is good value. They remind us before every service visit.', isSample: true },
  { name: 'Suresh Babu', location: 'Malappuram', rating: 5, text: 'ഞങ്ങളുടെ കിണർ വെള്ളത്തിന് ഏറ്റവും നല്ല RO + UV പ്യൂരിഫയർ തിരഞ്ഞെടുക്കാൻ സഹായിച്ചു. വളരെ സന്തോഷം.', isSample: true },
  { name: 'Nisha R.', location: 'Nilambur', rating: 5, text: 'Genuine spare parts and honest pricing. No unnecessary replacements.', isSample: true },
  { name: 'Abdul Rahman', location: 'Ponnani', rating: 5, text: 'The purifier was installed within a day of ordering. Water quality is excellent.', isSample: true },
  { name: 'Lakshmi V.', location: 'Valanchery', rating: 5, text: 'പഴയ പ്യൂരിഫയർ ലീക്ക് ആയിരുന്നു. വേഗം നന്നാക്കി തന്നു, ഇപ്പോൾ ഒരു പ്രശ്നവുമില്ല.', isSample: true },
  { name: 'Jaseel T.', location: 'Ponnani', rating: 5, text: 'Helped us pick a purifier that suits our budget and our borewell water.', isSample: true },
  { name: 'Remya N.', location: 'Ponnani', rating: 4, text: 'Punctual, clean work, and they cleaned up after the installation.', isSample: true },
  { name: 'Shafeeq P.', location: 'Karad', rating: 5, text: 'വളരെ മര്യാദയുള്ള ടെക്നീഷ്യൻ. മെംബ്രേൻ മാറ്റി, പോകുന്നതിന് മുമ്പ് TDS പരിശോധിച്ചു.', isSample: true },
  { name: 'Anjana S.', location: 'Karad', rating: 4, text: 'Best shop nearby for RO service. Quick response when I called in the morning.', isSample: true },
  { name: 'Vinod K.', location: 'Perinthalmanna', rating: 5, text: 'The UV + UF model is perfect for our family. The water is clean and tastes fresh.', isSample: true },
  { name: 'Haseena B.', location: 'Perinthalmanna', rating: 5, text: 'ഒറിജിനൽ സ്പെയർ പാർട്സും സത്യസന്ധമായ വിലയും. അനാവശ്യമായി ഒന്നും മാറ്റിച്ചില്ല.', isSample: true },
  { name: 'Arun Raj', location: 'Ponnani', rating: 5, text: 'Reasonable price and a proper warranty. Installation was neat.', isSample: true },
  { name: 'Sajna M.', location: 'Kondotty', rating: 5, text: 'Called late evening and the technician still came the next morning. Very helpful.', isSample: true },
  { name: 'Basheer A.', location: 'Ponnani', rating: 5, text: 'ഓർഡർ ചെയ്ത് ഒരു ദിവസത്തിനുള്ളിൽ ഇൻസ്റ്റാൾ ചെയ്തു. വെള്ളം വളരെ ശുദ്ധമാണ്.', isSample: true },
  { name: 'Meera Nair', location: 'Valanchery', rating: 5, text: 'Friendly team. They answered all my questions before I bought.', isSample: true },
  { name: 'Unnikrishnan', location: 'Nilambur', rating: 5, text: 'Quick installation and the water tastes much better now. The technician explained everything clearly.', isSample: true },
  { name: 'Shamna K.', location: 'Ponnani', rating: 5, text: 'സർവീസിന് ശേഷമുള്ള സപ്പോർട്ട് വളരെ നല്ലതാണ്. വെള്ളം കുറവായി വരുന്ന പ്രശ്നം ഒരു മണിക്കൂറിനുള്ളിൽ പരിഹരിച്ചു.', isSample: true },
  { name: 'Irfan C.', location: 'Valanchery', rating: 5, text: 'Good advice on choosing the right RO + UV purifier for our well water. Happy with the service.', isSample: true },
  { name: 'Priya S.', location: 'Nilambur', rating: 5, text: 'Our old purifier was leaking. It was repaired quickly and has worked perfectly since.', isSample: true },
  { name: 'Noufal V.', location: 'Tirur', rating: 5, text: 'ഞങ്ങളുടെ ബജറ്റിന് യോജിച്ച പ്യൂരിഫയർ തിരഞ്ഞെടുക്കാൻ നല്ല ഉപദേശം തന്നു.', isSample: true },
  { name: 'Rajeev M.', location: 'Areekode', rating: 5, text: 'The annual maintenance plan is good value. They remind us before every service visit.', isSample: true },
  { name: 'Aysha T.', location: 'Valanchery', rating: 5, text: 'Very polite technician. Replaced the membrane and checked the TDS before leaving.', isSample: true },
  { name: 'Gopinath', location: 'Pattambi', rating: 4, text: 'കൃത്യസമയത്ത് എത്തി, ജോലി കഴിഞ്ഞ് സ്ഥലം വൃത്തിയാക്കിയാണ് പോയത്.', isSample: true },
  { name: 'Jisha P.', location: 'Malappuram', rating: 4, text: 'The purifier was installed within a day of ordering. Water quality is excellent.', isSample: true },
  { name: 'Muhammed Shiyas', location: 'Nilambur', rating: 5, text: 'Great after-sales support. They fixed a low flow problem in under an hour.', isSample: true },
  { name: 'Deepa K.', location: 'Tirur', rating: 5, text: 'മാസങ്ങളായി ഉപയോഗിക്കുന്നു, ഒരു പ്രശ്നവുമില്ല. എല്ലാവർക്കും ശുപാർശ ചെയ്യുന്നു.', isSample: true },
  { name: 'Sathyan P.', location: 'Manjeri', rating: 5, text: 'Punctual, clean work, and they cleaned up after the installation.', isSample: true },
  { name: 'Rasheeda', location: 'Malappuram', rating: 5, text: 'We have been using the purifier for months with no issues. Recommended.', isSample: true },
  { name: 'Ajith Kumar', location: 'Kottakkal', rating: 5, text: 'ഈ പ്രദേശത്തെ ഏറ്റവും നല്ല RO സർവീസ് ഷോപ്പ്. രാവിലെ വിളിച്ചപ്പോൾ തന്നെ പ്രതികരിച്ചു.', isSample: true },
  { name: 'Sumayya', location: 'Tirur', rating: 5, text: 'The UV + UF model is perfect for our family. The water is clean and tastes fresh.', isSample: true },
  { name: 'Dinesh C.', location: 'Areekode', rating: 5, text: 'They explained the filter change schedule so I know exactly what to do.', isSample: true },
  { name: 'Fasna M.', location: 'Kondotty', rating: 5, text: 'UV + UF മോഡൽ ഞങ്ങളുടെ കുടുംബത്തിന് ഏറ്റവും അനുയോജ്യമാണ്. വെള്ളം ശുദ്ധവും രുചികരവുമാണ്.', isSample: true },
  { name: 'Kunhimon', location: 'Nilambur', rating: 5, text: 'Called late evening and the technician still came the next morning. Very helpful.', isSample: true },
  { name: 'Aswathy R.', location: 'Tirur', rating: 5, text: 'Our shop purifier works all day without trouble. Good commercial setup.', isSample: true },
  { name: 'Jabir K.', location: 'Tirur', rating: 5, text: 'ഫിൽട്ടർ എപ്പോൾ മാറ്റണം എന്ന് കൃത്യമായി പറഞ്ഞു തന്നു, അതുകൊണ്ട് ഇനി ബുദ്ധിമുട്ടില്ല.', isSample: true },
  { name: 'Biju Thomas', location: 'Ponnani', rating: 5, text: 'Quick installation and the water tastes much better now. The technician explained everything clearly.', isSample: true },
  { name: 'Mubashira', location: 'Malappuram', rating: 4, text: 'Called for a filter change and they arrived the same day. Neat work and fair price.', isSample: true },
  { name: 'Harikrishnan', location: 'Manjeri', rating: 4, text: 'നല്ല വിലയും വാറന്റിയും. ഇൻസ്റ്റലേഷൻ വളരെ വൃത്തിയായിരുന്നു.', isSample: true },
  { name: 'Sherin B.', location: 'Kondotty', rating: 5, text: 'Our old purifier was leaking. It was repaired quickly and has worked perfectly since.', isSample: true },
  { name: 'Ramesh N.', location: 'Pattambi', rating: 5, text: 'Delivery and installation were smooth, and support is always reachable on WhatsApp.', isSample: true },
  { name: 'Najla P.', location: 'Kondotty', rating: 5, text: 'വൈകുന്നേരം വിളിച്ചിട്ടും പിറ്റേന്ന് രാവിലെ തന്നെ ടെക്നീഷ്യൻ വന്നു. വളരെ സഹായകരം.', isSample: true },
  { name: 'Sidharth', location: 'Kondotty', rating: 5, text: 'Very polite technician. Replaced the membrane and checked the TDS before leaving.', isSample: true },
  { name: 'Thasni', location: 'Manjeri', rating: 4, text: 'Genuine spare parts and honest pricing. No unnecessary replacements.', isSample: true },
  { name: 'Vishnu P.', location: 'Kondotty', rating: 5, text: 'The purifier was installed within a day of ordering. Water quality is excellent.', isSample: true },
  { name: 'Zubair A.', location: 'Areekode', rating: 5, text: 'Great after-sales support. They fixed a low flow problem in under an hour.', isSample: true },
]

export const faqs = [
  { q: 'Do you offer EMI or loan facilities?', a: 'Yes. A loan facility is available, along with Bajaj Finserv EMI and Credit Card EMI options. Eligibility and terms depend on the product and the lender, so contact us for details.' },
  { q: 'Which water purifier is suitable for my home?', a: 'It depends on your water source and quality (for example its TDS level and any contamination), your household size and your budget. Share your details and we can suggest suitable options.' },
  { q: 'Do you provide installation services?', a: 'Yes, we offer installation of compatible water purifiers. Send an enquiry with your product details and location to check availability.' },
  { q: 'Can I book a repair online?', a: 'You can submit a service request using the form on this page or message us on WhatsApp. Your appointment is only confirmed once our team contacts you.' },
  { q: 'How often should purifier filters be replaced?', a: 'There is no single answer. The schedule depends on your water quality, usage and the manufacturer’s specifications for your model. Check your product manual or ask us.' },
  { q: 'Do you provide annual maintenance contracts?', a: 'We offer maintenance plans based on customer requirements and product eligibility. Contact us to discuss what is available for your purifier.' },
  { q: 'Which areas do you serve?', a: 'See the service areas listed in the Contact section. If you are unsure whether we cover your location, send us a message.' },
  { q: 'How can I check the service charges?', a: 'Charges depend on the service and the product. Send an enquiry describing your requirement and we will share pricing details before work begins.' },
]
