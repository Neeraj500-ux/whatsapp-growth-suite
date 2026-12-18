import { ArrowRight, CheckCheck, EllipsisVertical, Phone } from 'lucide-react'
import { WHATSAPP_LINK } from '../links'
import WhatsAppIcon from './WhatsAppIcon'

function ChatPreview() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[268px] md:translate-y-4 md:rotate-6">
      <div className="absolute -inset-12 rounded-full border border-white/15 bg-white/5 ring-[36px] ring-white/5" />
      <div className="relative overflow-hidden rounded-t-[2rem] border-[5px] border-b-0 border-white bg-[#ECE5DD] bg-[url('/pricing-chat.svg')] shadow-2xl shadow-violet-950/40">
        <div className="flex items-center gap-2.5 bg-[#075E54] px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]">
            <WhatsAppIcon size={23} />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold">Crewflow</p>
            <p className="text-[11px] text-white/85">Online</p>
          </div>
          <Phone size={16} fill="currentColor" />
          <EllipsisVertical size={18} />
        </div>
        <div className="space-y-3 px-3.5 pb-7 pt-4 text-[13px] font-medium leading-snug text-[#182229] md:pb-10">
          <p className="w-fit rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">
            Hi! Can I book a demo?
          </p>
          <p className="ml-auto w-fit max-w-[90%] rounded-xl rounded-tr-sm bg-[#D9FDD3] px-3 py-2 shadow-sm">
            Of course! Does 3 PM work?
            <CheckCheck className="ml-1 inline text-sky-600" size={16} />
          </p>
          <p className="w-fit rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">
            Perfect, see you then!
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CTA() {
  return (
    <section id="cta" className="container-x pb-12">
      <div className="relative isolate grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand-dark px-5 pt-8 text-white sm:px-10 md:grid-cols-[1fr_268px] md:pt-0 lg:px-12 lg:gap-16">
        <div className="relative z-10 max-w-xl text-center md:py-12 md:text-left">
          <h2 className="text-[clamp(1.55rem,6vw,2.25rem)] font-extrabold leading-tight">
            Ready to Grow Your Business on <span className="text-[#ADFFD0]">WhatsApp?</span>
          </h2>
          <p className="mt-3 text-base font-semibold leading-relaxed text-white/90 sm:text-[17px]">
            Start automating, managing leads and closing more sales today.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#25D366] py-3 pl-5 pr-4 font-extrabold text-[#053B29] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#42E780] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none"
          >
            <WhatsAppIcon size={22} />
            Chat on WhatsApp
            <ArrowRight size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
          </a>
        </div>
        <div className="relative md:mt-8 md:self-end">
          <ChatPreview />
        </div>
      </div>
    </section>
  )
}
