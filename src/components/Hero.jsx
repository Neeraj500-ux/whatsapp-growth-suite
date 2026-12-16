import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCheck,
  Clock,
  MousePointerClick,
  Sparkles,
  TrendingUp,
  UserRound,
  Zap
} from 'lucide-react'
import Robot from './Robot'

/* Real WhatsApp logo (single-color SVG, inherits text color) */
function WhatsAppIcon({ size = 24, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

const points = [
  { icon: Zap, label: 'Automate & Save Time' },
  { icon: UserRound, label: 'Capture More Leads' },
  { icon: BarChart3, label: 'Grow Your Sales' }
]

const assurances = [
  { icon: MousePointerClick, label: 'No coding needed', tone: 'bg-brand-light text-brand' },
  { icon: Clock, label: 'Quick setup', tone: 'bg-amber-100 text-orange-600' },
  { icon: WhatsAppIcon, label: 'Works with WhatsApp Business', tone: 'bg-[#25D366]/15 text-[#128C7E]' }
]

const nav = ['Dashboard', 'Leads', 'Automations', 'Campaigns', 'Reports']

function Dashboard() {
  return (
    <div className="relative rounded-2xl border-[4px] border-brand/30 bg-white p-2.5 shadow-card sm:border-[6px] sm:p-3 sm:pb-16">
      {/* window top bar */}
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-brand/25" />
        <span className="h-2 w-2 rounded-full bg-brand/25" />
        <span className="h-2 w-2 rounded-full bg-brand/25" />
        <span className="ml-3 flex h-4 max-w-[150px] flex-1 items-center rounded-full bg-brand/[0.07] px-2 text-[8px] font-semibold text-ink/40">
          app.yourbusiness.com
        </span>
      </div>

      <div className="flex gap-3">
        {/* sidebar (tablet/desktop only) */}
        <div className="hidden w-28 shrink-0 flex-col md:flex">
          <ul className="space-y-1 text-[11px] font-semibold">
            {nav.map((n, i) => (
              <li
                key={n}
                className={`rounded-md px-2 py-1.5 ${
                  i === 0 ? 'bg-brand-dark text-white shadow-sm' : 'text-ink/70'
                }`}
              >
                {n}
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl bg-gradient-to-br from-brand-dark to-brand p-2.5 text-white">
            <p className="text-[9px] font-semibold text-white/70">Automations</p>
            <p className="text-sm font-extrabold leading-tight">12 active</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-3/4 rounded-full bg-amber-300" />
            </div>
          </div>
        </div>

        {/* content */}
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

          <div className="mt-3 flex items-center justify-between gap-2 text-[10px] font-semibold text-ink/60">
            <span className="truncate">Leads this week</span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-1.5 py-0.5 font-bold text-green-600">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" /> Live
              </span>
              <span className="rounded bg-brand-light px-1.5 py-0.5 text-brand-dark">7 days</span>
            </span>
          </div>

          <svg viewBox="0 0 240 90" className="mt-1 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="heroGraph" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="rgb(124 58 237)" stopOpacity=".28" />
                <stop offset="1" stopColor="rgb(124 58 237)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* grid lines */}
            {[20, 45, 70].map((y) => (
              <line key={y} x1="0" x2="240" y1={y} y2={y} stroke="rgb(124 58 237)" strokeOpacity=".1" strokeDasharray="3 4" />
            ))}
            <path
              d="M0 75 L30 62 L60 68 L90 45 L120 54 L150 34 L180 42 L210 17 L238 9 L238 90 L0 90Z"
              fill="url(#heroGraph)"
            />
            <path
              d="M0 75 L30 62 L60 68 L90 45 L120 54 L150 34 L180 42 L210 17 L238 9"
              fill="none"
              stroke="rgb(124 58 237)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* the one highlight point */}
            <circle cx="238" cy="9" r="9" fill="rgb(250 204 21)" fillOpacity=".25" />
            <circle cx="238" cy="9" r="5" fill="rgb(250 204 21)" stroke="rgb(249 115 22)" strokeWidth="2" />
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
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon size={18} />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-xs font-bold">Your Business</p>
          <p className="flex items-center gap-1 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" /> Auto-reply on
          </p>
        </div>
      </div>

      <div className="space-y-2 bg-[#ECE5DD] p-3 text-[11px] leading-snug text-ink sm:text-xs">
        <p className="max-w-[88%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
          Hi! What are your prices? 👋
        </p>
        <p className="ml-auto max-w-[90%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 shadow-sm">
          Hello! Here are our plans. Want a quick demo?
          <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-ink/50">
            Just now <CheckCheck size={12} className="text-sky-500" />
          </span>
        </p>
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
            Book demo
          </span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-brand-dark shadow-sm">
            See plans
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-6 sm:pb-20 sm:pt-12 lg:pt-16">
      {/* soft background glows */}
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand/15 blur-3xl sm:-right-32 sm:h-[480px] sm:w-[480px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#25D366]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-10">
        {/* ============ Left content ============ */}
        <div className="text-center lg:text-left">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-orange-500" />
            THE SMARTER WAY TO GROW YOUR BUSINESS
          </span>

          <h1 className="mt-4 text-[32px] font-extrabold leading-[1.15] sm:mt-5 sm:text-5xl sm:leading-[1.12] lg:text-[56px]">
            Turn WhatsApp Into Your Business{' '}
            <span className="relative inline-block bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              Crewflow  Engine.
              <svg
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2 w-full"
                aria-hidden="true"
              >
                <path
                  d="M2 8 Q75 0 150 6 T298 4"
                  fill="none"
                  stroke="rgb(250 204 21)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink/80 sm:mt-6 sm:text-lg lg:mx-0">
            Automate conversations, capture leads, manage customers and close more sales — all from one powerful
            WhatsApp platform.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#pricing"
              className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark bg-[length:200%_100%] py-3 pl-7 pr-3 text-[15px] font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-brand/40 active:translate-y-0 sm:w-auto sm:py-3.5 sm:pr-3.5 sm:text-base"
            >
              {/* shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Get Started Today</span>
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-brand-dark transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={17} />
              </span>
            </a>

            <a
              href="#pricing"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand/25 bg-white px-7 py-3 text-[15px] font-extrabold text-brand-dark shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand-light hover:shadow-md active:translate-y-0 sm:w-auto sm:py-3.5 sm:text-base"
            >
              View Pricing
              <ArrowUpRight
                size={18}
                className="text-orange-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Assurance pills */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-2.5 lg:justify-start">
            {assurances.map(({ icon: Icon, label, tone }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-full border border-brand/10 bg-white/80 py-1.5 pl-1.5 pr-3 text-[11px] font-bold text-ink/80 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md sm:pr-3.5 sm:text-xs"
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${tone}`}>
                  <Icon size={13} />
                </span>
                {label}
              </li>
            ))}
          </ul>

          {/* Feature points: compact 3-column cards on mobile */}
          <ul className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-2 sm:mt-9 sm:max-w-xl sm:gap-4 lg:mx-0 lg:max-w-lg">
            {points.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-2 rounded-xl border border-brand/10 bg-white/80 px-2 py-3 text-center shadow-sm sm:flex-row sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0 sm:text-left sm:shadow-none"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-light text-brand sm:h-11 sm:w-11">
                  <Icon size={19} />
                </span>
                <span className="text-[11px] font-bold leading-tight sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ============ Right visual (screenshot section) ============ */}
        <div className="relative mx-auto w-full max-w-[420px] pt-12 sm:max-w-xl sm:pb-20 sm:pt-7">
          {/* decorative backdrop */}
          <div className="pointer-events-none absolute inset-x-4 bottom-6 top-12 -z-0 rounded-[2rem] bg-gradient-to-br from-brand/10 via-brand-light/60 to-amber-100/50 blur-2xl sm:inset-x-6 sm:bottom-10 sm:top-10" />
          <div
            className="pointer-events-none absolute right-0 top-6 hidden h-40 w-40 opacity-60 sm:block"
            style={{
              backgroundImage: 'radial-gradient(rgb(124 58 237 / .35) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px'
            }}
          />

          {/* Dashboard (pushed right on sm+ so the robot never covers the sidebar) */}
          <div className="relative ml-auto w-full sm:w-[78%]">
            <Dashboard />
          </div>

          {/* WhatsApp badge */}
          <span
            className="float absolute left-0 top-1 z-20 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 ring-4 ring-white sm:left-[6%] sm:top-1 sm:h-[72px] sm:w-[72px]"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon size={28} className="sm:h-10 sm:w-10" />
          </span>

          {/* Stat chip */}
          <div className="absolute right-0 top-2 z-20 flex items-center gap-2 rounded-xl border border-amber-200 bg-white px-2.5 py-1.5 shadow-card sm:-right-1 sm:-top-1">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-white">
              <TrendingUp size={14} />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-extrabold">+248</p>
              <p className="text-[9px] text-ink/60">new leads today</p>
            </div>
          </div>

          {/* Reply-time chip (tablet/desktop only) */}
          <div className="absolute left-0 top-[38%] z-20 hidden items-center gap-2 rounded-xl border border-brand/10 bg-white px-2.5 py-1.5 shadow-card sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-light text-brand">
              <Zap size={14} />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-extrabold">2 sec</p>
              <p className="text-[9px] text-ink/60">avg. reply time</p>
            </div>
          </div>

          {/* Robot + Chat: neat row on mobile, floating layers on sm+ */}
          <div className="relative z-20 -mt-5 flex items-end gap-2 sm:contents">
            <div className="float w-[30%] max-w-[110px] shrink-0 sm:absolute sm:bottom-0 sm:left-0 sm:z-10 sm:w-[24%] sm:max-w-[170px]">
              <Robot />
            </div>
            <div className="min-w-0 flex-1 sm:absolute sm:bottom-0 sm:right-0 sm:z-20 sm:w-[52%] sm:flex-none">
              <ChatCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}