import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { SproutHeading } from '../motion.jsx'
import { director, team } from '../data.js'

// The full poster. Selecting it opens a larger view.
function Poster({ person, onOpen, alt }) {
  return (
    <button type="button" onClick={() => onOpen(person)} title="Enlarge poster" data-poster={person.name} className="block w-full cursor-zoom-in overflow-hidden rounded-3xl bg-forest-dark">
      <img src={person.poster} alt={alt} width="1026" height="1280" loading="lazy" className="h-auto w-full" />
    </button>
  )
}

function PosterDialog({ person, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (person) ref.current.showModal() }, [person])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={person ? `Poster of ${person.name}` : 'Poster'} className="m-auto max-h-[96svh] w-[min(94vw,calc(94svh*0.8),52rem)] overflow-auto rounded-2xl bg-forest-dark p-0 backdrop:bg-forest-dark/80">
      {person && <img src={person.poster} alt={`OgaFarm poster introducing ${person.name}`} className="block w-full" />}
      <button type="button" onClick={() => ref.current.close()} aria-label="Close poster" className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-dark shadow-lg"><X className="h-5 w-5" /></button>
    </dialog>
  )
}

export default function Leadership() {
  const [poster, setPoster] = useState(null)
  return (
    <section id="leadership" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[26rem_1fr] lg:gap-20">
        <div>
          <Poster person={director} onOpen={setPoster} alt={`Poster introducing ${director.name}, Founder and Executive Director of OgaFarm`} />
          <p className="mt-5 font-display text-3xl font-bold tracking-tight text-forest-dark">Uche O. Boniface</p>
          <p className="mt-1 text-lg text-muted">Founder &amp; Executive Director, OgaFarm</p>
        </div>
        <div>
          <SproutHeading className="title text-forest-dark">Meet Our Executive Director.</SproutHeading>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            <p className="text-xl font-medium text-ink">Uche O. Boniface is an Information Technology professional with a passion for digital innovation, business transformation and developing technology-driven solutions to real-world challenges.</p>
            <p>As Executive Director of OgaFarm, she is championing the development of an integrated agricultural technology ecosystem designed to improve market accessibility, strengthen commercial relationships and create sustainable economic opportunities.</p>
            <p>Her vision is to leverage technology to address critical agricultural challenges, including limited market access, post-harvest losses, fragmented supply chains, procurement difficulties, employment gaps and transportation barriers.</p>
            <p>Through innovation, strategic collaboration and responsible technology adoption, she is committed to empowering agricultural entrepreneurs, strengthening food supply chains and contributing to sustainable economic development across Nigeria and Africa.</p>
          </div>
          <figure className="mt-10 max-w-2xl rounded-3xl bg-clay p-7 text-white lg:p-9">
            <figcaption className="font-semibold">Leadership Vision</figcaption>
            <blockquote className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">Building technology that connects people, solves meaningful problems, creates opportunities and improves livelihoods.</blockquote>
          </figure>
        </div>
      </div>
      <div className="wrap mt-20">
        <h3 className="font-display text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">Meet the team</h3>
        <p className="mt-3 text-lg text-muted">Select a poster to enlarge it.</p>
        <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <li key={m.name} className="flex flex-col">
              <Poster person={m} onOpen={setPoster} alt={`Poster introducing ${m.name}, ${m.role}. ${m.bio} ${m.listTitle}: ${m.list.join('; ')}.`} />
              <h4 className="mt-6 font-display text-3xl font-bold leading-tight tracking-tight text-forest-dark">{m.name}</h4>
              <p className="mt-1 text-lg font-semibold text-ink">{m.role}</p>
              {m.detail && <p className="text-muted">{m.detail}</p>}
              <div className="md:hidden">
                <p className="mt-4 leading-relaxed text-muted">{m.bio}</p>
                <p className="mt-5 font-semibold text-ink">{m.listTitle}</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-muted marker:text-leaf">{m.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <PosterDialog person={poster} onClose={() => setPoster(null)} />
    </section>
  )
}
