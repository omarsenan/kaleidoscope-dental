import AnimateIn from '../AnimateIn'

const cases = [
  {
    label: 'Dental Implants',
    description: 'Single tooth replacement — upper lateral incisor',
    tag: 'Implant + Crown',
  },
  {
    label: 'Full Arch Restoration',
    description: 'Complete lower arch, All-on-6 implants',
    tag: 'Full Arch',
  },
  {
    label: 'Smile Makeover',
    description: 'Porcelain veneers, upper anterior sextant',
    tag: 'Veneers',
  },
]

export default function BeforeAfter() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="max-w-2xl mb-14">
          <AnimateIn>
            <p className="section-label mb-4">Patient results</p>
          </AnimateIn>
          <AnimateIn delay={0.1}>
            <h2 className="section-heading mb-4">Clinical outcomes</h2>
          </AnimateIn>
          <AnimateIn delay={0.2}>
            <p className="font-sans text-base text-teal-700/70 leading-relaxed">
              A selection of anonymised cases treated by our specialist team. Each outcome reflects the precision of digital planning and the skill of consultant-level care.
            </p>
          </AnimateIn>
        </div>

        {/* Cases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map(({ label, description, tag }, i) => (
            <AnimateIn key={label} delay={i * 0.1 + 0.15}>
              <div className="rounded-sm overflow-hidden border border-cream-warm shadow-card group hover:shadow-card-lg transition-shadow duration-300 cursor-default">

                {/* Before/After pair */}
                <div className="grid grid-cols-2 gap-px bg-cream-subtle">
                  {/* Before */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-teal-50 to-cream-warm overflow-hidden">
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <ToothPlaceholder state="before" />
                    </div>
                    <span className="absolute bottom-2 left-2 font-sans text-[9px] font-semibold tracking-[0.15em] uppercase bg-teal-900/80 text-white px-2 py-0.5 rounded-sm">
                      Before
                    </span>
                  </div>

                  {/* After */}
                  <div className="relative aspect-[4/3] bg-gradient-to-br from-teal-100/40 to-teal-50/60 overflow-hidden">
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <ToothPlaceholder state="after" />
                    </div>
                    <span className="absolute bottom-2 right-2 font-sans text-[9px] font-semibold tracking-[0.15em] uppercase bg-gold-500 text-teal-950 px-2 py-0.5 rounded-sm">
                      After
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="bg-white px-5 py-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-serif text-base font-medium text-teal-900">{label}</h3>
                    <span className="font-sans text-[9px] font-semibold tracking-[0.12em] uppercase bg-teal-50 text-teal-700 px-2 py-0.5 rounded-sm">
                      {tag}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-teal-600/70">{description}</p>
                </div>

              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Disclaimer */}
        <AnimateIn delay={0.5}>
          <p className="mt-8 font-sans text-xs text-teal-600/50 text-center max-w-xl mx-auto leading-relaxed">
            All results shown with patient consent. Photography is representative. Individual results vary depending on clinical presentation, anatomy, and treatment compliance.
          </p>
        </AnimateIn>

      </div>
    </section>
  )
}

function ToothPlaceholder({ state }) {
  const isBefore = state === 'before'
  return (
    <svg width="56" height="72" viewBox="0 0 56 72" fill="none" aria-hidden="true">
      {/* Simplified tooth silhouette */}
      <path
        d="M28 4 C16 4 8 12 8 22 C8 30 12 36 14 42 C16 50 17 66 21 66 C24 66 25 56 28 56 C31 56 32 66 35 66 C39 66 40 50 42 42 C44 36 48 30 48 22 C48 12 40 4 28 4 Z"
        fill={isBefore ? '#CBD5D6' : '#E8F4F6'}
        stroke={isBefore ? '#A0B4B6' : '#7DCCD6'}
        strokeWidth="1.5"
        opacity={isBefore ? 0.6 : 0.9}
      />
      {isBefore && (
        <path
          d="M22 24 C24 20 28 19 30 22"
          stroke="#8B9EA0"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.5"
        />
      )}
      {!isBefore && (
        <path
          d="M22 28 L26 32 L34 22"
          stroke="#0E4F5A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      )}
    </svg>
  )
}
