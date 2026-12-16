import { Bot, CalendarClock, Check, Crown, Star } from 'lucide-react'

const plans = [
  { name: 'With Bot Plan', icon: Bot, price: '₹499', items: ['One WhatsApp API number', 'Create AI agents + Bot', 'Bulk messaging'], note: 'Minimum 3 months purchase required.' },
  { name: 'Standard Plan', icon: Star, price: '₹749', items: ['Automation support', 'Create AI agents', 'Bulk messaging', 'Follow-up sequences', 'Google Sheets integration'] },
  { name: 'Premium Plan', icon: Crown, price: '₹999', featured: true, lead: 'Everything in Standard, plus:', items: ['WhatsApp forms', 'Meeting booking', 'Add extra team members', 'CRM connection', 'Developer API'] }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-14">
      <div className="container-x">
        <h2 className="h2">Choose the <span className="accent">Right Plan</span></h2>
        <p className="mt-3 text-center text-ink/75">Simple and flexible plans for businesses of all sizes.</p>
        <div className="mt-12 grid items-start gap-6 md:grid-cols-3">
          {plans.map(p => {
            const Icon = p.icon
            return (
              <article key={p.name} className={`relative rounded-2xl p-5 shadow-card ${p.featured ? 'bg-gradient-to-b from-brand-dark to-brand md:-mt-3 md:pb-7' : 'border border-brand/15 bg-white'}`}>
                {p.featured && <span className="absolute -top-4 right-4 rounded-full bg-gradient-to-r from-brand-dark to-brand px-4 py-1 text-xs font-bold text-white shadow-lg">Most Popular</span>}
                <h3 className={`flex items-center justify-center gap-2 text-lg font-extrabold ${p.featured ? 'text-white' : ''}`}>
                  <Icon size={22} className={p.featured ? 'text-yellow-300' : 'text-brand'} /> {p.name}
                </h3>
                <div className="mt-4 rounded-xl bg-white p-4 shadow-inner">
                  <p className={`rounded-lg px-3 py-2 text-center ${p.featured ? '' : 'bg-brand-light'}`}>
                    <span className="text-3xl font-extrabold text-brand-dark">{p.price}</span><span className="font-semibold"> /month</span>
                  </p>
                  {p.lead && <p className="mt-3 text-sm font-extrabold">{p.lead}</p>}
                  <ul className="mt-3 space-y-2.5">
                    {p.items.map(it => (
                      <li key={it} className="flex items-center gap-2.5 text-sm font-medium">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white"><Check size={13} strokeWidth={3} /></span>{it}
                      </li>
                    ))}
                  </ul>
                  {p.note && <p className="mt-4 flex items-center gap-2 rounded-lg bg-brand-light px-3 py-2 text-xs font-bold text-brand-dark"><CalendarClock size={16} className="shrink-0" />{p.note}</p>}
                  <a href="#cta" className={`mt-5 block text-center ${p.featured ? 'btn-primary' : 'btn-outline'} w-full`}>Get Started</a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
