import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.jpg'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Range', href: '#range' },
  { label: 'Contact Us', href: '#contact' },
]

export default function Navbar({ onEnquiry }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 bg-paper/95 backdrop-blur border-b transition-shadow font-body ${
        scrolled ? 'border-gold-200 shadow-[0_8px_24px_-16px_rgba(169,129,46,0.4)]' : 'border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <img
              src={logo}
              alt="Eyraiya"
              className="h-12 w-auto object-contain"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] tracking-[0.15em] uppercase text-ink/80 hover:text-gold-600 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <button
              onClick={onEnquiry}
              className="rounded-full border border-gold-500 bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-2.5 text-[13px] tracking-[0.15em] uppercase text-white shadow-gold hover:from-gold-600 hover:to-gold-700 transition-all"
            >
              Enquiry Now
            </button>
          </div>

          <button
            className="lg:hidden text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-paper border-t border-gold-100 px-6 pb-6 pt-2 flex flex-col gap-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm tracking-[0.15em] uppercase text-ink/80 py-1"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false)
              onEnquiry()
            }}
            className="mt-1 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-6 py-2.5 text-[13px] tracking-[0.15em] uppercase text-white"
          >
            Enquiry Now
          </button>
          <div className="pt-3 mt-1 border-t border-gold-100 text-xs text-ink/60 space-y-1">
            <div>+91 99999 99999</div>
            <div>hello@eyraiya.com</div>
            <div>Pune, Maharashtra</div>
          </div>
        </div>
      )}
    </header>
  )
}
