import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import AnimateIn from '../AnimateIn'

const team = [
  {
    photo: '/Dr-Sherif-Elsharkawy.jpg',
    name: 'Dr Sherif Elsharkawy',
    role: 'Honorary Consultant in Prosthodontics',
    credentials: 'Honorary Consultant & Senior Clinical Lecturer — King\'s College London Dental Institute',
    credentialBadge: 'Honorary Consultant',
    specialties: ['Dental Implants', 'Full Arch Restoration', 'Crowns & Bridges', 'Implant Rehabilitation'],
  },
  {
    photo: '/Dr-Sumaia-Rashed.jpg',
    name: 'Dr Sumaia Rashed',
    role: 'Dentist with Special Interest in Prosthodontics & Implants',
    credentials: 'MRCSEd — Member of the Royal College of Surgeons of Edinburgh',
    credentialBadge: 'MRCSEd',
    specialties: ['Smile Makeovers', 'Veneers & Bonding', 'Facial Aesthetics', 'Full Mouth Rehabilitation'],
  },
]

export default function TheTeam() {
  return (
    <section className="bg-cream-warm py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <AnimateIn>
            <p className="section-label mb-4">The specialists</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="section-heading mb-4">
              Two specialists,<br />
              <em className="font-serif not-italic text-teal-700">one seamless experience.</em>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="font-sans text-base text-teal-700/70 leading-relaxed">
              Dr Elsharkawy and Dr Rashed treat every patient as a shared case — combining structural precision with aesthetic intelligence. You don't choose one; you benefit from both.
            </p>
          </AnimateIn>
        </div>

        {/* Team cards */}
        <div className="flex flex-col sm:flex-row justify-center items-start gap-14 lg:gap-20">
          {team.map(({ photo, name, role, credentials, credentialBadge, specialties }, i) => (
            <AnimateIn key={name} delay={i * 0.15 + 0.2} direction={i === 0 ? 'left' : 'right'}>
              <div className="w-full sm:w-64 lg:w-72 cursor-default">

                {/* Portrait photo */}
                <div className="aspect-[3/4] w-full overflow-hidden bg-gray-50 shadow-[0_4px_24px_rgba(5,30,39,0.10)]">
                  <img
                    src={photo}
                    alt={name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Info below photo */}
                <div className="pt-5">
                  <span className="inline-block font-sans text-[9px] font-semibold tracking-[0.2em] uppercase bg-gold-400 text-teal-950 px-2.5 py-[3px] mb-3">
                    {credentialBadge}
                  </span>
                  <h3 className="font-serif text-[1.5rem] font-medium text-teal-900 leading-tight mb-1">
                    {name}
                  </h3>
                  <p className="font-sans text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-gold-600 mb-2 leading-relaxed">
                    {role}
                  </p>
                  <p className="font-sans text-xs text-teal-600/60 leading-relaxed mb-4">
                    {credentials}
                  </p>
                  <div className="w-7 h-px bg-gold-400 mb-4" aria-hidden="true" />
                  <div className="flex flex-wrap gap-1.5">
                    {specialties.map(s => (
                      <span
                        key={s}
                        className="font-sans text-[10px] font-medium text-teal-700 bg-white border border-teal-100 px-2.5 py-[3px]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Together note */}
        <AnimateIn delay={0.4}>
          <div className="mt-14 text-center">
            <p className="font-sans text-sm text-teal-700/60 max-w-lg mx-auto leading-relaxed">
              Every patient at Kaleidoscope benefits from both specialists' expertise. Complex cases are discussed together — no patient is treated in isolation from the combined thinking of the team.
            </p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-2 font-sans text-sm font-semibold text-gold-600 hover:text-gold-500 cursor-pointer transition-colors duration-200"
            >
              Meet the team
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </AnimateIn>

      </div>
    </section>
  )
}
