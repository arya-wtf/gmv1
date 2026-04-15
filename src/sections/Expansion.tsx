import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Expansion() {
  const { lang } = useLanguage()
  const c = content.expansion[lang]

  return (
    <section id="expansion" className="bg-ivory py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} />
        <div className="max-w-2xl mb-16">
          <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-4 reveal">
            {c.title}
          </h2>
          <p className="font-sans text-warm-slate text-[16px] lg:text-[18px] leading-[1.7] reveal reveal-delay-1">
            {c.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {c.steps.map((step, i) => (
            <div
              key={i}
              className="relative bg-white border border-sand rounded-lg p-8 hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default overflow-hidden reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Big background number */}
              <span className="absolute -top-2 -right-2 font-mono font-bold text-[80px] lg:text-[96px] text-gold/[0.08] leading-none select-none pointer-events-none" aria-hidden="true">
                {step.num}
              </span>
              <p className="font-mono font-bold text-gold text-[14px] mb-4">{step.num}</p>
              <h3 className="font-sans font-semibold text-charcoal text-[20px] mb-3">{step.title}</h3>
              <p className="font-sans text-warm-slate text-[15px] leading-[1.7]">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
