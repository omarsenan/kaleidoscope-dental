import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight, Scan, Cpu, Eye, Shield } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import AnimateIn from '../components/AnimateIn'

const technologies = [
  {
    icon: Scan,
    title: '3D Cone Beam CT Scanning',
    body: 'Full 3D imaging of bone structure, nerve position, and anatomy before any implant is placed. Planning that eliminates guesswork.',
  },
  {
    icon: Cpu,
    title: 'Digital Smile Design',
    body: 'Software-assisted smile design allows you to preview proportions, shape, and aesthetics before treatment begins. You approve the result in advance.',
  },
  {
    icon: Eye,
    title: 'Guided Implant Surgery',
    body: 'Surgical guides manufactured from digital scans ensure every implant is placed with sub-millimetre precision — improving outcomes and reducing recovery time.',
  },
  {
    icon: Shield,
    title: 'Premium Restorative Materials',
    body: 'We use only certified, premium-grade materials from established dental laboratories. Zirconia, lithium disilicate, and titanium — nothing is compromised.',
  },
]

const values = [
  { label: 'Quality over volume', body: 'We are not a high-throughput clinic. We take on the cases we can treat exceptionally well, and we give each one the time it deserves.' },
  { label: 'Concierge-style experience', body: 'From the first phone call to your final review appointment, you are treated as an individual — not a number or a case.' },
  { label: 'Honesty above all', body: 'We will tell you what treatment you need, and when you do not need treatment. Our recommendations are clinical, not commercial.' },
  { label: 'Specialist-to-specialist collaboration', body: 'Complex cases benefit from two specialist minds. Where relevant, both Sherif and Sumaia are involved in planning your care.' },
]

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>About Us | Kaleidoscope Dental Specialists London</title>
        <meta name="description" content="Meet Sherif and Sumaia — GDC-registered Specialists in Prosthodontics at Kaleidoscope Dental Specialists, Marylebone. Learn about our approach, technology, and values." />
        <link rel="canonical" href="https://kaleidoscopedentalspecialists.com/about" />
      </Helmet>

      <main>

        {/* Page hero */}
        <section className="bg-cream pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50/60 to-transparent" />
          </div>
          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <p className="section-label mb-4">Our story</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h1 className="font-serif text-display-lg text-teal-900 mb-5 max-w-2xl">
                Built around specialism, not volume
              </h1>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="font-sans text-lg font-300 text-teal-700/80 leading-relaxed max-w-xl">
                Kaleidoscope Dental Specialists exists for patients who want more than routine dentistry — who want specialist-led care, honest advice, and outcomes that genuinely last.
              </p>
            </AnimateIn>
          </div>
        </section>

        {/* Story */}
        <section className="bg-cream-warm py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <AnimateIn direction="left">
                <div className="aspect-[4/3] bg-gradient-to-br from-teal-900 to-teal-700 rounded-sm overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg width="160" height="160" viewBox="0 0 32 32" fill="none" aria-hidden="true" opacity="0.15">
                      <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="none" stroke="white" strokeWidth="1" />
                      <polygon points="16,5 25,10 25,22 16,27 7,22 7,10" fill="none" stroke="white" strokeWidth="0.8" />
                      <polygon points="16,8 22,11.5 22,20.5 16,24 10,20.5 10,11.5" fill="none" stroke="white" strokeWidth="0.6" />
                      <polygon points="16,11 19,13 19,19 16,21 13,19 13,13" fill="white" opacity="0.3" />
                      <circle cx="16" cy="16" r="1.5" fill="white" />
                    </svg>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-sans text-[9px] text-white/40 tracking-wide uppercase">Clinic photography to be added</p>
                  </div>
                </div>
              </AnimateIn>

              <div>
                <AnimateIn>
                  <h2 className="font-serif text-display-sm text-teal-900 mb-5">
                    Marylebone's specialist prosthodontic clinic
                  </h2>
                </AnimateIn>
                <AnimateIn delay={0.1}>
                  <div className="space-y-4 font-sans text-base text-teal-700/75 leading-relaxed">
                    <p>
                      Kaleidoscope was founded with a clear purpose: to offer patients in London access to genuine specialist-level care in implant and restorative dentistry — without having to navigate complex NHS referral pathways or compromise on the quality of their outcome.
                    </p>
                    <p>
                      Located in Marylebone, we serve patients from across London and beyond. Many of our patients come to us having had previous dental treatment that has not met their expectations, or facing complex clinical situations that require a specialist's expertise to resolve.
                    </p>
                    <p>
                      Our ethos is simple: every patient deserves a specialist's attention, an honest assessment, and a treatment plan designed entirely around their needs. Not a menu of treatments to be upsold. Not a volume-driven model.
                    </p>
                  </div>
                </AnimateIn>
              </div>
            </div>
          </div>
        </section>

        {/* Team — equal framing */}
        <section className="bg-teal-900 py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

            <div className="text-center max-w-2xl mx-auto mb-14">
              <AnimateIn>
                <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-4">The specialists</p>
              </AnimateIn>
              <AnimateIn delay={0.1}>
                <h2 className="font-serif text-display-md text-white mb-4">
                  Two specialists.<br />
                  <em className="not-italic text-gold-300">One shared standard of care.</em>
                </h2>
              </AnimateIn>
              <AnimateIn delay={0.2}>
                <p className="font-sans text-base text-white/60 leading-relaxed">
                  Dr Sherif Elsharkawy and Dr Sumaia Rashed each bring postgraduate credentials and clinical depth that goes beyond what general dentistry can offer. Their collaboration is not incidental — it is central to the way Kaleidoscope works.
                </p>
              </AnimateIn>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

              {/* Dr Sherif Elsharkawy */}
              <AnimateIn delay={0.2} direction="left">
                <div className="bg-teal-800/50 border border-white/10 rounded-sm overflow-hidden flex flex-row">
                  <div className="w-36 lg:w-44 shrink-0 bg-gray-50 relative">
                    <img
                      src="/Dr-Sherif-Elsharkawy.jpg"
                      alt="Dr Sherif Elsharkawy"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-gold-500/90 rounded-sm">
                      <span className="font-sans text-[9px] font-semibold tracking-[0.12em] uppercase text-teal-950">Honorary Consultant</span>
                    </div>
                  </div>
                  <div className="p-5 lg:p-6 flex flex-col justify-center">
                    <p className="font-sans text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-gold-400 mb-1">Honorary Consultant in Prosthodontics</p>
                    <h3 className="font-serif text-xl font-medium text-white mb-1">Dr Sherif Elsharkawy</h3>
                    <p className="font-sans text-[0.65rem] text-white/50 mb-3 leading-relaxed">Honorary Consultant & Senior Clinical Lecturer — King's College London Dental Institute</p>
                    <p className="font-sans text-xs text-white/65 leading-relaxed mb-4">
                      Dr Elsharkawy holds an honorary consultant position and senior clinical lectureship at King's College London Dental Institute. His career has been built around complex implant reconstruction and prosthodontic rehabilitation, with a clinical philosophy rooted in structural precision and long-term function.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Complex Implants', 'Full Arch', 'Prosthodontics', 'Crowns & Bridges'].map(s => (
                        <span key={s} className="font-sans text-[10px] text-white/60 bg-white/8 px-2 py-0.5 rounded-sm">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>

              {/* Dr Sumaia Rashed */}
              <AnimateIn delay={0.3} direction="right">
                <div className="bg-teal-800/50 border border-white/10 rounded-sm overflow-hidden flex flex-row">
                  <div className="w-36 lg:w-44 shrink-0 bg-gray-50 relative">
                    <img
                      src="/Dr-Sumaia-Rashed.jpg"
                      alt="Dr Sumaia Rashed"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-gold-500/90 rounded-sm">
                      <span className="font-sans text-[9px] font-semibold tracking-[0.12em] uppercase text-teal-950">MRCSEd</span>
                    </div>
                  </div>
                  <div className="p-5 lg:p-6 flex flex-col justify-center">
                    <p className="font-sans text-[0.6rem] font-semibold tracking-[0.15em] uppercase text-gold-400 mb-1">Dentist with Special Interest in Prosthodontics & Implants</p>
                    <h3 className="font-serif text-xl font-medium text-white mb-1">Dr Sumaia Rashed</h3>
                    <p className="font-sans text-[0.65rem] text-white/50 mb-3 leading-relaxed">MRCSEd — Member of the Royal College of Surgeons of Edinburgh</p>
                    <p className="font-sans text-xs text-white/65 leading-relaxed mb-4">
                      Dr Rashed is a Member of the Royal College of Surgeons of Edinburgh with a formal special interest in prosthodontics and implant dentistry. Her clinical approach integrates restorative precision with aesthetic sensitivity, producing results that look natural and complement the whole face.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['Smile Makeovers', 'Veneers', 'Facial Aesthetics', 'Rehabilitation'].map(s => (
                        <span key={s} className="font-sans text-[10px] text-white/60 bg-white/8 px-2 py-0.5 rounded-sm">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>

            </div>

            <AnimateIn delay={0.5}>
              <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-sm text-center max-w-2xl mx-auto">
                <p className="font-serif text-lg text-white/80 italic leading-relaxed">
                  &ldquo;Complex cases are discussed by both of us before treatment begins. You benefit from two specialist minds — not one working in isolation.&rdquo;
                </p>
              </div>
            </AnimateIn>
          </div>
        </section>

        {/* Technology */}
        <section className="bg-cream py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl mb-14">
              <AnimateIn>
                <p className="section-label mb-4">How we work</p>
              </AnimateIn>
              <AnimateIn delay={0.1}>
                <h2 className="section-heading mb-4">Digital workflow & technology</h2>
              </AnimateIn>
              <AnimateIn delay={0.2}>
                <p className="font-sans text-base text-teal-700/70 leading-relaxed">
                  Every case is planned digitally before treatment begins. Our technology stack is not there to impress — it exists to improve precision, reduce uncertainty, and deliver results that hold up over time.
                </p>
              </AnimateIn>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {technologies.map(({ icon: Icon, title, body }, i) => (
                <AnimateIn key={title} delay={i * 0.1 + 0.15}>
                  <div className="card p-6 h-full group hover:border-gold-200 transition-all duration-300 cursor-default">
                    <div className="w-10 h-10 rounded-sm bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors duration-300">
                      <Icon size={20} className="text-teal-700" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-teal-900 mb-2">{title}</h3>
                    <p className="font-sans text-sm text-teal-700/65 leading-relaxed">{body}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-cream-warm py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <AnimateIn>
              <h2 className="section-heading mb-10 text-center">What we stand for</h2>
            </AnimateIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map(({ label, body }, i) => (
                <AnimateIn key={label} delay={i * 0.1}>
                  <div className="bg-white rounded-sm shadow-card p-6 cursor-default">
                    <div className="w-6 h-px bg-gold-400 mb-4" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-medium text-teal-900 mb-2">{label}</h3>
                    <p className="font-sans text-sm text-teal-700/70 leading-relaxed">{body}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-teal-900 py-14">
          <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
            <AnimateIn>
              <h2 className="font-serif text-display-sm text-white mb-4">Come and meet us</h2>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <p className="font-sans text-base text-white/60 mb-8">
                The best way to understand what we offer is to come in and speak with one of our specialists in person.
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
