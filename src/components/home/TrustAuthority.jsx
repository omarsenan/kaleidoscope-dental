import { GraduationCap, Award, Shield, Microscope } from 'lucide-react'
import AnimateIn from '../AnimateIn'

const credentials = [
  {
    icon: GraduationCap,
    title: "King's College London",
    body: "Dr Sherif Elsharkawy holds an Honorary Consultancy and Senior Clinical Lectureship at King's College London Dental Institute — one of the UK's leading academic dental centres.",
  },
  {
    icon: Shield,
    title: 'Royal College of Surgeons',
    body: "Dr Sumaia Rashed is a Member of the Royal College of Surgeons of Edinburgh (MRCSEd) — a postgraduate surgical fellowship awarded for demonstrated clinical excellence.",
  },
  {
    icon: Award,
    title: 'Honorary Consultant Grade',
    body: "An honorary consultant position is one of the most recognised clinical appointments in UK dentistry, requiring peer review, academic contribution, and proven specialist-level practice.",
  },
  {
    icon: Microscope,
    title: 'Digital-First Workflow',
    body: "From 3D cone beam CT scanning to digital smile design and guided implant placement — every case is planned with precision before treatment begins.",
  },
]

const stats = [
  { value: '2,000+', label: 'Implants placed' },
  { value: '15+',   label: 'Years of specialist practice' },
  { value: 'MRCSEd', label: 'Royal College of Surgeons' },
  { value: '100%',  label: 'Consultant-led care' },
]

export default function TrustAuthority() {
  return (
    <section className="bg-teal-900 py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <AnimateIn>
            <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-4">
              Why Kaleidoscope
            </p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="font-serif text-display-md text-white mb-5">
              Specialist credentials that matter
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="font-sans text-base text-white/60 leading-relaxed">
              There is a meaningful difference between a dentist who places implants and a <em>Specialist in Prosthodontics</em> who has dedicated their career to doing so. Every patient at Kaleidoscope is seen by a specialist — not a generalist.
            </p>
          </AnimateIn>
        </div>

        {/* Stats bar */}
        <AnimateIn delay={0.15}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-sm overflow-hidden mb-14">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-teal-900 px-6 py-7 text-center">
                <p className="font-serif text-4xl font-medium text-gold-400 mb-1">{value}</p>
                <p className="font-sans text-xs font-medium text-white/50 tracking-wide uppercase">{label}</p>
              </div>
            ))}
          </div>
        </AnimateIn>

        {/* Credential cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {credentials.map(({ icon: Icon, title, body }, i) => (
            <AnimateIn key={title} delay={i * 0.1 + 0.2}>
              <div className="bg-teal-800/50 border border-white/8 rounded-sm p-6 h-full group hover:border-gold-500/30 transition-colors duration-300 cursor-default">
                <div className="w-10 h-10 rounded-sm bg-gold-500/15 flex items-center justify-center mb-4 group-hover:bg-gold-500/25 transition-colors duration-300">
                  <Icon size={20} className="text-gold-400" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-medium text-white mb-2">{title}</h3>
                <p className="font-sans text-sm text-white/55 leading-relaxed">{body}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  )
}
