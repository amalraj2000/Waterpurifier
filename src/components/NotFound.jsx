import { Home, MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import { btn } from './styles'
import { whatsappLink } from '../lib/whatsapp'
import { Bubbles, Wave } from './ui'

function Purifier404() {
  return (
    <svg viewBox="0 0 320 380" className="animate-float mx-auto w-64 drop-shadow-2xl sm:w-80" role="img" aria-label="A water purifier whose display shows 404">
      <defs>
        <linearGradient id="nfBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#d9f5fd" /></linearGradient>
        <linearGradient id="nfWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#67dcf7" /><stop offset="1" stopColor="#0aa5d6" /></linearGradient>
        <clipPath id="nfTank"><rect x="190" y="70" width="64" height="120" rx="12" /></clipPath>
      </defs>
      {/* body */}
      <rect x="50" y="20" width="220" height="290" rx="32" fill="url(#nfBody)" stroke="#67dcf7" strokeWidth="4" />
      {/* display with 404 */}
      <rect x="72" y="44" width="106" height="146" rx="16" fill="#04132b" />
      <text x="125" y="108" textAnchor="middle" fontSize="48" fontWeight="800" fill="#22c3ee" fontFamily="Outfit, sans-serif" className="glow-text">404</text>
      <text x="125" y="134" textAnchor="middle" fontSize="11" fontWeight="600" fill="#67dcf7" fontFamily="Outfit, sans-serif">PAGE NOT FOUND</text>
      <rect x="92" y="150" width="66" height="8" rx="4" fill="#0b2a57" /><rect x="92" y="150" width="30" height="8" rx="4" fill="#22c3ee" className="nf-load" />
      <circle cx="92" cy="172" r="4" fill="#ef4444" className="animate-blink" /><circle cx="108" cy="172" r="4" fill="#22c3ee" />
      {/* water tank with sloshing level */}
      <rect x="190" y="70" width="64" height="120" rx="12" fill="#04132b" opacity=".08" stroke="#0b2a57" strokeWidth="3" />
      <g clipPath="url(#nfTank)"><g className="water-slosh">
        <path d="M180 100 q16 -10 32 0 t32 0 t32 0 t32 0 V200 H180Z" fill="url(#nfWater)" />
        <path d="M180 108 q16 9 32 0 t32 0 t32 0 t32 0 V200 H180Z" fill="#fff" opacity=".25" />
      </g></g>
      {/* filter cartridges: the third one is "missing" */}
      {[0, 1].map((i) => <rect key={i} x={78 + i * 42} y="212" width="30" height="72" rx="10" fill="url(#nfWater)" stroke="#0b2a57" strokeWidth="3" />)}
      <rect x="162" y="212" width="30" height="72" rx="10" fill="none" stroke="#0b2a57" strokeWidth="3" strokeDasharray="6 6" opacity=".5" />
      <text x="177" y="254" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0b2a57" opacity=".6" fontFamily="Outfit, sans-serif">?</text>
      {/* tap + drip */}
      <rect x="214" y="226" width="14" height="30" rx="4" fill="#0b2a57" /><rect x="206" y="250" width="30" height="12" rx="5" fill="#0b2a57" />
      <path d="M221 282c0 0-8 10-8 16a8 8 0 0016 0c0-6-8-16-8-16z" fill="#22c3ee" className="animate-drip" />
      {/* base + puddle ripples */}
      <rect x="40" y="310" width="240" height="14" rx="7" fill="#0b2a57" />
      <ellipse cx="221" cy="350" rx="14" ry="4" fill="none" stroke="#22c3ee" strokeWidth="2" className="nf-ripple" />
      <ellipse cx="221" cy="350" rx="14" ry="4" fill="none" stroke="#67dcf7" strokeWidth="2" className="nf-ripple" style={{ animationDelay: '-1.1s' }} />
    </svg>
  )
}

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 px-4 pb-24 pt-12 text-center text-white">
      <Bubbles count={18} dark />
      <div className="relative">
        <Purifier404 />
        <p className="mt-2 inline-block rounded-full bg-aqua-500/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-aqua-300">Error 404 · Page filtered out</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">This page didn't make it through the filter.</h1>
        <p className="mx-auto mt-3 max-w-md text-aqua-100/90">
          The page you're looking for doesn't exist or has moved. Let's get you back to pure, clean water.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={import.meta.env.BASE_URL} className={`${btn.base} ${btn.primary}`}><Home size={18} aria-hidden="true" /> Back to Home</a>
          <a href={whatsappLink(`Hello ${site.name}, I could not find a page on your website.`)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.whatsapp}`}>
            <MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
        </div>
      </div>
      <Wave fill="#0aa5d6" className="absolute inset-x-0 bottom-0 opacity-40" />
      <Wave fill="#22c3ee" className="absolute inset-x-0 -bottom-3 opacity-30" />
    </main>
  )
}
