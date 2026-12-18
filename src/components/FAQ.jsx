import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, MessageCircleQuestion, Sparkles } from 'lucide-react'
import { openLeadForm } from '../leadForm'

const faqs = [
  {
    q: 'What is WhatsApp Business Automation?',
    a: 'It lets you automatically reply to customers, send follow-ups, capture leads and manage conversations on WhatsApp without handling every message by hand.',
  },
  {
    q: 'What is the difference between With Bot, Standard and Premium plans?',
    a: 'With Bot gives you one WhatsApp API number, AI agents + bot and bulk messaging. Standard adds automation support, follow-up sequences and Google Sheets integration. Premium includes everything in Standard plus WhatsApp forms, meeting booking, extra team members, CRM connection and Developer API.',
  },
  {
    q: 'Is there a minimum purchase duration?',
    a: 'Yes. The With Bot plan requires a minimum 3-month purchase.',
  },
  {
    q: 'Can I connect it with my website or CRM?',
    a: 'Yes. Standard supports Google Sheets and Premium adds CRM connection and a Developer API to connect your website and landing pages.',
  },
]

/* ------------------------------------------------------------------ */
/* Live animations (keyframes). Self-contained, no Tailwind config.    */
/* All of them switch off for people who prefer reduced motion.        */
/* ------------------------------------------------------------------ */
const css = `
@keyframes fq-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
@keyframes fq-blob  { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(24px,-18px) scale(1.1) } }
@keyframes fq-ping  { 0% { transform: scale(1); opacity: .5 } 80%,100% { transform: scale(1.7); opacity: 0 } }
@keyframes fq-gradient { 0%,100% { background-position: 0% 50% } 50% { background-position: 100% 50% } }

.fq-float    { animation: fq-float 3.4s ease-in-out infinite }
.fq-blob     { animation: fq-blob 12s ease-in-out infinite }
.fq-blob-2   { animation: fq-blob 15s ease-in-out infinite reverse }
.fq-ping     { animation: fq-ping 2.2s cubic-bezier(0,0,.2,1) infinite }
.fq-gradient { background-size: 200% 100%; animation: fq-gradient 5s ease-in-out infinite }

@media (prefers-reduced-motion: reduce) {
  .fq-float, .fq-blob, .fq-blob-2, .fq-ping, .fq-gradient { animation: none !important }
  .fq-ping { display: none }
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
/* One accordion row                                                   */
/* ------------------------------------------------------------------ */
function FaqItem({ faq, index, isOpen, onToggle }) {
  const [ref, inView] = useInView(0.1)

  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${index * 90}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-[opacity,transform] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 motion-reduce:transition-none ${
          isOpen
            ? 'border-brand/40 shadow-lg shadow-brand/10'
            : 'border-brand/10 shadow-card hover:border-brand/30'
        }`}
      >
        {/* Accent bar that grows when the row is open */}
        <span
          className={`absolute inset-y-0 left-0 w-1 origin-top bg-gradient-to-b from-orange-500 to-amber-400 transition-transform duration-300 motion-reduce:transition-none ${
            isOpen ? 'scale-y-100' : 'scale-y-0'
          }`}
          aria-hidden="true"
        />

        <h3>
          <button
            type="button"
            id={`faq-q-${index}`}
            className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:gap-4 sm:px-5 sm:py-5"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={`faq-a-${index}`}
          >
            <span
              className={`text-[15px] font-bold leading-snug transition-colors duration-300 sm:text-base ${
                isOpen ? 'text-brand-dark' : 'text-ink'
              }`}
            >
              {faq.q}
            </span>

            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                isOpen ? 'rotate-180 bg-brand text-white' : 'bg-brand-light text-brand-dark'
              }`}
              aria-hidden="true"
            >
              <ChevronDown size={18} />
            </span>
          </button>
        </h3>

        {/* Smooth height animation using grid rows. When closed it is also
            invisible, so hidden links can't be reached with the keyboard. */}
        <div
          id={`faq-a-${index}`}
          role="region"
          aria-labelledby={`faq-q-${index}`}
          className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
            isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="px-4 pb-4 text-sm leading-relaxed text-ink/80 sm:px-5 sm:pb-5 sm:text-[15px]">
              {faq.a}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* "Still have questions?" box                                         */
/* ------------------------------------------------------------------ */
function HelpCard({ className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-brand/15 bg-white p-4 text-center shadow-card sm:p-5 lg:text-left ${className}`}
    >
      <p className="text-base font-extrabold text-ink">Still have questions?</p>
      <p className="mt-1 text-sm text-ink/70">
        Can't find your answer here? Talk to our team and we'll help.
      </p>

      <button
        type="button"
        onClick={openLeadForm}
        className="group relative mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark to-brand px-6 py-3 text-[15px] font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
      >
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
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
  )
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function FAQ() {
  const [open, setOpen] = useState(0)
  const [headingRef, headingInView] = useInView(0.4)

  return (
    <section id="faq" className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20">
      <style>{css}</style>

      {/* Floating background blobs + dot grid */}
      <div className="fq-blob pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="fq-blob-2 pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl sm:h-80 sm:w-80" />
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

      <div className="container-x relative grid items-start gap-8 sm:gap-10 lg:grid-cols-[380px_1fr] lg:gap-12">
        {/* Left: heading (sticks while you scroll the questions on desktop) */}
        <div ref={headingRef} className="text-center lg:sticky lg:top-24 lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-orange-500" aria-hidden="true" />
              FAQ
            </span>
          </Reveal>

          <div className="mt-5 flex items-center justify-center gap-3 text-center sm:mt-0 sm:block lg:text-left">
            <Reveal delay={80} className="shrink-0">
              <span className="relative mx-auto flex sm:mt-5 sm:inline-flex lg:mx-0">
                <span
                  className="fq-ping absolute inset-0 rounded-xl bg-brand/30 sm:rounded-2xl"
                  aria-hidden="true"
                />
                <span className="fq-float relative grid h-9 w-9 place-items-center rounded-xl bg-brand-light text-brand shadow-sm ring-1 ring-brand/10 sm:h-16 sm:w-16 sm:rounded-2xl">
                  <MessageCircleQuestion className="h-5 w-5 sm:h-[30px] sm:w-[30px]" aria-hidden="true" />
                </span>
              </span>
            </Reveal>

            <Reveal delay={160}>
              <h2 className="whitespace-nowrap text-[clamp(0.9375rem,6.7vw_-_6px,2.25rem)] font-extrabold leading-[1.2] text-ink sm:mt-4 sm:whitespace-normal sm:text-4xl sm:leading-[1.2]">
                <span className="sm:block">Frequently Asked{' '}</span>

                <span className="relative inline-block whitespace-nowrap sm:mt-1 sm:pb-4">
                  <span className="fq-gradient inline-block bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 bg-clip-text leading-[1.3] text-transparent sm:pb-1">
                    Questions.
                  </span>

                  <svg
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    className={`absolute -bottom-1.5 left-0 h-1.5 w-full origin-left overflow-visible transition-transform duration-700 ease-out motion-reduce:scale-x-100 motion-reduce:transition-none sm:bottom-0 sm:h-2.5 ${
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
          </div>

          <Reveal delay={240}>
            <p className="font-bold mx-auto mt-3 max-w-md text-base leading-relaxed text-ink/75 sm:text-[19px] lg:mx-0">
              Have questions? We've got answers.
            </p>
          </Reveal>

          {/* Desktop: help box sits under the heading */}
          <Reveal delay={320} className="mt-6 hidden lg:block">
            <HelpCard />
          </Reveal>
        </div>

        {/* Right: accordion */}
        <div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FaqItem
                key={faq.q}
                faq={faq}
                index={i}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>

          {/* Mobile and tablet: help box sits after the questions */}
          <Reveal delay={100} className="mt-6 lg:hidden">
            <HelpCard className="mx-auto max-w-md" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
