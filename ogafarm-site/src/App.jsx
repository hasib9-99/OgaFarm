import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import AppDialog from './components/AppDialog.jsx'
import Hero from './sections/Hero.jsx'
import Ecosystem from './sections/Ecosystem.jsx'
import About from './sections/About.jsx'
import Vision from './sections/Vision.jsx'
import Problems from './sections/Problems.jsx'
import Solutions from './sections/Solutions.jsx'
import Consultants from './sections/Consultants.jsx'
import Leadership from './sections/Leadership.jsx'
import Partners from './sections/Partners.jsx'
import Pricing from './sections/Pricing.jsx'
import Join from './sections/Join.jsx'
import Contact from './sections/Contact.jsx'
import { scrollToId } from './motion.jsx'
import { openEmail } from './gmail.js'
import { SHOW_PRICING } from './data.js'

const showPricing = SHOW_PRICING || new URLSearchParams(window.location.search).get('preview') === 'pricing'

export default function App() {
  // Shared so other sections can open a solution or preselect a role.
  const [solution, setSolution] = useState(0)
  const [role, setRole] = useState('Farmer')
  const openSolution = (i) => { setSolution(i); scrollToId('solutions') }
  const [app, setApp] = useState(null) // { reason, role } while the app window is open
  const getApp = (reason, r = 'Farmer') => setApp({ reason, role: r })
  useEffect(() => { // every mailto: link opens Gmail
    const on = (e) => {
      const link = e.target.closest?.('a[href^="mailto:"]')
      if (link && !e.defaultPrevented) { e.preventDefault(); openEmail(link.href) }
    }
    document.addEventListener('click', on)
    return () => document.removeEventListener('click', on)
  }, [])
  const joinAs = (r) => { setRole(r); scrollToId('join') }

  return (
    <>
      <Navbar />
      <main>
        <Hero openSolution={openSolution} />
        <Ecosystem />
        <About />
        <Vision />
        <Problems openSolution={openSolution} />
        <Solutions active={solution} setActive={setSolution} />
        <Consultants getApp={getApp} />
        <Leadership />
        <Partners />
        {showPricing && <Pricing getApp={getApp} />}
        <Join role={role} setRole={setRole} />
        <Contact />
      </main>
      <Footer joinAs={joinAs} />
      <FloatingButtons joinAs={joinAs} openSolution={openSolution} />
      <AppDialog reason={app?.reason} onClose={() => setApp(null)} onEmail={() => joinAs(app.role)} />
    </>
  )
}
