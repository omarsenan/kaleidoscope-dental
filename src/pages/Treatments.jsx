import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import AnimateIn from '../components/AnimateIn'

const treatments = [
  {
    id: 'implants',
    label: 'Single & Multiple Implants',
    tag: 'Most Common',
    headline: 'Replace missing teeth that look and feel completely natural',
    body: `A dental implant is a titanium post placed directly into the jawbone, onto which a custom-made crown is attached. The result is a tooth replacement that is indistinguishable from your natural teeth in appearance, feel, and function.

Unlike bridges or dentures, implants preserve the surrounding bone, prevent neighbouring teeth from shifting, and require no alteration of adjacent healthy teeth. With proper care, a well-placed implant can last a lifetime.`,
    benefits: [
      'No impact on adjacent healthy teeth',
      'Preserves jawbone and facial structure',
      'Fixed — no removal, no adhesives',
      'Cleaned like natural teeth',
      'Long-term cost-effective solution',
    ],
    price: 'From £2,500 per implant',
    timeframe: 'Typically 3–6 months end to end',
  },
  {
    id: 'full-arch',
    label: 'Full Arch / All-on-X',
    tag: 'Same Day Teeth',
    headline: 'A complete smile — fixed, permanent, and delivered in a single day',
    body: `Full arch implants use just four to six strategically placed implants to support a complete upper or lower set of teeth. Using the All-on-4 or All-on-6 technique, it is possible for most patients to leave their appointment with a full set of functional teeth.

Every full arch case at Kaleidoscope is digitally planned in advance. Using 3D CBCT scanning and guided surgical protocol, we know exactly where each implant will be placed before the day of surgery — reducing treatment time, improving accuracy, and delivering more predictable results.`,
    benefits: [
      'Full arch restored in one day',
      'Permanent and bone-anchored',
      'No more dentures or adhesives',
      'Digitally planned for precision',
      'Up to 30 years with proper care',
    ],
    price: 'From £10,000 per arch',
    timeframe: 'Same-day teeth; final restoration within weeks',
  },
  {
    id: 'smile-makeover',
    label: 'Smile Makeovers & Veneers',
    tag: 'Aesthetic',
    headline: 'A smile designed to enhance your features, not dominate them',
    body: `A smile makeover is a bespoke treatment plan combining the most appropriate aesthetic procedures to improve the colour, shape, proportion, and symmetry of your teeth. This may include porcelain veneers, composite bonding, tooth whitening, or a combination.

At Kaleidoscope, smile design is a clinical and artistic process. Digital design tools allow you to preview your result before any treatment begins. We take the time to understand your face, your preferences, and what looks natural on you — not what is simply fashionable.`,
    benefits: [
      'Digital preview before treatment',
      'Conservative where possible',
      'Custom-crafted porcelain or composite',
      'Colour matched to your natural teeth',
      'Enhances, not alters, your face',
    ],
    price: 'From £800 per tooth (veneers)',
    timeframe: '2–4 appointments over 2–4 weeks',
  },
  {
    id: 'rehabilitation',
    label: 'Full Mouth Rehabilitation',
    tag: 'Complex Cases',
    headline: 'Comprehensive reconstruction for complex clinical presentations',
    body: `Full mouth rehabilitation addresses cases where multiple teeth across both arches require treatment — whether due to wear, decay, trauma, or congenital conditions. It combines implants, crowns, bridges, and aesthetic dentistry into a single, cohesive treatment plan.

These are among the most complex cases in dentistry and are where specialist training matters most. At Kaleidoscope, full mouth rehabilitation is always planned by both specialists together, ensuring that function and aesthetics are equally prioritised from the outset.`,
    benefits: [
      'Comprehensive planning across all teeth',
      'Functional and aesthetic priorities balanced',
      'Phased treatment available',
      'Long-term maintenance plan included',
      'Both specialists involved in planning',
    ],
    price: 'From £15,000',
    timeframe: 'Typically 6–18 months depending on complexity',
  },
  {
    id: 'facial-aesthetics',
    label: 'Facial Aesthetics',
    tag: 'Complementary',
    headline: 'Subtle treatments that complement your renewed smile',
    body: `A restored smile changes how a face looks — and facial aesthetics can enhance those results further. At Kaleidoscope, facial aesthetic treatments are administered by Sumaia, a specialist who understands facial anatomy with clinical depth that goes far beyond cosmetic training.

Treatments include anti-wrinkle injections, dermal fillers, and lip enhancement — all approached with restraint, precision, and a focus on results that look refreshed rather than altered.`,
    benefits: [
      'Administered by a GDC specialist',
      'Conservative, natural-looking results',
      'Complements dental treatment outcomes',
      'Medical-grade products only',
      'Results assessed at follow-up appointment',
    ],
    price: 'From £350',
    timeframe: '30–60 minutes, results within 2 weeks',
  },
  {
    id: 'hygiene',
    label: 'Hygiene & Preventive Care',
    tag: 'Foundation',
    headline: 'The essential foundation for every long-lasting result',
    body: `Every treatment at Kaleidoscope is supported by specialist hygiene and preventive care. Healthy gums and well-maintained teeth are essential preconditions for successful implants, veneers, and restorations — and our hygiene programme is designed to protect your investment.

We provide specialist periodontal assessment, professional cleaning, and personalised home-care guidance. For implant patients, specialist implant hygiene maintenance appointments are available as part of your long-term care plan.`,
    benefits: [
      'Specialist periodontal assessment',
      'Professional hygiene and polish',
      'Implant maintenance programme',
      'Personalised home-care guidance',
      'Supports long-term treatment outcomes',
    ],
    price: 'From £120',
    timeframe: 'Typically 45–60 minutes',
  },
]

export default function Treatments() {
  return (
    <PageTransition>
      <Helmet>
        <title>Treatments | Kaleidoscope Dental Specialists London</title>
        <meta name="description" content="Specialist dental treatments in London: dental implants, full arch implants, smile makeovers, full mouth rehabilitation, facial aesthetics. GDC-registered specialists." />
        <meta name="keywords" content="dental implants London, full arch implants, same day teeth, smile makeover London, veneers London, facial aesthetics London" />
        <link rel="canonical" href="https://kaleidoscopedentalspecialists.com/treatments" />
      </Helmet>

      <main>

        {/* Page hero */}
        <section className="bg-cream pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50/60 to-transparent" />
          </div>
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <p className="section-label mb-4">Specialist treatments</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h1 className="font-serif text-display-lg text-teal-900 mb-5 max-w-2xl">
                Expert care for lasting results
              </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="font-sans text-lg font-300 text-teal-700/80 leading-relaxed max-w-xl">
                Every treatment at Kaleidoscope is delivered by GDC-registered Specialists in Prosthodontics — not general dentists with implant training. There is a difference, and it matters.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Treatment detail sections */}
        {treatments.map((treatment, i) => (
          <TreatmentSection key={treatment.id} treatment={treatment} index={i} />
        ))}

        {/* Final CTA */}
        <section className="bg-teal-900 py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center">
            <AnimateIn>
              <h2 className="font-serif text-display-sm text-white mb-4">
                Not sure which treatment is right for you?
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <p className="font-sans text-base text-white/65 leading-relaxed mb-8 max-w-lg mx-auto">
                A specialist consultation is the best way to find out. We will assess your clinical situation and give you an honest recommendation — no pressure, no assumptions.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <Link to="/contact" className="btn-primary text-sm shadow-gold">
                Book your consultation
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </AnimateIn>
          </div>
        </section>

      </main>
    </PageTransition>
  )
}

function TreatmentSection({ treatment, index }) {
  const { id, label, tag, headline, body, benefits, price, timeframe } = treatment
  const isAlt = index % 2 === 1

  return (
    <section
      id={id}
      className={`py-16 lg:py-24 ${isAlt ? 'bg-cream-warm' : 'bg-cream'}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start ${isAlt ? 'lg:grid-flow-dense' : ''}`}>

          {/* Content */}
          <div className={isAlt ? 'lg:col-start-2' : ''}>
            <AnimateIn>
              <div className="flex items-center gap-3 mb-4">
                <p className="section-label">{label}</p>
                <span className="font-sans text-[9px] font-semibold tracking-[0.12em] uppercase bg-gold-100 text-gold-700 px-2 py-0.5 rounded-sm">
                  {tag}
                </span>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h2 className="font-serif text-display-sm text-teal-900 mb-5">{headline}</h2>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <div className="space-y-4">
                {body.split('\n\n').map((para, i) => (
                  <p key={i} className="font-sans text-base text-teal-700/75 leading-relaxed">{para}</p>
                ))}
              </div>
            </AnimateIn>
          </div>

          {/* Details card */}
          <div className={isAlt ? 'lg:col-start-1 lg:row-start-1' : ''}>
            <AnimateIn delay={0.15} direction={isAlt ? 'right' : 'left'}>
              <div className="bg-white rounded-sm shadow-card p-7">

                <h3 className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-gold-600 mb-4">Key benefits</h3>
                <ul className="space-y-2.5 mb-7">
                  {benefits.map(b => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-gold-500 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="font-sans text-sm text-teal-800">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-cream-warm pt-5 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-sans text-xs text-teal-600/60 uppercase tracking-wide">Indicative price</span>
                    <span className="font-sans text-sm font-semibold text-teal-900 text-right">{price}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-sans text-xs text-teal-600/60 uppercase tracking-wide">Timeframe</span>
                    <span className="font-sans text-sm text-teal-700 text-right">{timeframe}</span>
                  </div>
                </div>

                <Link to="/contact" className="btn-primary w-full justify-center mt-6 text-sm">
                  Book a consultation
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </AnimateIn>
          </div>

        </div>
      </div>
    </section>
  )
}
