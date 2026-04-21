import { Helmet } from 'react-helmet-async'
import PageTransition from '../components/PageTransition'
import Hero from '../components/home/Hero'
import TrustAuthority from '../components/home/TrustAuthority'
import KeyTreatments from '../components/home/KeyTreatments'
import FullArchHighlight from '../components/home/FullArchHighlight'
import BeforeAfter from '../components/home/BeforeAfter'
import TheTeam from '../components/home/TheTeam'
import PatientJourney from '../components/home/PatientJourney'
import Testimonials from '../components/home/Testimonials'
import FinalCTA from '../components/home/FinalCTA'

export default function Home() {
  return (
    <PageTransition>
      <Helmet>
        <title>Kaleidoscope Dental Specialists | Dental Implants London, Marylebone</title>
        <meta name="description" content="Specialist implant and restorative dentistry in Marylebone, London. Consultant-led care by GDC-registered Specialists in Prosthodontics. Full arch implants, smile makeovers, and more." />
        <meta name="keywords" content="dental implants London, full arch implants London, same day teeth London, smile makeover London, specialist prosthodontist London, Marylebone dentist" />
        <meta property="og:title" content="Kaleidoscope Dental Specialists | Marylebone, London" />
        <meta property="og:description" content="Advanced implant and restorative dentistry by GDC-registered specialists in Prosthodontics. Located in Marylebone, London." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://kaleidoscopedentalspecialists.com/" />
      </Helmet>

      <main>
        <Hero />
        <TrustAuthority />
        <KeyTreatments />
        <FullArchHighlight />
        <BeforeAfter />
        <TheTeam />
        <PatientJourney />
        <Testimonials />
        <FinalCTA />
      </main>
    </PageTransition>
  )
}
