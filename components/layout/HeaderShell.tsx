'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'

/**
 * Thẻ <header> có cờ `data-at-hero`: "true" khi hero (#top) vẫn còn hiện dưới header.
 * Mọi thay đổi giao diện (nền hoà hero, ẩn nút Đặt lịch, menu dồn phải) làm bằng CSS
 * qua biến thể `group-data-[at-hero=true]/header:` — component này chỉ bật/tắt cờ.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [pastHero, setPastHero] = useState(false)
  // Lần render đầu (kể cả trên server) ở trang chủ luôn coi như đang ở hero
  const atHero = pathname === '/' && !pastHero

  useEffect(() => {
    if (pathname !== '/') return
    const hero = document.getElementById('top')
    if (!hero) return
    let frame = 0
    const update = () => {
      frame = 0
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64
      // Hết hero khi mép dưới hero đã lên tới mép dưới header
      setPastHero(hero.getBoundingClientRect().bottom <= headerH + 1)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  return (
    <header data-at-hero={atHero ? 'true' : 'false'} className="group/header sticky top-0 z-40 h-(--header-h)">
      {children}
    </header>
  )
}
