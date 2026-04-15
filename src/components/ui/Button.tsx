import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
}

export function Button({ children, variant = 'primary', href, onClick, className = '', type = 'button' }: Props) {
  const base = 'inline-flex items-center justify-center font-sans font-semibold uppercase tracking-[0.02em] text-[14px] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2'

  const variants = {
    primary: 'bg-gold text-charcoal px-8 py-3 rounded hover:bg-[#b5841a] hover:scale-[1.02]',
    secondary: 'border border-gold text-gold px-8 py-3 rounded hover:bg-gold hover:text-charcoal',
    ghost: 'text-ivory underline-offset-4 hover:text-gold hover:underline',
  }

  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    return <a href={href} className={cls}>{children}</a>
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
