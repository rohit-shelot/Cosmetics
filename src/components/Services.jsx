import { SprayCan, Droplets, Sparkles, Factory } from 'lucide-react'
import useReveal from '../hooks/useReveal.js'

const SERVICES = [
  {
    icon: SprayCan,
    title: 'Perfume',
    desc: 'Eau de parfum & extrait development — from bespoke accords to signature scents, filled and finished.',
  },
  {
    icon: Droplets,
    title: 'Skin Care',
    desc: 'Serums, creams and cleansers formulated with clean, dermatologically considered ingredients.',
  },
  {
    icon: Sparkles,
    title: 'Hair Care',
    desc: 'Shampoo, conditioner and treatment ranges enriched with keratin, argan oil and biotin.',
  },
  {
    icon: Factory,
    title: 'Third-Party Manufacturing',
    desc: 'End-to-end private label production for distributors, investors and emerging brands.',
  },
]

function ServiceCard({ icon: Icon, title, desc, i }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal group bg-paper rounded-2xl p-8 border border-gold-100 hover:border-gold-300 hover:shadow-gold transition-all"
      style={{ transitionDelay: `${i * 90}ms` }}
    >
      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-gold-100 to-gold-50 flex items-center justify-center text-gold-600 group-hover:from-gold-500 group-hover:to-gold-600 group-hover:text-white transition-colors">
        <Icon size={24} />
      </div>
      <h3 className="font-display text-2xl text-ink mt-6">{title}</h3>
      <p className="mt-3 text-sm text-ink/60 leading-relaxed">{desc}</p>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-ivory py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl mx-auto text-center">
          <p className="eyraiya-divider text-gold-600 text-xs tracking-[0.35em] uppercase mb-5">
            <span className="shrink-0">What We Do</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-ink">Our Services</h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} {...s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
