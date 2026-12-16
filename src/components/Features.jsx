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

/* ---------- shared bits ---------- */

const lightCard =
  'border-brand/10 bg-white shadow-card hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10'
const darkCard =
  'border-transparent bg-gradient-to-br from-brand-dark via-brand-dark to-brand text-white shadow-xl shadow-brand/25 hover:shadow-2xl hover:shadow-brand/30'

const purpleTile =
  'bg-brand-light text-brand-dark ring-brand/10 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-brand-dark group-hover:text-white'

function Card({ className = '', dark = false, children }) {
  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
        dark ? darkCard : lightCard
      } ${className}`}
    >
      {dark && (
        <>
          <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        </>
      )}
      {children}
      {!dark && (
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-orange-500 to-amber-400 transition-transform duration-500 group-hover:scale-x-100" />
      )}
    </article>
  )
}

function Head({ icon: Icon, tag, tile = purpleTile, tagClass = 'bg-brand-light text-brand-dark' }) {
  return (
    <div className="relative flex items-center justify-between">
      <span
        className={`grid h-12 w-12 place-items-center rounded-2xl shadow-sm ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-14 sm:w-14 ${tile}`}
      >
        <Icon size={24} strokeWidth={1.8} />
      </span>
      <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider ${tagClass}`}>{tag}</span>
    </div>
  )
}

const panel = 'rounded-2xl bg-brand-light/60 p-3 ring-1 ring-brand/10'

/* ---------- mini visuals ---------- */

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
      <p className="ml-auto w-fit max-w-[88%] rounded-xl rounded-tr-none bg-white px-3 py-2 text-xs font-medium shadow-sm">
        Do you deliver on weekends?
      </p>
      <div className="mt-2 flex items-end gap-2">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-dark text-white">
          <Sparkles size={13} />
        </span>
        <p className="rounded-xl rounded-bl-none bg-white px-3 py-2 text-xs font-medium shadow-sm">
          Yes! We deliver 7 days a week 🚚
        </p>
      </div>
      <div className="mt-2 flex items-center gap-1 pl-9" aria-hidden="true">
        {[0, 150, 300].map((d) => (
          <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand/50" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-bold shadow-sm">
        <span className="flex items-center gap-1.5 text-ink/70">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" /> AI agent online
        </span>
        <span className="text-brand-dark">24/7</span>
      </div>
    </div>
  )
}

function BulkVisual() {
  const avatars = ['bg-brand', 'bg-[#25D366]', 'bg-orange-400', 'bg-brand-dark']
  return (
    <div className={panel}>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {avatars.map((c, i) => (
            <span key={i} className={`grid h-7 w-7 place-items-center rounded-full border-2 border-white text-white ${c}`}>
              <Users size={12} />
            </span>
          ))}
          <span className="grid h-7 min-w-7 place-items-center rounded-full border-2 border-white bg-white px-1 text-[9px] font-extrabold text-brand-dark">
            +2.5k
          </span>
        </div>
        <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">Sent</span>
      </div>
      <p className="mt-3 text-[11px] font-bold text-ink/80">Festive Offer · 20% OFF</p>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white">
        <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-brand to-brand-dark" />
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-ink/60">
        <span>2,300 / 2,500 delivered</span>
        <span>92%</span>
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
      {steps.map(({ day, text, state }) => (
        <li key={day} className="flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-2 shadow-sm">
          <span
            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
              state === 'done'
                ? 'bg-green-100 text-green-600'
                : state === 'next'
                ? 'bg-gradient-to-br from-orange-500 to-amber-400 text-white'
                : 'bg-brand-light text-brand'
            }`}
          >
            {state === 'done' ? <Check size={13} /> : <CalendarCheck size={12} />}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-[10px] font-bold text-ink/50">{day}</p>
            <p className="truncate text-xs font-bold">{text}</p>
          </div>
          {state === 'next' && (
            <span className="ml-auto shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-extrabold text-orange-600">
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
    { name: 'New', n: 12, dot: 'bg-brand', bar: 'bg-brand/10', bars: 3 },
    { name: 'Talking', n: 8, dot: 'bg-amber-400', bar: 'bg-amber-100', bars: 2 },
    { name: 'Won', n: 5, dot: 'bg-green-500', bar: 'bg-green-100', bars: 1 }
  ]
  return (
    <div className={`grid grid-cols-3 gap-2 ${panel} p-2.5`}>
      {cols.map((c) => (
        <div key={c.name} className="rounded-xl bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between text-[10px] font-extrabold">
            <span className="flex items-center gap-1">
              <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
              {c.name}
            </span>
            <span className="text-ink/50">{c.n}</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {Array.from({ length: c.bars }).map((_, i) => (
              <span key={i} className={`block h-6 rounded-md ${c.bar}`} />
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
    ['Priya Sharma', '+91 97•••• 8830', 'New', 'bg-brand-light text-brand-dark'],
    ['Rohan Verma', '+91 99•••• 1207', 'Won', 'bg-green-100 text-green-700']
  ]
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-brand/15">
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
          <span key={h} className="bg-green-50 px-2.5 py-1.5 font-extrabold text-ink/70">
            {h}
          </span>
        ))}
        {rows.map(([name, phone, status, tone]) => (
          <div key={name} className="contents">
            <span className="truncate border-t border-brand/10 px-2.5 py-1.5 font-semibold">{name}</span>
            <span className="truncate border-t border-brand/10 px-2.5 py-1.5 text-ink/60">{phone}</span>
            <span className="border-t border-brand/10 px-2.5 py-1.5">
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold ${tone}`}>{status}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- section ---------- */

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      {/* background */}
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-56 w-56 rounded-full bg-amber-300/15 blur-3xl sm:h-80 sm:w-80" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgb(124 58 237 / .12) 1px, transparent 1px)',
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

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink/75 sm:mt-5 sm:text-lg">
            Powerful tools to automate, manage and grow your business on WhatsApp.
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {/* 1 - WhatsApp Automation (wide, dark hero card) */}
          <Card dark className="sm:col-span-2 md:grid md:grid-cols-2 md:items-center md:gap-6 lg:gap-8">
            <div className="relative">
              <Head
                icon={WhatsAppIcon}
                tag="AUTOMATION"
                tile="bg-[#25D366] text-white ring-white/30"
                tagClass="bg-white/15 text-white"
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
          <Card>
            <Head icon={Bot} tag="AI POWERED" tagClass="bg-amber-100 text-orange-600" />
            <h3 className="mt-5 text-lg font-extrabold leading-tight sm:text-xl">AI Agents</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ink/75 sm:text-sm">
              Use AI to answer customer queries and assist 24/7.
            </p>
            <div className="mt-4">
              <AIVisual />
            </div>
          </Card>

          {/* 3 - Bulk Messaging */}
          <Card>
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
          <Card>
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
          <Card>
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
          <Card className="sm:col-span-2 lg:col-span-3 md:grid md:grid-cols-2 md:items-center md:gap-8">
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
          <p className="text-sm font-bold text-ink/80 sm:text-base">Ready to put your WhatsApp on autopilot?</p>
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
