// Hero scene: a real maize field under a drawn sun, with a delivery van on the farm road.
// stage 0..5 raises the sun and warms the light. `driving` sends the van across straight away.
// The scene shifts slightly with the pointer to give depth.
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../motion.jsx'

const FIELD = 'https://images.unsplash.com/photo-1655131468751-c4210f1c4c5e?auto=format&fit=crop&w=2000&h=1333&q=80'

function Van() {
  return (
    <svg viewBox="0 0 150 72" className="block w-24 lg:w-36" aria-hidden="true">
      <defs>
        <linearGradient id="van-box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#eef1ea" /><stop offset="1" stopColor="#c9d1c5" /></linearGradient>
        <linearGradient id="van-cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a8450" /><stop offset="1" stopColor="#0e3a22" /></linearGradient>
        <linearGradient id="van-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff1f6" /><stop offset="1" stopColor="#6d93a0" /></linearGradient>
      </defs>
      <ellipse cx="75" cy="67" rx="70" ry="4" fill="#12240f" opacity="0.4" />
      <rect x="4" y="8" width="92" height="49" rx="3" fill="url(#van-box)" />
      <path d="M98 20h22c5 0 8 2 11 7l8 14c4 1 7 3 7 8v8H98z" fill="url(#van-cab)" />
      <path d="M106 25h13c4 0 6 1 8 5l6 11h-27z" fill="url(#van-glass)" />
      <rect x="4" y="55" width="142" height="5" rx="2" fill="#26332b" />
      <rect x="141" y="45" width="5" height="6" rx="2" fill="#ffe7a0" />
      <image href="/brand/emblem.png" x="8" y="17" width="33" height="29" />
      <image href="/brand/wordmark.png" x="43" y="26" width="50" height="12" />
      {[27, 118].map((x) => (
        <g key={x} className="van-wheel" style={{ transformOrigin: `${x}px 59px` }}>
          <circle cx={x} cy="59" r="10" fill="#151a17" /><circle cx={x} cy="59" r="5" fill="#c4cbc5" />
          <path d={`M${x - 4} 59h8M${x} 55v8`} stroke="#5d665f" strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  )
}

// Tarred farm road with earth shoulders. The turbulence roughens the edges and adds grit so it sits in the photo.
function Road() {
  return (
    <svg className="field-road" viewBox="0 0 1600 46" preserveAspectRatio="none">
      <defs>
        <linearGradient id="road-tar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b8d88" /><stop offset="1" stopColor="#63665f" /></linearGradient>
        <linearGradient id="road-earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a98a5f" /><stop offset="1" stopColor="#7d5c39" /></linearGradient>
        <filter id="road-rough" x="0" y="-20%" width="100%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.09 0.2" numOctaves="3" seed="4" /><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G" /></filter>
        <filter id="road-grit" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="9" /><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 1.6 -0.75" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      </defs>
      <rect x="-20" y="3" width="1640" height="40" fill="url(#road-earth)" filter="url(#road-rough)" />
      <rect x="-20" y="8" width="1640" height="29" fill="url(#road-tar)" />
      <path d="M0 20.5H1600" stroke="#f4f1e4" strokeWidth="1.6" strokeDasharray="34 26" opacity="0.85" />
      <rect y="4" width="1600" height="38" filter="url(#road-grit)" opacity="0.55" />
    </svg>
  )
}

export default function FieldScene({ stage, driving }) {
  const root = useRef(null)
  const van = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const el = van.current
    const run = el.animate(
      [{ transform: 'translateX(-12vw)' }, { transform: 'translateX(105vw)' }],
      { duration: driving ? 11000 : 24000, iterations: Infinity, delay: driving ? 0 : 1500, fill: 'backwards' },
    )
    // Do not animate while the hero is off screen.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? run.play() : run.pause()))
    io.observe(root.current)
    return () => { run.cancel(); io.disconnect() }
  }, [driving, reduced])

  useEffect(() => {
    if (reduced) return
    const el = root.current, host = el.parentElement
    const move = (e) => el.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3))
    host.addEventListener('pointermove', move)
    return () => host.removeEventListener('pointermove', move)
  }, [reduced])

  return (
    <div ref={root} aria-hidden="true" className="field-scene pointer-events-none absolute inset-0 overflow-hidden" style={{ '--stage': stage / 5 }}>
      <div className="field-ground">
        <img src={FIELD} alt="" fetchPriority="high" className="field-photo" />
        <div className="field-light" />
        <Road />
        <div className="field-sky"><div className="field-sun" /></div>
        <div ref={van} className="field-van"><Van /></div>
      </div>
    </div>
  )
}
