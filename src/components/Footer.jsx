import { Instagram, Linkedin, Youtube } from 'lucide-react'
import Logo from './Logo'

const links = [['Features', '#features'], ['Solutions', '#how-it-works'], ['Pricing', '#pricing'], ['Integrations', '#integrations'], ['FAQ', '#faq']]
const socials = [[Youtube, 'YouTube'], [Instagram, 'Instagram'], [Linkedin, 'LinkedIn']]

export default function Footer() {
  return (
    <footer className="border-t border-brand/10 bg-white/70 py-8">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-semibold">
          {links.map(([l, h]) => <a key={l} href={h} className="hover:text-brand">{l}</a>)}
        </nav>
        <div className="flex gap-3">
          {socials.map(([Icon, name]) => (
            <a key={name} href="#top" aria-label={name} className="grid h-10 w-10 place-items-center rounded-lg bg-brand-dark text-white transition hover:bg-brand"><Icon size={20} /></a>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-ink/60">© {new Date().getFullYear()} WhatsApp Crewflow  Suite. All rights reserved.</p>
    </footer>
  )
}
