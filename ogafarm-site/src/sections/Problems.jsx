import { useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { SproutHeading, scrollToId } from '../motion.jsx'
import { problemAnswers, problems } from '../data.js'

export default function Problems({ openSolution }) {
  const [open, setOpen] = useState(0)
  const follow = (to) => (typeof to === 'number' ? openSolution(to) : scrollToId(to))

  return (
    <section id="problems" className="bg-mist py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SproutHeading className="title text-forest-dark">Real challenges across the agricultural value chain.</SproutHeading>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">From market access to logistics, employment to food safety, OgaFarm is built to address the practical barriers that hold agricultural businesses and communities back.</p>
          <p className="mt-4 max-w-lg text-lg font-semibold text-forest-dark">Open a challenge to see where OgaFarm helps.</p>
        </div>
        <ul>
          {problems.map((p, i) => {
            const on = open === i
            const Icon = p.icon
            const answer = problemAnswers[i]
            return (
              <li key={p.title} className={`mb-1.5 rounded-2xl transition-colors duration-300 ${on ? 'bg-white' : 'hover:bg-white/70'}`}>
                <h3>
                  <button type="button" id={`problem-${i}`} aria-expanded={on} aria-controls={`problem-text-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-6">
                    <Icon className={`h-6 w-6 shrink-0 transition-colors ${on ? 'text-clay' : 'text-leaf'}`} strokeWidth={1.75} />
                    <span className="flex-1 font-display text-xl font-bold leading-tight tracking-tight sm:text-2xl">{p.title}</span>
                    <Plus className={`h-6 w-6 shrink-0 transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
                  </button>
                </h3>
                <div id={`problem-text-${i}`} role="region" aria-labelledby={`problem-${i}`} className={`fold ${on ? 'is-open' : ''}`}>
                  <div className="px-4 sm:pl-16 sm:pr-14">
                    <p className="text-lg leading-relaxed text-muted">{p.text}</p>
                    <button type="button" onClick={() => follow(answer.to)} className="mb-4 mt-2 inline-flex min-h-11 items-center gap-2 text-left font-semibold text-forest underline decoration-2 underline-offset-4 hover:decoration-clay">
                      How OgaFarm helps: {answer.label} <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
