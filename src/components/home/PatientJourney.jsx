import AnimateIn from '../AnimateIn'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    step: '01',
    title: 'Consultation',
    body: 'A comprehensive specialist assessment of your teeth, bone structure, and aesthetic goals. No obligation, no pressure — just a clear picture of what is possible for you.',
    detail: 'Typically 60 minutes with one or both specialists.',
  },
  {
    step: '02',
    title: 'Digital Planning',
    body: '3D CBCT scans and digital smile design allow you to visualise your result before a single instrument is picked up. Everything is planned with precision.',
    detail: 'Full arch cases include guided surgical planning.',
  },
  {
    step: '03',
    title: 'Treatment',
    body: 'Delivered by specialist hands, in a calm and unhurried environment. Your comfort, safety, and outcome are the only priorities.',
    detail: 'Tailored to your clinical needs and schedule.',
  },
  {
    step: '04',
    title: 'Long-Term Results',
    body: 'Natural, permanent teeth — and the confidence that goes with them. Supported by the same specialist team throughout your aftercare.',
    detail: 'Ongoing specialist review and maintenance.',
  },
]

export default function PatientJourney() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        <div className="text-center max-w-xl mx-auto mb-16">
          <AnimateIn>
            <p className="section-label mb-4">The process</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="section-heading mb-4">Your patient journey</h2>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="font-sans text-sm text-teal-700/65 leading-relaxed">
              From first conversation to long-term results, every stage is guided by the same specialist team.
            </p>
          </AnimateIn>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line on desktop */}
          <div
            className="hidden lg:block absolute top-12 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-gradient-to-r from-transparent via-gold-300/50 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ step, title, body, detail }, i) => (
              <AnimateIn key={step} delay={i * 0.12 + 0.1}>
                <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:items-center lg:text-center gap-4">
                  {/* Step circle */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full border-2 border-gold-400 bg-white flex items-center justify-center shadow-sm">
                      <span className="font-sans text-xs font-semibold text-teal-900 tracking-wide">{step}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-serif text-xl font-medium text-teal-900 mb-2">{title}</h3>
                    <p className="font-sans text-sm text-teal-700/70 leading-relaxed mb-3">{body}</p>
                    <p className="font-sans text-xs text-gold-600 font-medium italic">{detail}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>

        {/* CTA */}
        <AnimateIn delay={0.6}>
          <div className="mt-14 text-center">
            <Link to="/contact" className="btn-primary text-sm shadow-gold">
              Begin with a consultation
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </AnimateIn>

      </div>
    </section>
  )
}
