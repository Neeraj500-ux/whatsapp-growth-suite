import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  Bot,
  CalendarClock,
  Check,
  Crown,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react'
import { openLeadForm } from '../leadForm'
import WhatsAppIcon from './WhatsAppIcon'

const plans = [
  {
    name: 'With Bot Plan',
    icon: Bot,
    amount: 499,
    apiCalls: '2,000',
    tagline: 'Best for getting started with a bot.',
    items: ['One WhatsApp API number', 'Create AI agents + Bot', 'Bulk messaging'],
    note: 'Minimum 3 months purchase required.',
  },
  {
    name: 'Standard Plan',
    icon: Star,
    amount: 749,
    apiCalls: '5,000',
    tagline: 'For growing teams that need automation.',
    items: [
      'Automation support',
      'Create AI agents',
      'Bulk messaging',
      'Follow-up sequences',
      'Google Sheets integration',
    ],
  },
  {
    name: 'Premium Plan',
    icon: Crown,
    amount: 999,
    apiCalls: '10,000',
    tagline: 'For businesses that want it all.',
    featured: true,
    lead: 'Everything in Standard, plus:',
    items: [
      'WhatsApp forms',
      'Meeting booking',
      'Add extra team members',
      'CRM connection',
      'Developer API',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Live animations (keyframes). Self-contained, no Tailwind config.    */
/* All of them switch off for people who prefer reduced motion.        */
/* ------------------------------------------------------------------ */
const css = `
@keyframes pr-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
@keyframes pr-blob  { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.1) } }
@keyframes pr-ping  { 0% { transform: scale(1); opacity: .55 } 80%,100% { transform: scale(1.9); opacity: 0 } }
@keyframes pr-shine { 0% { transform: translateX(-130%) skewX(-20deg) } 55%,100% { transform: translateX(260%) skewX(-20deg) } }
@keyframes pr-glow  {
  0%,100% { box-shadow: 0 12px 32px -12px rgba(124,58,237,.40), 0 0 0 0 rgba(253,224,71,.0) }
  50%     { box-shadow: 0 20px 48px -10px rgba(124,58,237,.60), 0 0 0 6px rgba(253,224,71,.18) }
}
@keyframes pr-gradient { 0%,100% { background-position: 0% 50% } 50% { background-position: 100% 50% } }
@keyframes pr-dot { 0%,60%,100% { transform: translateY(0); opacity: .5 } 30% { transform: translateY(-4px); opacity: 1 } }
@keyframes pr-bubble-in { from { opacity: 0; transform: translateY(8px) scale(.96) } to { opacity: 1; transform: none } }
@keyframes pr-btn-glow {
  0%,100% { box-shadow: 0 10px 24px -8px rgba(245,158,11,.55), 0 0 0 0 rgba(250,204,21,.0) }
  50%     { box-shadow: 0 14px 30px -8px rgba(245,158,11,.75), 0 0 0 5px rgba(250,204,21,.22) }
}
@keyframes pr-arrow { 0%,100% { transform: translateX(0) } 50% { transform: translateX(3px) } }

.pr-float    { animation: pr-float 3.2s ease-in-out infinite }
.pr-blob     { animation: pr-blob 12s ease-in-out infinite }
.pr-blob-2   { animation: pr-blob 15s ease-in-out infinite reverse }
.pr-ping     { animation: pr-ping 2s cubic-bezier(0,0,.2,1) infinite }
.pr-shine    { animation: pr-shine 4.5s ease-in-out infinite }
.pr-glow     { animation: pr-glow 3s ease-in-out infinite }
.pr-gradient { background-size: 200% 100%; animation: pr-gradient 5s ease-in-out infinite }
.pr-dot      { animation: pr-dot 1.2s ease-in-out infinite }
.pr-bubble   { animation: pr-bubble-in .6s ease-out both }
.pr-btn-glow { animation: pr-btn-glow 2.8s ease-in-out infinite }
.pr-arrow    { animation: pr-arrow 1.6s ease-in-out infinite }

@media (prefers-reduced-motion: reduce) {
  .pr-float, .pr-blob, .pr-blob-2, .pr-ping, .pr-shine, .pr-glow, .pr-gradient, .pr-dot, .pr-bubble, .pr-btn-glow, .pr-arrow { animation: none !important }
  .pr-ping, .pr-shine { display: none }
}
`

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* True once the element has scrolled into view (fires only once). */
function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

/* Counts from 0 up to `target` once `active` becomes true. */
function useCountUp(target, active, duration = 1100) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion()) {
      setValue(target)
      return
    }

    let raf
    let start
    const tick = (now) => {
      if (start === undefined) start = now
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out
      setValue(Math.round(target * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])

  return value
}

/* Fade + slide-up when scrolled into view. */
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Yellow "Get Started" button (used on every plan card)               */
/* ------------------------------------------------------------------ */
function YellowButton({ featured, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/btn relative flex min-h-[50px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 px-6 py-3 text-[15px] font-extrabold text-brand-dark ring-1 ring-amber-400/70 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        featured
          ? 'pr-btn-glow'
          : 'shadow-lg shadow-amber-400/40 hover:shadow-xl hover:shadow-amber-400/60'
      }`}
    >
      {/* shine sweep on hover */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full motion-reduce:hidden"
        aria-hidden="true"
      />
      <span className="relative">{children}</span>
      <span
        className="relative grid h-7 w-7 place-items-center rounded-full bg-brand-dark text-yellow-300 transition-transform duration-300 group-hover/btn:translate-x-0.5"
        aria-hidden="true"
      >
        <ArrowRight size={15} className={featured ? 'pr-arrow' : ''} />
      </span>
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Plan card                                                           */
/* ------------------------------------------------------------------ */
function PlanCard({ plan, index }) {
  const [ref, inView] = useInView(0.12)
  const price = useCountUp(plan.amount, inView)
  const Icon = plan.icon
  const { featured } = plan

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 120}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${featured ? 'lg:-mt-4' : ''}`}
    >
      <article
        className={`group relative flex h-full flex-col overflow-visible rounded-3xl p-3.5 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 ${
          featured
            ? 'pr-glow bg-gradient-to-b from-brand-dark to-brand ring-2 ring-yellow-300/60 lg:pb-7'
            : 'border border-brand/15 bg-white shadow-card hover:border-brand/40 hover:shadow-xl hover:shadow-brand/15'
        }`}
        aria-label={`${plan.name}, ₹${plan.amount} per month, ${plan.apiCalls} API calls`}
      >
        {/* Accent line that grows on hover (regular cards) */}
        {!featured && (
          <span
            className="pointer-events-none absolute inset-x-8 top-0 h-1 origin-center scale-x-0 rounded-b-full bg-gradient-to-r from-brand via-amber-300 to-brand transition-transform duration-500 group-hover:scale-x-100 motion-reduce:hidden"
            aria-hidden="true"
          />
        )}

        {/* Shine sweep across the featured card */}
        {featured && (
          <span
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
            aria-hidden="true"
          >
            <span className="pr-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          </span>
        )}

        {/* Most Popular badge with pulse */}
        {featured && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="relative inline-flex">
              <span
                className="pr-ping absolute inset-0 rounded-full bg-yellow-300"
                aria-hidden="true"
              />
              <span className="relative inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-yellow-300 px-4 py-1 text-xs font-extrabold text-brand-dark shadow-lg">
                <Star size={12} fill="currentColor" aria-hidden="true" />
                Most Popular
              </span>
            </span>
          </span>
        )}

        {/* Header */}
        <div className="relative px-1 pt-1 text-center">
          <span
            className={`mx-auto grid h-11 w-11 place-items-center rounded-2xl shadow-sm ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:transform-none ${
              featured
                ? 'pr-float bg-white/15 ring-white/25'
                : 'bg-gradient-to-br from-brand-light to-white ring-brand/15'
            }`}
          >
            <Icon
              size={22}
              className={featured ? 'text-yellow-300' : 'text-brand'}
              aria-hidden="true"
            />
          </span>
          <h3
            className={`mt-2.5 text-lg font-extrabold sm:text-xl ${
              featured ? 'text-white' : 'text-ink'
            }`}
          >
            {plan.name}
          </h3>
          <p className={`mt-1 text-xs sm:text-sm ${featured ? 'text-white/80' : 'text-ink/60'}`}>
            {plan.tagline}
          </p>
        </div>

        {/* Body */}
        <div className="relative mt-4 flex flex-1 flex-col rounded-2xl bg-white p-4 shadow-inner sm:p-5">
          <p className="rounded-xl bg-gradient-to-br from-brand-light to-white px-3 py-2.5 text-center ring-1 ring-brand/10">
            {/* Animated number for sighted users, real value for screen readers */}
            <span className="sr-only">₹{plan.amount}</span>
            <span
              className="text-3xl font-extrabold tabular-nums text-brand-dark sm:text-4xl"
              aria-hidden="true"
            >
              ₹{price}
            </span>
            <span className="text-sm font-semibold text-ink/70"> /month</span>
          </p>

          {/* API calls included in the plan */}
          <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-brand-light px-3 py-2 text-sm font-extrabold text-brand-dark ring-1 ring-brand/10">
            <Zap
              size={16}
              className="shrink-0 text-orange-500"
              fill="currentColor"
              aria-hidden="true"
            />
            <span>
              {plan.apiCalls} API calls
              <span className="font-semibold text-ink/60"> /month</span>
            </span>
          </p>

          {plan.lead && <p className="mt-4 text-sm font-extrabold text-ink">{plan.lead}</p>}

          <ul className={`space-y-2.5 ${plan.lead ? 'mt-3' : 'mt-4'}`}>
            {plan.items.map((item, i) => (
              <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink/90">
                {/* Ticks pop in one by one */}
                <span
                  style={{ transitionDelay: inView ? `${400 + i * 90}ms` : '0ms' }}
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform duration-500 ease-out motion-reduce:scale-100 motion-reduce:transition-none ${
                    inView ? 'scale-100' : 'scale-0'
                  }`}
                >
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>

          {plan.note && (
            <p className="mt-4 flex items-start gap-2 rounded-lg bg-brand-light px-3 py-2 text-xs font-bold text-brand-dark">
              <CalendarClock size={16} className="mt-px shrink-0" aria-hidden="true" />
              <span>{plan.note}</span>
            </p>
          )}

          {/* mt-auto pins the button to the bottom so all cards line up */}
          <div className="mt-auto pt-5">
            <YellowButton featured={featured} onClick={openLeadForm}>
              Get Started
            </YellowButton>
          </div>
        </div>
      </article>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Help banner (bottom CTA) with a live chat preview                   */
/* ------------------------------------------------------------------ */
function HelpBanner() {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand-dark p-5 shadow-xl shadow-brand/25 sm:p-8">
      {/* Decorative circles */}
      <span
        className="pointer-events-none absolute -right-12 -top-12 -z-10 h-44 w-44 rounded-full bg-white/10"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-40 w-40 rounded-full bg-yellow-300/10"
        aria-hidden="true"
      />

      <div className="grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-10">
        {/* Text + button */}
        <div>
          <span className="relative inline-flex">
            <span
              className="pr-ping absolute inset-0 rounded-2xl bg-[#25D366]"
              aria-hidden="true"
            />
            <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[#25D366] text-white shadow-md">
              <WhatsAppIcon size={24} />
            </span>
          </span>

          <h3 className="mt-4 text-xl font-extrabold leading-tight text-white sm:text-2xl">
            Not sure which plan fits you?
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Talk to our team and we'll help you pick the right one.
          </p>

          <button
            type="button"
            onClick={openLeadForm}
            className="group relative mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 px-7 py-3 text-[15px] font-extrabold text-brand-dark shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
              aria-hidden="true"
            />
            <span className="relative">Talk to Us</span>
            <ArrowRight
              size={17}
              className="relative transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Live chat preview (decorative) */}
        <div
          className="mx-auto w-full max-w-xs space-y-2.5 rounded-2xl border border-white/15 bg-[#ECE5DD] bg-[url('/pricing-chat.svg')] p-3.5 md:mx-0 md:w-64"
          aria-hidden="true"
        >
          <div className="pr-bubble flex justify-end" style={{ animationDelay: '0.2s' }}>
            <p className="rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-[13px] font-semibold text-brand-dark shadow-sm">
              Which plan is right for me?
            </p>
          </div>

          <div className="pr-bubble flex justify-start" style={{ animationDelay: '0.9s' }}>
            <p className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-[#25D366] px-4 py-3 shadow-sm">
              <span className="pr-dot h-1.5 w-1.5 rounded-full bg-white" />
              <span className="pr-dot h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0.15s' }} />
              <span className="pr-dot h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0.3s' }} />
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function Pricing() {
  const [headingRef, headingInView] = useInView(0.4)

  return (
    <section id="pricing" className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20">
      <style>{css}</style>

      {/* Floating background blobs + dot grid */}
      <div className="pr-blob pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="pr-blob-2 pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl sm:h-80 sm:w-80" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgb(124 58 237 / .12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
        }}
      />

      <div className="container-x relative">
        {/* Heading: always ONE line. The font size scales with the screen
            width (clamp) so it fits even on a 320px phone. */}
        <div ref={headingRef} className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-orange-500" aria-hidden="true" />
              PRICING
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-4 whitespace-nowrap text-[clamp(1.4rem,7vw,2.75rem)] font-extrabold leading-[1.2] text-ink">
              <span>Choose the</span>{' '}
              <span className="relative inline-block pb-3 sm:pb-4">
                <span className="pr-gradient inline-block bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text pb-1 leading-[1.3] text-transparent">
                  Right Plan.
                </span>

                <svg
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className={`absolute bottom-0 left-0 h-2 w-full origin-left overflow-visible transition-transform duration-700 ease-out motion-reduce:scale-x-100 motion-reduce:transition-none sm:h-2.5 ${
                    headingInView ? 'scale-x-100 delay-500' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 Q75 0 150 6 T298 4"
                    fill="none"
                    stroke="rgb(250 204 21)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p className="font-bold mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink/75 sm:mt-4 sm:text-[19px]">
              Simple and flexible plans for businesses of all sizes.
            </p>
          </Reveal>
        </div>

        {/* Plans: 1 column on mobile, 3 on large screens */}
        <div className="mx-auto mt-10 grid max-w-md gap-8 sm:mt-14 lg:max-w-none lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Bottom help banner */}
        <Reveal delay={150} className="mx-auto mt-12 max-w-4xl sm:mt-14">
          <HelpBanner />
        </Reveal>
      </div>
    </section>
  )
}