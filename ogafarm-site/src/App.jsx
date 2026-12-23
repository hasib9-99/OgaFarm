import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import Hero from './sections/Hero.jsx'
import Ecosystem from './sections/Ecosystem.jsx'
import About from './sections/About.jsx'
import Vision from './sections/Vision.jsx'
import Problems from './sections/Problems.jsx'
import Solutions from './sections/Solutions.jsx'
import Consultants from './sections/Consultants.jsx'
import Leadership from './sections/Leadership.jsx'
import Partners from './sections/Partners.jsx'
import Join from './sections/Join.jsx'
import Contact from './sections/Contact.jsx'
import { scrollToId } from './motion.jsx'

export default function App() {
  // Shared so other sections can open a solution or preselect a role.
  const [solution, setSolution] = useState(0)
  const [role, setRole] = useState('Farmer')
  const openSolution = (i) => { setSolution(i); scrollToId('solutions') }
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
        <Consultants joinAs={joinAs} />
        <Leadership />
        <Partners />
        <Join role={role} setRole={setRole} />
        <Contact />
      </main>
      <Footer joinAs={joinAs} />
      <FloatingButtons />
    </>
  )
}
