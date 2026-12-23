import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { scrollToId } from '../motion.jsx'
import { WHATSAPP } from '../data.js'

export default function FloatingButtons() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <button type="button" onClick={() => scrollToId('home')} aria-label="Back to top" className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-forest-dark transition-all duration-300 hover:bg-maize ${show ? '' : 'invisible translate-y-3 opacity-0'}`}><ArrowUp className="h-5 w-5" /></button>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp (text only)" className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 ease-grow hover:scale-110"><WhatsAppIcon className="h-7 w-7" /></a>
    </div>
  )
}
