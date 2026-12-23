import { useEffect, useRef, useState } from 'react'
import { Leaf, Menu, X } from 'lucide-react'
import { navLinks } from '../data.js'

export function Logo({ dark }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${dark ? 'bg-lime text-forest-dark' : 'bg-forest-dark text-lime'}`}><Leaf className="h-5 w-5" /></span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold tracking-tight">OgaFarm</span>
        <span className="block text-xs font-medium opacity-75">Your Farm. Your Market.</span>
      </span>
    </span>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const bar = useRef(null)

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      setActive(ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= 140).pop() || 'home')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 text-forest-dark transition-colors duration-300 ${solid ? 'bg-white' : 'bg-transparent'}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} aria-label="OgaFarm home"><Logo /></a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const on = active === l.href.slice(1)
            return <a key={l.href} href={l.href} aria-current={on ? 'true' : undefined} className={`rounded-full px-3.5 py-2 font-semibold transition-colors ${on ? 'bg-lime' : 'hover:bg-forest-dark/8'}`}>{l.label}</a>
          })}
        </nav>
        <div className="hidden items-center gap-1 lg:flex">
          <a href="#partners" className="hidden rounded-full px-3.5 py-2 font-semibold hover:bg-forest-dark/8 xl:block">Partner With Us</a>
          <a href="#join" className="btn btn-dark min-h-11 py-2">Join Our Community</a>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="-mr-2 inline-flex h-12 w-12 items-center justify-center lg:hidden">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <div ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-maize" style={{ transform: 'scaleX(0)' }} />
      <div id="mobile-menu" className={`fold bg-white lg:hidden ${open ? 'is-open' : ''}`}>
        <div>
          <nav aria-label="Mobile" className="wrap flex flex-col pb-6 pt-2">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className={`py-2.5 font-display text-2xl font-bold tracking-tight ${active === l.href.slice(1) ? 'text-clay' : ''}`}>{l.label}</a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="btn btn-dark mt-4">Join Our Community</a>
          </nav>
        </div>
      </div>
    </header>
  )
}
