import { useEffect, useRef } from 'react'
import { GrowImage, SproutHeading } from '../motion.jsx'

const statement = 'At OgaFarm, we are not just building technology. We are building solutions.'.split(' ')

// Words darken as the reader scrolls past them.
function Statement() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const words = [...el.querySelectorAll('[data-word]')]
    const on = () => {
      const b = el.getBoundingClientRect(), vh = window.innerHeight
      const p = (vh * 0.85 - b.top) / (vh * 0.5)
      words.forEach((w, i) => { w.style.opacity = Math.max(0.28, Math.min(1, p * words.length - i + 0.28)) })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="bg-maize py-20 text-forest-dark lg:py-32">
      <blockquote ref={ref} className="wrap font-display text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.98] tracking-[-0.045em]">
        {statement.map((w, i) => <span key={i} data-word>{w} </span>)}
      </blockquote>
    </div>
  )
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap grid gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-28">
        <div>
          <SproutHeading className="title text-forest-dark">Building the future of agriculture, together.</SproutHeading>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            <p className="text-xl font-medium text-ink">OgaFarm is an innovative agricultural technology platform developed under Chatpliance Inc., Canada, with a vision to transform how agricultural products, services, resources and professional opportunities are accessed across Nigeria and, ultimately, Africa.</p>
            <p>Agriculture is fundamental to economic development, food security, employment and sustainable livelihoods. However, limited market access, post-harvest losses, rising production costs, fragmented supply chains and transportation challenges continue to affect agricultural businesses and communities.</p>
            <p>OgaFarm is designed to bridge these gaps by bringing together farmers and agro-farmers, business buyers, individual and group buyers, diaspora buyers, farm suppliers, local transporters, logistics and shipping companies, farm workers, agricultural consultants and professionals, local markets and strategic business partners.</p>
            <p>Our approach combines digital innovation, artificial intelligence, commercial connectivity and strategic collaboration to create a more accessible, transparent and efficient agricultural ecosystem. Our purpose extends beyond buying and selling agricultural products. We aim to create opportunities, strengthen commercial relationships, improve market accessibility, facilitate employment and empower agricultural communities.</p>
          </div>
        </div>
        <figure className="flex flex-col">
          <GrowImage src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&crop=focalpoint&fp-x=0.47&fp-y=0.7&fp-z=1.5&w=1100&h=1500&q=80" alt="Two people shaking hands in a wheat field" className="min-h-[380px] flex-1 rounded-t-[10rem] md:min-h-[640px] lg:min-h-[380px] bg-[#d5e8c0]" imgClassName="object-top mix-blend-multiply" />
          <figcaption className="bg-forest px-7 py-6 text-xl font-semibold leading-snug text-white">Our purpose: create opportunities, strengthen relationships, and empower communities.</figcaption>
        </figure>
      </div>
      <Statement />
    </section>
  )
}
