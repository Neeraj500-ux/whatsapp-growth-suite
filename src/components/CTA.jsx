import { ArrowRight, Phone } from 'lucide-react'
import { openLeadForm } from '../leadForm'

export default function CTA() {
  return (
    <section id="cta" className="container-x pb-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand-dark px-6 py-12 text-white sm:px-12">
        <div className="relative z-10 max-w-xl">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">Ready to Grow Your Business on WhatsApp?</h2>
          <p className="font-bold mt-3 text-white/90 text-[17px]">Start automating, managing leads and closing more sales today.</p>
          <button type="button" onClick={openLeadForm} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-brand-dark shadow-lg transition hover:-translate-y-0.5">Get Started Today <ArrowRight size={18} /></button>
        </div>
        <div className="absolute -right-6 top-6 hidden w-56 rotate-12 rounded-[2rem] border-[6px] border-white/80 bg-white/95 p-4 shadow-2xl sm:block md:right-16" aria-hidden="true">
          <div className="space-y-2"><div className="h-8 rounded-lg bg-brand-light" /><div className="ml-6 h-8 rounded-lg bg-green-200" /><div className="h-8 rounded-lg bg-brand-light" /><div className="h-24" /></div>
        </div>
        <span className="absolute bottom-6 right-6 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] shadow-xl md:right-10" aria-hidden="true"><Phone size={30} fill="currentColor" /></span>
      </div>
    </section>
  )
}
