'use client'

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from 'react'

type Mode = 'beauty' | 'course'

const TABS: { mode: Mode; label: string }[] = [
  { mode: 'beauty', label: 'Đặt lịch làm đẹp' },
  { mode: 'course', label: 'Đăng ký khóa học' },
]

// Hash của URL như một "nguồn dữ liệu ngoài": link "/#khoa-hoc" (menu, thẻ dịch vụ, footer) tự mở tab khóa học
const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const readHash = () => window.location.hash
const serverHash = () => ''

type BookingTabsProps = {
  /** Form đặt lịch / đăng ký học — render từ server (đã bọc AntdIsland) */
  bookingForm: ReactNode
  courseForm: ReactNode
  /** Cột phải tương ứng từng tab */
  bookingAside: ReactNode
  courseAside: ReactNode
}

/**
 * Khối đặt lịch gộp (REQUIREMENTS 8.1 #7): thẻ form có 2 tab bên trái, cột thông tin đổi theo tab bên phải.
 * Hai form luôn được giữ trong DOM (ẩn bằng `hidden`) để chuyển tab không mất dữ liệu đang nhập.
 */
export function BookingTabs({ bookingForm, courseForm, bookingAside, courseAside }: BookingTabsProps) {
  const uid = useId()
  const hash = useSyncExternalStore(subscribeHash, readHash, serverHash)
  // Tab người dùng bấm tay chỉ có hiệu lực tới khi hash đổi (vd. bấm "Khóa học" trên menu)
  const [picked, setPicked] = useState<{ mode: Mode; hash: string } | null>(null)
  const mode: Mode = picked && picked.hash === hash ? picked.mode : hash === '#khoa-hoc' ? 'course' : 'beauty'
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (next: Mode) => setPicked({ mode: next, hash })

  // Bàn phím: ← → chuyển tab theo mẫu ARIA Tabs
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length
    select(TABS[next].mode)
    tabRefs.current[next]?.focus()
  }

  const panelId = (m: Mode) => `${uid}-panel-${m}`
  const tabId = (m: Mode) => `${uid}-tab-${m}`

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
      {/* Trái: thẻ form có tab */}
      <div className="rounded-2xl bg-cream p-5 text-espresso shadow-soft sm:p-8 lg:p-10">
        <div
          role="tablist"
          aria-label="Loại đăng ký"
          className="grid grid-cols-2 gap-1 rounded-xl border border-brown/20 bg-beige p-1"
        >
          {TABS.map((tab, i) => {
            const active = mode === tab.mode
            return (
              <button
                key={tab.mode}
                ref={(el) => {
                  tabRefs.current[i] = el
                }}
                id={tabId(tab.mode)}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={panelId(tab.mode)}
                tabIndex={active ? 0 : -1}
                onClick={() => select(tab.mode)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`press min-h-11 whitespace-nowrap rounded-lg px-2 text-[0.875rem] font-medium sm:text-[0.9375rem] ${
                  active ? 'bg-brown text-cream shadow-softer' : 'text-brown hover:bg-cream/70'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {TABS.map((tab) => (
          <div
            key={tab.mode}
            id={panelId(tab.mode)}
            role="tabpanel"
            aria-labelledby={tabId(tab.mode)}
            hidden={mode !== tab.mode}
            className="mt-7"
          >
            {tab.mode === 'beauty' ? bookingForm : courseForm}
          </div>
        ))}
      </div>

      {/* Phải: thông tin theo tab — giữ cả hai trong DOM để bản đồ không tải lại;
          animation lightbox-fade tự chạy lại mỗi khi khối hết `hidden` */}
      <div className="flex flex-col">
        <div hidden={mode !== 'beauty'} className="lightbox-fade flex flex-1 flex-col">
          {bookingAside}
        </div>
        <div hidden={mode !== 'course'} className="lightbox-fade flex flex-1 flex-col">
          {courseAside}
        </div>
      </div>
    </div>
  )
}
