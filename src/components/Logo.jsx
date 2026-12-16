import { MessageCircle } from 'lucide-react'
export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`} aria-label="WhatsApp Crewflow  Suite home">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-white shadow-card">
        <MessageCircle size={22} fill="currentColor" />
      </span>
      <span className="text-[15px] font-extrabold leading-[1.05] text-brand-dark">WhatsApp<br /><span className="text-brand">Crewflow  Suite</span></span>
    </a>
  )
}
