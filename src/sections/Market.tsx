import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

gsap.registerPlugin(ScrollTrigger)

export function Market() {
  const { lang } = useLanguage()
  const c = content.market[lang]
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || !statsRef.current) return

    const statEls = statsRef.current.querySelectorAll<HTMLElement>('.stat-number')

    statEls.forEach((el, i) => {
      const stat = content.market[lang].stats[i]
      const isDecimal = !Number.isInteger(stat.number)
      const target = stat.number

      const obj = { val: 0 }
      const prefix = stat.prefix ?? ''
      const suffix = stat.suffix ?? ''

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power1.inOut',
            onUpdate: () => {
              const display = isDecimal ? obj.val.toFixed(1) : Math.round(obj.val).toLocaleString()
              el.textContent = `${prefix}${display}${suffix}`
            },
            onComplete: () => {
              el.textContent = `${prefix}${isDecimal ? target.toFixed(1) : target.toLocaleString()}${suffix}`
            },
          })
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [lang])

  return (
    <section id="market" className="bg-ivory py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mb-16">
          <SectionLabel text={c.label} />
          <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-8 reveal">
            {c.title}
          </h2>
          <p className="font-sans text-warm-slate text-[16px] lg:text-[18px] leading-[1.7] mb-5 reveal reveal-delay-1">
            {c.p1}
          </p>
          <p className="font-sans text-warm-slate text-[16px] lg:text-[18px] leading-[1.7] reveal reveal-delay-2">
            {c.p2}
          </p>
        </div>

        {/* Stat counters */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {c.stats.map((stat, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <p
                className="stat-number font-mono font-bold text-gold text-[40px] lg:text-[56px] leading-none tracking-[-0.02em] mb-2"
              >
                {stat.prefix ?? ''}{stat.number.toLocaleString()}{stat.suffix}
              </p>
              <p className="font-sans font-medium uppercase tracking-[0.02em] text-[12px] text-warm-slate leading-[1.4]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="border-l-2 border-gold pl-6 max-w-2xl reveal">
          <p className="font-display text-charcoal text-[18px] lg:text-[20px] leading-[1.6] italic">
            {c.closing}
          </p>
        </div>
      </div>
    </section>
  )
}
