import { ArrowRight, BarChart3, Check, CheckCheck, Phone, TrendingUp, UserRound, Zap } from 'lucide-react'
import Robot from './Robot'

const points = [
  { icon: Zap, label: 'Automate & Save Time' },
  { icon: UserRound, label: 'Capture More Leads' },
  { icon: BarChart3, label: 'Grow Your Sales' }
]

const assurances = ['No coding needed', 'Quick setup', 'Works with WhatsApp Business']

const nav = ['Dashboard', 'Leads', 'Automations', 'Campaigns', 'Reports']

function Dashboard() {
  return (
    <div className="relative rounded-2xl border-[5px] border-brand/30 bg-white p-2.5 shadow-card sm:border-[6px] sm:p-3">
      <div className="flex gap-3">
        <ul className="hidden w-28 shrink-0 space-y-1 text-[11px] font-semibold md:block">
          {nav.map((n, i) => (
            <li
              key={n}
              className={`rounded-md px-2 py-1.5 ${i === 0 ? 'bg-brand-dark text-white' : 'text-ink/70'}`}
            >
              {n}
            </li>
          ))}
        </ul>

        <div className="min-w-0 flex-1">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-brand/15 p-2">
              <p className="text-[10px] text-ink/70">Total Leads</p>
              <p className="text-lg font-extrabold sm:text-xl">1,248</p>
              <p className="text-[10px] font-bold text-green-600">↑ +18%</p>
            </div>
            <div className="rounded-lg border border-brand/15 p-2">
              <p className="text-[10px] text-ink/70">Conversion</p>
              <p className="text-lg font-extrabold sm:text-xl">42%</p>
              <p className="text-[10px] font-bold text-green-600">↑ +12%</p>
            </div>
          </div>

          <svg viewBox="0 0 240 80" className="mt-3 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="heroGraph" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="rgb(124 58 237)" stopOpacity=".25" />
                <stop offset="1" stopColor="rgb(124 58 237)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 65 L30 55 L60 60 L90 40 L120 48 L150 30 L180 38 L210 15 L240 8 L240 80 L0 80Z"
              fill="url(#heroGraph)"
            />
            <path
              d="M0 65 L30 55 L60 60 L90 40 L120 48 L150 30 L180 38 L210 15 L240 8"
              fill="none"
              stroke="rgb(124 58 237)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="240" cy="8" r="4" fill="rgb(84 37 168)" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ChatCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-card">
      <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2 text-white">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15">
          <Phone size={15} fill="currentColor" />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-xs font-bold">Your Business</p>
          <p className="flex items-center gap-1 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" /> Auto-reply on
          </p>
        </div>
      </div>

      <div className="space-y-2 bg-[#ECE5DD] p-3 text-[11px] leading-snug text-ink sm:text-xs">
        <p className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
          Hi! What are your prices? 👋
        </p>
        <p className="ml-auto max-w-[88%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 shadow-sm">
          Hello! Here are our plans. Want a quick demo?
          <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-ink/50">
            Just now <CheckCheck size={12} className="text-sky-500" />
          </span>
        </p>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-brand-dark shadow-sm">Book demo</span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-brand-dark shadow-sm">See plans</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 sm:pb-16 sm:pt-12 lg:pt-16">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand/15 blur-3xl sm:-right-32 sm:h-[480px] sm:w-[480px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#25D366]/10 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
        {/* Left content */}
        <div className="text-center lg:text-left">
          <span className="inline-block rounded-lg bg-brand-light px-3 py-1.5 text-[11px] font-extrabold tracking-wide text-brand-dark sm:text-xs">
            THE SMARTER WAY TO GROW YOUR BUSINESS
          </span>

          <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] sm:text-5xl lg:text-[56px]">
            Turn WhatsApp Into Your Business <span className="accent">Growth Engine.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-ink/80 sm:text-lg lg:mx-0">
            Automate conversations, capture leads, manage customers and close more sales — all from one powerful
            WhatsApp platform.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#pricing" className="btn-primary w-full justify-center sm:w-auto">
              Get Started Today <ArrowRight size={18} />
            </a>
            <a href="#pricing" className="btn-outline w-full justify-center sm:w-auto">
              View Pricing
            </a>
          </div>

          <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold text-ink/70 lg:justify-start">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-1.5">
                <Check size={14} className="text-green-600" /> {a}
              </li>
            ))}
          </ul>

          <ul className="mx-auto mt-9 grid max-w-md grid-cols-1 gap-3 text-left sm:max-w-xl sm:grid-cols-3 sm:gap-4 lg:mx-0 lg:max-w-lg">
            {points.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-brand/10 bg-white/70 p-3 sm:border-0 sm:bg-transparent sm:p-0"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-light text-brand">
                  <Icon size={20} />
                </span>
                <span className="text-sm font-bold leading-tight">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-md pb-2 pt-5 sm:max-w-xl sm:pb-14">
          <div className="ml-auto w-full sm:w-[88%]">
            <Dashboard />
          </div>

          {/* WhatsApp badge */}
          <span
            className="float absolute left-1 top-0 z-20 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg sm:left-[4%] sm:h-20 sm:w-20"
            aria-hidden="true"
          >
            <Phone size={28} fill="currentColor" className="sm:h-[34px] sm:w-[34px]" />
          </span>

          {/* Stat chip */}
          <div className="absolute right-1 top-0 z-20 flex items-center gap-2 rounded-xl bg-white px-2.5 py-1.5 shadow-card sm:-right-1 sm:top-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-green-100 text-green-600">
              <TrendingUp size={14} />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-extrabold">+248</p>
              <p className="text-[9px] text-ink/60">new leads today</p>
            </div>
          </div>

          {/* Chat card */}
          <div className="relative z-20 -mt-5 ml-auto w-[78%] sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0 sm:w-[52%]">
            <ChatCard />
          </div>

          {/* Robot */}
          <div className="absolute bottom-0 left-0 z-10 w-[30%] max-w-[150px] float sm:-bottom-6 sm:-left-2 sm:w-[36%] sm:max-w-[210px]">
            <Robot />
          </div>
        </div>
      </div>
    </section>
  )
}