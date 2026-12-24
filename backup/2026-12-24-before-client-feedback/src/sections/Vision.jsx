import { useEffect, useState } from 'react'
import { Eye, TrendingUp } from 'lucide-react'
import { SproutHeading, useReducedMotion, useSeen } from '../motion.jsx'
import { values } from '../data.js'

const aims = [
  { id: 'vision', icon: Eye, title: 'Our Vision', note: 'Guiding where OgaFarm is going', text: 'To become a leading agricultural technology ecosystem in Africa, transforming agriculture through digital innovation, trusted commercial relationships, professional expertise and sustainable economic opportunities.', tone: 'bg-forest text-white' },
  { id: 'mission', icon: TrendingUp, title: 'Our Mission', note: 'How we make the vision real', text: 'To empower farmers, businesses, agricultural professionals and communities by simplifying access to markets, agricultural resources, transportation, employment and professional services through an integrated technology-driven platform.', tone: 'bg-lime text-forest-dark' },
]

function Values() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, seen] = useSeen(0.2)
  const reduced = useReducedMotion()
  const running = seen && !paused && !reduced
  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setActive((v) => (v + 1) % values.length), 3200)
    return () => clearTimeout(t)
  }, [running, active])

  const hold = (i) => { setActive(i); setPaused(true) }
  return (
    <div ref={ref} onPointerLeave={() => setPaused(false)} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
      {values.map((v, i) => {
        const on = i === active
        const Icon = v.icon
        return (
          <button key={v.title} type="button" aria-pressed={on} onClick={() => hold(i)} onFocus={() => hold(i)} onBlur={() => setPaused(false)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && hold(i)}
            className={`relative flex flex-col overflow-hidden rounded-2xl p-6 text-left transition-colors duration-500 lg:min-h-60 ${i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'} ${i === 6 ? 'sm:col-span-2' : ''} ${on ? 'bg-forest-dark text-white' : 'bg-mist text-ink'}`}>
            <Icon className={`h-8 w-8 transition-transform duration-500 ${on ? 'scale-125 text-maize' : 'text-leaf'}`} strokeWidth={1.75} />
            <span className="mt-8 block font-display text-2xl font-bold tracking-tight lg:mt-auto lg:pt-8">{v.title}</span>
            <span className={`mt-2 block leading-relaxed ${on ? 'text-white/85' : 'text-muted'}`}>{v.text}</span>
            {on && running && <span className="value-timer absolute inset-x-0 bottom-0 h-1 bg-maize" />}
          </button>
        )
      })}
    </div>
  )
}

export default function Vision() {
  const [focus, setFocus] = useState('vision')
  return (
    <section id="vision" className="py-20 lg:py-28">
      <div className="wrap">
        <SproutHeading className="title max-w-4xl text-forest-dark">A clearer direction for African agriculture.</SproutHeading>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">We are building a trusted agricultural ecosystem where innovation, opportunity, and collaboration work together for long-term impact.</p>

        <div className="mt-10 flex flex-col gap-3 lg:flex-row">
          {aims.map((a) => {
            const on = focus === a.id
            const Icon = a.icon
            return (
              <button key={a.id} type="button" aria-pressed={on} onClick={() => setFocus(a.id)} onPointerEnter={(e) => e.pointerType === 'mouse' && setFocus(a.id)}
                className={`flex basis-0 flex-col rounded-3xl p-7 text-left transition-[flex-grow] duration-700 ease-grow lg:min-h-[30rem] lg:p-10 ${a.tone} ${on ? 'lg:grow-[1.7]' : 'lg:grow'}`}>
                <Icon className={`h-10 w-10 transition-transform duration-700 ease-grow ${on ? 'lg:scale-150 lg:translate-x-2 lg:translate-y-2' : ''}`} strokeWidth={1.75} />
                <span className="mt-8 block font-display text-4xl font-bold tracking-tight lg:mt-auto">{a.title}</span>
                <span className="mt-4 block text-xl leading-relaxed">{a.text}</span>
                <span className="mt-5 block font-semibold opacity-80">{a.note}</span>
              </button>
            )
          })}
        </div>

        <h3 className="mt-20 max-w-3xl font-display text-3xl font-bold tracking-tight text-forest-dark sm:text-5xl">The principles behind every OgaFarm decision.</h3>
        <p className="mt-4 max-w-2xl text-lg text-muted">Seven core values that shape how we build, partner, and serve the agricultural community.</p>
        <Values />
      </div>
    </section>
  )
}
