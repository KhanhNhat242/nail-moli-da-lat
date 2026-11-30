'use client'

import { useEffect, useRef, type ReactNode } from 'react'

const clamp = (v: number) => Math.max(-1, Math.min(1, v))

/**
 * Cập nhật biến CSS --mx / --my (−1…1) theo vị trí con trỏ so với tâm phần tử,
 * lắng nghe trên cả <section> chứa nó. CSS (.follow-photo) lo phần chuyển động — khung ngoài đứng yên.
 * Chỉ bật trên thiết bị có chuột và khi người dùng không chọn giảm chuyển động.
 * Ghi thẳng vào style (không setState) → không re-render React khi rê chuột.
 */
export function PointerFollow({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const area = el?.closest('section')
    if (!el || !area) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const apply = (x: number, y: number, on: boolean) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3))
        el.style.setProperty('--my', y.toFixed(3))
        el.dataset.follow = on ? 'on' : 'off'
      })
    }

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2))
      const y = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2))
      apply(x, y, true)
    }
    const onLeave = () => apply(0, 0, false)

    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
