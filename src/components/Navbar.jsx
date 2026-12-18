import { LogIn } from 'lucide-react'
import Logo from './Logo'
import { GET_STARTED_URL } from '../links'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-white/80 backdrop-blur-lg">
      <div className="container-x flex h-[60px] items-center justify-between gap-2 sm:h-[68px]">
        {/* Logo (already a link to #top). Smaller on mobile so everything fits in one row */}
        <Logo size={44} className="min-w-0 shrink-0" />

        <a
          href={GET_STARTED_URL}
          aria-label="Login"
          className="flex items-center gap-2 rounded-xl border border-brand/15 px-3 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand/5 sm:px-4"
        >
          <LogIn size={16} />
          <span className="hidden sm:inline">Login</span>
        </a>
      </div>
    </header>
  )
}
