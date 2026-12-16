
import { useState } from 'react'
import {
  User,
  Phone,
  Mail,
  CalendarDays,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

const purchaseOptions = [
  'Immediately',
  'Within 7 Days',
  'Within 15 Days',
  'Within 1 Month',
  'Just Exploring',
]

export default function Form() {
  const [formData, setFormData] = useState({
    name: '',
    number: '',
    purchaseTime: '',
    email: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.number.length !== 10) {
      alert('Please enter a valid 10-digit phone number.')
      return
    }

    setLoading(true)

    // Connect your API or backend here.
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <section
      id="contact-form"
      className="relative overflow-hidden bg-[#faf9ff] px-4 py-16 sm:px-6 sm:py-20"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-purple-300/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-300/20 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-extrabold tracking-wide text-purple-700">
              <Sparkles size={15} className="text-orange-500" />
              LET'S GROW YOUR BUSINESS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Ready To Turn WhatsApp Into Your{' '}
              <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                Sales Machine?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-600 lg:mx-0">
              Tell us a little about yourself. Our team will help you discover
              how WhatsApp automation can transform your business.
            </p>

            <div className="mt-8 space-y-4 text-left">
              {[
                'Automate customer conversations',
                'Capture and manage more leads',
                'Convert conversations into sales',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700">
                    <CheckCircle2 size={17} />
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 inline-flex items-center gap-3 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-purple-800 text-white">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-900">
                  Your Information Is Safe
                </p>
                <p className="text-xs text-slate-500">
                  We respect your privacy.
                </p>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-purple-500/30 via-orange-300/20 to-amber-300/30 blur-xl" />

            <div className="relative rounded-[1.75rem] border border-white bg-white p-6 shadow-2xl shadow-purple-900/10 sm:p-9">

              <div className="mb-7">
                <span className="text-xs font-extrabold tracking-widest text-orange-500">
                  GET STARTED
                </span>

                <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Let's Talk Business.
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Fill in your details and we'll get in touch.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                    <CheckCircle2 size={36} />
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold text-slate-900">
                    Thank You!
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Your details have been submitted successfully.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: '',
                        number: '',
                        purchaseTime: '',
                        email: '',
                      })
                    }}
                    className="mt-6 font-bold text-purple-700 hover:text-orange-500"
                  >
                    Submit another response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Full Name <span className="text-orange-500">*</span>
                    </label>

                    <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 transition-all duration-300 focus-within:border-purple-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-100">
                      <User className="ml-4 shrink-0 text-slate-400 transition-colors group-focus-within:text-purple-600" size={19} />

                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                        className="w-full rounded-xl bg-transparent px-4 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Phone Number <span className="text-orange-500">*</span>
                    </label>

                    <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 transition-all duration-300 focus-within:border-purple-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-100">
                      <Phone className="ml-4 shrink-0 text-slate-400 group-focus-within:text-purple-600" size={19} />

                      <span className="ml-3 border-r border-slate-200 pr-3 text-sm font-bold text-slate-600">
                        +91
                      </span>

                      <input
                        type="tel"
                        name="number"
                        placeholder="10-digit mobile number"
                        value={formData.number}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            number: e.target.value
                              .replace(/\D/g, '')
                              .slice(0, 10),
                          }))
                        }
                        required
                        autoComplete="tel-national"
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        title="Enter a valid 10-digit mobile number"
                        className="w-full rounded-xl bg-transparent px-4 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Purchase Timeline */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      When Are You Planning To Purchase?
                      <span className="text-orange-500"> *</span>
                    </label>

                    <div className="group relative flex items-center rounded-xl border border-slate-200 bg-slate-50 transition-all duration-300 focus-within:border-purple-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-100">
                      <CalendarDays className="ml-4 shrink-0 text-slate-400 group-focus-within:text-purple-600" size={19} />

                      <select
                        name="purchaseTime"
                        value={formData.purchaseTime}
                        onChange={handleChange}
                        required
                        className="w-full appearance-none rounded-xl bg-transparent px-4 py-4 pr-10 text-sm text-slate-700 outline-none"
                      >
                        <option value="" disabled>
                          Select your purchase timeline
                        </option>

                        {purchaseOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        className="pointer-events-none absolute right-4 text-slate-400"
                        size={18}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email Address <span className="text-orange-500">*</span>
                    </label>

                    <div className="group flex items-center rounded-xl border border-slate-200 bg-slate-50 transition-all duration-300 focus-within:border-purple-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-purple-100">
                      <Mail className="ml-4 shrink-0 text-slate-400 group-focus-within:text-purple-600" size={19} />

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        className="w-full rounded-xl bg-transparent px-4 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-purple-700 via-purple-600 to-purple-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/30 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                    <span className="relative">
                      {loading ? 'Submitting...' : 'Get Started Today'}
                    </span>

                    {!loading && (
                      <ArrowRight
                        size={19}
                        className="relative transition-transform duration-300 group-hover:translate-x-1"
                      />
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-slate-400">
                    By submitting, you agree to be contacted by our team
                    regarding our services.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
