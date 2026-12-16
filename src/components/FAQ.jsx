import { useState } from 'react'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'

const faqs = [
  { q: 'What is WhatsApp Business Automation?', a: 'It lets you automatically reply to customers, send follow-ups, capture leads and manage conversations on WhatsApp without handling every message by hand.' },
  { q: 'What is the difference between With Bot, Standard and Premium plans?', a: 'With Bot gives you one WhatsApp API number, AI agents + bot and bulk messaging. Standard adds automation support, follow-up sequences and Google Sheets integration. Premium includes everything in Standard plus WhatsApp forms, meeting booking, extra team members, CRM connection and Developer API.' },
  { q: 'Is there a minimum purchase duration?', a: 'Yes. The With Bot plan requires a minimum 3-month purchase.' },
  { q: 'Can I connect it with my website or CRM?', a: 'Yes. Standard supports Google Sheets and Premium adds CRM connection and a Developer API to connect your website and landing pages.' }
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-14">
      <div className="container-x grid items-start gap-8 lg:grid-cols-[320px_1fr]">
        <div className="text-center lg:text-left">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-light text-brand lg:mx-0"><MessageCircleQuestion size={32} /></span>
          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Frequently Asked <span className="accent">Questions.</span></h2>
          <p className="mt-2 text-ink/75">Have questions? We've got answers.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="card overflow-hidden">
                <button className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`}>
                  {f.q}<ChevronDown className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} size={20} />
                </button>
                <div id={`faq-${i}`} className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden px-5 text-sm text-ink/80"><span className={`block ${isOpen ? 'pb-4' : ''}`}>{f.a}</span></p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
