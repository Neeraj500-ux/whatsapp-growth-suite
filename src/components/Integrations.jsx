import { Code2, Globe, Layers, Table2 } from 'lucide-react'

const tools = [
  { icon: Table2, label: 'Google Sheets', color: 'text-green-600' },
  { icon: Globe, label: 'Website', color: 'text-blue-600' },
  { icon: Layers, label: 'CRM', color: 'text-brand-dark' },
  { icon: Code2, label: 'Developer API', color: 'text-brand-dark' }
]

export default function Integrations() {
  return (
    <section id="integrations" className="py-10">
      <div className="container-x">
        <h2 className="h2 !text-2xl sm:!text-3xl">Connect Your <span className="accent">Favourite Business Tools.</span></h2>
        <p className="mt-2 text-center text-ink/75">Integrate WhatsApp Crewflow  Suite with the tools you already use.</p>
        <ul className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {tools.map(({ icon: Icon, label, color }) => (
            <li key={label} className="card flex items-center justify-center gap-3 px-4 py-4 font-bold transition hover:-translate-y-1">
              <Icon size={30} className={color} /> {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
