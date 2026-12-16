import { Bot, Filter, MessageCircle, BarChart3 } from 'lucide-react'

const steps = [
  { icon: MessageCircle, title: '1. Get a Message', text: 'Customers reach you on WhatsApp.' },
  { icon: Bot, title: '2. Auto Respond', text: 'AI or automated replies handle queries instantly.' },
  { icon: Filter, title: '3. Manage & Nurture', text: 'Track leads, set follow-ups and move them in your CRM.' },
  { icon: BarChart3, title: '4. Close & Grow', text: 'Convert leads into customers and grow your business.' }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="container-x py-6">
      <div className="rounded-3xl bg-brand-light/70 px-5 py-10 sm:px-10">
        <h2 className="h2 !text-2xl sm:!text-3xl">From First Message to <span className="accent">Happy Customer.</span></h2>
        <p className="mt-2 text-center text-ink/75">A simple, automated journey to help you capture, nurture and convert more leads.</p>
        <ol className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative flex flex-col items-center px-3 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-brand shadow-card"><Icon size={28} /></span>
              <h3 className="mt-3 font-extrabold">{title}</h3>
              <p className="mt-1 max-w-[200px] text-sm text-ink/75">{text}</p>
              {i < steps.length - 1 && <span className="absolute right-[-12%] top-8 hidden w-[24%] border-t-2 border-dashed border-brand lg:block" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
