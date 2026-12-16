import { useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#how-it-works', dropdown: true },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'FAQ', href: '#faq' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-brand/10 bg-white/80 backdrop-blur-lg">
      <div className="container-x flex h-[68px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map(l => (
            <a key={l.label} href={l.href} className="flex items-center gap-1 text-sm font-semibold hover:text-brand">
              {l.label}{l.dropdown && <ChevronDown size={14} />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#pricing" className="btn-primary !px-5 !py-2.5 text-sm">Get Started <ArrowRight size={16} /></a>
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-brand/10 bg-white px-5 pb-4 lg:hidden" aria-label="Mobile">
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block border-b border-brand/10 py-3 font-semibold">{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
