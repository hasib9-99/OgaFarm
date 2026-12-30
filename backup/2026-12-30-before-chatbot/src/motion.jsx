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

// Image uncovered from the bottom up.
export function GrowImage({ src, alt, className = '', imgClassName = '' }) {
  const [ref, seen] = useSeen(0.15)
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`grow-image ${seen ? 'is-seen' : ''} h-full w-full object-cover ${imgClassName}`} />
    </div>
  )
}
