import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle } from 'lucide-react'

const trustPoints = [
  'Consultant-led care',
  'Advanced digital planning',
  'Natural, long-lasting results',
]

export default function Hero() {
  const shouldReduce = useReducedMotion()

  const fade = (delay = 0) => ({
    initial: shouldReduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
  })

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-cream pt-24 pb-16">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-teal-50/80 via-cream to-cream" />
        <svg
          className="absolute right-0 top-0 h-full w-[52%] opacity-[0.06]"
          viewBox="0 0 600 900"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
        >
          <path d="M300 80 L520 200 L520 700 L300 820 L80 700 L80 200 Z" stroke="#0B3D4A" strokeWidth="2" fill="none" />
          <path d="M300 140 L460 240 L460 660 L300 760 L140 660 L140 240 Z" stroke="#0B3D4A" strokeWidth="1.5" fill="none" />
          <path d="M300 200 L400 280 L400 620 L300 700 L200 620 L200 280 Z" stroke="#C8A24A" strokeWidth="1.5" fill="none" />
          <path d="M300 260 L360 300 L360 600 L300 640 L240 600 L240 300 Z" fill="#0B3D4A" opacity="0.04" />
        </svg>
        {/* Subtle gradient orb */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-teal-100/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold-100/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
        <div className="max-w-3xl">

          {/* Label */}
          <motion.p {...fade(0.1)} className="section-label mb-6">
            Marylebone, London — Specialist Prosthodontics
          </motion.p>

          {/* Headline */}
          <motion.h1 {...fade(0.2)} className="font-serif text-display-lg text-teal-900 mb-6 text-balance">
            Permanent, Natural&#8209;Looking Teeth.{' '}
            <em className="font-serif not-italic text-teal-700">Delivered by Specialists.</em>
          </motion.h1>

          {/* Subheadline */}
          <motion.p {...fade(0.35)} className="font-sans text-lg font-300 text-teal-700/90 leading-relaxed mb-10 max-w-xl">
            Advanced implant and restorative dentistry designed for long&#8209;term function, aesthetics, and confidence.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fade(0.45)} className="flex flex-col sm:flex-row gap-3 mb-14">
            <Link to="/contact" className="btn-primary text-sm shadow-gold">
              Book Your Consultation
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/447745325295"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-sm"
            >
              <WhatsAppIcon />
              Message us on WhatsApp
            </a>
          </motion.div>

          {/* Trust points */}
          <motion.div {...fade(0.55)} className="flex flex-col sm:flex-row gap-4 sm:gap-8">
            {trustPoints.map(point => (
              <div key={point} className="flex items-center gap-2.5">
                <CheckCircle size={16} className="text-gold-500 shrink-0" aria-hidden="true" />
                <span className="font-sans text-sm text-teal-800 font-medium">{point}</span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        {...fade(1.1)}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-teal-500/60">Scroll</span>
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-teal-400/40 to-transparent"
        />
      </motion.div>

    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-green-600" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}
