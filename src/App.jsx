
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Integrations from './components/Integrations'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import LeadPopup from './components/LeadPopup'

export default function App() {
  return (
    <>
      <Navbar />

      <a href="#main-content" className="sr-only fixed left-4 top-3 z-[200] rounded-lg bg-brand-dark px-4 py-3 font-bold text-white focus:not-sr-only">Skip to main content</a>
      <main id="main-content">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Integrations />
        <FAQ />
        <CTA />
      </main>

      <Footer />
      <LeadPopup />
    </>
  )
}
