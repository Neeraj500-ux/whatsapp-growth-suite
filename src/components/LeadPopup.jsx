import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, ChevronDown, CheckCircle2, Mail, Phone, User, X } from 'lucide-react'

const purchaseOptions = [
  'Immediately',
  'Within 7 Days',
  'Within 15 Days',
  'Within 1 Month',
  'Just Exploring',
]

export default function LeadPopup() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    purchaseTime: '',
    email: '',
  })

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener('open-lead-form', show)
    return () => window.removeEventListener('open-lead-form', show)
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-popup-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false)
      }}
    >
      <div className="relative my-auto w-full max-w-lg rounded-[1.75rem] border border-white bg-white p-5 shadow-2xl sm:p-8">
        <button
          type="button"
          autoFocus
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
          aria-label="Close form"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={36} />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-slate-900">Thank You!</h2>
            <p className="font-bold mt-2 text-[15px] text-slate-500">Your details have been submitted successfully.</p>
            <button type="button" onClick={() => setOpen(false)} className="mt-6 font-bold text-purple-700">
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="pr-12">
              <span className="text-xs font-extrabold tracking-widest text-orange-500">GET STARTED</span>
              <h2 id="lead-popup-title" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Let's Talk Business.
              </h2>
              <p className="font-bold mt-2 text-[15px] text-slate-500">Fill in your details and we'll get in touch.</p>
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                if (formData.number.length !== 10) {
                  alert('Please enter a valid 10-digit phone number.')
                  return
                }
                setLoading(true)
                window.setTimeout(() => {
                  setLoading(false)
                  setSubmitted(true)
                }, 800)
              }}
            >
              <div>
                <label htmlFor="popup-lead-name" className="mb-2 block text-sm font-bold text-slate-700">Full Name <span className="text-orange-500">*</span></label>
                <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                  <User className="ml-4 shrink-0 text-slate-400" size={19} />
                  <input id="popup-lead-name" type="text" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" placeholder="Enter your full name" className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm outline-none" />
                </div>
              </div>

              <div>
                <label htmlFor="popup-lead-phone" className="mb-2 block text-sm font-bold text-slate-700">Phone Number <span className="text-orange-500">*</span></label>
                <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                  <Phone className="ml-4 shrink-0 text-slate-400" size={19} />
                  <span className="ml-3 border-r border-slate-200 pr-3 text-sm font-bold text-slate-600">+91</span>
                  <input id="popup-lead-phone" type="tel" name="number" value={formData.number} onChange={(event) => setFormData((previous) => ({ ...previous, number: event.target.value.replace(/\D/g, '').slice(0, 10) }))} required pattern="[0-9]{10}" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm outline-none" />
                </div>
              </div>

              <div>
                <label htmlFor="popup-lead-purchase-time" className="mb-2 block text-sm font-bold text-slate-700">When Are You Planning To Purchase? <span className="text-orange-500">*</span></label>
                <div className="group relative flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                  <CalendarDays className="ml-4 shrink-0 text-slate-400" size={19} />
                  <select id="popup-lead-purchase-time" name="purchaseTime" value={formData.purchaseTime} onChange={handleChange} required className="w-full appearance-none rounded-xl bg-transparent px-4 py-3.5 pr-10 text-sm outline-none">
                    <option value="" disabled>Select your purchase timeline</option>
                    {purchaseOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 text-slate-400" size={18} />
                </div>
              </div>

              <div>
                <label htmlFor="popup-lead-email" className="mb-2 block text-sm font-bold text-slate-700">Email Address <span className="text-orange-500">*</span></label>
                <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 focus-within:border-purple-500 focus-within:ring-4 focus-within:ring-purple-100">
                  <Mail className="ml-4 shrink-0 text-slate-400" size={19} />
                  <input id="popup-lead-email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" placeholder="Enter your email address" className="w-full rounded-xl bg-transparent px-4 py-3.5 text-sm outline-none" />
                </div>
              </div>

              <button type="submit" disabled={loading} className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-700 via-purple-600 to-purple-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg disabled:opacity-70">
                {loading ? 'Submitting...' : 'Get Started Today'}
                {!loading && <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
