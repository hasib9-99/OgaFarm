import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { SproutHeading } from '../motion.jsx'
import { consultantAreas } from '../data.js'

export default function Consultants({ getApp }) {
  const rail = useRef(null)
  const [edge, setEdge] = useState('start')
  const slide = (d) => rail.current.scrollBy({ left: d * Math.min(rail.current.clientWidth * 0.8, 720), behavior: 'smooth' })
  const onScroll = () => {
    const el = rail.current
    setEdge(el.scrollLeft < 10 ? 'start' : el.scrollLeft + el.clientWidth > el.scrollWidth - 10 ? 'end' : 'middle')
  }
  const arrow = 'inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest-dark text-white transition-colors hover:bg-forest-light disabled:cursor-default disabled:bg-line disabled:text-muted'

  return (
    <section id="consultants" className="overflow-hidden bg-mist py-20 lg:py-28">
      <div className="wrap">
        <SproutHeading className="title max-w-5xl text-forest-dark">Connecting agricultural expertise with real business needs.</SproutHeading>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">Successful agriculture requires more than access to land, equipment and markets. It also requires knowledge, professional expertise, effective planning and informed decision-making. OgaFarm is designed to connect farmers, agricultural businesses, entrepreneurs and prospective agricultural investors with independent consultants and qualified professionals.</p>
        <div className="mt-10 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Areas of expertise</h3>
          <div className="flex gap-2">
            <button type="button" onClick={() => slide(-1)} disabled={edge === 'start'} aria-label="Show earlier areas" className={arrow}><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => slide(1)} disabled={edge === 'end'} aria-label="Show more areas" className={arrow}><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>

      <ul ref={rail} onScroll={onScroll} tabIndex={0} aria-label="Consultancy areas" className="no-bar mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-1 xl:scroll-px-[max(2rem,calc((100vw-82rem)/2+2rem))] xl:px-[max(2rem,calc((100vw-82rem)/2+2rem))]">
        {consultantAreas.map((c) => {
          const Icon = c.icon
          return (
            <li key={c.title} className="group flex min-h-80 w-[min(80vw,21rem)] shrink-0 snap-start flex-col rounded-3xl bg-white p-7 transition-colors duration-500 hover:bg-forest hover:text-white">
              <Icon className="h-11 w-11 text-leaf transition-colors duration-500 group-hover:text-maize" strokeWidth={1.5} />
              <h4 className="mt-auto pt-10 font-display text-2xl font-bold leading-[1.1] tracking-tight">{c.title}</h4>
              <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/90">{c.text}</p>
            </li>
          )
        })}
      </ul>

      <div className="wrap mt-12 grid gap-10 md:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">For Agricultural Consultants</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">Showcase professional profiles, qualifications, expertise and services; connect with potential clients, receive enquiries, establish business relationships and expand professional visibility.</p>
          <button type="button" onClick={() => getApp('Create your consultant profile, show your services and receive enquiries in the OgaFarm app.', 'Consultant')} className="btn btn-dark mt-6">Join as a Consultant</button>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight">For Farmers and Agricultural Businesses</h3>
          <p className="mt-3 text-lg leading-relaxed text-muted">Discover relevant expertise and connect with specialists who can support agricultural planning, operational improvement and business development.</p>
        </div>
      </div>
    </section>
  )
}
