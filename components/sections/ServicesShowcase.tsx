'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { services } from '@/data/home'
import { noWidow } from '@/lib/typography'

const COUNT = services.length

/**
 * Section 3 — showcase 3 dịch vụ (REQUIREMENTS 8.1 #3).
 * Khối ngoài cao ~2.7 màn hình, khối trong ghim (sticky) → cuộn trong phạm vi section
 * làm tiến độ chạy 0 → 1 và thẻ active đổi 1 → 2 → 3. Bấm thẻ phụ / số để nhảy tới thẻ đó.
 */
export function ServicesShowcase({ heading }: { heading: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const active = Math.min(COUNT - 1, Math.floor(progress * COUNT))

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = trackRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0
      // Làm tròn để không re-render vô ích mỗi pixel cuộn
      setProgress(Math.round(p * 400) / 400)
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
  }, [])

  /** Cuộn tới giữa đoạn của thẻ i → thẻ i active */
  const goTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const total = r.height - window.innerHeight
    const top = window.scrollY + r.top + total * ((i + 0.5) / COUNT)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div ref={trackRef} className="relative h-[270svh]">
      <div className="sticky top-(--header-h) flex h-[calc(100svh-var(--header-h))] flex-col py-8 lg:py-12">
        <div className="container-moli flex min-h-0 flex-1 flex-col">
          {heading}

          {/* Hàng thẻ: thẻ active rộng & cao, thẻ phụ thấp hơn */}
          <ul className="flex min-h-0 flex-1 items-center gap-2 sm:gap-4 lg:gap-5">
            {services.map((service, i) => {
              const isActive = i === active
              return (
                <li
                  key={service.id}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative isolate h-full min-w-0 overflow-hidden rounded-2xl bg-beige transition-[flex-grow,height,box-shadow] duration-700 ease-moli ${
                    isActive ? 'flex-[6] shadow-soft sm:flex-[3] lg:flex-[2.4]' : 'h-[78%] flex-1 shadow-softer'
                  }`}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 80vw"
                    className={`-z-10 object-cover transition-[scale,filter] duration-1000 ease-moli ${
                      isActive ? 'scale-100' : 'scale-110 saturate-[0.8]'
                    }`}
                  />
                  {/* Lớp phủ: đậm ở thẻ active để chữ kem đủ tương phản */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 transition-opacity duration-700 ${
                      isActive
                        ? 'bg-linear-to-t from-espresso/90 via-espresso/45 to-espresso/0 opacity-100'
                        : 'bg-espresso/25 opacity-100'
                    }`}
                  />

                  {/* Nội dung — chỉ thẻ active hiện đầy đủ; thẻ phụ bị `inert` để không lọt focus */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-10">
                    <h3
                      className={`font-serif font-medium leading-tight text-cream transition-[font-size,opacity] duration-700 ease-moli ${
                        isActive
                          ? 'text-[1.75rem] sm:text-[2.25rem] lg:text-[3rem]'
                          : 'hidden text-[1.25rem] sm:block lg:text-[1.5rem]'
                      }`}
                    >
                      {noWidow(service.title)}
                    </h3>
                    <div
                      inert={!isActive}
                      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-moli ${
                        isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="min-h-0">
                        <p className="mt-3 max-w-[460px] text-[0.9375rem] leading-relaxed text-cream/90 lg:text-base">
                          {noWidow(service.text)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Thẻ phụ: bấm để chuyển tới (cuộn tới đoạn của thẻ này) */}
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Xem dịch vụ: ${service.title}`}
                      className="absolute inset-0 z-10 cursor-pointer rounded-2xl"
                    />
                  )}
                </li>
              )
            })}
          </ul>

          {/* Tiến độ + số thứ tự (giống ảnh tham chiếu), căn giữa theo chiều ngang */}
          <div className="mt-6 flex items-center justify-center gap-5 lg:mt-8">
            <div aria-hidden="true" className="h-px w-32 bg-brown/20 sm:w-48 lg:w-64">
              <div className="h-px origin-left bg-brown" style={{ transform: `scaleX(${progress})` }} />
            </div>
            <ol className="flex items-baseline gap-1" aria-label="Chọn dịch vụ">
              {services.map((service, i) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Dịch vụ ${i + 1}: ${service.title}`}
                    aria-current={i === active ? 'step' : undefined}
                    className={`press inline-flex min-h-11 min-w-9 items-center justify-center font-serif leading-none transition-[font-size,color] duration-500 ${
                      i === active ? 'text-[2.25rem] font-medium text-brown' : 'text-[1.125rem] text-espresso/70 hover:text-brown'
                    }`}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}
