import { Instagram, Facebook, Linkedin } from 'lucide-react'
import logo from '../assets/logo.jpg'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Range', href: '#range' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-gold-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <img src={logo} alt="Eyraiya" className="h-10 w-auto object-contain" />
          <p className="text-sm text-ink/50 mt-4 leading-relaxed max-w-xs">
            The Power of Presence — perfume, skin care & hair care, manufactured
            with intention in Pune, Maharashtra.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 rounded-full border border-gold-200 flex items-center justify-center text-gold-600 hover:bg-gold-500 hover:text-white hover:border-gold-500 transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.15em] uppercase text-ink/40 mb-4">Navigate</h4>
          <ul className="space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-ink/70 hover:text-gold-600">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.15em] uppercase text-ink/40 mb-4">Partnerships</h4>
          <ul className="space-y-2.5 text-sm text-ink/70">
            <li>Investors</li>
            <li>Distributors</li>
            <li>Third-Party Manufacturing</li>
            <li>Retailers</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.15em] uppercase text-ink/40 mb-4">Contact</h4>
          <ul className="space-y-2.5 text-sm text-ink/70">
            <li>+91 99999 99999</li>
            <li>hello@eyraiya.com</li>
            <li>Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-100 py-5 text-center text-xs text-ink/40">
        © {new Date().getFullYear()} Eyraiya. All rights reserved.
      </div>
    </footer>
  )
}
