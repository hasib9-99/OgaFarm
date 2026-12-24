import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import MarketMap from '../components/MarketMap.jsx'
import SocialTiles from '../components/SocialTiles.jsx'
import { SproutHeading, scrollToId } from '../motion.jsx'
import { moreSolutions, solutions } from '../data.js'

const tones = ['bg-forest text-white', 'bg-lime text-forest-dark', 'bg-maize text-forest-dark', 'bg-clay text-white']

// A solution shows either a photo or one of the drawn pictures.
function Picture({ solution, className = '' }) {
  if (solution.visual === 'map') return <div className={`absolute inset-0 ${className}`}><MarketMap /></div>
  if (solution.visual === 'social') return <div className={`absolute inset-0 ${className}`}><SocialTiles /></div>
  return <img src={solution.image} alt={solution.alt || solution.audience} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
}

export default function Solutions({ active, setActive }) {
  const tabs = useRef([])
  const list = useRef(null)
  const [previous, setPrevious] = useState(active)
  const current = solutions[active]

  // Keep the last picture underneath while the new one wipes over it.
  useEffect(() => { const t = setTimeout(() => setPrevious(active), 750); return () => clearTimeout(t) }, [active])
  // On phones, keep the chosen tab in view without moving the page.
  useEffect(() => {
    const tab = tabs.current[active], box = list.current
    if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: tab.offsetLeft - 20, behavior: 'smooth' })
  }, [active])

  const step = (d) => setActive((active + d + solutions.length) % solutions.length)
  const onKey = (e) => {
    const n = solutions.length
    const next = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = (next + n) % n
    setActive(i)
    tabs.current[i].focus({ preventScroll: true })
  }

  return (
    <section id="solutions" className="py-20 lg:py-28">
      <div className="wrap">
        <SproutHeading className="title max-w-5xl text-forest-dark">One Platform. Multiple Solutions. Greater Opportunities.</SproutHeading>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">OgaFarm brings every part of the agricultural ecosystem together, so people can produce, sell, buy, deliver, save and grow in one connected place.</p>

        <div className="mt-10 grid gap-5 lg:grid-cols-[22rem_1fr] lg:gap-8">
          <div ref={list} role="tablist" aria-label="Solutions" onKeyDown={onKey} className="no-bar relative -mx-5 flex gap-2 overflow-x-auto px-5 py-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {solutions.map((s, i) => {
              const on = i === active
              const Icon = s.icon
              return (
                <button key={s.audience} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`solution-tab-${i}`} aria-selected={on} aria-controls="solution-panel" tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)} onPointerEnter={() => { if (s.image) new Image().src = s.image }}
                  className={`flex min-h-13 shrink-0 items-center gap-3 rounded-full px-5 py-2.5 text-left font-semibold leading-tight transition-colors duration-300 lg:flex-1 ${on ? 'bg-forest-dark text-white' : 'bg-mist text-ink hover:bg-lime/60 lg:bg-transparent'}`}>
                  <Icon className={`h-5 w-5 shrink-0 ${on ? 'text-maize' : 'text-leaf'}`} /> <span className="max-lg:whitespace-nowrap">{s.audience}</span>
                </button>
              )
            })}
          </div>

          <div role="tabpanel" id="solution-panel" aria-labelledby={`solution-tab-${active}`} className="flex flex-col overflow-hidden rounded-3xl bg-forest-dark text-white">
            <div className="relative h-72 overflow-hidden sm:h-96">
              {previous !== active && <div inert className="absolute inset-0"><Picture solution={solutions[previous]} /></div>}
              <Picture key={active} solution={current} className="wipe-up" />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-9">
              <div key={active} className="swap lg:min-h-64">
                <p className="font-semibold text-lime">{current.audience}</p>
                <h3 className="mt-2 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-[2.6rem]">{current.title}</h3>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85">{current.text}</p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <button type="button" onClick={() => scrollToId('join')} className="btn btn-maize">Get started</button>
                <div className="flex gap-2">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous solution" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-lime hover:text-forest-dark"><ArrowLeft className="h-5 w-5" /></button>
                  <button type="button" onClick={() => step(1)} aria-label="Next solution" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-lime hover:text-forest-dark"><ArrowRight className="h-5 w-5" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="more-value" className="pt-24">
          <h3 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-forest-dark sm:text-5xl">More ways OgaFarm delivers value. Built on intelligence, trust, and real impact.</h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">Beyond the marketplace, OgaFarm adds the intelligence, safeguards, and partnerships that help the whole ecosystem work better.</p>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {moreSolutions.map((m, i) => {
              const Icon = m.icon
              return (
                <article key={m.title} className={`group flex flex-col rounded-3xl p-7 lg:p-9 ${tones[i]}`}>
                  <Icon className="h-12 w-12 transition-transform duration-500 ease-grow group-hover:-rotate-8 group-hover:scale-115" strokeWidth={1.5} />
                  <h4 className="mt-10 font-display text-3xl font-bold leading-[1.05] tracking-tight">{m.title}</h4>
                  <p className="mt-3 text-lg font-semibold">{m.lead}</p>
                  <p className="mt-3 leading-relaxed">{m.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
