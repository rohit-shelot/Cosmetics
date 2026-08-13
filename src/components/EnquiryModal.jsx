import { useState } from 'react'
import { X, CheckCircle2 } from 'lucide-react'

const SERVICES = ['Perfume', 'Skin Care', 'Hair Care', 'Private Label / All']
const TYPES = ['Investor', 'Distributor', 'Third-Party Manufacturing', 'Retailer', 'Other']

const initial = { name: '', email: '', phone: '', service: SERVICES[0], type: TYPES[0], message: '' }

export default function EnquiryModal({ open, onClose }) {
  const [form, setForm] = useState(initial)
  const [sent, setSent] = useState(false)

  if (!open) return null

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Hook this up to your CRM / email API of choice.
    setSent(true)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setSent(false)
      setForm(initial)
    }, 300)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg bg-paper rounded-2xl shadow-2xl border border-gold-200 max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-ink/50 hover:text-ink"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        <div className="p-8 sm:p-10">
          {sent ? (
            <div className="text-center py-10">
              <CheckCircle2 className="mx-auto text-gold-500" size={48} />
              <h3 className="font-display text-2xl text-ink mt-4">Thank You</h3>
              <p className="text-ink/60 mt-2 text-sm">
                Your enquiry has been received. Our team will reach out to you shortly.
              </p>
              <button
                onClick={handleClose}
                className="mt-6 rounded-full bg-ink text-ivory px-6 py-2.5 text-[13px] tracking-[0.15em] uppercase"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <p className="eyraiya-divider text-gold-600 text-xs tracking-[0.35em] uppercase mb-3 max-w-[160px]">
                <span className="shrink-0">Enquiry</span>
              </p>
              <h3 className="font-display text-3xl text-ink">Let's Work Together</h3>
              <p className="text-sm text-ink/60 mt-2">
                Tell us a little about what you're looking for.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div>
                  <label className="text-xs tracking-wide uppercase text-ink/50">Full Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={update('name')}
                    type="text"
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs tracking-wide uppercase text-ink/50">Email</label>
                    <input
                      required
                      value={form.email}
                      onChange={update('email')}
                      type="email"
                      placeholder="you@email.com"
                      className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs tracking-wide uppercase text-ink/50">Phone No.</label>
                    <input
                      required
                      value={form.phone}
                      onChange={update('phone')}
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs tracking-wide uppercase text-ink/50">Select Service</label>
                    <select
                      value={form.service}
                      onChange={update('service')}
                      className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500"
                    >
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs tracking-wide uppercase text-ink/50">I am a</label>
                    <select
                      value={form.type}
                      onChange={update('type')}
                      className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500"
                    >
                      {TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs tracking-wide uppercase text-ink/50">Message (optional)</label>
                  <textarea
                    value={form.message}
                    onChange={update('message')}
                    rows={3}
                    placeholder="Tell us more..."
                    className="mt-1.5 w-full rounded-lg border border-gold-200 bg-ivory px-4 py-2.5 text-sm text-ink outline-none focus:border-gold-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white py-3 text-[13px] tracking-[0.15em] uppercase shadow-gold hover:from-gold-600 hover:to-gold-700 transition-all"
                >
                  Submit Enquiry
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
