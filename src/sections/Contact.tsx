import { Mail, Phone, MapPin } from 'lucide-react'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Button } from '../components/ui/Button'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Contact() {
  const { lang } = useLanguage()
  const c = content.contact[lang]

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('name') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const org = (form.elements.namedItem('org') as HTMLInputElement).value
    const market = (form.elements.namedItem('market') as HTMLInputElement).value
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value

    const body = `Name: ${name}%0AEmail: ${email}%0AOrganization: ${org}%0AMarket: ${market}%0AMessage: ${message}`
    window.location.href = `mailto:${c.email}?subject=Partnership Inquiry from ${name}&body=${body}`
  }

  return (
    <section id="contact" className="bg-charcoal songket-bg py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: info */}
          <div>
            <SectionLabel text={c.label} dark />
            <h2 className="font-display font-bold text-ivory text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-6 reveal">
              {c.title}
            </h2>
            <p className="font-sans text-ivory/70 text-[16px] lg:text-[18px] leading-[1.7] mb-4 reveal reveal-delay-1">
              {c.p1}
            </p>
            <p className="font-sans text-ivory/70 text-[16px] lg:text-[18px] leading-[1.7] mb-10 reveal reveal-delay-2">
              {c.p2}
            </p>

            <div className="space-y-5 mb-10">
              <a
                href={`mailto:${c.email}`}
                className="flex items-center gap-3 text-ivory/70 hover:text-gold transition-colors duration-200 group"
              >
                <Mail size={18} className="text-gold flex-shrink-0" />
                <span className="font-sans text-[15px]">{c.email}</span>
              </a>
              <a
                href={`tel:${c.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-ivory/70 hover:text-gold transition-colors duration-200"
              >
                <Phone size={18} className="text-gold flex-shrink-0" />
                <span className="font-sans text-[15px]">{c.phone}</span>
              </a>
            </div>

            {/* Offices */}
            <div className="grid grid-cols-2 gap-6">
              {c.offices.map((office, i) => (
                <div key={i} className="reveal" style={{ transitionDelay: `${(i + 3) * 0.1}s` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={14} className="text-gold flex-shrink-0" />
                    <p className="font-sans font-bold uppercase tracking-[0.04em] text-[11px] text-gold">{office.label}</p>
                  </div>
                  <p className="font-sans font-semibold text-ivory text-[14px]">{office.city}</p>
                  <p className="font-sans text-ivory/40 text-[13px]">{office.address}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal reveal-delay-1">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="font-sans text-[13px] font-medium text-ivory/60 block mb-2">
                  {c.fields.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/15 rounded text-ivory font-sans text-[15px] px-4 py-3 placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-200"
                  placeholder={c.fields.name}
                />
              </div>
              <div>
                <label htmlFor="email" className="font-sans text-[13px] font-medium text-ivory/60 block mb-2">
                  {c.fields.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full bg-white/5 border border-white/15 rounded text-ivory font-sans text-[15px] px-4 py-3 placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-200"
                  placeholder={c.fields.email}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="org" className="font-sans text-[13px] font-medium text-ivory/60 block mb-2">
                    {c.fields.org}
                  </label>
                  <input
                    id="org"
                    name="org"
                    type="text"
                    className="w-full bg-white/5 border border-white/15 rounded text-ivory font-sans text-[15px] px-4 py-3 placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-200"
                    placeholder={c.fields.org}
                  />
                </div>
                <div>
                  <label htmlFor="market" className="font-sans text-[13px] font-medium text-ivory/60 block mb-2">
                    {c.fields.market}
                  </label>
                  <input
                    id="market"
                    name="market"
                    type="text"
                    className="w-full bg-white/5 border border-white/15 rounded text-ivory font-sans text-[15px] px-4 py-3 placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-200"
                    placeholder={c.fields.market}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="font-sans text-[13px] font-medium text-ivory/60 block mb-2">
                  {c.fields.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full bg-white/5 border border-white/15 rounded text-ivory font-sans text-[15px] px-4 py-3 placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors duration-200 resize-none"
                  placeholder={c.fields.message}
                />
              </div>
              <Button type="submit" variant="primary" className="w-full justify-center">
                {c.fields.submit}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
