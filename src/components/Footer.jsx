import {
  ArrowUp,
  ArrowUpRight,
  CheckCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react'
import Logo from './Logo'
import Robot from './Robot'

/* Same WhatsApp logo as Hero (single-color SVG, inherits text color) */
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

const links = [
  ['Features', '#features'],
  ['Solutions', '#how-it-works'],
  ['Pricing', '#pricing'],
  ['Integrations', '#integrations'],
  ['FAQ', '#faq'],
]

/* What the product does (plain list, no links) */
const abilities = [
  'Auto replies',
  'Capture leads',
  'Manage customers',
  'Run campaigns',
  'Track reports',
]

/* Replace the URLs with your real profiles */
const socials = [
  [Youtube, 'YouTube', 'https://www.youtube.com/'],
  [Instagram, 'Instagram', 'https://www.instagram.com/'],
  [Linkedin, 'LinkedIn', 'https://www.linkedin.com/'],
]

/* Replace with your real details */
const EMAIL = 'hello@yourbusiness.com'
const PHONE = '+91 00000 00000'
const PHONE_HREF = 'tel:+910000000000'
const LOCATION = 'India'
const HOURS = 'Mon – Sat, 9am – 7pm'
const WHATSAPP_LINK = 'https://wa.me/910000000000?text=Hi%2C%20I%20want%20to%20know%20more'

/* Legal pages: put your real page links here */
const legal = [
  ['Privacy Policy', '#'],
  ['Terms of Service', '#'],
]

/* Floating chat icons: [left %, size px, duration s, delay s, icon] */
const bubbles = [
  [5, 34, 11, 0, 'chat'],
  [17, 26, 14, 3, 'check'],
  [30, 40, 12, 6, 'chat'],
  [44, 28, 15, 1.5, 'check'],
  [58, 36, 13, 4.5, 'chat'],
  [72, 30, 16, 8, 'check'],
  [84, 38, 12, 2.5, 'chat'],
  [94, 26, 14, 7, 'check'],
]

/* Self-contained keyframes. All motion switches off for reduced-motion users. */
const css = `
@keyframes ft-rise   { 0% { transform: translateY(0) scale(.8); opacity: 0 } 15% { opacity: .55 } 85% { opacity: .25 } 100% { transform: translateY(-620px) scale(1.15); opacity: 0 } }
@keyframes ft-q      { 0% { opacity: 0; transform: translateY(6px) } 6%,92% { opacity: 1; transform: none } 98%,100% { opacity: 0 } }
@keyframes ft-typing { 0%,10% { opacity: 0 } 14%,38% { opacity: 1 } 42%,100% { opacity: 0 } }
@keyframes ft-reply  { 0%,42% { opacity: 0; transform: translateY(6px) scale(.97) } 48%,92% { opacity: 1; transform: none } 98%,100% { opacity: 0 } }
@keyframes ft-dot    { 0%,70%,100% { transform: translateY(0); opacity: .45 } 35% { transform: translateY(-3px); opacity: 1 } }
@keyframes ft-ping   { 0% { transform: scale(1); opacity: .6 } 80%,100% { transform: scale(2.4); opacity: 0 } }
@keyframes ft-bob    { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
@keyframes ft-line   { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }
@keyframes ft-wiggle { 0%,70%,100% { transform: rotate(0) } 76% { transform: rotate(-12deg) } 82% { transform: rotate(10deg) } 88% { transform: rotate(-8deg) } 94% { transform: rotate(5deg) } }
@keyframes ft-name   { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }

.ft-bubble { animation: ft-rise linear infinite }
.ft-q      { animation: ft-q 9s ease-in-out infinite }
.ft-typing { animation: ft-typing 9s ease-in-out infinite }
.ft-reply  { animation: ft-reply 9s ease-in-out infinite }
.ft-dot    { animation: ft-dot 1s ease-in-out infinite }
.ft-ping   { animation: ft-ping 2s cubic-bezier(0,0,.2,1) infinite }
.ft-bob    { animation: ft-bob 2.4s ease-in-out infinite }
.ft-line   { background-size: 200% 100%; animation: ft-line 4s linear infinite }
.ft-wiggle { animation: ft-wiggle 4s ease-in-out infinite }

/* Big brand name: soft white with a slow orange glint, fading out at the bottom */
.ft-name {
  background-image: linear-gradient(100deg, rgba(255,255,255,.16) 30%, rgba(251,191,36,.75) 50%, rgba(255,255,255,.16) 70%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255,255,255,.12);
  -webkit-mask-image: linear-gradient(to bottom, #000 35%, transparent 96%);
  mask-image: linear-gradient(to bottom, #000 35%, transparent 96%);
  animation: ft-name 7s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .ft-bubble, .ft-q, .ft-typing, .ft-dot, .ft-ping, .ft-bob, .ft-line, .ft-wiggle, .ft-name { animation: none !important }
  .ft-bubble, .ft-ping, .ft-typing { display: none }
  .ft-reply { animation: none !important; opacity: 1 !important }
}
`

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' })
}

/* Looping mini conversation: question -> typing dots -> auto reply.
   Only rendered on large screens (hidden on mobile and tablet). */
function LiveChat() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2 text-white">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25D366]">
          <WhatsAppIcon size={16} />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-xs font-bold">Your Business</p>
          <p className="flex items-center gap-1.5 text-[10px] text-white/80">
            <span className="relative flex h-1.5 w-1.5">
              <span className="ft-ping absolute inset-0 rounded-full bg-[#25D366]" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-[#25D366]" />
            </span>
            Auto-reply on
          </p>
        </div>
      </div>

      <div className="space-y-2 bg-[#ECE5DD] p-3 text-xs leading-snug text-[#1f1535]">
        <p className="ft-q max-w-[85%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
          Hi! What are your prices? 👋
        </p>

        {/* typing + reply share one cell so nothing jumps */}
        <div className="grid min-h-[58px]">
          <div className="ft-typing col-start-1 row-start-1 ml-auto flex h-7 w-14 items-center justify-center gap-1 rounded-lg rounded-tr-none bg-[#DCF8C6] shadow-sm">
            {[0, 0.15, 0.3].map((d) => (
              <span
                key={d}
                className="ft-dot h-1.5 w-1.5 rounded-full bg-[#128C7E]"
                style={{ animationDelay: `${d}s` }}
              />
            ))}
          </div>
          <p className="ft-reply col-start-1 row-start-1 ml-auto max-w-[90%] self-start rounded-lg rounded-tr-none bg-[#DCF8C6] px-2.5 py-1.5 shadow-sm">
            Hello! Here are our plans. Want a quick demo?
            <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-black/50">
              Just now <CheckCheck size={12} className="text-sky-500" />
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

/* One row in the contact list */
function ContactRow({ icon: Icon, children, href }) {
  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-amber-300 ring-1 ring-white/15 transition group-hover:bg-amber-300 group-hover:text-[#1a0a3d]">
        <Icon size={16} />
      </span>
      <span className="min-w-0 break-words text-left">{children}</span>
    </>
  )
  const cls = 'group flex min-h-[44px] items-center gap-3 text-sm font-semibold text-white/85'
  return href ? (
    <a
      href={href}
      className={`${cls} transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}
    >
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  )
}

export default function Footer() {
  return (
    <footer className="relative mt-4 overflow-hidden rounded-t-[2rem] bg-gradient-to-br from-[#1a0a3d] via-[#2a1060] to-[#1a0a3d] text-white sm:rounded-t-[3rem]">
      <style>{css}</style>

      {/* animated gradient top line */}
      <div className="ft-line absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-brand via-amber-300 to-[#25D366]" />

      {/* soft glows + dotted texture (same family as Hero) */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-brand/40 blur-3xl sm:h-[400px] sm:w-[400px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-56 w-56 rounded-full bg-[#25D366]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-24 left-1/3 h-40 w-40 rounded-full bg-amber-300/15 blur-3xl" />
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-44 w-44 opacity-40 sm:block"
        style={{
          backgroundImage: 'radial-gradient(rgb(255 255 255 / .35) 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* floating chat icons */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {bubbles.map(([left, size, dur, delay, icon], i) => (
          <span
            key={i}
            className="ft-bubble absolute bottom-0 grid place-items-center rounded-full bg-white/10 text-white/70 ring-1 ring-white/15"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          >
            {icon === 'chat' ? <MessageCircle size={size * 0.5} /> : <CheckCheck size={size * 0.5} />}
          </span>
        ))}
      </div>

      <div className="container-x relative pt-10 sm:pt-14">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.25fr_0.7fr_0.9fr_1fr] lg:gap-x-10">
          {/* ===== Brand (+ chat card on large screens) ===== */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <span className="inline-flex rounded-xl bg-white px-3 py-2 shadow-lg shadow-black/20">
              <Logo />
            </span>

            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              Automate conversations, capture leads and close more sales, all from one WhatsApp
              platform.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/15 px-3 py-1.5 text-[11px] font-bold text-[#7CF0A8]">
              <span className="relative flex h-2 w-2">
                <span className="ft-ping absolute inset-0 rounded-full bg-[#25D366]" />
                <span className="relative h-2 w-2 rounded-full bg-[#25D366]" />
              </span>
              Replying to customers right now
            </span>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-5 inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#25D366] px-6 text-[15px] font-extrabold text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5b] hover:shadow-xl hover:shadow-[#25D366]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none md:w-auto md:max-w-none"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <WhatsAppIcon size={20} className="ft-wiggle relative" />
              <span className="relative">Chat on WhatsApp</span>
              <ArrowUpRight
                size={17}
                className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* Live chat + Robot: large screens only */}
            <div className="relative mt-8 hidden w-full max-w-xs pt-8 lg:block">
              <div className="float absolute -top-2 right-2 z-10 w-[72px] [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full">
                <Robot />
              </div>
              <LiveChat />
            </div>
          </div>

          {/* ===== Quick links + What you can do (side by side on mobile) ===== */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            <nav aria-label="Footer" className="text-left md:text-left">
              <p className="mb-2 text-sm font-extrabold text-white">Quick links</p>
              <ul className="text-sm font-semibold">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group inline-flex min-h-[44px] items-center gap-1 text-white/75 transition-all duration-300 hover:translate-x-1 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 motion-reduce:transition-none motion-reduce:hover:transform-none lg:min-h-[40px]"
                    >
                      <ChevronRight
                        size={14}
                        className="-ml-4 text-amber-300 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100"
                      />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="text-left">
              <p className="mb-2 text-sm font-extrabold text-white">What you can do</p>
              <ul className="text-sm font-semibold text-white/75">
                {abilities.map((a) => (
                  <li key={a} className="flex min-h-[44px] items-center gap-2 lg:min-h-[40px]">
                    <CheckCircle2 size={16} className="shrink-0 text-[#25D366]" />
                    <span className="min-w-0">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ===== Contact + socials ===== */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur md:col-span-2 lg:col-span-1 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <p className="mb-2 text-center text-sm font-extrabold text-white lg:text-left">
              Get in touch
            </p>
            <div className="mx-auto max-w-sm md:max-w-md lg:mx-0 lg:max-w-none">
              <ContactRow icon={Mail} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </ContactRow>
              <ContactRow icon={Phone} href={PHONE_HREF}>
                {PHONE}
              </ContactRow>
              <ContactRow icon={Clock}>{HOURS}</ContactRow>
              <ContactRow icon={MapPin}>{LOCATION}</ContactRow>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
              <span className="text-xs font-bold text-white/70">Follow us</span>
              {socials.map(([Icon, name, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15 transition-all duration-300 hover:-translate-y-1 hover:bg-gradient-to-br hover:from-orange-500 hover:to-amber-400 hover:shadow-lg hover:shadow-orange-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ===== Bottom bar ===== */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 md:flex-row">
          <div className="order-2 flex flex-col items-center gap-1 text-center text-xs text-white/60 sm:flex-row sm:gap-4 md:order-1">
            <p>© {new Date().getFullYear()} Crewflow. All rights reserved.</p>
            <ul className="flex items-center gap-4">
              {legal.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex min-h-[36px] items-center transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group order-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-5 text-xs font-extrabold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none md:order-2"
          >
            Back to top
            <span className="ft-bob grid h-6 w-6 place-items-center rounded-full bg-white text-orange-500">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>

      {/* ===== Big brand name at the very bottom ===== */}
      <div
        className="relative select-none overflow-hidden px-3 pb-[env(safe-area-inset-bottom,0px)] pt-4 text-center sm:pt-6"
        aria-hidden="true"
      >
        <p className="ft-name whitespace-nowrap text-[min(17.5vw,16rem)] font-extrabold leading-[0.85] tracking-tight">
          Crewflow
        </p>
      </div>
    </footer>
  )
}