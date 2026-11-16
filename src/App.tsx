import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Navbar } from './components/Navbar'
import { PrivacyDialog } from './components/PrivacyDialog'
import { Reviews } from './components/Reviews'
import { Services } from './components/Services'
import { WhyUs } from './components/WhyUs'

export default function App() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const openPrivacy = () => setPrivacyOpen(true)

  return (
    <>
      <Navbar />
      <main id="sadrzaj">
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Location />
        <Reviews />
        <Contact onOpenPrivacy={openPrivacy} />
      </main>
      <Footer onOpenPrivacy={openPrivacy} />
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  )
}
