import { useState } from 'react'
import { ExternalLink, Pause, Play } from 'lucide-react'
import { SproutHeading } from '../motion.jsx'
import { MARKETING_EMAIL, PARTNERSHIP_EMAIL, featuredPartners, partnerCategories } from '../data.js'

function PartnerCard({ partner: p, wide }) {
  return (
    <article className={`group overflow-hidden rounded-3xl bg-forest-dark ${wide ? 'md:col-span-2 md:grid md:grid-cols-2' : 'flex flex-col'}`}>
      <div className={`relative overflow-hidden ${wide ? 'min-h-60' : 'h-56'}`} style={{ background: p.logoBg }}>
        <img src={p.logo} alt={`${p.name} logo`} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 ease-grow group-hover:scale-105" />
      </div>
      <div className="flex flex-col justify-center p-6 lg:p-7">
        <p className="font-semibold text-lime">{p.tag}</p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight">{p.name}</h3>
        <p className="mt-3 leading-relaxed text-white/80">{p.desc}</p>
        {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 self-start font-semibold underline decoration-lime decoration-2 underline-offset-4">Visit {p.name} <ExternalLink className="h-4 w-4" /></a>}
      </div>
    </article>
  )
}

export default function Partners() {
  const [paused, setPaused] = useState(false)
  return (
    <section id="partners" className="overflow-hidden bg-forest py-20 text-white lg:py-28">
      <div className="wrap">
        <SproutHeading className="title">Building stronger connections. Creating greater value.</SproutHeading>
        <p className="mt-6 text-lg leading-relaxed text-white/85">At OgaFarm, we believe sustainable agricultural transformation requires meaningful collaboration across industries. Our strategic partnership programme brings together organizations that share our commitment to innovation, economic empowerment, agricultural development and improved livelihoods.</p>

        <div className="mt-12 grid items-stretch gap-3 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex h-full flex-col rounded-3xl bg-white p-7 text-ink lg:p-9">
            <h3 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-forest-dark">Exclusive Member Benefits Programme</h3>
            <p className="mt-5 leading-relaxed text-muted">Through participating strategic partners, OgaFarm aims to provide eligible subscribed farmers and farm suppliers with access to exclusive discounts, commercial offers and value-added services.</p>
            <p className="mt-4 leading-relaxed text-muted">Our objective is to create value beyond agricultural transactions by supporting the business operations, personal needs and economic well-being of our members. Partner offers are subject to eligibility, availability and applicable programme terms.</p>
            <h4 className="mt-8 text-lg font-bold">Become an OgaFarm Strategic Partner</h4>
            <p className="mt-2 leading-relaxed text-muted">We invite businesses, organizations and institutions to collaborate with us in building a more connected, innovative and sustainable agricultural ecosystem. Together, we can create meaningful commercial opportunities, strengthen agricultural businesses and contribute to improved livelihoods.</p>
            <div className="mt-auto pt-8">
              <a href={`mailto:${PARTNERSHIP_EMAIL}?cc=${MARKETING_EMAIL}&subject=Strategic%20Partnership%20Enquiry%20-%20OgaFarm`} className="btn btn-dark">Become a Strategic Partner</a>
              <p className="mt-4 text-muted">Partnership enquiries:{' '}
                {[PARTNERSHIP_EMAIL, MARKETING_EMAIL].map((m) => <a key={m} className="mr-4 inline-block py-1 font-semibold text-forest underline underline-offset-4" href={`mailto:${m}`}>{m}</a>)}
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {featuredPartners.slice(0, 3).map((x, i) => <PartnerCard key={x.name} partner={x} wide={i === 0} />)}
          </div>
        </div>

        <div className="mt-3 grid gap-3">
          {featuredPartners.slice(3).map((x) => <PartnerCard key={x.name} partner={x} wide />)}
        </div>

        <div className="mt-16 flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Partnership opportunities</h3>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the moving list' : 'Pause the moving list'} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-lime hover:text-forest-dark motion-reduce:hidden">
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <div className={`marquee mt-6 ${paused ? 'is-paused' : ''}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 ? 'true' : undefined} className="flex gap-2 pr-2 motion-reduce:flex-wrap motion-reduce:px-5">
            {partnerCategories.map((c) => <li key={c} className="whitespace-nowrap rounded-full bg-white/12 px-5 py-3 text-lg font-medium motion-reduce:whitespace-normal">{c}</li>)}
          </ul>
        ))}
      </div>
    </section>
  )
}
