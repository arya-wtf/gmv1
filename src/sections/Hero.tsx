import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Button } from '../components/ui/Button'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Hero() {
  const { lang } = useLanguage()
  const c = content.hero[lang]
  const containerRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!containerRef.current || !headlineRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const container = containerRef.current!
      const headline = headlineRef.current!

      if (prefersReducedMotion) {
        gsap.set(container, { opacity: 1 })
        return
      }

      const originalHeadline = headline.textContent ?? ''
      const words = originalHeadline.split(' ')
      headline.innerHTML = words
        .map((w) => `<span class="word-span" style="display:inline-block; overflow:hidden; vertical-align:bottom"><span style="display:inline-block">${w}</span></span>`)
        .join(' ')
      const wordInners = headline.querySelectorAll<HTMLSpanElement>('.word-span > span')

      const tl = gsap.timeline()
      tl.to(container, { opacity: 1, duration: 0.6, ease: 'power2.out' })
      tl.from(labelRef.current, { opacity: 0, y: 16, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      tl.from(wordInners, { y: '100%', opacity: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out' }, '-=0.1')
      tl.from(subRef.current, { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.2')
      tl.from(ctaRef.current, { opacity: 0, y: 16, scale: 0.97, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      tl.from(scrollRef.current, { opacity: 0, duration: 0.5 }, '-=0.1')
    }, containerRef)

    return () => ctx.revert()
  }, [lang])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center bg-charcoal songket-bg overflow-hidden"
      aria-label="Hero — From Minang to the World"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-[#2d0f15]/40 to-charcoal pointer-events-none" aria-hidden="true" />

      <div ref={containerRef} className="relative z-10 max-w-content mx-auto px-6 lg:px-12 text-center pt-24 pb-16 opacity-0">
        <p
          ref={labelRef}
          className="font-sans font-bold uppercase tracking-[0.03em] text-[13px] text-gold mb-6"
        >
          {c.label}
        </p>

        <h1
          ref={headlineRef}
          className="font-display font-bold text-ivory leading-tight mb-6
            text-[44px] sm:text-[56px] lg:text-[72px] xl:text-[80px]
            tracking-[-0.02em]"
        >
          {c.headline}
        </h1>

        <p
          ref={subRef}
          className="font-sans text-ivory/70 text-[18px] lg:text-[20px] leading-[1.7] max-w-2xl mx-auto mb-10"
        >
          {c.subheadline}
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="#contact" variant="primary">{c.ctaPrimary}</Button>
          <Button href="#vision" variant="secondary">{c.ctaSecondary}</Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
        <span className="font-sans text-[12px] uppercase tracking-[0.08em] text-ivory/40">{c.scroll}</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>
    </section>
  )
}
