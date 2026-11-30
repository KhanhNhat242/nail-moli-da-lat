'use client'

import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react'

// Chuyển từ đoạn mã BounceCards người dùng cung cấp (JS → TS), giữ nguyên vật lý lò xo.
// Khác bản gốc: dùng next/image, màu viền/bóng theo bảng màu Moli (CSS trong globals.css),
// đồng bộ ref trong effect thay vì gán ref.current lúc render (quy tắc React 19).

const PATTERN = [1, 0.5, -0.3, -1, 0.2, 0.75, -0.6, 0.35, -0.85, 0.1]
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export type BounceCard = { src: string; alt: string }

type Slot = { x: number; y: number; rotate: number }

type BounceCardsProps = {
  images: BounceCard[]
  containerWidth: number
  containerHeight: number
  cardSize: number
  spread: number
  rotation?: number
  arc?: number
  animationDelay?: number
  animationStagger?: number
  bounciness?: number
  pushDistance: number
  hoverScale?: number
  /** Kích thước ảnh cho next/image */
  sizes?: string
  onCardClick?: (index: number) => void
  className?: string
}

type Body = { x: number; y: number; rotate: number; scale: number; vx: number; vy: number; vr: number; vs: number; born: number }

export function BounceCards({
  images,
  containerWidth,
  containerHeight,
  cardSize,
  spread,
  rotation = 10,
  arc = 0,
  animationDelay = 0.15,
  animationStagger = 0.06,
  bounciness = 0.6,
  pushDistance,
  hoverScale = 1.08,
  sizes = '260px',
  onCardClick,
  className = '',
}: BounceCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const wakeRef = useRef<(() => void) | null>(null)

  const count = images.length
  const middle = (count - 1) / 2
  const reach = Math.max(1, middle)
  const slots: Slot[] = images.map((_, i) => {
    const offset = i - middle
    return { x: offset * spread, y: arc * (offset / reach) ** 2, rotate: rotation * PATTERN[i % PATTERN.length] }
  })
  const settings = {
    slots,
    cardSize: Math.max(10, cardSize),
    delay: Math.max(0, animationDelay),
    stagger: Math.max(0, animationStagger),
    bounciness: clamp(bounciness, 0, 1),
    pushDistance,
    hoverScale: clamp(hoverScale, 0.5, 2),
    clickable: typeof onCardClick === 'function',
  }
  const settingsRef = useRef(settings)
  const clickRef = useRef(onCardClick)

  // Đồng bộ cấu hình mới nhất cho vòng lặp animation + đánh thức nó khi props đổi
  useLayoutEffect(() => {
    settingsRef.current = settings
    clickRef.current = onCardClick
    wakeRef.current?.()
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bodies: Body[] = []
    const state = { hovered: -1, time: 0, layer: -2 }
    let raf = 0
    let last = performance.now()
    let alive = true

    const body = (i: number) => {
      if (!bodies[i]) {
        const slot = settingsRef.current.slots[i] ?? { x: 0, y: 0, rotate: 0 }
        bodies[i] = { ...slot, scale: reduce ? 1 : 0, vx: 0, vy: 0, vr: 0, vs: 0, born: state.time }
      }
      return bodies[i]
    }

    const step = (value: number, velocity: number, target: number, stiffness: number, damping: number, dt: number) => {
      const next = velocity + ((target - value) * stiffness - velocity * damping) * dt
      return [value + next * dt, next] as const
    }

    const frame = (now: number) => {
      raf = 0
      if (!alive) return
      const s = settingsRef.current
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000))
      last = now
      state.time += dt

      const hovered = state.hovered
      const popStiffness = 170
      const popDamping = 2 * (1 - 0.85 * s.bounciness) * Math.sqrt(popStiffness)
      const moveStiffness = 210
      const moveDamping = 2 * (reduce ? 1 : 0.72) * Math.sqrt(moveStiffness)
      const substeps = Math.ceil(dt / (1 / 240))
      const h = dt / substeps
      let moving = 0

      for (let i = 0; i < s.slots.length; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const card = body(i)
        const slot = s.slots[i]
        const appeared = reduce || state.time - card.born >= s.delay + i * s.stagger
        let targetX = slot.x
        let targetY = slot.y
        let targetRotate = slot.rotate
        let targetScale = appeared ? 1 : 0
        if (hovered >= 0 && appeared) {
          if (i === hovered) {
            targetY = slot.y - s.cardSize * 0.04
            targetRotate = 0
            targetScale = s.hoverScale
          } else {
            targetX = slot.x + Math.sign(i - hovered) * s.pushDistance
          }
        }
        for (let k = 0; k < substeps; k++) {
          ;[card.x, card.vx] = step(card.x, card.vx, targetX, moveStiffness, moveDamping, h)
          ;[card.y, card.vy] = step(card.y, card.vy, targetY, moveStiffness, moveDamping, h)
          ;[card.rotate, card.vr] = step(card.rotate, card.vr, targetRotate, moveStiffness, moveDamping, h)
          if (reduce) {
            card.scale = targetScale
            card.vs = 0
          } else {
            ;[card.scale, card.vs] = step(card.scale, card.vs, targetScale, popStiffness, popDamping, h)
          }
        }
        moving +=
          Math.abs(card.vx) + Math.abs(card.vy) + Math.abs(card.vr) + Math.abs(card.vs) * 100 +
          Math.abs(targetX - card.x) + Math.abs(targetY - card.y) + Math.abs(targetRotate - card.rotate) +
          Math.abs(targetScale - card.scale) * 100 + (appeared ? 0 : 1)
        el.style.transform = `translate(-50%, -50%) translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, 0) rotate(${card.rotate.toFixed(3)}deg) scale(${Math.max(0, card.scale).toFixed(4)})`
      }

      if (state.layer !== hovered) {
        state.layer = hovered
        cardRefs.current.forEach((el, i) => {
          if (!el) return
          el.style.zIndex = i === hovered ? String(s.slots.length + 1) : String(i + 1)
          el.toggleAttribute('data-active', i === hovered)
        })
      }

      if (moving > 0.02) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !alive) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const pick = (event: PointerEvent | MouseEvent) => {
      const s = settingsRef.current
      const rect = root.getBoundingClientRect()
      const px = event.clientX - rect.left - rect.width / 2
      const py = event.clientY - rect.top - rect.height / 2
      let best = -1
      let distance = Infinity
      s.slots.forEach((slot, i) => {
        const gap = Math.abs(px - slot.x)
        if (gap < distance) {
          distance = gap
          best = i
        }
      })
      if (best < 0) return -1
      const slot = s.slots[best]
      const half = s.cardSize / 2
      if (Math.abs(py - slot.y) > half + 12 || distance > half + 12) return -1
      if (state.hovered >= 0 && state.hovered !== best) {
        const current = s.slots[state.hovered]
        if (current && Math.abs(px - current.x) - distance < 6) return state.hovered
      }
      return best
    }

    const onMove = (event: PointerEvent) => {
      const next = pick(event)
      if (next !== state.hovered) {
        state.hovered = next
        wake()
      }
    }
    const onLeave = () => {
      if (state.hovered !== -1) {
        state.hovered = -1
        wake()
      }
    }
    const onClick = (event: MouseEvent) => {
      const index = pick(event)
      if (index < 0) return
      if (bodies[index] && !reduce) bodies[index].vs -= 2.2
      wake()
      clickRef.current?.(index)
    }
    const onFocus = (event: FocusEvent) => {
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement)
      if (index >= 0) {
        state.hovered = index
        wake()
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      const index = cardRefs.current.indexOf(event.target as HTMLDivElement)
      if (index < 0 || !settingsRef.current.clickable) return
      event.preventDefault()
      if (bodies[index] && !reduce) bodies[index].vs -= 2.2
      wake()
      clickRef.current?.(index)
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onMove)
    root.addEventListener('pointerleave', onLeave)
    root.addEventListener('click', onClick)
    root.addEventListener('focusin', onFocus)
    root.addEventListener('focusout', onLeave)
    root.addEventListener('keydown', onKey)
    wake()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      wakeRef.current = null
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('click', onClick)
      root.removeEventListener('focusin', onFocus)
      root.removeEventListener('focusout', onLeave)
      root.removeEventListener('keydown', onKey)
    }
  }, [])

  const clickable = typeof onCardClick === 'function'

  return (
    <div
      ref={rootRef}
      className={`bounce-cards ${className}`}
      style={{ width: containerWidth, height: containerHeight, '--bounce-cards-size': `${settings.cardSize}px` } as CSSProperties}
    >
      {images.map((card, i) => (
        <div
          key={card.src}
          ref={(el) => {
            cardRefs.current[i] = el
          }}
          className={`bounce-cards__card${clickable ? ' bounce-cards__card--clickable' : ''}`}
          style={{ zIndex: i + 1 }}
          {...(clickable ? { role: 'button', tabIndex: 0, 'aria-label': `Xem ảnh lớn: ${card.alt}` } : {})}
        >
          <Image src={card.src} alt={card.alt} fill sizes={sizes} draggable={false} className="object-cover" />
        </div>
      ))}
    </div>
  )
}
