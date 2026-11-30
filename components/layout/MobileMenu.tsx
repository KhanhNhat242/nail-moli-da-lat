'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/Icons'
import { bookingHref, navItems } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'

/** Khoá / mở khoá cuộn trang (đặt trên <html> để dùng được cả iOS Safari) */
function setScrollLock(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    // Menu mở → khoá cuộn trang phía sau
    setScrollLock(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      setScrollLock(false)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  // Mở khoá ngay trong lúc bấm (trước khi effect dọn dẹp chạy) để link anchor cuộn được tới section
  const close = () => {
    setScrollLock(false)
    setOpen(false)
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-di-dong"
        aria-label={open ? 'Đóng menu' : 'Mở menu'}
        className="inline-flex size-11 items-center justify-center rounded-full border border-line text-brown transition-colors hover:bg-beige"
      >
        {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      <div
        id="menu-di-dong"
        className={`fixed inset-x-0 top-(--header-h) bottom-0 z-40 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        hidden={!open}
      >
        {/* Menu phủ kín phần màn hình dưới header; nội dung dài hơn màn hình thì cuộn bên trong menu */}
        <nav
          aria-label="Điều hướng di động"
          className="flex h-full flex-col overflow-y-auto overscroll-contain border-t border-line bg-cream px-4 pb-8 pt-2 sm:px-6"
        >
          <ul className="divide-y divide-line">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-13 items-center font-serif text-2xl text-brown"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
            <Link
              href={bookingHref}
              onClick={close}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brown text-[0.9375rem] font-medium text-cream"
            >
              Đặt lịch
            </Link>
            <a
              href={siteConfig.phone.href}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brown/70 text-[0.9375rem] font-medium text-brown"
            >
              <PhoneIcon className="size-4" />
              Gọi ngay
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
