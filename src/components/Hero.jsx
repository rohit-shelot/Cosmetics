import redDesire from '../assets/red-desire.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ivory">
      {/* ambient gold glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-gold-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-gold-100/50 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center relative">
        <div className="animate-fade-up">
          <p className="eyraiya-divider text-gold-600 text-xs tracking-[0.35em] uppercase mb-6 max-w-xs">
            <span className="shrink-0">Perfume · Skin Care · Hair Care</span>
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-ink">
            The <span className="italic text-gold-600">Power</span> of
            <br /> Presence
          </h1>
          <p className="mt-6 text-ink/70 text-lg max-w-md leading-relaxed">
            Eyraiya designs and manufactures fine fragrance, skin care and hair
            care — from bespoke formulation to finished, shelf-ready product.
            Trusted by brands who refuse to compromise.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#range"
              className="rounded-full bg-ink text-ivory px-7 py-3.5 text-[13px] tracking-[0.15em] uppercase hover:bg-ink/85 transition-colors"
            >
              Explore the Range
            </a>
            <a
              href="#contact"
              className="rounded-full border border-gold-400 text-gold-700 px-7 py-3.5 text-[13px] tracking-[0.15em] uppercase hover:bg-gold-50 transition-colors"
            >
              Talk to Us
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 max-w-md gap-6 border-t border-gold-200 pt-6">
            <div>
              <div className="font-display text-3xl text-ink">120+</div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-ink/50 mt-1">Formulations</div>
            </div>
            <div>
              <div className="font-display text-3xl text-ink">40+</div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-ink/50 mt-1">Partner Brands</div>
            </div>
            <div>
              <div className="font-display text-3xl text-ink">3</div>
              <div className="text-[11px] tracking-[0.1em] uppercase text-ink/50 mt-1">Product Lines</div>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-gold-200 to-gold-50 shadow-gold" />
          <img
            src={redDesire}
            alt="Eyraiya Red Desire Eau de Parfum"
            className="relative w-64 sm:w-80 lg:w-96 drop-shadow-2xl animate-fade-up"
          />
        </div>
      </div>
    </section>
  )
}
