import { SectionLabel } from '../components/ui/SectionLabel'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../content'

export function Team() {
  const { lang } = useLanguage()
  const c = content.team[lang]

  return (
    <section id="team" className="bg-white py-24 lg:py-32">
      <div className="max-w-content mx-auto px-6 lg:px-12">
        <SectionLabel text={c.label} />
        <h2 className="font-display font-bold text-charcoal text-[32px] lg:text-[48px] leading-tight tracking-[-0.01em] mb-12 reveal">
          {c.title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {c.members.map((member, i) => (
            <div
              key={i}
              className="group border border-sand rounded-lg p-6 hover:border-gold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-full bg-charcoal flex items-center justify-center mb-5">
                <span className="font-display font-bold text-gold text-xl">{member.initials}</span>
              </div>
              <h3 className="font-sans font-semibold text-charcoal text-[16px] mb-1">{member.name}</h3>
              <p className="font-sans font-medium text-gold text-[13px] uppercase tracking-[0.04em] mb-4">{member.role}</p>
              <p className="font-sans text-warm-slate text-[14px] leading-[1.65]">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
