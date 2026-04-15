import { Badge } from '../components/ui/Badge'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function About() {
  const { lang } = useLanguage()
  const c = content.about[lang]

  return (
    <section id="about" className="bg-charcoal songket-bg py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <SectionLabel text={c.label} dark />
            <h2 className="font-display font-bold text-ivory text-[28px] lg:text-[42px] leading-tight tracking-[-0.01em] mb-8 reveal">
              {c.title}
            </h2>
            <div className="mt-8 reveal reveal-delay-3">
              <Badge text={c.badge} />
            </div>
          </div>
          <div className="space-y-6">
            <p className="font-sans text-ivory/75 text-[16px] lg:text-[17px] leading-[1.75] reveal reveal-delay-1">
              {c.p1}
            </p>
            <p className="font-sans text-ivory/75 text-[16px] lg:text-[17px] leading-[1.75] reveal reveal-delay-2">
              {c.p2}
            </p>
            <p className="font-sans text-ivory/75 text-[16px] lg:text-[17px] leading-[1.75] reveal reveal-delay-3">
              {c.p3}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
