import { SproutHeading } from '../motion.jsx'
import { plans } from '../data.js'

const naira = (n) => `₦${n.toLocaleString('en-NG')}`

export default function Pricing({ getApp }) {
  return (
    <section id="pricing" className="bg-mist py-20 lg:py-28">
      <div className="wrap">
        <SproutHeading className="title text-forest-dark">Subscription plans</SproutHeading>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">Choose how often you pay. Longer plans cost less per month.</p>
        <ul className="mt-10 grid gap-3 lg:grid-cols-3">
          {plans.map((p) => {
            const saving = plans[0].price * p.months - p.price
            return (
              <li key={p.name} className={`flex flex-col rounded-3xl p-7 lg:p-9 ${p.tone}`}>
                <h3 className="font-display text-2xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-6 font-display text-6xl font-bold tracking-tighter">{naira(p.price)}</p>
                <p className="mt-2 text-lg">{p.period}</p>
                <p className="mb-8 mt-6 text-lg font-semibold">{p.note || `Save ${naira(saving)} compared with paying monthly`}</p>
                <button type="button" onClick={() => getApp(`Subscribe to the ${p.name} plan in the OgaFarm app.`)} className={`btn mt-auto self-start ${p.button}`}>Choose {p.name}</button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
