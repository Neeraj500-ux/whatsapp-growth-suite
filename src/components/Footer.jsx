import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUp,
  ArrowUpRight,
  CheckCheck,
  ChevronRight,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import Logo from './Logo'
import Robot from './Robot'
import WhatsAppIcon from './WhatsAppIcon'
import { PHONE, WHATSAPP_LINK } from '../links'

const links = [
  ['Features', '#features'],
  ['Solutions', '#how-it-works'],
  ['Pricing', '#pricing'],
  ['Integrations', '#integrations'],
  ['FAQ', '#faq'],
]

/* Replace with your real details */
const EMAIL = 'crewcreative98@gmail.com'
const PHONE_HREF = `tel:${PHONE.replace(/\s/g, '')}`

/* ===== Legal content: check these against how your business really works ===== */
const LAST_UPDATED = '22 December 2026'

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains what information Crewflow collects and how we use it.',
    sections: [
      ['Information we collect', 'We collect your name, business name, email, phone number and billing details. When you use Crewflow, we also process contacts, messages and usage data needed to run the service.'],
      ['How we use it', 'We use your information to provide and improve the service, send automated replies you set up, handle billing, give support and keep accounts secure.'],
      ['Sharing', 'We do not sell your personal data. We share it only with providers needed to run the service (such as hosting, payments and WhatsApp/Meta), or when the law requires it.'],
      ['Your customers’ data', 'You are responsible for getting consent from the people you message and for following WhatsApp’s policies.'],
      ['Storage and security', 'We take reasonable steps to protect your data and keep it only as long as needed for the service or legal duties. No online system is completely secure.'],
      ['Your rights', 'You can ask us to access, correct or delete your data by writing to us.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'By using Crewflow, you agree to these terms.',
    sections: [
      ['Our service', 'Crewflow provides tools to automate WhatsApp conversations, capture leads and manage sales. Features may change as we improve the product.'],
      ['Your account', 'Give accurate details, keep your login safe and tell us if you notice unauthorised use. You are responsible for activity on your account.'],
      ['Acceptable use', 'Do not send spam, unlawful, harmful or misleading messages. You must follow WhatsApp’s terms and message only people who have agreed to hear from you.'],
      ['Payments', 'Paid plans are billed in advance at the price shown when you buy. Third-party charges, such as WhatsApp conversation fees, may apply separately.'],
      ['Suspension', 'We may suspend or close accounts that break these terms.'],
      ['Liability', 'We are not responsible for outages or restrictions caused by WhatsApp, Meta or other third parties. To the extent the law allows, our liability is limited to the amount you paid us in the last 3 months.'],
      ['Changes', 'We may update these terms. Continuing to use Crewflow means you accept the updated version.'],
    ],
  },
  refund: {
    title: 'No Refund Policy',
    intro: 'All payments made to us are final and non-refundable, except where required by applicable law.',
    hideContactLine: true,
    sections: [
      ['No Refunds', 'We do not offer refunds for any subscription, service, renewal, setup fee, customisation, or third-party charges.'],
      ['Subscription Cancellation', 'You may cancel your subscription at any time. Your service will remain active until the end of your current paid billing period. No refunds or credits will be issued for unused subscription periods.'],
      [
        'Non-Refundable Payments',
        'All payments are non-refundable, including:',
        [
          'New subscriptions and renewal payments.',
          'Setup and customisation charges.',
          'WhatsApp API and messaging charges.',
          'AI credits and third-party service charges.',
          'Unused or partially used services.',
          'Cancelled subscriptions.',
        ],
      ],
      ['Policy Acceptance', 'By purchasing any subscription or service, you acknowledge and agree to our No Refund Policy.'],
      ['Contact Us', 'For any billing or subscription-related questions, please contact us:', [`Email: ${EMAIL}`, 'Phone: +91 87438 58763']],
    ],
  },
}

/* Floating chat icons: [left %, size px, duration s, delay s, icon] */
const bubbles = [
  [6, 34, 11, 0, 'chat'],
  [22, 26, 14, 3, 'check'],
  [40, 38, 12, 6, 'chat'],
  [58, 28, 15, 1.5, 'check'],
  [76, 36, 13, 4.5, 'chat'],
  [92, 28, 16, 8, 'check'],
]

/* Self-contained keyframes. All motion switches off for reduced-motion users. */
const css = `
@keyframes ft-rise   { 0% { transform: translateY(0) scale(.8); opacity: 0 } 15% { opacity: .55 } 85% { opacity: .25 } 100% { transform: translateY(-560px) scale(1.15); opacity: 0 } }
@keyframes ft-q      { 0% { opacity: 0; transform: translateY(6px) } 6%,92% { opacity: 1; transform: none } 98%,100% { opacity: 0 } }
@keyframes ft-typing { 0%,10% { opacity: 0 } 14%,38% { opacity: 1 } 42%,100% { opacity: 0 } }
@keyframes ft-reply  { 0%,42% { opacity: 0; transform: translateY(6px) scale(.97) } 48%,92% { opacity: 1; transform: none } 98%,100% { opacity: 0 } }
@keyframes ft-dot    { 0%,70%,100% { transform: translateY(0); opacity: .45 } 35% { transform: translateY(-3px); opacity: 1 } }
@keyframes ft-ping   { 0% { transform: scale(1); opacity: .6 } 80%,100% { transform: scale(2.4); opacity: 0 } }
@keyframes ft-bob    { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
@keyframes ft-line   { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }
@keyframes ft-wiggle { 0%,70%,100% { transform: rotate(0) } 76% { transform: rotate(-12deg) } 82% { transform: rotate(10deg) } 88% { transform: rotate(-8deg) } 94% { transform: rotate(5deg) } }
@keyframes ft-name   { 0% { background-position: 0% 50% } 100% { background-position: 200% 50% } }
@keyframes ft-pop    { from { opacity: 0; transform: translateY(16px) scale(.97) } to { opacity: 1; transform: none } }

.ft-bubble { animation: ft-rise linear infinite }
.ft-q      { animation: ft-q 9s ease-in-out infinite }
.ft-typing { animation: ft-typing 9s ease-in-out infinite }
.ft-reply  { animation: ft-reply 9s ease-in-out infinite }
.ft-dot    { animation: ft-dot 1s ease-in-out infinite }
.ft-ping   { animation: ft-ping 2s cubic-bezier(0,0,.2,1) infinite }
.ft-bob    { animation: ft-bob 2.4s ease-in-out infinite }
.ft-line   { background-size: 200% 100%; animation: ft-line 4s linear infinite }
.ft-wiggle { animation: ft-wiggle 4s ease-in-out infinite }
.ft-pop    { animation: ft-pop .25s ease-out }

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
  .ft-bubble, .ft-q, .ft-typing, .ft-dot, .ft-ping, .ft-bob, .ft-line, .ft-wiggle, .ft-name, .ft-pop { animation: none !important }
  .ft-bubble, .ft-ping, .ft-typing { display: none }
  .ft-reply { animation: none !important; opacity: 1 !important }
}
`

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' })
}

/* Hook: open/close state, Esc key, scroll lock and focus return */
function usePolicyPopup() {
  const [openKey, setOpenKey] = useState(null)
  const lastFocus = useRef(null)

  const open = (key) => {
    lastFocus.current = document.activeElement
    setOpenKey(key)
  }
  const close = () => setOpenKey(null)

  useEffect(() => {
    if (!openKey) return
    const onKey = (e) => e.key === 'Escape' && setOpenKey(null)
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = oldOverflow
      window.removeEventListener('keydown', onKey)
      lastFocus.current?.focus()
    }
  }, [openKey])

  return { openKey, open, close }
}

function PolicyModal({ policy, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-title"
        onClick={(e) => e.stopPropagation()}
        className="ft-pop flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white text-[#1f1535] shadow-2xl supports-[height:100dvh]:max-h-[85dvh] sm:rounded-3xl"
      >
        <div className="flex items-center justify-between gap-4 bg-[#1a0a3d] px-5 py-4 text-white">
          <div>
            <h2 id="policy-title" className="text-lg font-extrabold text-white">
              {policy.title}
            </h2>
            <p className="text-xs text-white/70">Last updated: {LAST_UPDATED}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
          >
            <X size={18} />
          </button>
        </div>

        <div tabIndex={0} className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] pt-5 text-sm leading-relaxed">
          <p>{policy.intro}</p>
          {policy.sections.map(([heading, text, items]) => (
            <section key={heading} className="mt-5">
              <h3 className="font-extrabold">{heading}</h3>
              <p className="mt-1 text-[#1f1535]/80">{text}</p>
              {items && (
                <ul className="mt-2 list-disc space-y-1 break-words pl-5 text-[#1f1535]/80">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {!policy.hideContactLine && (
            <p className="mt-6 border-t border-black/10 pt-4">
              Questions? Email{' '}
              <a href={`mailto:${EMAIL}`} className="break-all font-bold underline">
                {EMAIL}
              </a>{' '}
              or call {PHONE}.
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

/* Looping mini conversation: question -> typing dots -> auto reply.
   Only shown on extra-large screens. */
function LiveChat() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-2xl shadow-black/30 backdrop-blur">
      <div className="flex items-center gap-2.5 bg-[#075E54] px-3 py-2.5 text-white">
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
function ContactRow({ icon: Icon, href, children }) {
  return (
    <a
      href={href}
      className="group flex min-h-[48px] items-center gap-3 text-sm font-semibold text-white/85 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-amber-300 ring-1 ring-white/15 transition group-hover:bg-amber-300 group-hover:text-[#1a0a3d]">
        <Icon size={16} />
      </span>
      <span className="min-w-0 break-words text-left">{children}</span>
    </a>
  )
}

export default function Footer() {
  const { openKey, open, close } = usePolicyPopup()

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
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-x-10 lg:grid-cols-[1.3fr_0.7fr_1fr] xl:grid-cols-[1.2fr_0.65fr_0.95fr_1fr] xl:gap-x-8">
          {/* ===== Brand ===== */}
          <div className="flex flex-col items-center text-center md:col-span-2 md:items-start md:text-left lg:col-span-1">
            {/* white pill so the CF logo + purple text stay readable on the dark footer */}
            <span className="inline-flex rounded-xl bg-white px-3 py-2 shadow-lg shadow-black/20">
              <Logo size={52} />
            </span>

            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
              Automate conversations, capture leads and close more sales, all from one WhatsApp
              platform.
            </p>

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
          </div>

          {/* ===== Quick links ===== */}
          <nav aria-label="Footer" className="text-center md:text-left">
            <p className="mb-3 text-sm font-extrabold text-white">Quick links</p>
            {/* mobile: neat pills, md and up: simple list */}
            <ul className="flex flex-wrap justify-center gap-2 text-sm font-semibold md:block">
              {links.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group inline-flex min-h-[44px] items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-4 text-white/85 transition-all duration-300 hover:bg-white/15 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 md:min-h-[40px] md:rounded-none md:border-0 md:bg-transparent md:px-0 md:text-white/75 md:hover:translate-x-1 md:hover:bg-transparent motion-reduce:transition-none motion-reduce:hover:transform-none"
                  >
                    <ChevronRight
                      size={14}
                      className="hidden text-amber-300 opacity-0 transition-all duration-300 md:-ml-4 md:block md:group-hover:ml-0 md:group-hover:opacity-100"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ===== Contact ===== */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur md:p-5 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <p className="mb-1 text-center text-sm font-extrabold text-white md:text-left">
              Get in touch
            </p>
            <div className="mx-auto max-w-xs md:mx-0 md:max-w-none">
              <ContactRow icon={Mail} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </ContactRow>
              <ContactRow icon={Phone} href={PHONE_HREF}>
                {PHONE}
              </ContactRow>
            </div>
          </div>

          {/* ===== Chat card + Robot (extra-large screens only) ===== */}
          <div className="relative hidden pt-[68px] xl:block">
            {/* Robot sits on top of the card, never covers the header */}
            <div className="float absolute right-4 top-0 z-10 w-[64px] [&_img]:h-auto [&_img]:w-full [&_svg]:h-auto [&_svg]:w-full">
              <Robot />
            </div>
            <LiveChat />
          </div>
        </div>

        {/* ===== Bottom bar ===== */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 md:flex-row">
          <p className="order-3 text-center text-xs text-white/60 md:order-1">
            © {new Date().getFullYear()} Crewflow. All rights reserved.
          </p>

          {/* ===== Policy links (open popup) ===== */}
          <div className="order-2 flex flex-wrap justify-center gap-x-5">
            {Object.entries(POLICIES).map(([key, { title }]) => (
              <button
                key={key}
                type="button"
                onClick={() => open(key)}
                aria-haspopup="dialog"
                className="min-h-[44px] text-xs font-semibold text-white/70 underline-offset-4 transition hover:text-amber-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300"
              >
                {title}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group order-1 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-5 text-xs font-extrabold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:transform-none md:order-3"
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

      {openKey && <PolicyModal policy={POLICIES[openKey]} onClose={close} />}
    </footer>
  )
}