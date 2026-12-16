import { ArrowRight, BarChart3, Bot, ChevronRight, Filter, MessageCircle, Sparkles } from 'lucide-react'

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

function StepCard({ step, isLast }) {
  const Icon = step.icon

  return (
    <li className="group relative">
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand/10 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
        {/* Icon + step number */}
        <div className="flex items-start justify-between gap-3">
          <span
            className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-sm ring-1 transition-transform duration-300 motion-reduce:transition-none motion-reduce:group-hover:transform-none group-hover:-rotate-6 group-hover:scale-105 sm:h-16 sm:w-16 ${step.color}`}
          >
            <Icon size={27} strokeWidth={1.9} aria-hidden="true" />
          </span>

          <span
            className="text-4xl font-black leading-none tracking-tight text-brand/15 sm:text-5xl"
            aria-hidden="true"
          >
            {step.number}
          </span>
        </div>

        {/* Tag */}
        <span className="mt-5 w-fit rounded-full bg-brand-light px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-dark">
          {step.tag}
        </span>

        {/* Title */}
        <h3 className="mt-3 text-lg font-extrabold leading-tight text-ink sm:text-xl">
          <span className="sr-only">Step {step.number}: </span>
          {step.title}
        </h3>

        {/* Text */}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
          {step.text}
        </p>

        {/* Hover underline bar */}
        <span
          className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-orange-500 to-amber-400 transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </article>

      {/* Arrow between cards (desktop only) */}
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

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-20"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-24 top-10 -z-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-56 w-56 rounded-full bg-amber-300/15 blur-3xl sm:h-80 sm:w-80" />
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
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-light px-2.5 py-1.5 text-[10px] font-extrabold tracking-wide text-brand-dark sm:px-3 sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-orange-500" aria-hidden="true" />
            HOW IT WORKS
          </span>

          <h2 className="mt-4 text-[28px] font-extrabold leading-[1.2] text-ink min-[400px]:text-[32px] sm:text-4xl lg:text-[44px]">
            <span className="block">From First Message to</span>

            {/*
              FIX: the gap / clipped letters ("p", "y") happened because
              bg-clip-text cuts the gradient at the line box, and the SVG
              was overlapping the text. Now:
              1. the gradient text is inline-block with a taller line-height
                 so the descenders are fully painted,
              2. the wrapper has bottom padding that reserves space,
              3. the underline sits at the very bottom of that space.
            */}
            <span className="relative mt-1 inline-block pb-3 sm:mt-2 sm:pb-4">
              <span className="inline-block bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text pb-1 leading-[1.3] text-transparent">
                Happy Customer.
              </span>

              <svg
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 h-2 w-full overflow-visible sm:h-2.5"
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

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:mt-5 sm:text-lg">
            A simple, automated journey to help you capture, nurture and convert more leads.
          </p>
        </div>

        {/* Four step cards */}
        <ol className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} isLast={i === steps.length - 1} />
          ))}
        </ol>

        {/* Bottom CTA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 text-center sm:mt-12 sm:flex-row sm:gap-5">
          <p className="text-sm font-bold text-ink/80 sm:text-base">
            Ready to put your WhatsApp on autopilot?
          </p>

          <a
            href="#pricing"
            className="group relative inline-flex w-full max-w-xs items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-brand-dark via-brand to-brand-dark bg-[length:200%_100%] py-3 pl-7 pr-3 text-[15px] font-extrabold text-white shadow-lg shadow-brand/30 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl hover:shadow-brand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto sm:max-w-none"
          >
            <span
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
              aria-hidden="true"
            />
            <span className="relative">Get Started</span>
            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-brand-dark transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
              <ArrowRight size={17} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}