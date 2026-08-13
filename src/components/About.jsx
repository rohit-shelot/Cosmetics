import useReveal from '../hooks/useReveal.js'
import blackEmperor from '../assets/black-emperor.jpg'
import shampoo from '../assets/shampoo.jpg'

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="bg-paper py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div ref={ref} className="reveal order-2 lg:order-1 grid grid-cols-2 gap-5">
          <img
            src={blackEmperor}
            alt="Eyraiya Black Emperor Extrait de Parfum"
            className="rounded-2xl object-cover w-full h-72 sm:h-96 shadow-xl mt-10"
          />
          <img
            src={shampoo}
            alt="Eyraiya Nourish and Repair Shampoo"
            className="rounded-2xl object-cover w-full h-72 sm:h-96 shadow-xl"
          />
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyraiya-divider text-gold-600 text-xs tracking-[0.35em] uppercase mb-5 max-w-[220px]">
            <span className="shrink-0">About Eyraiya</span>
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
            A house built on <span className="italic text-gold-600">craft</span>,
            not shortcuts
          </h2>
          <p className="mt-6 text-ink/70 leading-relaxed">
            Eyraiya is a Pune-based manufacturer of perfume, skin care and hair
            care, working with entrepreneurs, distributors and established
            brands to bring products to life — from raw concept and scent
            development to formulation, packaging and finished goods.
          </p>
          <p className="mt-4 text-ink/70 leading-relaxed">
            Every batch leaves our facility carrying the same promise: honest
            ingredients, consistent quality and a presence that lingers. It's
            why partners return to us season after season.
          </p>

          <div className="mt-9 grid sm:grid-cols-2 gap-5">
            {[
              { t: 'Small-Batch Care', d: 'Every formula is tested and refined before it scales.' },
              { t: 'Clean Standards', d: 'Sulfate & paraben-free lines, honest labelling.' },
              { t: 'Full Manufacturing', d: 'Formulation to filling, under one roof.' },
              { t: 'Private Label Ready', d: 'Your brand, our production expertise.' },
            ].map((item) => (
              <div key={item.t} className="border-l-2 border-gold-400 pl-4">
                <div className="font-display text-lg text-ink">{item.t}</div>
                <div className="text-sm text-ink/60 mt-1">{item.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
