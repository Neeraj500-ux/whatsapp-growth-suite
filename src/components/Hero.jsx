import { ArrowRight, BarChart3, Phone, UserRound, Zap } from 'lucide-react'
import Robot from './Robot'

const points = [
  { icon: Zap, label: 'Automate & Save Time' },
  { icon: UserRound, label: 'Capture More Leads' },
  { icon: BarChart3, label: 'Grow Your Sales' }
]

function Dashboard() {
  const nav = ['Dashboard', 'Leads', 'Automations', 'Campaigns', 'Reports']
  return (
    <div className="relative rounded-2xl border-[6px] border-brand/30 bg-white p-3 shadow-card">
      <div className="flex gap-3">
        <ul className="hidden w-28 space-y-1 text-[11px] font-semibold sm:block">
          {nav.map((n, i) => (
            <li key={n} className={`rounded-md px-2 py-1.5 ${i === 0 ? 'bg-brand-dark text-white' : 'text-ink/70'}`}>{n}</li>
          ))}
        </ul>
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-brand/15 p-2"><p className="text-[10px]">Total Leads</p><p className="text-xl font-extrabold">1,248</p><p className="text-[10px] font-bold text-green-600">↑ +18%</p></div>
            <div className="rounded-lg border border-brand/15 p-2"><p className="text-[10px]">Conversion</p><p className="text-xl font-extrabold">42%</p><p className="text-[10px] font-bold text-green-600">↑ +12%</p></div>
          </div>
          <svg viewBox="0 0 240 80" className="mt-3 w-full" aria-hidden="true">
            <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="rgb(124 58 237)" stopOpacity=".25" /><stop offset="1" stopColor="rgb(124 58 237)" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 65 L30 55 L60 60 L90 40 L120 48 L150 30 L180 38 L210 15 L240 8 L240 80 L0 80Z" fill="url(#g)" />
            <path d="M0 65 L30 55 L60 60 L90 40 L120 48 L150 30 L180 38 L210 15 L240 8" fill="none" stroke="rgb(124 58 237)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="240" cy="8" r="4" fill="rgb(84 37 168)" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-10 sm:pt-14">
      <div className="pointer-events-none absolute -right-32 top-0 h-[480px] w-[480px] rounded-full bg-brand/15 blur-3xl" />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-lg bg-brand-light px-3 py-1.5 text-xs font-extrabold tracking-wide text-brand-dark">THE SMARTER WAY TO GROW YOUR BUSINESS</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[56px]">
            Turn WhatsApp Into Your Business <span className="accent">Growth Engine.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink/80">Automate conversations, capture leads, manage customers and close more sales — all from one powerful WhatsApp platform.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#pricing" className="btn-primary">Get Started Today <ArrowRight size={18} /></a>
            <a href="#pricing" className="btn-outline">View Pricing</a>
          </div>
          <ul className="mt-9 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-3">
            {points.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-light text-brand"><Icon size={20} /></span>
                <span className="text-sm font-bold leading-tight">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="ml-auto w-[88%] sm:w-[85%]"><Dashboard /></div>
          <div className="absolute -bottom-6 left-0 z-10 float sm:-left-2 w-[42%] max-w-[210px]"><Robot /></div>
          <span className="absolute left-[6%] top-[-10px] grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-lg float sm:h-20 sm:w-20" aria-hidden="true"><Phone size={34} fill="currentColor" /></span>
        </div>
      </div>
    </section>
  )
}
