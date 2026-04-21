import { Quote } from 'lucide-react'
import AnimateIn from '../AnimateIn'

const testimonials = [
  {
    quote: "After years of avoiding smiling in photos, I finally feel confident. The care and precision at Kaleidoscope was unlike anywhere I had been before. Sherif and Sumaia made every step feel considered.",
    name: 'Sarah M.',
    treatment: 'Full Arch Implants',
    initial: 'S',
  },
  {
    quote: "I was nervous about implants after a bad experience elsewhere. From the very first consultation, I felt completely at ease. The result is more natural than I ever expected.",
    name: 'James T.',
    treatment: 'Single Implant & Crown',
    initial: 'J',
  },
  {
    quote: "The level of detail that went into planning my smile makeover was extraordinary. Seeing the digital preview before any treatment started gave me real confidence. I couldn't be happier.",
    name: 'Priya K.',
    treatment: 'Smile Makeover',
    initial: 'P',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-teal-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center max-w-xl mx-auto mb-14">
          <AnimateIn>
            <p className="section-label mb-4">Patient voices</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="section-heading">What patients say</h2>
          </AnimateIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ quote, name, treatment, initial }, i) => (
            <AnimateIn key={name} delay={i * 0.12 + 0.15}>
              <div className="bg-white rounded-sm shadow-card p-7 flex flex-col gap-5 h-full group hover:shadow-card-lg transition-shadow duration-300 cursor-default">
                <Quote size={20} className="text-gold-400" aria-hidden="true" />
                <p className="font-serif text-lg font-400 text-teal-800 leading-relaxed italic flex-1">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-cream-warm">
                  <div className="w-9 h-9 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-semibold text-teal-800">{initial}</span>
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-teal-900">{name}</p>
                    <p className="font-sans text-xs text-gold-600 font-medium">{treatment}</p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={0.5}>
          <p className="mt-8 text-center font-sans text-xs text-teal-600/50">
            Names abbreviated for patient privacy. Reviews verified and available on request.
          </p>
        </AnimateIn>

      </div>
    </section>
  )
}
