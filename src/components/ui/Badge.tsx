interface Props {
  text: string
}

export function Badge({ text }: Props) {
  return (
    <div className="inline-flex items-center gap-2 border border-gold text-gold px-4 py-2 rounded font-sans text-[12px] font-bold uppercase tracking-[0.04em]">
      {/* Rumah Gadang "SA" mark — simplified SVG approximation */}
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2 L22 8 L22 10 L19 10 L19 20 L5 20 L5 10 L2 10 L2 8 Z" stroke="#C8972E" strokeWidth="1.5" fill="none" />
        <path d="M9 20 L9 14 L15 14 L15 20" stroke="#C8972E" strokeWidth="1.5" fill="none" />
        <text x="12" y="12" textAnchor="middle" fontSize="5" fill="#C8972E" fontFamily="serif" fontWeight="bold">SA</text>
      </svg>
      {text}
    </div>
  )
}
