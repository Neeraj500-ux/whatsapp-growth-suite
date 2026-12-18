import {
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  Clock,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import Robot from './Robot'
import { openLeadForm } from '../leadForm'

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

/* Assurance items: each icon has its own small "live" motion
   (click = pointer taps, tick = clock wiggles, ping = pulse ring).
   `short` = label on mobile, `label` = full label on sm and up. */
const assurances = [
  {
    icon: MousePointerClick,
    label: 'No coding needed',
    short: 'No coding needed',
    tone: 'bg-gradient-to-br from-brand-light to-white text-brand ring-brand/20',
    motion: 'click',
  },
  {
    icon: Clock,
    label: 'Quick setup, no waiting',
    short: 'Quick setup',
    tone: 'bg-gradient-to-br from-amber-100 to-amber-50 text-orange-600 ring-amber-200',
    motion: 'tick',
  },
  {
    icon: WhatsAppIcon,
    label: 'Works with WhatsApp Business',
    short: 'WhatsApp Business',
    tone: 'bg-gradient-to-br from-[#25D366]/25 to-[#25D366]/5 text-[#128C7E] ring-[#25D366]/30',
    motion: 'ping',
  },
]

const nav = ['Dashboard', 'Leads', 'Automations', 'Campaigns', 'Reports']

/* Floating icons in the background.
   They rise through the FULL height of the hero section (mobile + desktop),
   because the animation uses `bottom: 100%` instead of a fixed pixel distance.
   [left %, size px, rise duration s, delay s, icon, color, sway duration s] */
const floaters = [
  [3, 30, 14, 0, 'chat', 'brand', 4],
  [10, 24, 17, 5, 'check', 'green', 5],
  [18, 34, 15, 8, 'zap', 'amber', 4.5],
  [27, 28, 18, 2, 'chat', 'green', 5.5],
  [36, 36, 16, 10, 'spark', 'brand', 4],
  [45, 26, 19, 4, 'check', 'brand', 6],
  [54, 34, 15, 7, 'chat', 'brand', 4.5],
  [63, 28, 18, 12, 'trend', 'green', 5],
  [72, 36, 16, 1, 'zap', 'amber', 4],
  [80, 26, 19, 6, 'check', 'green', 5.5],
  [87, 34, 15, 9, 'chat', 'green', 4.5],
  [93, 28, 17, 3, 'spark', 'brand', 5],
  [58, 24, 20, 14, 'check', 'amber', 6],
  [22, 24, 20, 13, 'trend', 'brand', 5],
]

const floaterTone = {
  brand: 'bg-brand/15 text-brand ring-brand/25',
  green: 'bg-[#25D366]/20 text-[#128C7E] ring-[#25D366]/30',
  amber: 'bg-amber-300/30 text-orange-600 ring-amber-300/40',
}

const floaterIcons = {
  chat: MessageCircle,
  check: CheckCheck,
  zap: Zap,
  spark: Sparkles,
  trend: TrendingUp,
}

/* Small self-contained keyframes for the assurance pills, floating icons
   and the big Crewflow name. They switch off for people who prefer reduced motion. */
const css = `
@keyframes hr-pill-in { from { opacity: 0; transform: translateY(10px) scale(.97) } to { opacity: 1; transform: none } }
@keyframes hr-click   { 0%,55%,100% { transform: translate(0,0) scale(1) } 68% { transform: translate(1.5px,1.5px) scale(.82) } 80% { transform: translate(0,0) scale(1.08) } }
@keyframes hr-tick    { 0%,100% { transform: rotate(0) } 25% { transform: rotate(-14deg) } 75% { transform: rotate(14deg) } }
@keyframes hr-ping    { 0% { transform: scale(1); opacity: .55 } 80%,100% { transform: scale(1.8); opacity: 0 } }

/* Rise from the bottom of the hero ALL the way to its top edge. */
@keyframes hr-rise {
  0%   { bottom: -60px; opacity: 0 }
  8%   { opacity: .95 }
  88%  { opacity: .6 }
  100% { bottom: 100%; opacity: 0 }
}
/* Gentle left-right drift + tilt while rising */
@keyframes hr-sway {
  0%,100% { transform: translateX(-7px) rotate(-8deg) scale(1) }
  50%     { transform: translateX(7px) rotate(8deg) scale(1.08) }
}
/* Big brand name: slow glint */
@keyframes hr-name { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }

/* Mobile heading: exactly 2 lines. !important so global h1 styles can't override it */
h1.hr-h1 { font-size: clamp(20px, 7.4vw, 37px) !important; line-height: 1.2 !important; }
h1.hr-h1 .hr-l { display: block; white-space: nowrap; }
@media (min-width: 640px) {
  h1.hr-h1 { font-size: 3rem !important; line-height: 1.12 !important; }
  h1.hr-h1 .hr-l { white-space: normal; }
}
@media (min-width: 1024px) { h1.hr-h1 { font-size: 56px !important; } }

.hr-pill  { animation: hr-pill-in .6s ease-out both }
.hr-click { animation: hr-click 2.6s ease-in-out infinite }
.hr-tick  { animation: hr-tick 2.6s ease-in-out infinite }
.hr-ping  { animation: hr-ping 2.2s cubic-bezier(0,0,.2,1) infinite }
.hr-float-icon { position: absolute; bottom: -60px; opacity: 0; animation: hr-rise linear infinite; will-change: bottom, opacity }
.hr-sway { animation: hr-sway ease-in-out infinite }

/* Big brand name (same idea as the footer, tuned for a light background):
   soft purple with a slow orange glint. The bottom fade is gentle so the
   whole word stays readable on mobile. */
.hr-name {
  background-image: linear-gradient(100deg, rgba(124,58,237,.2) 30%, rgba(249,115,22,.75) 50%, rgba(124,58,237,.2) 70%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1px rgba(124,58,237,.16);
  -webkit-mask-image: linear-gradient(to bottom, #000 55%, rgba(0,0,0,.35) 100%);
  mask-image: linear-gradient(to bottom, #000 55%, rgba(0,0,0,.35) 100%);
  animation: hr-name 7s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .hr-pill, .hr-click, .hr-tick, .hr-ping, .hr-float-icon, .hr-sway, .hr-name { animation: none !important }
  .hr-ping, .hr-float-icon { display: none }
}
`

function Dashboard() {
  return (
    <div className="relative rounded-2xl border-[3px] border-brand/30 bg-white p-2 pb-4 shadow-card sm:border-[6px] sm:p-3 sm:pb-16">
      {/* window top bar */}
      <div className="mb-2 flex items-center gap-1.5 sm:mb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-brand/25 sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-brand/25 sm:h-2 sm:w-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-brand/25 sm:h-2 sm:w-2" />
        <span className="ml-2 flex h-3.5 max-w-[130px] flex-1 items-center rounded-full bg-brand/[0.07] px-2 text-[7px] font-semibold text-ink/40 sm:ml-3 sm:h-4 sm:max-w-[150px] sm:text-[8px]">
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
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            <div className="rounded-lg border border-brand/15 px-2 py-1.5 sm:p-2">
              <p className="text-[9px] text-ink/70 sm:text-[10px]">Total Leads</p>
              <p className="text-base font-extrabold leading-tight sm:text-xl">1,248</p>
              <p className="text-[9px] font-bold text-green-600 sm:text-[10px]">↑ +18%</p>
            </div>
            <div className="rounded-lg border border-brand/15 px-2 py-1.5 sm:p-2">
              <p className="text-[9px] text-ink/70 sm:text-[10px]">Conversion</p>
              <p className="text-base font-extrabold leading-tight sm:text-xl">42%</p>
              <p className="text-[9px] font-bold text-green-600 sm:text-[10px]">↑ +12%</p>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 text-[9px] font-semibold text-ink/60 sm:mt-3 sm:text-[10px]">
            <span className="truncate">Leads this week</span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-1.5 py-0.5 font-bold text-green-600">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" /> Live
              </span>
              <span className="rounded bg-brand-light px-1.5 py-0.5 text-brand-dark">7 days</span>
            </span>
          </div>

          {/* Mobile chart (shorter crop so the card takes less height) */}
          <svg
            viewBox="-6 0 252 70"
            className="mt-1 w-full overflow-visible sm:hidden"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroGraphM" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="rgb(124 58 237)" stopOpacity=".28" />
                <stop offset="1" stopColor="rgb(124 58 237)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[22, 44].map((y) => (
              <line
                key={y}
                x1="0"
                x2="238"
                y1={y}
                y2={y}
                stroke="rgb(124 58 237)"
                strokeOpacity=".1"
                strokeDasharray="3 4"
              />
            ))}
            <path
              d="M0 60 L30 50 L60 54 L90 36 L120 43 L150 27 L180 33 L210 14 L234 8 L234 70 L0 70Z"
              fill="url(#heroGraphM)"
            />
            <path
              d="M0 60 L30 50 L60 54 L90 36 L120 43 L150 27 L180 33 L210 14 L234 8"
              fill="none"
              stroke="rgb(124 58 237)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="234" cy="8" r="8" fill="rgb(250 204 21)" fillOpacity=".25" />
            <circle cx="234" cy="8" r="4.5" fill="rgb(250 204 21)" stroke="rgb(249 115 22)" strokeWidth="2" />
          </svg>

          {/* Chart for sm and up */}
          <svg
            viewBox="-6 0 252 90"
            className="mt-1 hidden w-full overflow-visible sm:block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroGraph" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="rgb(124 58 237)" stopOpacity=".28" />
                <stop offset="1" stopColor="rgb(124 58 237)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 45, 70].map((y) => (
              <line
                key={y}
                x1="0"
                x2="238"
                y1={y}
                y2={y}
                stroke="rgb(124 58 237)"
                strokeOpacity=".1"
                strokeDasharray="3 4"
              />
            ))}
            <path
              d="M0 75 L30 62 L60 68 L90 45 L120 54 L150 34 L180 42 L210 17 L234 9 L234 90 L0 90Z"
              fill="url(#heroGraph)"
            />
            <path
              d="M0 75 L30 62 L60 68 L90 45 L120 54 L150 34 L180 42 L210 17 L234 9"
              fill="none"
              stroke="rgb(124 58 237)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="234" cy="9" r="9" fill="rgb(250 204 21)" fillOpacity=".25" />
            <circle cx="234" cy="9" r="5" fill="rgb(250 204 21)" stroke="rgb(249 115 22)" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ChatCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-card">
      <div className="flex items-center gap-2 bg-[#075E54] px-2.5 py-1.5 text-white sm:gap-2.5 sm:px-3 sm:py-2">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#25D366] text-white sm:h-8 sm:w-8">
          <WhatsAppIcon size={16} />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[11px] font-bold sm:text-xs">Your Business</p>
          <p className="flex items-center gap-1 text-[9px] text-white/80 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" /> Auto-reply on
          </p>
        </div>
      </div>

      <div className="space-y-1.5 bg-[#ECE5DD] p-2.5 text-[10px] leading-snug text-ink sm:space-y-2 sm:p-3 sm:text-xs">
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

/* ------------------------------------------------------------------ */
/* Assurance bar: 3 EQUAL columns at every screen size, so nothing     */
/* can ever be cut off. Icon tile on top, label below (wraps if long). */
/* Mobile: short labels.  sm and up: full labels.                      */
/* ------------------------------------------------------------------ */
function Assurances() {
  return (
    <ul className="mx-auto mt-4 grid w-full max-w-md grid-cols-3 divide-x divide-brand/10 overflow-hidden rounded-2xl border border-brand/15 bg-white/85 shadow-card backdrop-blur sm:mt-7 sm:max-w-xl lg:mx-0">
      {assurances.map(({ icon: Icon, label, short, tone, motion }, i) => (
        <li
          key={label}
          style={{ animationDelay: `${0.3 + i * 0.12}s` }}
          className="hr-pill group flex min-w-0 flex-col items-center justify-start gap-1.5 px-1.5 py-2.5 text-center text-[11px] font-bold leading-tight text-ink/85 transition-colors duration-300 hover:bg-brand-light/50 active:bg-brand-light/70 motion-reduce:transition-none sm:gap-2 sm:px-3 sm:py-3 sm:text-xs"
        >
          {/* Icon tile */}
          <span
            className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full shadow-sm ring-1 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none ${tone}`}
          >
            {motion === 'ping' && (
              <span
                className="hr-ping absolute inset-0 rounded-full bg-[#25D366]/40"
                aria-hidden="true"
              />
            )}
            <span
              className={`relative inline-flex ${
                motion === 'click' ? 'hr-click' : motion === 'tick' ? 'hr-tick' : ''
              }`}
            >
              <Icon size={16} aria-hidden="true" />
            </span>
          </span>

          {/* Short label on mobile, full label from sm up (wraps, never clipped) */}
          <span className="min-w-0 break-words sm:hidden">{short}</span>
          <span className="hidden min-w-0 break-words sm:inline">{label}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-4 sm:pt-12 lg:pt-16">
      <style>{css}</style>

      {/* soft background glows */}
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand/15 blur-3xl sm:-right-32 sm:h-[480px] sm:w-[480px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-[#25D366]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />

      {/* Floating icons: rise from the very bottom to the very top of the hero */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {floaters.map(([left, size, dur, delay, icon, tone, sway], i) => {
          const Icon = floaterIcons[icon]
          return (
            <span
              key={i}
              className="hr-float-icon"
              style={{
                left: `${left}%`,
                animationDuration: `${dur}s`,
                animationDelay: `${delay}s`,
              }}
            >
              <span
                className={`hr-sway grid place-items-center rounded-full shadow-sm ring-1 ${floaterTone[tone]}`}
                style={{
                  width: size,
                  height: size,
                  animationDuration: `${sway}s`,
                  animationDelay: `${delay}s`,
                }}
              >
                <Icon size={size * 0.5} />
              </span>
            </span>
          )
        })}
      </div>

      {/* gap-3 on mobile (was gap-6) so the visual + brand name move UP */}
      <div className="container-x relative grid items-center gap-3 sm:gap-14 lg:grid-cols-2 lg:gap-10">
        {/* ============ Left content ============ */}
        <div className="text-center lg:text-left">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-orange-500" />
            THE SMARTER WAY TO GROW YOUR BUSINESS
          </span>

          <h1 className="hr-h1 mt-3 font-extrabold sm:mt-5">
            <span className="hr-l">
              Make WhatsApp<span className="sm:hidden"> Your</span>
            </span>
            <span className="hr-l">
              <span className="hidden sm:inline">Your{' '}</span>
              <span className="relative inline-block bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                Ultimate<span className="sm:hidden"> Sales Machine.</span>
                <svg
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-2 w-full sm:hidden"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9 C75 2, 150 2, 225 7 S275 9, 298 3"
                    fill="none"
                    stroke="url(#mobile-underline-gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="mobile-underline-gradient" x1="0" x2="1">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#fbbf24" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </span>
            <span className="relative hidden bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent sm:inline-block">
              Sales Machine.
              <svg
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2 w-full"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C75 2, 150 2, 225 7 S275 9, 298 3"
                  fill="none"
                  stroke="url(#underline-gradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="underline-gradient" x1="0" x2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p className="font-bold mx-auto mt-3 max-w-xl text-base leading-relaxed text-ink/80 sm:mt-6 sm:text-[19px] lg:mx-0">
            Automate Conversations, Capture Leads, Manage Customers And Close More Sales — All From
            One Powerful WhatsApp Platform.
          </p>

          {/* Buttons */}
          <div className="mt-4 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:justify-center sm:gap-3 lg:justify-start">
            <button
              type="button"
              onClick={openLeadForm}
              className="group relative inline-flex min-h-[46px] w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark bg-[length:200%_100%] py-2.5 pl-7 pr-3 text-base font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-brand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-0 sm:min-h-[48px] sm:w-auto sm:py-3.5 sm:pr-3.5 sm:text-[17px]"
            >
              {/* shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Get Started Today</span>
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-brand-dark transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={17} />
              </span>
            </button>

            <a
              href="#pricing"
              className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-2 border-brand/25 bg-white px-7 py-2.5 text-[15px] font-extrabold text-brand-dark shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand-light hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-0 sm:min-h-[48px] sm:w-auto sm:py-3.5 sm:text-base"
            >
              View Pricing
              <ArrowUpRight
                size={18}
                className="text-orange-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Assurance bar (3 equal columns, never clipped) */}
          <Assurances />
        </div>

        {/* ============ Right visual (screenshot section) ============ */}
        <div className="relative mx-auto w-full max-w-[300px] pt-5 min-[380px]:max-w-[320px] sm:max-w-xl sm:pt-7">
          {/* decorative backdrop */}
          <div className="pointer-events-none absolute inset-x-3 bottom-4 top-8 -z-0 rounded-[2rem] bg-gradient-to-br from-brand/10 via-brand-light/60 to-amber-100/50 blur-2xl sm:inset-x-6 sm:bottom-10 sm:top-10" />
          <div
            className="pointer-events-none absolute right-0 top-6 hidden h-40 w-40 opacity-60 sm:block"
            style={{
              backgroundImage: 'radial-gradient(rgb(124 58 237 / .35) 1.5px, transparent 1.5px)',
              backgroundSize: '14px 14px',
            }}
          />

          {/* Leave room for the reply-time chip on larger screens. */}
          <div className="relative ml-auto w-[94%] sm:w-[78%]">
            <Dashboard />
          </div>

          {/* WhatsApp badge: top-left corner on mobile */}
          <span
            className="float absolute -left-1 top-0 z-20 grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 ring-[3px] ring-white sm:left-[6%] sm:top-1 sm:h-[72px] sm:w-[72px] sm:ring-4"
            aria-label="WhatsApp"
            role="img"
          >
            <WhatsAppIcon size={22} className="sm:h-10 sm:w-10" />
          </span>

          {/* Stat chip */}
          <div className="absolute right-0 top-0 z-20 flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-2 py-1 shadow-card sm:-right-1 sm:-top-1 sm:gap-2 sm:px-2.5 sm:py-1.5">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-white sm:h-7 sm:w-7">
              <TrendingUp size={12} />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-extrabold sm:text-xs">+248</p>
              <p className="text-[8px] text-ink/60 sm:text-[9px]">new leads today</p>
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

          {/* On mobile, float the chat and robot just below the weekly leads heading. */}
          <div className="relative z-20 -mt-16 flex items-center gap-1.5 sm:-mt-12 sm:ml-auto sm:w-[80%] sm:items-end sm:gap-4">
            <div className="float min-w-0 flex-1">
              <ChatCard />
            </div>
            <div className="float w-[26%] shrink-0 sm:w-[30%]" style={{ animationDelay: '-2s' }}>
              <Robot />
            </div>
          </div>
        </div>
      </div>

      {/* ===== Big brand name at the very bottom (same style as the footer) =====
          Mobile: tight top padding + slightly taller line-height so the whole word
          sits right under the visual and stays fully visible. */}
      <div
        className="relative select-none overflow-hidden px-3 pb-1 pt-1 text-center sm:pt-14"
        aria-hidden="true"
      >
        <p className="hr-name whitespace-nowrap text-[min(17.5vw,16rem)] font-extrabold leading-[0.95] tracking-tight sm:leading-[0.85]">
          Crewflow
        </p>
      </div>
    </section>
  )
}
