import { useEffect, useRef, useState } from 'react'
import { ArrowUp, MessageCircleQuestionMark } from 'lucide-react'
import Assistant from './Assistant.jsx'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { scrollToId } from '../motion.jsx'
import { WHATSAPP } from '../data.js'

export default function FloatingButtons({ joinAs, openSolution }) {
  const [chatOpen, setChatOpen] = useState(false)
  const chatButton = useRef(null)
  const closeChat = () => { setChatOpen(false); chatButton.current.focus({ preventScroll: true }) }
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
    <Assistant open={chatOpen} onClose={closeChat} joinAs={joinAs} openSolution={openSolution} />
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <button type="button" onClick={() => scrollToId('home')} aria-label="Back to top" className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-forest-dark transition-all duration-300 hover:bg-maize ${show ? '' : 'invisible translate-y-3 opacity-0'}`}><ArrowUp className="h-5 w-5" /></button>
      <button ref={chatButton} type="button" onClick={() => (chatOpen ? closeChat() : setChatOpen(true))} aria-expanded={chatOpen} aria-controls="assistant" aria-label="Ask OgaFarm a question" className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-maize text-forest-dark transition-transform duration-300 ease-grow hover:scale-110"><MessageCircleQuestionMark className="h-7 w-7" /></button>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp (text only)" className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 ease-grow hover:scale-110"><WhatsAppIcon className="h-7 w-7" /></a>
    </div>
    </>
  )
}
