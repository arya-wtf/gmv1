import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

// Approximate SVG positions for the 3 cities in a 1000x420 viewBox
const PIN_POSITIONS = [
  { x: 380, y: 130, label: 'Hamburg' },    // Germany
  { x: 660, y: 240, label: 'Singapore' },  // Singapore
  { x: 760, y: 330, label: 'Australia' },  // Australia
]

export function Footprint() {
  const { lang } = useLanguage()
  const c = content.footprint[lang]

  return (
    <section id="footprint" className="bg-ivory py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} />
        <div className="max-w-2xl mb-12">
          <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-4 reveal">
            {c.title}
          </h2>
          <p className="font-sans text-warm-slate text-[16px] lg:text-[18px] leading-[1.7] reveal reveal-delay-1">
            {c.subtitle}
          </p>
        </div>

        {/* Arc map visualization */}
        <div className="bg-charcoal rounded-xl overflow-hidden mb-10 reveal">
          <svg
            viewBox="0 0 1000 420"
            className="w-full"
            aria-label="Global footprint map showing GMV locations in Hamburg, Singapore, and Australia"
            role="img"
          >
            {/* Background */}
            <rect width="1000" height="420" fill="#1A1A1A" />

            {/* Subtle grid */}
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 100} y1={0} x2={i * 100} y2={420} stroke="#ffffff" strokeOpacity="0.03" strokeWidth="1" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 105} x2={1000} y2={i * 105} stroke="#ffffff" strokeOpacity="0.03" strokeWidth="1" />
            ))}

            {/* Simplified continent outlines — abstract shapes */}
            {/* Europe */}
            <path d="M 320 80 L 380 60 L 430 80 L 420 120 L 360 130 L 330 110 Z" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="1" />
            {/* Middle East / South Asia */}
            <path d="M 480 100 L 560 90 L 590 130 L 560 160 L 500 150 L 470 130 Z" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="1" />
            {/* Southeast Asia */}
            <path d="M 600 150 L 660 140 L 690 170 L 670 200 L 630 200 L 605 175 Z" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="1" />
            {/* Australia */}
            <path d="M 710 280 L 820 270 L 840 340 L 790 370 L 720 360 L 690 320 Z" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="1" />
            {/* Africa */}
            <path d="M 320 130 L 380 120 L 400 200 L 360 260 L 300 250 L 280 180 Z" fill="#2a2a2a" stroke="#3a3a3a" strokeWidth="1" />

            {/* Arc lines between pins */}
            <path
              d={`M ${PIN_POSITIONS[0].x} ${PIN_POSITIONS[0].y} Q 520 60 ${PIN_POSITIONS[1].x} ${PIN_POSITIONS[1].y}`}
              stroke="#C8972E" strokeWidth="1.5" fill="none" strokeOpacity="0.5" strokeDasharray="6 4"
            />
            <path
              d={`M ${PIN_POSITIONS[1].x} ${PIN_POSITIONS[1].y} Q 720 290 ${PIN_POSITIONS[2].x} ${PIN_POSITIONS[2].y}`}
              stroke="#C8972E" strokeWidth="1.5" fill="none" strokeOpacity="0.5" strokeDasharray="6 4"
            />

            {/* Pins */}
            {PIN_POSITIONS.map((pin, i) => (
              <g key={i}>
                {/* Outer ring */}
                <circle cx={pin.x} cy={pin.y} r="14" fill="#C8972E" fillOpacity="0.15" />
                {/* Inner dot */}
                <circle cx={pin.x} cy={pin.y} r="6" fill="#C8972E" />
                {/* Label */}
                <text
                  x={pin.x}
                  y={pin.y + 26}
                  textAnchor="middle"
                  fill="#FAF5EE"
                  fontSize="12"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="500"
                >
                  {pin.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Location cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {c.locations.map((loc, i) => (
            <div
              key={i}
              className="bg-white border border-sand rounded-lg p-6 hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-sans font-semibold text-charcoal text-[18px]">{loc.country}</h3>
                  <p className="font-sans text-warm-slate text-[14px]">{loc.city}</p>
                </div>
                <span
                  className={`font-sans font-bold text-[11px] uppercase tracking-[0.05em] px-3 py-1 rounded-full ${
                    loc.operational
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-gold/10 text-gold border border-gold/30'
                  }`}
                >
                  {loc.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="font-sans text-warm-slate text-[15px] leading-[1.7] max-w-xl reveal">
          {c.closing}
        </p>
      </div>
    </section>
  )
}
