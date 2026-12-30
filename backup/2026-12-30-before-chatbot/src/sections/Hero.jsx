import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import FieldScene from '../components/FieldScene.jsx'
import { SproutHeading, scrollToId, useReducedMotion } from '../motion.jsx'
import { verbs } from '../data.js'

export default function Hero({ openSolution }) {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const reduced = useReducedMotion()

  // Plays through the six verbs once, then rests on the last. Stops as soon as someone picks one.
  useEffect(() => {
    if (touched || reduced || active === verbs.length - 1) return
    const t = setTimeout(() => setActive((v) => v + 1), active === 0 ? 4200 : 3400)
    return () => clearTimeout(t)
  }, [active, touched, reduced])

  const pick = (i) => { setTouched(true); setActive(i) }
  const verb = verbs[active]

  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden bg-gradient-to-b from-[#cfe8dc] via-[#e8f3dc] to-[#fbeec2]">
      <FieldScene stage={active} driving={verb.word === 'Deliver.'} />
      <div className="wrap relative w-full pb-[285px] pt-24 lg:pb-[340px] lg:pt-32">
        <SproutHeading as="h1" className="font-display text-[clamp(3.6rem,8.3vw,8.2rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-forest-dark">
          Your Farm. Your Market.
        </SproutHeading>

        <div className="mt-5 grid gap-5 lg:mt-9 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-xl font-semibold leading-snug text-forest-dark">
              Connecting Agriculture. Creating Opportunities. Improving Livelihoods.
            </p>
            <p className="mt-3 max-w-xl leading-relaxed text-ink/80 sm:text-lg">
              One connected agricultural ecosystem bringing together people, products, businesses, professional expertise, transportation and economic opportunities through technology.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => scrollToId('solutions')} className="btn btn-dark">Explore OgaFarm</button>
              <button type="button" onClick={() => scrollToId('join')} className="btn btn-maize">Join Our Community</button>
              <button type="button" onClick={() => scrollToId('partners')} className="btn px-3 text-forest-dark underline decoration-2 underline-offset-4 hover:decoration-clay">Partner With Us</button>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div role="group" aria-label="What you can do with OgaFarm" className="flex max-w-lg flex-wrap gap-x-5 gap-y-1">
              {verbs.map((v, i) => (
                <button key={v.word} type="button" aria-pressed={i === active} onClick={() => pick(i)}
                  className={`min-h-11 font-display text-3xl font-bold tracking-tight transition-colors duration-300 sm:text-4xl ${i === active ? 'text-clay' : 'text-forest-dark/60 hover:text-forest-dark'}`}>
                  {v.word}
                </button>
              ))}
            </div>
            <div key={active} className="swap mt-3 max-w-md">
              <p className="min-h-[3.4rem] text-lg leading-snug text-ink">{verb.text}</p>
              <button type="button" onClick={() => openSolution(verb.solution)} className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-forest-dark underline decoration-2 underline-offset-4 hover:decoration-clay">
                See how it works <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
