
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Form from './components/Form'
import Integrations from './components/Integrations'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import LeadPopup from './components/LeadPopup'

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Form />
        <Integrations />
        <FAQ />
        <CTA />
      </main>

      <Footer />
      <LeadPopup />
    </>
  )
}
