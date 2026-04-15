import { Badge } from '../components/ui/Badge'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Sederhana() {
  const { lang } = useLanguage()
  const c = content.sederhana[lang]

  return (
    <section id="sederhana" className="bg-charcoal songket-bg py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} dark />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
          <div>
            <h2 className="font-display font-bold text-ivory text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-3 reveal">
              {c.title}
            </h2>
            <p className="font-sans text-gold text-[15px] font-medium mb-8 reveal reveal-delay-1">{c.subtitle}</p>
            <div className="space-y-5">
              <p className="font-sans text-ivory/75 text-[16px] leading-[1.75] reveal reveal-delay-1">{c.p1}</p>
              <p className="font-sans text-ivory/75 text-[16px] leading-[1.75] reveal reveal-delay-2">{c.p2}</p>
              <p className="font-sans text-ivory/75 text-[16px] leading-[1.75] reveal reveal-delay-3">{c.p3}</p>
            </div>
            <div className="mt-8 reveal reveal-delay-4">
              <Badge text={c.badge} />
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-col justify-between gap-8">
            <div className="grid grid-cols-3 gap-6">
              {c.stats.map((stat, i) => (
                <div key={i} className="reveal" style={{ transitionDelay: `${(i + 1) * 0.1}s` }}>
                  <p className="font-mono font-bold text-gold text-[32px] lg:text-[40px] leading-none mb-2">{stat.number}</p>
                  <p className="font-sans font-medium uppercase tracking-[0.02em] text-[11px] text-ivory/50 leading-[1.4]">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-[5px] top-2 bottom-2 w-px bg-gold/30" aria-hidden="true" />
              <ol className="space-y-6 relative">
                {c.timeline.map((entry, i) => (
                  <li key={i} className="pl-8 relative reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                    <div className="absolute left-0 top-1 w-[11px] h-[11px] rounded-full bg-gold border-2 border-charcoal" aria-hidden="true" />
                    <span className="font-mono font-bold text-gold text-[13px] block mb-1">{entry.date}</span>
                    <span className="font-sans text-ivory/65 text-[14px] leading-[1.6]">{entry.event}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
