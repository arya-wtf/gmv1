import { Globe, Link, ExternalLink } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { content } from '../../content'

export function Footer() {
  const { lang } = useLanguage()
  const c = content.footer[lang]

  return (
    <footer className="bg-charcoal border-t border-white/10 pt-16 pb-8">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-ivory text-2xl mb-3">Global Minang Ventura</p>
            <p className="font-sans text-gold text-[14px] italic">{c.tagline}</p>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-sans font-bold uppercase tracking-[0.03em] text-[12px] text-ivory/40 mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-2">
              {c.nav.map((item, i) => (
                <li key={item}>
                  <a href={c.navAnchors[i]} className="font-sans text-[14px] text-ivory/60 hover:text-gold transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-sans font-bold uppercase tracking-[0.03em] text-[12px] text-ivory/40 mb-4">Connect</p>
            <div className="flex gap-4">
              <a href="#" aria-label="LinkedIn" className="text-ivory/50 hover:text-gold transition-colors duration-200 cursor-pointer"><Link size={20} /></a>
              <a href="#" aria-label="Instagram" className="text-ivory/50 hover:text-gold transition-colors duration-200 cursor-pointer"><Globe size={20} /></a>
              <a href="#" aria-label="Twitter / X" className="text-ivory/50 hover:text-gold transition-colors duration-200 cursor-pointer"><ExternalLink size={20} /></a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-sans text-[13px] text-ivory/40">{c.copyright}</p>
          <div className="flex gap-6">
            {c.legal.map((item) => (
              <a key={item} href="#" className="font-sans text-[13px] text-ivory/40 hover:text-ivory/70 transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
