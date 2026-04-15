import { useEffect, useRef, useState } from 'react'
import { X, Menu } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { content } from '../../content'

export function Nav() {
  const { lang, setLang } = useLanguage()
  const c = content.nav
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleNavClick = (anchor: string) => {
    setOpen(false)
    setTimeout(() => {
      document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-scrolled' : 'bg-transparent'}`}
        aria-label="Main navigation"
      >
        <div className="max-w-content mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="font-display font-bold text-ivory text-lg lg:text-xl tracking-tight flex-shrink-0" aria-label="Global Minang Ventura">
            <span className="hidden lg:inline">Global Minang Ventura</span>
            <span className="lg:hidden">GMV</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {c[lang].slice(0, 8).map((item, i) => (
              <button
                key={item}
                onClick={() => handleNavClick(content.navAnchors[i])}
                className="font-sans font-medium text-[13px] uppercase tracking-[0.015em] text-ivory/70 hover:text-gold transition-colors duration-200 cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right: Lang toggle + Contact + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
              className="font-sans text-[13px] font-medium text-ivory/60 hover:text-gold transition-colors duration-200 cursor-pointer"
              aria-label="Toggle language"
            >
              {lang === 'en' ? 'ID' : 'EN'}
            </button>
            <a
              href="#contact"
              className="hidden lg:inline-flex font-sans font-semibold text-[13px] uppercase tracking-[0.02em] bg-gold text-charcoal px-5 py-2 rounded hover:bg-[#b5841a] transition-all duration-200 cursor-pointer"
            >
              {lang === 'en' ? 'Contact' : 'Kontak'}
            </a>
            <button
              className="lg:hidden text-ivory p-1 cursor-pointer"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-charcoal flex flex-col" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="flex items-center justify-between px-6 h-16">
            <span className="font-display font-bold text-ivory text-lg">GMV</span>
            <button onClick={() => setOpen(false)} className="text-ivory p-1 cursor-pointer" aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-1 px-6 pt-8">
            {c[lang].map((item, i) => (
              <button
                key={item}
                onClick={() => handleNavClick(content.navAnchors[i])}
                className="font-display text-left text-[28px] font-semibold text-ivory/80 hover:text-gold py-3 border-b border-white/10 transition-colors duration-200 cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-auto px-6 pb-12">
            <button
              onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
              className="font-sans text-[14px] text-ivory/50 hover:text-gold transition-colors duration-200 cursor-pointer"
            >
              {lang === 'en' ? 'Switch to Bahasa Indonesia' : 'Switch to English'}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
