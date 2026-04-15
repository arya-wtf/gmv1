import { Award, Leaf, BookOpen, TrendingUp, CheckCircle } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

const icons = [Award, Leaf, BookOpen, TrendingUp, CheckCircle]

export function WhyGmv() {
  const { lang } = useLanguage()
  const c = content.whyGmv[lang]

  return (
    <section id="why-gmv" className="bg-charcoal songket-bg py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} dark />
        <div className="max-w-2xl mb-16">
          <h2 className="font-display font-bold text-ivory text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-4 reveal">
            {c.title}
          </h2>
          <p className="font-sans text-ivory/60 text-[16px] lg:text-[18px] leading-[1.7] reveal reveal-delay-1">
            {c.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {c.points.map((point, i) => {
            const Icon = icons[i]
            return (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-lg p-6 lg:p-8 hover:border-gold/50 hover:-translate-y-1 transition-all duration-300 cursor-default reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <Icon size={28} className="text-gold mb-4" aria-hidden="true" />
                <h3 className="font-sans font-semibold text-ivory text-[18px] mb-3">{point.title}</h3>
                <p className="font-sans text-ivory/60 text-[15px] leading-[1.65]">{point.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
