import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'
import AnimateIn from '../AnimateIn'

const fullArchPoints = [
  'Fixed in a single day',
  'Permanent, bone-anchored teeth',
  'No dentures, no gaps, no adhesives',
  'Digitally planned before surgery',
]

const primaryTreatments = [
  {
    number: '02',
    title: 'Single & Multiple Implants',
    body: 'Replace one or several missing teeth with titanium implants that look, feel, and function like your natural teeth — built to last a lifetime with proper care.',
    from: 'From £2,500',
    href: '/treatments#implants',
  },
  {
    number: '03',
    title: 'Smile Transformations',
    body: 'Custom porcelain veneers, composite bonding, and aesthetic dentistry to craft a smile that enhances your features and reflects who you are.',
    from: 'From £800 per tooth',
    href: '/treatments#smile-makeover',
  },
]

const secondaryTreatments = [
  {
    title: 'Full Mouth Rehabilitation',
    body: 'Comprehensive reconstruction combining implants, crowns, and aesthetic dentistry for complex cases.',
    from: 'From £15,000',
    href: '/treatments#rehabilitation',
  },
  {
    title: 'Facial Aesthetics',
    body: 'Subtle anti-wrinkle and dermal filler treatments that complement your smile, administered by a specialist.',
    from: 'From £350',
    href: '/treatments#facial-aesthetics',
  },
  {
    title: 'Hygiene & Preventive Care',
    body: 'Specialist hygiene and periodontal care — the essential foundation for every long-lasting result.',
    from: 'From £120',
    href: '/treatments#hygiene',
  },
]

export default function KeyTreatments() {
  return (
    <section className="bg-cream-warm py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <AnimateIn>
              <p className="section-label mb-4">What we offer</p>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <h2 className="section-heading">Treatments delivered by specialists</h2>
            </AnimateIn>
          </div>
          <AnimateIn delay={0.2} direction="left">
            <Link to="/treatments" className="btn-outline text-sm self-start lg:self-auto">
              View all treatments
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </AnimateIn>
        </div>

        {/* 01 — Full Arch featured card */}
        <AnimateIn delay={0.1}>
          <div className="bg-teal-900 rounded-sm overflow-hidden mb-5 group">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">

              {/* Left: copy */}
              <div className="lg:col-span-3 p-8 lg:p-10">
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-serif text-5xl font-medium text-white/15 leading-none select-none">01</span>
                  <span className="font-sans text-[9px] font-semibold tracking-[0.18em] uppercase bg-gold-500 text-teal-950 px-2.5 py-1 rounded-sm">
                    Same Day Teeth
                  </span>
                </div>
                <h3 className="font-serif text-display-sm text-white mb-3">
                  Full Arch Implants
                </h3>
                <p className="font-sans text-base text-white/65 leading-relaxed mb-7 max-w-lg">
                  Restore a complete upper or lower arch of teeth in a single appointment. Using All-on-4 and All-on-6 techniques, we anchor a full set of fixed, permanent teeth to just four or six precisely placed implants — no dentures, no instability, no compromise.
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2.5 mb-8">
                  {fullArchPoints.map(point => (
                    <div key={point} className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-gold-400 mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="font-sans text-sm text-white/75">{point}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-5">
                  <Link to="/treatments#full-arch" className="btn-outline-light text-sm">
                    Learn more
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <span className="font-sans text-sm font-semibold text-gold-400">From £10,000 per arch</span>
                </div>
              </div>

              {/* Right: stat column */}
              <div className="lg:col-span-2 bg-teal-800/60 border-l border-white/10 p-8 lg:p-10 flex flex-col justify-center gap-6">
                {[
                  { stat: '1 day',     label: 'To a full set of teeth' },
                  { stat: 'All-on-4',  label: 'or All-on-6 technique' },
                  { stat: '30 yr',     label: 'Expected lifespan with care' },
                  { stat: '100%',      label: 'Digitally planned cases' },
                ].map(({ stat, label }) => (
                  <div key={label} className="border-l-2 border-gold-500/50 pl-4">
                    <p className="font-serif text-2xl font-medium text-gold-300">{stat}</p>
                    <p className="font-sans text-xs text-white/50">{label}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </AnimateIn>

        {/* 02 & 03 — Standard primary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          {primaryTreatments.map(({ number, title, body, from, href }, i) => (
            <AnimateIn key={title} delay={i * 0.1 + 0.15}>
              <PrimaryCard number={number} title={title} body={body} from={from} href={href} />
            </AnimateIn>
          ))}
        </div>

        {/* Secondary treatments — compact row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {secondaryTreatments.map(({ title, body, from, href }, i) => (
            <AnimateIn key={title} delay={i * 0.08 + 0.2}>
              <SecondaryCard title={title} body={body} from={from} href={href} />
            </AnimateIn>
          ))}
        </div>

      </div>
    </section>
  )
}

function PrimaryCard({ number, title, body, from, href }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="card p-7 flex flex-col gap-4 group"
    >
      <div className="flex items-start justify-between">
        <span className="font-serif text-5xl font-medium text-teal-100 leading-none select-none">{number}</span>
        <div className="w-8 h-px bg-gold-300 mt-4 group-hover:bg-gold-500 transition-colors duration-300" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-serif text-xl font-medium text-teal-900 mb-2">{title}</h3>
        <p className="font-sans text-sm text-teal-700/70 leading-relaxed">{body}</p>
      </div>
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-cream-warm">
        <span className="font-sans text-xs font-semibold text-teal-700">{from}</span>
        <Link
          to={href}
          className="font-sans text-xs font-semibold text-gold-600 hover:text-gold-500 inline-flex items-center gap-1.5 cursor-pointer transition-colors duration-200"
        >
          Learn more
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  )
}

function SecondaryCard({ title, body, from, href }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="bg-white border border-cream-warm rounded-sm p-5 flex flex-col gap-3 group hover:border-teal-100 hover:shadow-card transition-all duration-300"
    >
      <div>
        <h3 className="font-serif text-base font-medium text-teal-900 mb-1">{title}</h3>
        <p className="font-sans text-xs text-teal-700/65 leading-relaxed">{body}</p>
      </div>
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-cream-warm">
        <span className="font-sans text-xs text-teal-600/70">{from}</span>
        <Link
          to={href}
          className="font-sans text-xs font-semibold text-gold-600 hover:text-gold-500 inline-flex items-center gap-1 cursor-pointer transition-colors duration-200"
        >
          Details
          <ArrowRight size={12} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  )
}
