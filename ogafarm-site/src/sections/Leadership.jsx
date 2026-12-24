import { GrowImage, SproutHeading } from '../motion.jsx'
import { DIRECTOR_PHOTO, team } from '../data.js'

const preview = new URLSearchParams(window.location.search).get('preview') === 'team'
const members = preview ? team : team.filter((m) => m.name && m.photo)

function NoPhoto({ className }) {
  return <div className={`flex items-center justify-center bg-mist ${className}`}><img src="/brand/emblem.png" alt="" className="w-1/2" /></div>
}

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[26rem_1fr] lg:gap-20">
        <div>
          {DIRECTOR_PHOTO
            ? <GrowImage src={DIRECTOR_PHOTO} alt="Uche O. Boniface" className="aspect-[4/5] rounded-t-[13rem] bg-mist" imgClassName="object-top" />
            : <NoPhoto className="aspect-[4/5] rounded-t-[13rem]" />}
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
      {members.length > 0 && (
        <div className="wrap mt-20">
          <h3 className="font-display text-4xl font-bold tracking-tight text-forest-dark">Meet the team</h3>
          <ul className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m, i) => (
              <li key={i}>
                {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" className="aspect-[4/5] w-full rounded-3xl bg-mist object-cover object-top" /> : <NoPhoto className="aspect-[4/5] rounded-3xl" />}
                <p className="mt-4 font-display text-2xl font-bold tracking-tight text-forest-dark">{m.name || 'Name to be added'}</p>
                <p className="text-lg text-muted">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
