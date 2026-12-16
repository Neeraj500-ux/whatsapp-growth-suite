import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BarChart3, Bot, ChevronRight, Filter, MessageCircle, Sparkles } from 'lucide-react'
import { openLeadForm } from '../leadForm'

const steps = [
  {
    icon: MessageCircle,
    title: 'Get a Message',
    text: 'Customers reach you on WhatsApp.',
    tag: 'New leads',
    number: '01',
    color: 'bg-[#25D366] text-white ring-green-200',
  },
  {
    icon: Bot,
    title: 'Auto Respond',
    text: 'AI or automated replies handle queries instantly.',
    tag: 'AI automation',
    number: '02',
    color: 'bg-brand-light text-brand-dark ring-brand/10',
  },
  {
    icon: Filter,
    title: 'Manage & Nurture',
    text: 'Track leads, set follow-ups and move them in your CRM.',
    tag: 'Lead management',
    number: '03',
    color: 'bg-amber-100 text-orange-600 ring-amber-200',
  },
  {
    icon: BarChart3,
    title: 'Close & Grow',
    text: 'Convert leads into customers and grow your business.',
    tag: 'Growth',
    number: '04',
    color: 'bg-green-100 text-green-700 ring-green-200',
  },
]

/* ------------------------------------------------------------------ */
/* Live animations (keyframes). Self-contained, no Tailwind config.    */
/* All of them switch off for people who prefer reduced motion.        */
/* ------------------------------------------------------------------ */
const css = `
@keyframes hw-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
@keyframes hw-blob  { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.1) } }
@keyframes hw-gradient { 0%,100% { background-position: 0% 50% } 50% { background-position: 100% 50% } }

.hw-float    { animation: hw-float 3.4s ease-in-out infinite }
.hw-blob     { animation: hw-blob 12s ease-in-out infinite }
.hw-blob-2   { animation: hw-blob 15s ease-in-out infinite reverse }
.hw-gradient { background-size: 200% 100%; animation: hw-gradient 5s ease-in-out infinite }

@media (prefers-reduced-motion: reduce) {
  .hw-float, .hw-blob, .hw-blob-2, .hw-gradient { animation: none !important }
}
`

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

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
      { threshold, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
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
/* Step card                                                           */
/* Mobile (< sm): icon box on the LEFT, all text left-aligned beside   */
/* it. sm and up: icon on top, like before.                            */
/* ------------------------------------------------------------------ */
function StepCard({ step, index, isLast }) {
  const [ref, inView] = useInView(0.15)
  const Icon = step.icon

  return (
    <li
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 110}ms` : '0ms' }}
      className={`group relative transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <article className="relative flex h-full gap-4 overflow-hidden rounded-3xl border border-brand/10 bg-white p-4 text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-col sm:gap-0 sm:p-6">
        {/* Icon box (+ step number on sm and up) */}
        <div className="shrink-0 sm:flex sm:items-start sm:justify-between sm:gap-3">
          <span
            className={`grid h-14 w-14 place-items-center rounded-2xl shadow-sm ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none sm:h-16 sm:w-16 ${step.color}`}
          >
            <span className="hw-float inline-flex" style={{ animationDelay: `${index * 0.4}s` }}>
              <Icon size={27} strokeWidth={1.9} aria-hidden="true" />
            </span>
          </span>

          {/* Step number: pinned top-right on mobile, in the header row on sm+ */}
          <span
            className="absolute right-4 top-3 text-3xl font-black leading-none tracking-tight text-brand/15 sm:static sm:text-5xl"
            aria-hidden="true"
          >
            {step.number}
          </span>
        </div>

        {/* Text block */}
        <div className="flex min-w-0 flex-1 flex-col pr-10 sm:pr-0">
          <span className="w-fit rounded-full bg-brand-light px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-dark sm:mt-5">
            {step.tag}
          </span>

          <h3 className="mt-2 text-lg font-extrabold leading-tight text-ink sm:mt-3 sm:text-xl">
            <span className="sr-only">Step {step.number}: </span>
            {step.title}
          </h3>

          <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/70 sm:mt-2 sm:text-[15px]">
            {step.text}
          </p>
        </div>

        {/* Hover underline bar */}
        <span
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-orange-500 to-amber-400 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </article>

      {/* Mobile: dashed line joining one icon box to the next */}
      {!isLast && (
        <span
          className="absolute left-[43px] top-full h-4 border-l-2 border-dashed border-brand/30 sm:hidden"
          aria-hidden="true"
        />
      )}

      {/* Desktop: arrow between cards */}
      {!isLast && (
        <span
          className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full border border-brand/15 bg-white text-brand shadow-sm lg:grid"
          aria-hidden="true"
        >
          <ChevronRight size={14} />
        </span>
      )}
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function HowItWorks() {
  const [headingRef, headingInView] = useInView(0.4)

  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      <style>{css}</style>

      {/* Background effects */}
      <div className="hw-blob pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="hw-blob-2 pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 rounded-full bg-amber-300/15 blur-3xl sm:h-80 sm:w-80" />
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
        {/* Heading: two fixed lines. The font size scales with the screen
            width (clamp), so "From First Message to" fits even on a 320px phone. */}
        <div ref={headingRef} className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-orange-500" aria-hidden="true" />
              HOW IT WORKS
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mt-4 text-[clamp(1.25rem,6.2vw,2.75rem)] font-extrabold leading-[1.2] text-ink">
              <span className="block whitespace-nowrap">From First Message to</span>

              {/* Gradient text + underline (taller line-height, bottom padding,
                  underline at the very bottom, so no letters get clipped) */}
              <span className="relative mt-1 inline-block whitespace-nowrap pb-3 sm:mt-2 sm:pb-4">
                <span className="hw-gradient inline-block bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text pb-1 leading-[1.3] text-transparent">
                  Happy Customer.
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
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:mt-5 sm:text-lg">
              A simple, automated journey to help you capture, nurture and convert more leads.
            </p>
          </Reveal>
        </div>

        {/* Four step cards: 1 column (left-aligned rows) on mobile, 2 on sm, 4 on lg */}
        <ol className="mx-auto mt-9 grid max-w-md gap-4 sm:mt-12 sm:max-w-none sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </ol>

        {/* Bottom CTA */}
        <Reveal delay={150} className="mt-9 sm:mt-12">
          <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-5">
            <p className="text-sm font-bold text-ink/80 sm:text-base">
              Ready to put your WhatsApp on autopilot?
            </p>

            <button
              type="button"
              onClick={openLeadForm}
              className="group relative inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark bg-[length:200%_100%] py-3 pl-7 pr-3 text-[15px] font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-brand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto sm:max-w-none"
            >
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
                aria-hidden="true"
              />
              <span className="relative">Get Started</span>
              <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-brand-dark transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}