import { Phone, Mail, MapPin, Clock } from 'lucide-react'

export default function Contact({ onEnquiry }) {
  return (
    <section id="contact" className="bg-ink text-ivory py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gold-600/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 relative">
        <div>
          <p className="eyraiya-divider text-gold-400 text-xs tracking-[0.35em] uppercase mb-5 max-w-[160px]">
            <span className="shrink-0">Contact Us</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl">
            Let's Bring Your <span className="italic text-gold-400">Brand</span> to Life
          </h2>
          <p className="mt-6 text-ivory/60 max-w-md leading-relaxed">
            Whether you're an investor, distributor, or looking for third-party
            manufacturing, our team in Pune is ready to talk.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <span className="h-10 w-10 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                <Phone size={17} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-ivory/40">Phone</div>
                <a href="tel:+919999999999" className="text-ivory/90 hover:text-gold-300">+91 99999 99999</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="h-10 w-10 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                <Mail size={17} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-ivory/40">Email</div>
                <a href="mailto:hello@eyraiya.com" className="text-ivory/90 hover:text-gold-300">hello@eyraiya.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="h-10 w-10 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                <MapPin size={17} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-ivory/40">Location</div>
                <div className="text-ivory/90">Pune, Maharashtra, India</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="h-10 w-10 rounded-full bg-gold-500/15 flex items-center justify-center text-gold-400 shrink-0">
                <Clock size={17} />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-ivory/40">Hours</div>
                <div className="text-ivory/90">Mon – Sat, 10:00 AM – 7:00 PM</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-paper text-ink rounded-2xl p-8 sm:p-10 self-start">
          <h3 className="font-display text-2xl">Prefer to fill a form?</h3>
          <p className="text-sm text-ink/60 mt-2 leading-relaxed">
            Open our enquiry form and tell us your name, contact details, the
            service you need and whether you're an investor, distributor or
            looking for third-party manufacturing — we'll take it from there.
          </p>
          <button
            onClick={onEnquiry}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white py-3.5 text-[13px] tracking-[0.15em] uppercase shadow-gold hover:from-gold-600 hover:to-gold-700 transition-all"
          >
            Open Enquiry Form
          </button>
        </div>
      </div>
    </section>
  )
}
