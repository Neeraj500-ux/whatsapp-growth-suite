import { Bot, CalendarCheck, Layers, Send, Users, Zap } from 'lucide-react'

const features = [
  { icon: Zap, title: 'WhatsApp Automation', text: 'Automate your conversations, replies and business workflows.' },
  { icon: Bot, title: 'AI Agents', text: 'Use AI to answer customer queries and assist 24/7.' },
  { icon: Send, title: 'Bulk Messaging', text: 'Send updates, offers and announcements to your customers.' },
  { icon: CalendarCheck, title: 'Automated Follow-ups', text: 'Never miss a lead. Set scheduled follow-ups and reminders.' },
  { icon: Users, title: 'CRM Integration', text: 'Manage your leads, customers and deals in a simple CRM.' },
  { icon: Layers, title: 'Google Sheets Integration', text: 'Sync your leads, chats and customer data with Google Sheets.' }
]

export default function Features() {
  return (
    <section id="features" className="py-14">
      <div className="container-x">
        <h2 className="h2">Everything Your Business Needs. <span className="accent">All in One Place.</span></h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink/75">Powerful tools to automate, manage and grow your business on WhatsApp.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card flex items-center gap-4 p-5 transition hover:-translate-y-1">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-brand-light text-brand-dark"><Icon size={28} strokeWidth={1.8} /></span>
              <div>
                <h3 className="text-lg font-extrabold leading-tight">{title}</h3>
                <p className="mt-1 text-sm text-ink/75">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
