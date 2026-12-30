import { useState } from 'react'
import { SproutHeading } from '../motion.jsx'
import { roles, roleLinks } from '../data.js'

const facts = [
  ['10+', 'participant categories across the ecosystem'],
  ['End-to-end', 'from farm to market, logistics and expertise'],
  ['Pan-African', 'vision built for Nigeria and beyond'],
]
const spots = roles.map((_, i) => {
  const a = (i / roles.length) * Math.PI * 2 - Math.PI / 2
  const c = Math.cos(a) // the power spreads the top and bottom labels apart
  return { x: 50 + Math.sign(c) * Math.abs(c) ** 0.65 * 38, y: 50 + Math.sin(a) * 45 }
})
const indexOf = Object.fromEntries(roles.map((r, i) => [r.id, i]))

export default function Ecosystem() {
  const [picked, setPicked] = useState('farmers')
  const [hovered, setHovered] = useState(null)
  const id = hovered || picked
  const role = roles[indexOf[id]]
  const linked = new Set(roleLinks.filter((l) => l.includes(id)).map(([a, b]) => (a === id ? b : a)))
  const Icon = role.icon

  const node = (r, extra = {}) => {
    const NodeIcon = r.icon
    const state = r.id === id ? 'bg-maize text-forest-dark' : linked.has(r.id) ? 'bg-white text-forest-dark' : 'bg-forest-light text-white/70'
    return (
      <button key={r.id} type="button" aria-pressed={r.id === picked} onClick={() => setPicked(r.id)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(r.id)} onPointerLeave={() => setHovered(null)}
        {...extra}
        className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-semibold transition-colors duration-300 ${state} ${extra.className || ''}`}>
        <NodeIcon className="h-4 w-4" /> {r.label}
      </button>
    )
  }

  return (
    <section id="ecosystem" className="bg-forest-dark py-20 text-white lg:py-28">
      <div className="wrap grid gap-10 xl:grid-cols-[0.8fr_1.2fr] xl:gap-14">
        <div className="flex flex-col">
          <SproutHeading className="title">See who you can connect with</SproutHeading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">Choose a role to see its connections across OgaFarm.</p>
          <div className="mt-7 flex flex-wrap gap-2 xl:hidden">{roles.map((r) => node(r))}</div>
          <div key={id} className="swap mt-8 border-l-4 border-maize pl-5 xl:mt-12 xl:min-h-44" aria-live="polite">
            <p className="flex items-center gap-3 font-display text-3xl font-bold tracking-tight"><Icon className="h-7 w-7 text-maize" /> {role.label}</p>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-white/85">{role.text}</p>
          </div>
          <dl className="mt-10 space-y-2 xl:mt-auto xl:pt-10">
            {facts.map(([a, b]) => <div key={a} className="leading-relaxed"><dt className="inline font-bold text-lime">{a}</dt> <dd className="inline text-white/75">{b}</dd></div>)}
          </dl>
        </div>

        <div className="relative hidden aspect-[1.18] self-start xl:block">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
            {roleLinks.map(([a, b]) => {
              const on = a === id || b === id
              const from = spots[indexOf[b === id ? b : a]], to = spots[indexOf[b === id ? a : b]]
              const mid = { x: 50 + ((from.x + to.x) / 2 - 50) * 0.35, y: 50 + ((from.y + to.y) / 2 - 50) * 0.35 }
              return <path key={a + b} d={`M${from.x} ${from.y} Q${mid.x} ${mid.y} ${to.x} ${to.y}`} vectorEffect="non-scaling-stroke"
                className={on ? 'flow-line' : ''} stroke={on ? '#f7c23c' : '#2c6b45'} strokeWidth={on ? 2.5 : 1} />
            })}
          </svg>
          <span className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white"><img src="/brand/emblem.png" alt="OgaFarm" className="h-18 w-auto" /><img src="/brand/wordmark.png" alt="" className="mt-1 h-6 w-auto" /></span>
          {roles.map((r, i) => node(r, { className: 'absolute -translate-x-1/2 -translate-y-1/2', style: { left: `${spots[i].x}%`, top: `${spots[i].y}%` } }))}
        </div>
      </div>
    </section>
  )
}
