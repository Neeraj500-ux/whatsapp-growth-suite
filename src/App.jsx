
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Integrations from './components/Integrations'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppIcon from './components/WhatsAppIcon'
import { WHATSAPP_LINK } from './links'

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
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white transition hover:bg-[#1ebe5b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-safe:hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <WhatsAppIcon size={32} className="sm:h-9 sm:w-9" />
      </a>
    </>
  )
}
