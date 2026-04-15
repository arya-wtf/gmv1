import { ExternalLink } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Press() {
  const { lang } = useLanguage()
  const c = content.press[lang]

  return (
    <section id="press" className="bg-ivory py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <SectionLabel text={c.label} />
            <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] reveal">
              {c.title}
            </h2>
          </div>
          <p className="font-sans text-[13px] text-warm-slate italic border border-sand rounded px-3 py-1 self-start sm:self-end reveal reveal-delay-1">
            Placeholder — publications forthcoming
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {c.items.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-sand rounded-lg p-6 hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group cursor-default reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Publication name placeholder */}
              <div className="flex items-center justify-between mb-4">
                <div className="h-8 bg-sand rounded flex items-center px-3">
                  <span className="font-sans font-semibold text-warm-slate text-[13px]">{item.pub}</span>
                </div>
                <ExternalLink size={16} className="text-sand group-hover:text-gold transition-colors duration-200" aria-hidden="true" />
              </div>
              <p className="font-display text-charcoal text-[18px] leading-[1.5] mb-3 italic">
                &ldquo;{item.headline}&rdquo;
              </p>
              <p className="font-sans text-[13px] text-warm-slate">{item.date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
