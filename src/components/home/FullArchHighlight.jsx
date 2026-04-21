import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import AnimateIn from '../AnimateIn'

const benefits = [
  { label: 'Fixed in a single day', sub: 'Leave with permanent teeth' },
  { label: 'Bone-anchored stability', sub: 'Not removable. Not temporary.' },
  { label: 'Up to 30 years’ lifespan', sub: 'With proper care and maintenance' },
  { label: 'Immediate function', sub: 'Eat, speak and smile from day one' },
]

export default function FullArchHighlight() {
  return (
    <section className="bg-teal-900 py-20 lg:py-28 overflow-hidden relative">

      {/* Background geometry */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute right-0 top-0 h-full opacity-[0.04]" viewBox="0 0 500 800" fill="none" preserveAspectRatio="xMaxYMid slice">
          <path d="M250 40 L440 150 L440 650 L250 760 L60 650 L60 150 Z" stroke="white" strokeWidth="2" fill="none" />
          <path d="M250 100 L380 190 L380 610 L250 700 L120 610 L120 190 Z" stroke="white" strokeWidth="1.5" fill="none" />
          <path d="M250 160 L320 220 L320 580 L250 640 L180 580 L180 220 Z" fill="white" opacity="0.5" />
        </svg>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-teal-700/30 blur-3xl" />
        <div className="absolute top-10 right-1/4 w-48 h-48 rounded-full bg-gold-500/10 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: copy */}
          <div>
            <AnimateIn>
              <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-gold-400 mb-5">
                Full Arch Implants
              </p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h2 className="font-serif text-display-md text-white mb-5 leading-tight">
                A complete smile.<br />
                <em className="font-serif not-italic text-gold-300">Delivered in one day.</em>
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="font-sans text-base text-white/65 leading-relaxed mb-8">
                Full arch implants give you a complete set of permanently fixed teeth in a single appointment. Using All-on-4 or All-on-6 techniques, we anchor a full arch to just four or six strategically placed implants — eliminating dentures, gaps, and instability for good.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.3}>
              <p className="font-sans text-base text-white/65 leading-relaxed mb-10">
                Every full arch case is planned digitally in advance. You arrive knowing what to expect. You leave with teeth you can trust.
              </p>
            </AnimateIn>
            <AnimateIn delay={0.4}>
              <Link to="/treatments#full-arch" className="btn-outline-light text-sm inline-flex">
                Explore full arch treatment
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </AnimateIn>
          </div>

          {/* Right: benefits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map(({ label, sub }, i) => (
              <AnimateIn key={label} delay={i * 0.1 + 0.2} direction="left">
                <div className="bg-white/6 border border-white/10 rounded-sm p-5 group hover:border-gold-500/40 hover:bg-white/10 transition-all duration-300 cursor-default">
                  <CheckCircle2 size={18} className="text-gold-400 mb-3" aria-hidden="true" />
                  <p className="font-serif text-base font-medium text-white mb-1">{label}</p>
                  <p className="font-sans text-xs text-white/50">{sub}</p>
                </div>
              </AnimateIn>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
