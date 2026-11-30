import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'light' | 'outline-light'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: Variant
  external?: boolean
  className?: string
  ariaLabel?: string
}

// Soft UI: nút chính có bóng mềm, rê chuột thì nâng nhẹ + bóng đậm hơn; viền nút outline ≥ 3:1
const variants: Record<Variant, string> = {
  primary: 'bg-brown text-cream shadow-softer hover:bg-espresso hover:shadow-soft',
  outline: 'border border-brown/70 bg-cream/40 text-brown hover:bg-brown hover:text-cream hover:shadow-softer',
  light: 'bg-cream text-brown shadow-softer hover:bg-beige',
  'outline-light': 'border border-cream/60 text-cream hover:bg-cream hover:text-brown',
}

// Micro-interaction: nâng 2px khi rê (Tailwind 4: hover chỉ áp dụng cho thiết bị có chuột), nhún khi bấm, icon nhích theo hướng mũi tên
const base =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[0.9375rem] font-medium tracking-wide transition-[translate,scale,background-color,color,box-shadow,border-color] duration-250 ease-moli hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] [&_svg]:transition-transform [&_svg]:duration-250 hover:[&_svg]:translate-x-0.5'

/** Nút dạng liên kết. Link nội bộ dùng next/link, link ngoài (Zalo, Maps, tel) dùng thẻ a. */
export function ButtonLink({
  href,
  children,
  variant = 'primary',
  external,
  className = '',
  ariaLabel,
}: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${className}`
  const isRaw = external || href.startsWith('tel:') || href.startsWith('mailto:')

  if (isRaw) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  )
}
