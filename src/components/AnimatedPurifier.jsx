import { useEffect, useRef } from 'react'

// Animated water purifier: dirty water flows in, passes four filter stages (the TDS reading drops),
// and clean water drips into a glass that fills up. Pure SVG + CSS, no images.
const STAGES = [['Sediment', '#b08a5b'], ['Carbon', '#3b4a5a'], ['RO', '#0aa5d6'], ['UV', '#8b5cf6']]
const FLOW = 'M16 254 H274'
const BUBBLES = [[150, 0], [178, 1.1], [205, 0.5], [232, 1.8], [254, 2.4]]
const STARS = [[272, 392, 0], [150, 410, 1.2], [300, 150, 0.6], [84, 120, 1.8]]

export default function AnimatedPurifier({ className = '' }) {
  const svg = useRef(null)
  useEffect(() => {
    // Respect "reduce motion": freeze the SVG (SMIL) animations; CSS ones are stopped in index.css.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svg.current?.pauseAnimations?.()
  }, [])
  return (
    <svg ref={svg} viewBox="0 0 400 450" className={`ap ${className}`} role="img" aria-label="Animated illustration of a water purifier filtering dirty water into a glass of clean water">
      <defs>
        <linearGradient id="ap-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d9f5fd" /></linearGradient>
        <linearGradient id="ap-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#67dcf7" /><stop offset="1" stopColor="#0aa5d6" /></linearGradient>
        <radialGradient id="ap-bg" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#67dcf7" stopOpacity=".35" /><stop offset="1" stopColor="#67dcf7" stopOpacity="0" /></radialGradient>
        <clipPath id="ap-tank"><rect x="134" y="98" width="132" height="96" rx="12" /></clipPath>
        <clipPath id="ap-glass"><path d="M166 372 H234 L226 428 Q200 436 174 428 Z" /></clipPath>
      </defs>

      {/* soft glow + pulsing rings */}
      <circle cx="200" cy="215" r="190" fill="url(#ap-bg)" />
      {[0, 1.3, 2.6].map((d) => <circle key={d} className="ap-ring" style={{ animationDelay: `${d}s` }} cx="200" cy="215" r="160" fill="none" stroke="#22c3ee" strokeWidth="2" />)}

      {/* inlet pipe (dirty water comes in from the left) */}
      <path d="M16 254 H114" stroke="#0b2a57" strokeWidth="12" strokeLinecap="round" />
      <path d="M16 254 H114" stroke="#e6f7fd" strokeWidth="7" strokeLinecap="round" />

      {/* body */}
      <rect x="110" y="14" width="180" height="312" rx="32" fill="url(#ap-body)" stroke="#0b2a57" strokeWidth="3.5" />

      {/* TDS display */}
      <rect x="130" y="34" width="140" height="48" rx="12" fill="#071d3f" />
      <text x="146" y="63" fontSize="12" fontWeight="700" fill="#67dcf7" letterSpacing="1">TDS</text>
      <text className="ap-tds-a" x="256" y="67" textAnchor="end" fontSize="26" fontWeight="800" fill="#ff9d6b">480</text>
      <text className="ap-tds-b" x="256" y="67" textAnchor="end" fontSize="26" fontWeight="800" fill="#5df0b4">18</text>

      {/* water tank window */}
      <rect x="130" y="94" width="140" height="104" rx="16" fill="#071d3f" />
      <g clipPath="url(#ap-tank)">
        <rect x="134" y="130" width="132" height="70" fill="url(#ap-water)" />
        <g className="ap-wave"><path d="M120 130 q13 -9 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V204 H120Z" fill="url(#ap-water)" /></g>
        <g className="ap-wave ap-wave2"><path d="M120 138 q13 8 26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 t26 0 V204 H120Z" fill="#fff" opacity=".22" /></g>
        {BUBBLES.map(([x, d]) => <circle key={x} className="ap-bubble" style={{ '--d': `${d}s` }} cx={x} cy="188" r="3.2" fill="#fff" opacity=".8" />)}
      </g>
      <rect x="134" y="98" width="132" height="96" rx="12" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />

      {/* filter stages */}
      {STAGES.map(([name, col], i) => {
        const x = 130 + i * 38
        return (
          <g key={name}>
            {name === 'UV' && <ellipse className="ap-uv" cx={x + 13} cy="254" rx="24" ry="52" fill="#a78bfa" opacity=".4" />}
            <rect x={x} y="212" width="26" height="84" rx="9" fill={col} stroke="#0b2a57" strokeWidth="2" />
            <rect x={x + 4} y="222" width="5" height="64" rx="2.5" fill="#fff" opacity=".28" />
            <rect x={x} y="212" width="26" height="12" rx="6" fill="#0b2a57" />
            <rect className="ap-lamp" style={{ '--d': `${i * 0.9}s` }} x={x} y="212" width="26" height="84" rx="9" fill="#fff" />
            <text x={x + 13} y="313" textAnchor="middle" fontSize="8" fontWeight="700" fill="#123a73">{name}</text>
          </g>
        )
      })}

      {/* water particles: brown (dirty) at the inlet, clear after the filters */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} r="5" fill="#7a4f2a" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2">
          <animateMotion dur="5.4s" begin={`${-i * 0.9}s`} repeatCount="indefinite" path={FLOW} />
          <animate attributeName="fill" dur="5.4s" begin={`${-i * 0.9}s`} repeatCount="indefinite" values="#7a4f2a;#7a4f2a;#a89b73;#7fb6c9;#bfeefb;#ffffff" keyTimes="0;0.43;0.56;0.7;0.85;1" />
          <animate attributeName="opacity" dur="5.4s" begin={`${-i * 0.9}s`} repeatCount="indefinite" values="0;1;1;1;1;0" keyTimes="0;0.06;0.5;0.9;0.97;1" />
        </circle>
      ))}

      {/* tap + drops */}
      <rect x="186" y="324" width="28" height="18" rx="6" fill="#0b2a57" />
      <rect x="196" y="340" width="8" height="10" rx="3" fill="#0b2a57" />
      {[0, 0.6].map((d) => <path key={d} className="ap-drop" style={{ animationDelay: `${d}s` }} d="M200 352 c0 0 -5 7 -5 10 a5 5 0 0010 0 c0 -3 -5 -10 -5 -10z" fill="#22c3ee" />)}

      {/* glass that fills with clean water */}
      <g clipPath="url(#ap-glass)">
        <rect className="ap-fill" x="160" y="372" width="80" height="66" fill="url(#ap-water)" />
      </g>
      <path d="M166 372 H234 L226 428 Q200 436 174 428 Z" fill="#fff" fillOpacity=".18" stroke="#0b2a57" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M176 380 L180 418" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".65" />
      <ellipse cx="200" cy="442" rx="54" ry="4" fill="#0b2a57" opacity=".14" />

      {/* sparkles */}
      {STARS.map(([x, y, d]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><path className="ap-star" style={{ animationDelay: `${d}s` }} d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5Z" fill="#22c3ee" /></g>
      ))}
    </svg>
  )
}
