import { GrowImage, SproutHeading } from '../motion.jsx'

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[26rem_1fr] lg:gap-20">
        <div>
          {/* Placeholder: replace with the approved official portrait. */}
          <GrowImage src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80" alt="Executive leadership portrait placeholder" className="aspect-[4/5] rounded-t-[13rem] bg-mist" imgClassName="object-top" />
          <p className="mt-5 font-display text-3xl font-bold tracking-tight text-forest-dark">Uche O. Boniface</p>
          <p className="mt-1 text-lg text-muted">Executive Director, OgaFarm</p>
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
    </section>
  )
}
