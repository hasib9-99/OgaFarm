// Shared motion helpers. Everything here respects "reduce motion".
import { useEffect, useRef, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

export function scrollToId(id) {
  const smooth = !window.matchMedia(query).matches
  document.getElementById(id)?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
}

// True once the element has entered the screen.
export function useSeen(threshold = 0.2) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect() }
    }, { threshold })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, seen]
}

// Headline whose words push up out of the ground, one after another.
export function SproutHeading({ as: Tag = 'h2', children, className = '' }) {
  const [ref, seen] = useSeen(0.3)
  return (
    <Tag ref={ref} className={`sprout ${seen ? 'is-seen' : ''} ${className}`}>
      {children.split(' ').map((w, i) => (
        <span key={i}><span className="sprout-clip"><span className="sprout-word" style={{ transitionDelay: `${i * 45}ms` }}>{w}</span></span>{' '}</span>
      ))}
    </Tag>
  )
}

// Image uncovered from the bottom up, once it has loaded. The OgaFarm emblem shows while it loads, or if it cannot load.
export function GrowImage({ src, alt, className = '', imgClassName = '' }) {
  const [ref, seen] = useSeen(0.15)
  const [loaded, setLoaded] = useState(false)
  const [tries, setTries] = useState(0)
  const retry = () => { if (tries < 2) setTimeout(() => setTries((n) => n + 1), 2000) }
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {!loaded && <img src="/brand/emblem.png" alt="" className="absolute left-1/2 top-1/2 h-28 w-auto -translate-x-1/2 -translate-y-1/2 opacity-60" />}
      <img key={tries} src={src} alt={alt} onLoad={() => setLoaded(true)} onError={retry} className={`grow-image ${seen && loaded ? 'is-seen' : ''} absolute inset-0 h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}
