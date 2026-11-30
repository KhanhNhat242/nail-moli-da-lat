'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { navItems, type SectionId } from '@/lib/navigation'

/** Mọi section trên trang — theo dõi cả các section không có trong menu để bỏ đánh dấu khi cuộn qua */
const WATCHED: SectionId[] = ['top', 'gioi-thieu', 'dich-vu', 'bang-gia', 'bo-suu-tap', 'lens', 'dat-lich']

/** Khối #dat-lich chứa cả "Khóa học" lẫn "Liên hệ": tab đang mở (theo hash) quyết định mục được gạch chân */
const toNavId = (id: SectionId): SectionId =>
  id === 'dat-lich' ? (window.location.hash === '#khoa-hoc' ? 'khoa-hoc' : 'lien-he') : id

/**
 * Menu chính trên desktop (website một trang) — gạch chân mục ứng với section đang ở
 * giữa màn hình (scroll-spy bằng IntersectionObserver, không lắng nghe sự kiện scroll).
 */
export function NavLinks() {
  const pathname = usePathname()
  const [visible, setVisible] = useState<SectionId | null>(null)
  const active = pathname === '/' ? visible : null

  useEffect(() => {
    if (pathname !== '/') return
    let current: SectionId | null = null
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          current = entry.target.id as SectionId
          setVisible(toNavId(current))
        }
      },
      // Dải hẹp ở giữa màn hình: section nào đi qua dải này là section đang xem
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of WATCHED) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    // Đổi tab qua link "/#khoa-hoc" ↔ "/#lien-he" khi đang đứng trong khối đặt lịch
    const onHash = () => {
      if (current === 'dat-lich') setVisible(toNavId(current))
    }
    window.addEventListener('hashchange', onHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHash)
    }
  }, [pathname])

  return (
    <ul className="flex items-center gap-0 xl:gap-2">
      {navItems.map((item) => {
        const current = active === item.id
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={current ? 'location' : undefined}
              className={`group relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-[0.9375rem] xl:px-3 transition-colors hover:text-brown ${
                current ? 'font-medium text-brown' : 'text-espresso/85'
              } group-data-[at-hero=true]/header:text-espresso`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-2.5 bottom-2 xl:inset-x-3 h-px origin-left bg-tan transition-transform duration-300 ease-moli group-hover:scale-x-100 group-data-[at-hero=true]/header:bg-espresso ${
                  current ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
