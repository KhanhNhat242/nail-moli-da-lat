'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/Icons'
import { bookingHref, navItems } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'

export function MobileMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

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
        className={`fixed inset-x-0 top-(--header-h) bottom-0 z-40 bg-espresso/25 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={close}
        hidden={!open}
      >
        <nav
          aria-label="Điều hướng di động"
          onClick={(e) => e.stopPropagation()}
          className="border-b border-line bg-cream px-4 pb-6 pt-2 shadow-soft sm:px-6"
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
          <div className="mt-5 grid grid-cols-2 gap-3">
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
