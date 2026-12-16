import { ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { openLeadForm } from '../leadForm'

export default function Navbar() {
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-brand/10 bg-white/80 backdrop-blur-lg">
      <div className="container-x flex h-[68px] items-center justify-between">
        <Logo />
        <div className="flex items-center gap-3">
          <button type="button" onClick={openLeadForm} className="btn-primary !px-5 !py-2.5 text-sm">Get Started <ArrowRight size={16} /></button>
        </div>
      </div>
    </header>
  )
}
