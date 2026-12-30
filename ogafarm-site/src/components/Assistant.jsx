import { useEffect, useRef, useState } from 'react'
import { Send, X } from 'lucide-react'
import { scrollToId } from '../motion.jsx'
import { actions, findAnswer, greeting, starters } from '../faq.js'

const actionStyle = 'mt-3 inline-flex min-h-11 items-center rounded-full bg-forest-dark px-4 py-2 font-semibold text-white transition-colors hover:bg-forest'

// Asks Muse through our own server (server/chat.js).
async function askMuse(question, history) {
  const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, history }), signal: AbortSignal.timeout(25_000) })
  if (!res.ok) throw new Error(`Chat status ${res.status}`)
  const { answer, action } = await res.json()
  return { a: answer, action: actions[action] }
}

// The "Ask OgaFarm" window. With Muse set up, Muse answers. Otherwise the answers in faq.js are used and nothing
// typed here leaves the page.
export default function Assistant({ open, onClose, joinAs, openSolution }) {
  const [chat, setChat] = useState([{ from: 'bot', text: greeting }])
  const [text, setText] = useState('')
  const [muse, setMuse] = useState(null) // null until the server has said whether Muse is on
  const [waiting, setWaiting] = useState(false)
  const log = useRef(null)
  const input = useRef(null)

  useEffect(() => { if (open) input.current.focus({ preventScroll: true }) }, [open])
  useEffect(() => {
    if (!open || muse !== null) return
    fetch('/api/chat').then((r) => r.json()).then((d) => setMuse(d.muse === true)).catch(() => setMuse(false))
  }, [open, muse])
  useEffect(() => { // Show the newest question at the top, so a long answer is read from its start.
    const el = log.current, asked = el.querySelectorAll('[data-from="you"]')
    if (asked.length) el.scrollTop = asked[asked.length - 1].offsetTop - 16
  }, [chat, open])

  const ask = async (question) => {
    const q = question.trim()
    if (!q || waiting || muse === null) return
    setText('')
    setChat((c) => [...c, { from: 'you', text: q }])
    let reply
    if (muse) {
      setWaiting(true)
      reply = await askMuse(q, chat.slice(1).slice(-6).map(({ from, text: t }) => ({ from, text: t }))).catch(() => null)
      setWaiting(false)
    }
    reply ||= muse && findAnswer(q).chatOnly ? { a: 'For any privacy question, email privacy@farmoga.com.' } : findAnswer(q)
    setChat((c) => [...c, { from: 'bot', text: reply.a, action: reply.action }])
  }
  const act = ({ go, role, solution }) => {
    onClose()
    if (role) joinAs(role)
    else if (solution !== undefined) openSolution(solution)
    else scrollToId(go)
  }

  return (
    <section id="assistant" role="dialog" aria-labelledby="assistant-title" hidden={!open} onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className="swap fixed inset-x-3 bottom-24 z-40 flex h-[min(34rem,calc(100dvh-11.5rem))] flex-col overflow-hidden rounded-3xl border border-line bg-white text-ink shadow-2xl [&[hidden]]:hidden sm:left-auto sm:right-5 sm:w-96">
      <header className="flex items-center gap-3 bg-forest-dark py-3 pl-5 pr-3 text-white">
        <img src="/brand/app-icon.png" alt="" width="256" height="256" className="h-11 w-11" />
        <h2 id="assistant-title" className="flex-1 font-display text-xl font-bold tracking-tight">Ask OgaFarm</h2>
        <button type="button" onClick={onClose} aria-label="Close chat" className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/15"><X className="h-5 w-5" /></button>
      </header>
      <div ref={log} role="log" aria-label="Conversation" tabIndex={0} className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain bg-mist p-4">
        {chat.map((m, i) => (
          <div key={i} data-from={m.from} className={`w-fit max-w-[88%] break-words rounded-2xl px-4 py-3 leading-relaxed ${m.from === 'you' ? 'ml-auto bg-lime text-forest-dark' : 'bg-white'}`}>
            <p>{m.text}</p>
            {m.action && (m.action.href
              ? <a href={m.action.href} target={m.action.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={actionStyle}>{m.action.label}</a>
              : <button type="button" onClick={() => act(m.action)} className={actionStyle}>{m.action.label}</button>)}
          </div>
        ))}
        {waiting && <p className="w-fit rounded-2xl bg-white px-4 py-3 text-muted">Writing an answer...</p>}
        {chat.length === 1 && (
          <ul className="space-y-2">
            {starters.map((q) => <li key={q}><button type="button" onClick={() => { ask(q); input.current.focus() }} className="min-h-11 rounded-2xl border border-forest/30 bg-white px-4 py-2 text-left font-semibold text-forest-dark transition-colors hover:bg-lime">{q}</button></li>)}
          </ul>
        )}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(text) }} className="border-t border-line p-3">
        <div className="flex gap-2">
          <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} aria-label="Your question" placeholder="Type your question" autoComplete="off" className="field-input min-w-0 flex-1" />
          <button type="submit" disabled={waiting || muse === null} aria-label="Send question" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-maize text-forest-dark transition-transform hover:scale-105 disabled:opacity-50"><Send className="h-5 w-5" /></button>
        </div>
        <p className="mt-2 px-1 text-sm text-muted">{muse ? "AI answers by Meta's Muse. They can be wrong. Don't share private details. For ages 18 and over." : "Automated answers. This chat isn't sent or stored."}</p>
      </form>
    </section>
  )
}
