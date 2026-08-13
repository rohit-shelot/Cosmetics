import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Range from './components/Range.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import EnquiryModal from './components/EnquiryModal.jsx'

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false)

  return (
    <div className="min-h-screen bg-ivory font-body">
      <TopBar />
      <Navbar onEnquiry={() => setEnquiryOpen(true)} />
      <Hero />
      <About />
      <Services />
      <Range onEnquiry={() => setEnquiryOpen(true)} />
      <Contact onEnquiry={() => setEnquiryOpen(true)} />
      <Footer />
      <EnquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </div>
  )
}
