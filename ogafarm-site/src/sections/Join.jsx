import { SproutHeading } from '../motion.jsx'
import { PARTNERSHIP_EMAIL, joinDetails, registrationOptions, stores } from '../data.js'

const article = (role) => (/^[AEIOU]/.test(role) ? 'an' : 'a')

export default function Join({ role, setRole }) {
  const i = registrationOptions.indexOf(role)
  const Detail = joinDetails[i].icon
  const as = `${article(role)} ${role}`
  const inApp = stores.length > 0 && role !== 'Strategic Partner' // partners always write to the team
  const mailbox = role === 'Strategic Partner' ? PARTNERSHIP_EMAIL : 'info@farmoga.com'
  const mail = `mailto:${mailbox}?subject=${encodeURIComponent(`Registration of Interest: ${role}`)}&body=${encodeURIComponent(`Hello OgaFarm team,\n\nI would like to register my interest as ${as}.\n\nFull name:\nPhone number:\nLocation:\n\nThank you.`)}`

  return (
    <section id="join" className="bg-lime py-20 text-forest-dark lg:py-28">
      <div className="wrap">
        <SproutHeading className="title max-w-5xl">Whether you grow, supply, buy, transport, advise or work, there's a place for you.</SproutHeading>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">OgaFarm is designed to connect you with opportunities across the agricultural value chain.</p>

        <div className="mt-10 grid gap-3 lg:grid-cols-[1.35fr_1fr]">
          <fieldset>
            <legend className="mb-4 text-lg font-bold">I want to join as</legend>
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {registrationOptions.map((opt, n) => {
                const Icon = joinDetails[n].icon
                return (
                  <label key={opt} className="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl bg-white/55 px-5 py-4 text-lg font-semibold leading-tight transition-colors duration-300 hover:bg-white has-checked:bg-forest-dark has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-clay">
                    <input type="radio" name="join-role" value={opt} checked={opt === role} onChange={() => setRole(opt)} className="sr-only" />
                    <Icon className="h-6 w-6 shrink-0" strokeWidth={1.75} /> {opt}
                  </label>
                )
              })}
            </div>
          </fieldset>
          <div className="flex flex-col rounded-3xl bg-forest-dark p-7 text-white lg:p-9">
            <div key={role} className="swap" aria-live="polite">
              <Detail className="h-14 w-14 text-maize" strokeWidth={1.5} />
              <h3 className="mt-8 font-display text-4xl font-bold leading-none tracking-tight">{role}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/85 lg:min-h-24">{joinDetails[i].text}</p>
            </div>
            {inApp && <div className="mt-8 flex flex-wrap gap-3">{stores.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noreferrer" className="btn btn-maize">{label}</a>)}</div>}
            {inApp
              ? <a href={mail} className="mt-5 self-start py-1.5 font-semibold underline underline-offset-4 hover:text-maize">Or register by email</a>
              : <a href={mail} className="btn btn-maize mt-8 self-start">Register interest by email</a>}
            <p className="mt-5 text-white/75">{inApp ? 'Download the app and register there. If you write by email, our team will reply with the next steps.' : role === 'Strategic Partner' ? 'Our team will reply with the right next steps.' : 'The OgaFarm app is coming soon. Register by email now, and our team will follow up with the next steps.'}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
