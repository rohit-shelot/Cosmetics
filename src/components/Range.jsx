import useReveal from '../hooks/useReveal.js'
import redDesire from '../assets/red-desire-alt.jpg'
import blackEmperor from '../assets/black-emperor.jpg'
import shampoo from '../assets/shampoo.jpg'
import privateLabel from '../assets/private-label.jpg'
import spiceLady from '../assets/spice-lady-notes.jpg'
import sakura from '../assets/sakura-notes.jpg'

const PRODUCTS = [
  { img: redDesire, name: 'Red Desire', tag: 'Eau de Parfum · 100ml' },
  { img: blackEmperor, name: 'Black Emperor', tag: 'Extrait de Parfum · 100ml' },
  { img: shampoo, name: 'Nourish & Repair', tag: 'Shampoo · 300ml' },
  { img: privateLabel, name: 'Private Label', tag: 'Your Brand, Our Craft' },
]

function ProductCard({ img, name, tag, onEnquiry, i }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal group relative rounded-2xl overflow-hidden bg-paper border border-gold-100 hover:shadow-gold transition-shadow"
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      <div className="h-64 sm:h-72 bg-gradient-to-b from-gold-50 to-white flex items-center justify-center overflow-hidden">
        <img
          src={img}
          alt={name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-ink">{name}</h3>
        <p className="text-xs text-ink/50 tracking-wide mt-1">{tag}</p>
        <button
          onClick={onEnquiry}
          className="mt-4 text-[12px] tracking-[0.15em] uppercase text-gold-600 hover:text-gold-700"
        >
          Enquire →
        </button>
      </div>
    </div>
  )
}

export default function Range({ onEnquiry }) {
  const notesRef = useReveal()

  return (
    <section id="range" className="bg-paper py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl mx-auto text-center">
          <p className="eyraiya-divider text-gold-600 text-xs tracking-[0.35em] uppercase mb-5">
            <span className="shrink-0">Our Range</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-ink">Signature Collection</h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.name} {...p} i={i} onEnquiry={onEnquiry} />
          ))}
        </div>

        <div ref={notesRef} className="reveal mt-20 grid lg:grid-cols-2 gap-8">
          <figure className="rounded-2xl overflow-hidden border border-gold-100 bg-ivory">
            <img src={spiceLady} alt="Spice Lady Blossom fragrance notes" className="w-full object-cover" />
            <figcaption className="p-5 text-sm text-ink/60">
              <span className="font-display text-lg text-ink block mb-1">Spice Lady Blossom</span>
              Bergamot, grapefruit and pink peppercorn open into cinnamon and
              saffron, settling on tobacco, leather and vetiver.
            </figcaption>
          </figure>
          <figure className="rounded-2xl overflow-hidden border border-gold-100 bg-ivory">
            <img src={sakura} alt="Sakura Blossom fragrance notes" className="w-full object-cover" />
            <figcaption className="p-5 text-sm text-ink/60">
              <span className="font-display text-lg text-ink block mb-1">Sakura Blossom</span>
              Pear, plum and apple lead into tuberose and lily, resting on
              cherry blossom, sandalwood and amber.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
