'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
} from '@/components/ui/Icons'
import {
  featuredNails,
  nailGallery,
  nailStyleFilters,
  type NailStyleFilter,
} from '@/data/nail-gallery'
import { BounceCards } from '@/components/ui/BounceCards'
import { bookingHrefForDesign } from '@/lib/navigation'

type FilterValue = NailStyleFilter['value']

/**
 * Ô lưới Bento cho khối Mẫu nổi bật ở trang chủ (REQUIREMENTS 7.3).
 * Mobile 2 cột: 2·1·1·2 | 2·1·1·2 — Desktop 4 cột: ô 2×2 trái, rồi ô 2×2 phải (đối xứng).
 * Nhóm lọc 4 ảnh dùng 4 ô đầu: 2×2 · 1 · 1 · 2×1 → luôn kín hàng.
 */
const BENTO_CELLS = [
  { cls: 'col-span-2 lg:row-span-2', sizes: '(min-width: 1024px) 46vw, 100vw' },
  { cls: '', sizes: '(min-width: 1024px) 23vw, 50vw' },
  { cls: '', sizes: '(min-width: 1024px) 23vw, 50vw' },
  { cls: 'col-span-2', sizes: '(min-width: 1024px) 46vw, 100vw' },
  { cls: 'col-span-2', sizes: '(min-width: 1024px) 46vw, 100vw' },
  { cls: 'lg:col-span-2 lg:row-span-2', sizes: '(min-width: 1024px) 46vw, 50vw' },
  { cls: '', sizes: '(min-width: 1024px) 23vw, 50vw' },
  { cls: 'col-span-2 lg:col-span-1', sizes: '(min-width: 1024px) 23vw, 100vw' },
]

const clampNum = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
/** Phần tối thiểu mỗi thẻ lộ ra trên mobile (px) */
const MOBILE_STEP = 46

/**
 * Sân khấu BounceCards cho từng nhóm phong cách: đo bề rộng thật rồi tính cỡ thẻ, độ xoè,
 * khoảng đẩy sao cho cả nhóm vừa khung ở mọi kích thước màn hình.
 */
function BounceStage({ items, onOpen }: { items: typeof nailGallery; onOpen: (index: number) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const n = items.length
  let card: number
  let push: number
  if (width < 640) {
    // Mobile: thu nhỏ thẻ theo số ảnh để mỗi thẻ lộ ra ≥ MOBILE_STEP (đủ vùng chạm 44px),
    // tránh cả cụm dồn sát nhau; khoảng đẩy nhỏ (15% thẻ) để nhường chỗ cho độ xoè.
    const fit = (width - (n - 1) * MOBILE_STEP) / 1.3
    card = Math.round(clampNum(Math.min(width * 0.46, fit), 96, 300))
    push = Math.round(card * 0.15)
  } else {
    card = Math.round(clampNum(width * (width >= 1024 ? 0.22 : 0.3), 140, 300))
    // Chừa chỗ cho khoảng đẩy ở hai mép để thẻ ngoài cùng khi bị đẩy vẫn nằm trong khung
    push = Math.round(Math.min(card * 0.55, 160))
  }
  const spread = n > 1 ? clampNum((width - card - 2 * push) / (n - 1), 18, card * 0.75) : 0
  const height = Math.round(card * 1.45)

  return (
    <div ref={ref} style={{ minHeight: height }}>
      {width > 0 && (
        <BounceCards
          images={items.map((item) => ({ src: item.src, alt: item.alt }))}
          containerWidth={width}
          containerHeight={height}
          cardSize={card}
          spread={spread}
          rotation={8}
          arc={card * 0.12}
          pushDistance={push}
          sizes={`${card}px`}
          onCardClick={onOpen}
        />
      )}
    </div>
  )
}

/**
 * Tab lọc + ảnh + lightbox của bộ sưu tập (website một trang).
 * Tab "Tất cả": mẫu nổi bật dạng Bento, "Xem tất cả" mở toàn bộ ảnh tại chỗ.
 * Tab theo phong cách: toàn bộ ảnh của nhóm dạng BounceCards (xoè quạt, nảy khi rê/chạm, bấm để phóng to).
 */
export function GalleryGrid() {
  const [filter, setFilter] = useState<FilterValue>('tat-ca')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [full, setFull] = useState(false)
  const topRef = useRef<HTMLDivElement>(null)
  const totalFor = (value: FilterValue) =>
    value === 'tat-ca' ? nailGallery.length : nailGallery.filter((n) => n.style === value).length

  const itemsFor = useCallback(
    (value: FilterValue) => {
      if (value === 'tat-ca') return full ? nailGallery : featuredNails
      // Nhóm phong cách: hiện đủ cả nhóm trong BounceCards
      return nailGallery.filter((n) => n.style === value)
    },
    [full],
  )
  const bounce = filter !== 'tat-ca'
  const items = useMemo(() => itemsFor(filter), [itemsFor, filter])
  const activeLabel = nailStyleFilters.find((f) => f.value === filter)?.label ?? ''

  return (
    <>
      {/* Nút lọc dạng bật/tắt (aria-pressed) — kèm số mẫu của từng nhóm */}
      <div
        ref={topRef}
        role="group"
        aria-label="Lọc mẫu móng theo phong cách"
        className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mb-8"
      >
        {nailStyleFilters.map((f) => {
          const active = f.value === filter
          const count = totalFor(f.value)
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.value)}
              className={`press inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 text-[0.875rem] font-medium ${
                active
                  ? 'border-brown bg-brown text-cream shadow-softer'
                  : 'border-brown/25 bg-cream text-brown hover:border-brown hover:shadow-softer'
              }`}
            >
              {f.label}
              <span
                aria-hidden="true"
                className={`min-w-6 rounded-full px-1.5 py-0.5 text-center text-[0.75rem] leading-none transition-colors ${
                  active ? 'bg-cream/20 text-cream' : 'bg-beige text-brown'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        Đang hiển thị {items.length} mẫu · {activeLabel}
      </p>

      {bounce ? (
        <div key={filter} className="lightbox-fade">
          <BounceStage items={items} onOpen={setActiveIndex} />
        </div>
      ) : (
      <ul
        key={filter}
        className={
          full
            ? 'grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-7'
            : 'grid grid-flow-dense auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-5 lg:auto-rows-[230px] lg:grid-cols-4 lg:gap-6'
        }
      >
        {items.map((item, i) => {
          const cell = BENTO_CELLS[i] ?? BENTO_CELLS[1]
          return (
            <li
              key={item.id}
              className={`lightbox-fade group relative overflow-hidden rounded-2xl bg-beige shadow-softer transition-shadow duration-300 hover:shadow-soft ${
                full ? 'aspect-[4/5]' : cell.cls
              }`}
              style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'both' }}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                className="absolute inset-0 size-full cursor-zoom-in"
                aria-label={`Xem ảnh lớn: ${item.title}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={full ? '(min-width: 768px) 31vw, 50vw' : cell.sizes}
                  className="object-cover transition-transform duration-700 ease-moli group-hover:scale-[1.03]"
                />
              </button>

              {/* Lớp phủ khi rê chuột hoặc khi focus bằng bàn phím (desktop) */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-espresso/70 via-espresso/5 to-transparent opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100" />
              <span className="pointer-events-none absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-cream/90 text-brown opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
                <ExpandIcon className="size-4" />
              </span>
              <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-3 flex-col gap-2 opacity-0 transition-[opacity,translate] duration-300 ease-moli group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
                <p className="font-serif text-xl leading-tight text-cream">{item.title}</p>
                <Link
                  href={bookingHrefForDesign(item.id)}
                  className="press pointer-events-auto inline-flex min-h-11 items-center justify-center rounded-full bg-cream text-[0.875rem] font-medium text-brown hover:bg-beige"
                >
                  Đặt lịch mẫu này
                </Link>
              </div>
            </li>
          )
        })}
      </ul>
      )}

      {/* Xem tất cả ngay tại chỗ — chỉ ở tab "Tất cả", khi còn ảnh bị ẩn */}
      {!bounce && (full || totalFor(filter) > items.length) && (
        <div className="mt-8 flex justify-center lg:mt-10">
          <button
            type="button"
            aria-expanded={full}
            onClick={() => {
              setFull((v) => !v)
              // Thu gọn: đưa người xem về đầu bộ sưu tập để không bị "lạc" giữa trang
              if (full) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }}
            className="press inline-flex min-h-12 items-center justify-center rounded-full border border-brown/70 px-6 text-[0.9375rem] font-medium text-brown hover:bg-brown hover:text-cream"
          >
            {full ? 'Thu gọn bộ sưu tập' : `Xem tất cả ${totalFor(filter)} mẫu`}
          </button>
        </div>
      )}

      {activeIndex !== null && (
        <Lightbox items={items} index={activeIndex} onChange={setActiveIndex} onClose={() => setActiveIndex(null)} />
      )}
    </>
  )
}

type LightboxProps = {
  items: typeof nailGallery
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const item = items[index]
  const total = items.length

  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange])
  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange])

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ảnh mẫu móng: ${item.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-espresso/92"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream sm:px-6">
        <p className="text-sm tracking-wide text-cream/85" aria-live="polite">
          {index + 1} / {total}
          <span className="ml-2 sm:hidden">· Vuốt để xem tiếp</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng ảnh"
          className="flex size-11 items-center justify-center rounded-full border border-cream/30 transition-colors hover:bg-cream/10"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <div
        className="relative flex-1 touch-pan-y"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          // Vuốt ngang ≥ 50px trên điện thoại để chuyển ảnh
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          touchX.current = null
          if (Math.abs(dx) < 50) return
          if (dx > 0) prev()
          else next()
        }}
      >
        <div key={item.id} className="lightbox-fade absolute inset-x-2 inset-y-0 sm:inset-x-20">
          <Image src={item.src} alt={item.alt} fill sizes="92vw" className="object-contain" />
        </div>
        <button
          type="button"
          onClick={prev}
          aria-label="Ảnh trước"
          className="press absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-brown sm:left-5 sm:size-12"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Ảnh tiếp theo"
          className="press absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-brown sm:right-5 sm:size-12"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      <div
        className="flex flex-col items-center gap-3 px-4 py-4 text-center sm:flex-row sm:justify-center sm:gap-6 sm:py-6"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif text-2xl text-cream">{item.title}</p>
        <Link
          href={bookingHrefForDesign(item.id)}
          onClick={onClose}
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-cream px-6 text-[0.9375rem] font-medium text-brown transition-colors hover:bg-beige"
        >
          Đặt lịch mẫu này
        </Link>
      </div>
    </div>
  )
}
