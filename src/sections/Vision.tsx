import { Globe, Settings, Shield, Users } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

const icons = [Globe, Settings, Shield, Users]

export function Vision() {
  const { lang } = useLanguage()
  const c = content.vision[lang]

  return (
    <section id="vision" className="bg-ivory py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} />
        <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-12 reveal">
          {c.title}
        </h2>

        {/* Vision block */}
        <div className="bg-charcoal rounded-lg p-8 lg:p-10 mb-12 reveal">
          <p className="font-sans font-bold uppercase tracking-[0.03em] text-[12px] text-gold mb-4">{c.visionLabel}</p>
          <p className="font-display text-ivory text-[20px] lg:text-[26px] leading-[1.5] italic">
            {c.visionText}
          </p>
        </div>

        {/* Mission pillars */}
        <div>
          <p className="font-sans font-bold uppercase tracking-[0.03em] text-[12px] text-warm-slate mb-8">{c.missionLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.pillars.map((pillar, i) => {
              const Icon = icons[i]
              return (
                <div
                  key={i}
                  className="bg-white border border-sand rounded-lg p-6 hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <Icon size={28} className="text-gold mb-4" aria-hidden="true" />
                  <h3 className="font-sans font-semibold text-charcoal text-[18px] mb-2">{pillar.title}</h3>
                  <p className="font-sans text-warm-slate text-[15px] leading-[1.65]">{pillar.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
