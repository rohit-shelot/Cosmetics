import { Phone, Mail, MapPin } from 'lucide-react'
import useTypewriter from '../hooks/useTypewriter.js'

const TAGLINES = [
  'The name you can trust.',
  'Crafters of fine perfume.',
  'Makers of clean skin care.',
  'Specialists in hair care.',
]

export default function TopBar() {
  const typed = useTypewriter(TAGLINES)

  return (
    <div className="hidden md:block bg-ink text-gold-100 text-[13px] font-body">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-6 tracking-wide">
          <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-gold-300 transition-colors">
            <Phone size={13} className="text-gold-400" />
            +91 99999 99999
          </a>
          <a href="mailto:hello@eyraiya.com" className="flex items-center gap-2 hover:text-gold-300 transition-colors">
            <Mail size={13} className="text-gold-400" />
            hello@eyraiya.com
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={13} className="text-gold-400" />
            Pune, Maharashtra
          </span>
        </div>

        <div className="flex items-center text-gold-200 italic font-display text-[15px] tracking-wide">
          <span>{typed}</span>
          <span className="eyraiya-caret h-4 align-middle" />
        </div>
      </div>
    </div>
  )
}
