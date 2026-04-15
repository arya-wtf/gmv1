interface Props {
  text: string
  dark?: boolean
  className?: string
}

export function SectionLabel({ text, dark = false, className = '' }: Props) {
  return (
    <p
      className={`font-sans font-bold uppercase tracking-[0.03em] text-[13px] mb-4 ${
        dark ? 'text-gold' : 'text-warm-slate'
      } ${className}`}
    >
      {text}
    </p>
  )
}
