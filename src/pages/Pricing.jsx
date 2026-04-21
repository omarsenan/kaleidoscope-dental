import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import AnimateIn from '../components/AnimateIn'

const pricingItems = [
  {
    category: 'Dental Implants',
    items: [
      { label: 'Single Dental Implant', price: 'From £1,599 /implant', rrp: '£3,199', note: 'Titanium implant, custom abutment and ceramic crown included' },
      { label: 'Multiple Dental Implants', price: 'From £1,599 /implant', rrp: '£3,199', note: 'Pricing varies by case complexity — assessed at consultation' },
      { label: 'Implant crown only (existing implant)', price: 'From £1,200', note: 'Restoration of an existing implant fixture' },
      { label: 'Bone grafting (if required)', price: 'From £600', note: 'Assessed at clinical examination — not always required' },
    ],
  },
  {
    category: 'Full Arch Implants',
    items: [
      { label: 'Kaleidoscope Full Premium Package', price: 'From £11,995 /arch', rrp: '£19,995', note: 'Full fixed arch restoration — digitally planned and guided' },
      { label: 'Kaleidoscope Full Luxury Package', price: 'From £16,995 /arch', rrp: '£27,995', note: 'Premium materials and enhanced aesthetic specification' },
      { label: 'Digital surgical guide', price: 'Included', note: 'All full arch cases are digitally planned and guided' },
    ],
  },
  {
    category: 'Smile Makeovers',
    items: [
      { label: 'Porcelain veneers', price: 'From £800 per tooth', note: 'Feldspathic or pressed ceramic; bespoke shade matching' },
      { label: 'Composite veneers / bonding', price: 'From £350 per tooth', note: 'Conservative, reversible aesthetic enhancement' },
      { label: 'Professional tooth whitening', price: 'From £350', note: 'Take-home tray whitening with professional-grade gel' },
      { label: 'Smile makeover package (6 teeth)', price: 'From £4,200', note: 'Bespoke plan; includes digital smile design' },
    ],
  },
  {
    category: 'Restorative',
    items: [
      { label: 'Ceramic crown', price: 'From £950', note: 'Full-coverage zirconia or pressed ceramic crown' },
      { label: 'Dental bridge (per unit)', price: 'From £950', note: '3-unit bridges from £2,850' },
      { label: 'Full mouth rehabilitation', price: 'From £15,000', note: 'Assessed individually; phased payment available' },
      { label: 'Root canal treatment', price: 'From £650', note: 'Specialist endodontic referral available where needed' },
    ],
  },
  {
    category: 'Facial Aesthetics',
    items: [
      { label: 'Anti-wrinkle injections (1 area)', price: 'From £200', note: 'Botulinum toxin treatment administered by specialist' },
      { label: 'Anti-wrinkle injections (3 areas)', price: 'From £350', note: 'Forehead, glabella, and crow\'s feet' },
      { label: 'Dermal fillers (lips)', price: 'From £350', note: 'Hyaluronic acid lip enhancement' },
      { label: 'Dermal fillers (facial)', price: 'From £450', note: 'Cheeks, nasolabial folds, or chin' },
    ],
  },
  {
    category: 'Consultations & Hygiene',
    items: [
      { label: 'Specialist consultation', price: 'Complimentary*', note: '*For new patients — please enquire when booking' },
      { label: 'Full assessment with CBCT scan', price: 'From £250', note: '3D cone beam CT scan and specialist report' },
      { label: 'Hygiene appointment', price: 'From £120', note: 'Scale and polish, periodontal assessment' },
      { label: 'Implant maintenance appointment', price: 'From £150', note: 'Specialist implant hygiene and review' },
    ],
  },
]

const faqs = [
  {
    q: 'Are your prices all-inclusive?',
    a: 'Indicative prices include all stages of the relevant treatment unless otherwise stated. A full written treatment plan and cost breakdown is provided after your consultation — before any commitment is made.',
  },
  {
    q: 'What finance options are available?',
    a: 'We offer 0% interest-free finance plans and monthly payment options to spread the cost of treatment. Finance is available on treatments over £500, subject to approval. Please ask the team for details.',
  },
  {
    q: 'Why is specialist treatment sometimes priced higher?',
    a: 'Specialist-grade training, premium materials, digital planning technology, and the time invested in each case all contribute to the cost. We never compromise on materials or technique, and the longevity of results reflects this.',
  },
  {
    q: 'Can I get a full cost breakdown before committing?',
    a: 'Absolutely. We provide a written treatment plan and detailed cost estimate following your consultation. You can take this away, consider it, and ask any questions before deciding to proceed.',
  },
  {
    q: 'Is the consultation charge applied to treatment?',
    a: 'Yes. When it applies, any consultation fee is offset against the cost of your treatment should you proceed with us.',
  },
]

export default function Pricing() {
  return (
    <PageTransition>
      <Helmet>
        <title>Pricing & Finance | Kaleidoscope Dental Specialists London</title>
        <meta name="description" content="Transparent pricing for specialist dental implants, smile makeovers, and restorative treatments in London. Finance options available including 0% interest-free plans." />
        <link rel="canonical" href="https://kaleidoscopedentalspecialists.com/pricing" />
      </Helmet>

      <main>

        {/* Page hero */}
        <section className="bg-teal-900 pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-1/2 right-0 w-96 h-96 -translate-y-1/2 translate-x-1/4 rounded-full bg-teal-700/30 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-4">
                Transparent pricing
              </p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h1 className="font-serif text-display-lg text-white mb-5 max-w-2xl">
                Clear costs, no surprises
              </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="font-sans text-lg font-300 text-white/65 leading-relaxed max-w-xl">
                We believe transparent pricing is part of treating patients with respect. The figures below are indicative — a precise quote is provided in writing after your specialist consultation.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Finance banner */}
        <section className="bg-gold-50 border-y border-gold-200 py-5">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-sm bg-gold-500 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-sans text-sm font-semibold text-teal-900">0% interest-free finance available</p>
                    <p className="font-sans text-xs text-teal-700/70">Spread the cost of treatment with flexible monthly payment plans</p>
                  </div>
                </div>
                <Link to="/contact" className="btn-primary text-xs px-5 py-2.5 shrink-0">
                  Ask about finance
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* Pricing tables */}
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="space-y-10">
              {pricingItems.map(({ category, items }, ci) => (
                <AnimateIn key={category} delay={ci * 0.07}>
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-teal-900 mb-4 pb-3 border-b border-cream-subtle">
                      {category}
                    </h2>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left">
                            <th className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-teal-500/60 pb-3 w-[45%]">Treatment</th>
                            <th className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-teal-500/60 pb-3 w-[20%]">Indicative price</th>
                            <th className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-teal-500/60 pb-3 hidden md:table-cell">Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map(({ label, price, rrp, note }, ii) => (
                            <tr
                              key={label}
                              className={`border-t border-cream-warm ${ii % 2 === 0 ? '' : 'bg-cream-warm/40'}`}
                            >
                              <td className="py-3.5 pr-6">
                                <span className="font-sans text-sm text-teal-900">{label}</span>
                              </td>
                              <td className="py-3.5 pr-6 whitespace-nowrap">
                                {rrp && (
                                  <span className="font-sans text-xs text-teal-400/70 line-through mr-2">{rrp}</span>
                                )}
                                <span className={`font-sans text-sm font-semibold whitespace-nowrap ${rrp ? 'text-gold-700' : 'text-teal-800'}`}>
                                  {price}
                                </span>
                              </td>
                              <td className="py-3.5 hidden md:table-cell">
                                <span className="font-sans text-xs text-teal-600/60">{note}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>

            <AnimateIn delay={0.3}>
              <p className="mt-10 font-sans text-sm text-teal-600/60 leading-relaxed max-w-2xl">
                All prices are indicative and subject to clinical assessment. A full written treatment plan and cost estimate will be provided after your specialist consultation. Finance is subject to approval. Prices include VAT where applicable.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Finance section */}
        <section className="bg-teal-50 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <AnimateIn>
                  <p className="section-label mb-4">Finance options</p>
                </AnimateIn>
                <AnimateIn delay={0.1}>
                  <h2 className="section-heading mb-5">Spread the cost of treatment</h2>
                </AnimateIn>
                <AnimateIn delay={0.2}>
                  <p className="font-sans text-base text-teal-700/75 leading-relaxed mb-8">
                    Specialist dental treatment is an investment in your long-term health and confidence. We offer flexible finance options to make that investment accessible without compromising on quality.
                  </p>
                </AnimateIn>
                <AnimateIn delay={0.3}>
                  <ul className="space-y-3 mb-8">
                    {[
                      '0% interest-free plans available',
                      'Monthly payment options from £99/month',
                      'Available on treatments over £500',
                      'Quick decision, minimal paperwork',
                      'Full breakdown provided before committing',
                    ].map(point => (
                      <li key={point} className="flex items-center gap-3">
                        <CheckCircle2 size={16} className="text-gold-500 shrink-0" aria-hidden="true" />
                        <span className="font-sans text-sm text-teal-800">{point}</span>
                      </li>
                    ))}
                  </ul>
                </AnimateIn>
                <AnimateIn delay={0.4}>
                  <Link to="/contact" className="btn-primary text-sm shadow-gold">
                    Enquire about finance
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </AnimateIn>
              </div>

              {/* FAQ */}
              <div>
                <AnimateIn delay={0.1} direction="left">
                  <h3 className="font-serif text-2xl font-medium text-teal-900 mb-6">Common questions</h3>
                  <div className="space-y-4">
                    {faqs.map(({ q, a }) => (
                      <div key={q} className="bg-white rounded-sm shadow-card p-5">
                        <div className="flex items-start gap-3 mb-2">
                          <HelpCircle size={16} className="text-gold-500 mt-0.5 shrink-0" aria-hidden="true" />
                          <p className="font-sans text-sm font-semibold text-teal-900">{q}</p>
                        </div>
                        <p className="font-sans text-sm text-teal-700/70 leading-relaxed pl-6">{a}</p>
                      </div>
                    ))}
                  </div>
                </AnimateIn>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-teal-900 py-14">
          <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
            <AnimateIn>
              <h2 className="font-serif text-display-sm text-white mb-4">
                Ready to get a precise quote?
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <p className="font-sans text-base text-white/60 mb-8">
                Book a specialist consultation and receive a full written treatment plan and cost estimate — at no obligation.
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
