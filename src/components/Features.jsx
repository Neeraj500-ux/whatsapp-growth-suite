import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { ArrowRight, Bot, CalendarCheck, Check, CheckCheck, Layers, RefreshCw, Send, Sparkles, Users } from 'lucide-react'

/* Real WhatsApp logo (same one used in Hero - move to a shared file if you like) */
function WhatsAppIcon({ size = 24, className = '', strokeWidth, ...rest }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

/* ---------- animations (self-contained, no tailwind.config changes needed) ---------- */

const css = `
@keyframes fx-up{from{opacity:0;transform:translateY(32px) scale(.96)}to{opacity:1;transform:none}}
@keyframes fx-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes fx-pop{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:none}}
@keyframes fx-row{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
@keyframes fx-fill{from{width:0}to{width:92%}}
@keyframes fx-shine{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}
@keyframes fx-ring{0%{box-shadow:0 0 0 0 rgba(37,211,102,.55)}100%{box-shadow:0 0 0 9px rgba(37,211,102,0)}}
@keyframes fx-blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(24px,-18px) scale(1.08)}}
@keyframes fx-bar{0%,100%{opacity:1}50%{opacity:.55}}

.fx-float{display:inline-block;animation:fx-float 4s ease-in-out infinite}
.fx-blob{animation:fx-blob 12s ease-in-out infinite}
.fx-blob-2{animation:fx-blob 15s ease-in-out infinite reverse}

.fx-card.fx-pre{opacity:0}
.fx-card.fx-in{animation:fx-up .8s cubic-bezier(.22,1,.36,1) backwards}

.fx-pop,.fx-row{opacity:0}
.fx-in .fx-pop{animation:fx-pop .5s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}
.fx-in .fx-row{animation:fx-row .55s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0ms)}

.fx-fill{width:0}
.fx-in .fx-fill{animation:fx-fill 1.8s cubic-bezier(.22,1,.36,1) .5s both}
.fx-shine{animation:fx-shine 2.4s ease-in-out infinite}
.fx-ring{animation:fx-ring 1.6s ease-out infinite}
.fx-bar{animation:fx-bar 2.6s ease-in-out infinite;animation-delay:var(--d,0ms)}

.fx-chat{
  background-color:#EFEAE2;
  background-image:radial-gradient(rgba(7,94,84,.10) 1px,transparent 1.3px);
  background-size:14px 14px;
}

@media (prefers-reduced-motion:reduce){
  .fx-card,.fx-card *,.fx-float,.fx-blob,.fx-blob-2{animation:none !important}
  .fx-card.fx-pre,.fx-pop,.fx-row{opacity:1 !important}
  .fx-fill{width:92% !important}
}
`

const InView = createContext(false)

function CountUp({ to, duration = 1600, suffix = '' }) {
  const seen = useContext(InView)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen) return
    let raf
    let start
    const tick = (t) => {
      if (!start) start = t
      const p = Math.min((t - start) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to, duration])

  return (
    <>
      {n.toLocaleString('en-US')}
      {suffix}
    </>
  )
}

/* ---------- shared bits ---------- */

const lightCard =
  'border-[#25D366]/20 bg-white shadow-card hover:border-[#25D366]/50 hover:shadow-xl hover:shadow-[#25D366]/15'
const darkCard =
  'border-transparent bg-gradient-to-br from-brand-dark via-brand-dark to-brand text-white shadow-xl shadow-brand/25 hover:shadow-2xl hover:shadow-brand/30'

const waTile =
  'bg-[#E7FFDB] text-[#128C7E] ring-[#25D366]/25 group-hover:bg-gradient-to-br group-hover:from-[#25D366] group-hover:to-[#128C7E] group-hover:text-white'

function Card({ className = '', dark = false, delay = 0, children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <InView.Provider value={seen}>
      <article
        ref={ref}
        style={{ animationDelay: `${delay}ms` }}
        className={`fx-card ${seen ? 'fx-in' : 'fx-pre'} group relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
          dark ? darkCard : lightCard
        } ${className}`}
      >
        {dark && (
          <>
            <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />
            <span className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          </>
        )}
        {!dark && (
          <span className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#25D366]/10 blur-2xl transition-colors duration-500 group-hover:bg-[#25D366]/25" />
        )}
        {children}
        {!dark && (
          <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#25D366] via-[#34E07F] to-[#128C7E] transition-transform duration-500 group-hover:scale-x-100" />
        )}
      </article>
    </InView.Provider>
  )
}

function Head({
  icon: Icon,
  tag,
  tile = waTile,
  tagClass = 'bg-[#E7FFDB] text-[#075E54]',
  float = true
}) {
  return (
    <div className="relative flex items-center justify-between">
      <span className={float ? 'fx-float' : ''}>
        <span
          className={`grid h-12 w-12 place-items-center rounded-2xl shadow-sm ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-14 sm:w-14 ${tile}`}
        >
          <Icon size={24} strokeWidth={1.8} />
        </span>
      </span>
      <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider ${tagClass}`}>{tag}</span>
    </div>
  )
}

const panelBase = 'fx-chat rounded-2xl ring-1 ring-[#25D366]/20'
const panel = `${panelBase} p-3`

/* ---------- mini visuals ---------- */

/* Dark purple card visual - unchanged */
function WhatsAppVisual() {
  const flow = ['New message', 'Auto-reply', 'Lead saved']
  return (
    <div className="relative rounded-2xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur sm:p-4">
      <div className="space-y-2 text-xs">
        <p className="max-w-[80%] rounded-xl rounded-tl-none bg-white px-3 py-2 font-medium text-ink shadow-sm">
          Hi! I want to know your pricing 👋
        </p>
        <p className="ml-auto max-w-[88%] rounded-xl rounded-tr-none bg-[#DCF8C6] px-3 py-2 font-medium text-ink shadow-sm">
          Sure! Sending our plans now 📄
          <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-ink/50">
            Auto-reply · 2s <CheckCheck size={12} className="text-sky-500" />
          </span>
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
        {flow.map((s, i) => (
          <span key={s} className="flex items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-1 ${
                i === flow.length - 1 ? 'bg-gradient-to-r from-orange-500 to-amber-400 text-white' : 'bg-white/15 text-white'
              }`}
            >
              {s}
            </span>
            {i < flow.length - 1 && <ArrowRight size={12} className="text-white/60" />}
          </span>
        ))}
      </div>
    </div>
  )
}

function AIVisual() {
  return (
    <div className={panel}>
      <p
        style={{ '--d': '200ms' }}
        className="fx-pop ml-auto w-fit max-w-[88%] rounded-xl rounded-tr-none bg-[#D9FDD3] px-3 py-2 text-xs font-medium shadow-sm"
      >
        Do you deliver on weekends?
        <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-ink/50">
          10:42 <CheckCheck size={12} className="text-[#53BDEB]" />
        </span>
      </p>

      <div style={{ '--d': '1000ms' }} className="fx-pop mt-2 flex items-end gap-2">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-sm">
          <Sparkles size={13} />
        </span>
        <p className="rounded-xl rounded-bl-none bg-white px-3 py-2 text-xs font-medium shadow-sm">
          Yes! We deliver 7 days a week 🚚
        </p>
      </div>

      <div style={{ '--d': '1500ms' }} className="fx-pop mt-2 flex items-center gap-1 pl-9" aria-hidden="true">
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#128C7E]/60"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-bold shadow-sm">
        <span className="flex items-center gap-1.5 text-ink/70">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
          </span>
          AI agent online
        </span>
        <span className="text-[#128C7E]">24/7</span>
      </div>
    </div>
  )
}

function BulkVisual() {
  const avatars = ['bg-[#25D366]', 'bg-[#128C7E]', 'bg-[#34B7F1]', 'bg-[#075E54]']
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {avatars.map((c, i) => (
            <span
              key={i}
              style={{ '--d': `${i * 120}ms` }}
              className={`fx-pop grid h-7 w-7 place-items-center rounded-full border-2 border-white text-white ${c}`}
            >
              <Users size={12} />
            </span>
          ))}
          <span
            style={{ '--d': '520ms' }}
            className="fx-pop grid h-7 min-w-7 place-items-center rounded-full border-2 border-white bg-white px-1 text-[9px] font-extrabold text-[#075E54]"
          >
            +2.5k
          </span>
        </div>
        <span className="rounded-full bg-[#DCF8C6] px-2 py-0.5 text-[10px] font-bold text-[#075E54]">Sent</span>
      </div>

      <p className="mt-3 text-[11px] font-bold text-ink/80">Festive Offer · 20% OFF</p>
      <div className="relative mt-1.5 h-2 overflow-hidden rounded-full bg-white">
        <div className="fx-fill relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E]">
          <span className="fx-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[10px] font-semibold text-ink/60">
        <span className="flex items-center gap-1">
          <CheckCheck size={12} className="text-[#53BDEB]" />
          <CountUp to={2300} /> / 2,500 delivered
        </span>
        <span className="font-extrabold text-[#128C7E]">
          <CountUp to={92} suffix="%" />
        </span>
      </div>
    </div>
  )
}

function FollowVisual() {
  const steps = [
    { day: 'Day 1', text: 'Welcome message', state: 'done' },
    { day: 'Day 3', text: 'Reminder scheduled', state: 'next' },
    { day: 'Day 7', text: 'Special offer', state: 'later' }
  ]
  return (
    <ol className={`space-y-2 ${panel}`}>
      {steps.map(({ day, text, state }, i) => (
        <li
          key={day}
          style={{ '--d': `${i * 220 + 150}ms` }}
          className="fx-row flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-2 shadow-sm"
        >
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
              state === 'done'
                ? 'bg-[#DCF8C6] text-[#128C7E]'
                : state === 'next'
                ? 'fx-ring bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {state === 'done' ? <Check size={13} strokeWidth={3} /> : <CalendarCheck size={12} />}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-[10px] font-bold text-ink/50">{day}</p>
            <p className="truncate text-xs font-bold">{text}</p>
          </div>
          {state === 'next' && (
            <span className="ml-auto shrink-0 rounded-full bg-[#E7FFDB] px-2 py-0.5 text-[9px] font-extrabold text-[#128C7E]">
              Next
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function CRMVisual() {
  const cols = [
    { name: 'New', n: 12, dot: 'bg-sky-400', bar: 'bg-sky-100', bars: 3 },
    { name: 'Talking', n: 8, dot: 'bg-amber-400', bar: 'bg-amber-100', bars: 2 },
    { name: 'Won', n: 5, dot: 'bg-[#25D366]', bar: 'bg-[#DCF8C6]', bars: 1 }
  ]
  return (
    <div className={`grid grid-cols-3 gap-2 ${panelBase} p-2.5`}>
      {cols.map((c, ci) => (
        <div
          key={c.name}
          style={{ '--d': `${ci * 180 + 100}ms` }}
          className="fx-row rounded-xl bg-white p-2 shadow-sm"
        >
          <div className="flex items-center justify-between text-[10px] font-extrabold">
            <span className="flex items-center gap-1">
              <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
              {c.name}
            </span>
            <span className="text-ink/50">{c.n}</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {Array.from({ length: c.bars }).map((_, i) => (
              <span
                key={i}
                style={{ '--d': `${ci * 350 + i * 250}ms` }}
                className={`fx-bar block h-6 rounded-md ${c.bar}`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function SheetsVisual() {
  const rows = [
    ['Aarav Mehta', '+91 98•••• 4521', 'Hot', 'bg-orange-100 text-orange-600'],
    ['Priya Sharma', '+91 97•••• 8830', 'New', 'bg-sky-100 text-sky-700'],
    ['Rohan Verma', '+91 99•••• 1207', 'Won', 'bg-[#DCF8C6] text-[#075E54]'],
    ['Neha Singh', '+91 96•••• 3342', 'New', 'bg-sky-100 text-sky-700']
  ]
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#25D366]/25">
      <div className="flex items-center justify-between bg-[#188038] px-3 py-2 text-white">
        <span className="flex items-center gap-1.5 text-[11px] font-bold">
          <Layers size={13} /> Leads – Google Sheets
        </span>
        <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold">
          <RefreshCw size={10} className="animate-spin [animation-duration:3s]" /> Synced
        </span>
      </div>
      <div className="grid grid-cols-[1.2fr_1.3fr_0.7fr] text-[10px] sm:text-[11px]">
        {['Name', 'Phone', 'Status'].map((h) => (
          <span key={h} className="bg-[#E7FFDB] px-2.5 py-1.5 font-extrabold text-[#075E54]">
            {h}
          </span>
        ))}
        {rows.map(([name, phone, status, tone], i) => {
          const d = { '--d': `${i * 260 + 200}ms` }
          const isNew = i === rows.length - 1
          return (
            <div key={name} className="contents">
              <span style={d} className="fx-row truncate border-t border-[#25D366]/15 px-2.5 py-1.5 font-semibold">
                {name}
              </span>
              <span style={d} className="fx-row truncate border-t border-[#25D366]/15 px-2.5 py-1.5 text-ink/60">
                {phone}
              </span>
              <span style={d} className="fx-row border-t border-[#25D366]/15 px-2.5 py-1.5">
                <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${tone} ${isNew ? 'animate-pulse' : ''}`}>
                  {status}
                </span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- section ---------- */

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <style>{css}</style>

      {/* background */}
      <div className="fx-blob pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="fx-blob-2 pointer-events-none absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-[#25D366]/15 blur-3xl sm:h-80 sm:w-80" />
      <div className="fx-blob pointer-events-none absolute left-1/3 top-1/2 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl sm:h-72 sm:w-72" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgb(37 211 102 / .16) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)'
        }}
      />

      <div className="container-x relative">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-orange-500" />
            POWERFUL FEATURES
          </span>

          <h2 className="mt-4 text-[28px] font-extrabold leading-[1.18] sm:text-4xl lg:text-[44px]">
            Everything Your Business Needs.{' '}
            <span className="relative inline-block bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent lg:mt-2">
              All in One Place.
              <svg
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2 w-full"
                aria-hidden="true"
              >
                <path d="M2 8 Q75 0 150 6 T298 4" fill="none" stroke="rgb(250 204 21)" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="font-bold mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/75 sm:mt-5 sm:text-[19px]">
            Powerful tools to automate, manage and grow your business on WhatsApp.
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {/* 1 - WhatsApp Automation (wide, dark purple hero card - unchanged) */}
          <Card dark className="sm:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-6 lg:gap-8">
            <div className="relative">
              <Head
                icon={WhatsAppIcon}
                tag="AUTOMATION"
                tile="bg-[#25D366] text-white ring-white/30"
                tagClass="bg-white/15 text-white"
                float={false}
              />
              <h3 className="mt-5 text-xl font-extrabold leading-tight sm:text-2xl">WhatsApp Automation</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                Automate your conversations, replies and business workflows.
              </p>
            </div>
            <div className="relative mt-5 md:mt-0">
              <WhatsAppVisual />
            </div>
          </Card>

          {/* 2 - AI Agents */}
          <Card delay={120}>
            <Head icon={Bot} tag="AI POWERED" />
            <h3 className="mt-5 text-lg font-extrabold leading-tight sm:text-xl">AI Agents</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/75 sm:text-sm">
              Use AI to answer customer queries and assist 24/7.
            </p>
            <div className="mt-4">
              <AIVisual />
            </div>
          </Card>

          {/* 3 - Bulk Messaging */}
          <Card delay={80}>
            <Head icon={Send} tag="BROADCAST" />
            <h3 className="mt-5 text-lg font-extrabold leading-tight sm:text-xl">Bulk Messaging</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/75 sm:text-sm">
              Send updates, offers and announcements to your customers.
            </p>
            <div className="mt-4">
              <BulkVisual />
            </div>
          </Card>

          {/* 4 - Automated Follow-ups */}
          <Card delay={160}>
            <Head icon={CalendarCheck} tag="FOLLOW-UPS" />
            <h3 className="mt-5 text-lg font-extrabold leading-tight sm:text-xl">Automated Follow-ups</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/75 sm:text-sm">
              Never miss a lead. Set scheduled follow-ups and reminders.
            </p>
            <div className="mt-4">
              <FollowVisual />
            </div>
          </Card>

          {/* 5 - CRM Integration */}
          <Card delay={240}>
            <Head icon={Users} tag="CRM" />
            <h3 className="mt-5 text-lg font-extrabold leading-tight sm:text-xl">CRM Integration</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/75 sm:text-sm">
              Manage your leads, customers and deals in a simple CRM.
            </p>
            <div className="mt-4">
              <CRMVisual />
            </div>
          </Card>

          {/* 6 - Google Sheets (wide) */}
          <Card delay={120} className="sm:col-span-2 lg:col-span-3 md:grid md:grid-cols-2 md:items-center md:gap-8">
            <div>
              <Head
                icon={Layers}
                tag="SYNC"
                tile="bg-green-100 text-green-700 ring-green-200 group-hover:bg-[#188038] group-hover:text-white"
                tagClass="bg-green-100 text-green-700"
              />
              <h3 className="mt-5 text-xl font-extrabold leading-tight sm:text-2xl">Google Sheets Integration</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                Sync your leads, chats and customer data with Google Sheets.
              </p>
            </div>
            <div className="mt-5 md:mt-0">
              <SheetsVisual />
            </div>
          </Card>
        </div>

        {/* Bottom CTA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 text-center sm:mt-12 sm:flex-row sm:gap-5">
          <a
            href="#pricing"
            className="group relative inline-flex w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark bg-[length:200%_100%] py-3 pl-7 pr-3 text-[15px] font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-brand/40 active:translate-y-0 sm:w-auto sm:max-w-none"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">View Pricing</span>
            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-brand-dark transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight size={17} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}