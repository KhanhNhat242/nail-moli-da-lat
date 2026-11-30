import type { ReactNode } from 'react'
import { noWidow } from '@/lib/typography'

type SectionHeadingProps = {
  /** id của thẻ h2 — dùng cho aria-labelledby của section */
  id: string
  title: string
  lead?: string
  /**
   * split (mặc định): tiêu đề trái, đoạn dẫn phải trên desktop — bố cục kiểu tạp chí.
   * stack: tiêu đề và đoạn dẫn xếp dọc, căn trái (dùng trong cột hẹp).
   * center: tiêu đề và đoạn dẫn căn giữa theo chiều ngang.
   */
  layout?: 'split' | 'stack' | 'center'
  tone?: 'dark' | 'light'
  /** Nội dung phụ đặt dưới đoạn dẫn (vd. liên kết) */
  children?: ReactNode
  className?: string
}

/**
 * Tiêu đề section dùng chung. Không eyebrow lặp lại tiêu đề, không hoạ tiết —
 * chỉ cỡ chữ và khoảng trắng tạo thứ bậc. Khoảng cách tới nội dung: 28px → 48px.
 */
export function SectionHeading({
  id,
  title,
  lead,
  layout = 'split',
  tone = 'dark',
  children,
  className = '',
}: SectionHeadingProps) {
  const titleColor = tone === 'dark' ? 'text-brown' : 'text-cream'
  const textColor = tone === 'dark' ? 'text-espresso/80' : 'text-cream/85'
  const split = layout === 'split'
  const center = layout === 'center'

  return (
    <div
      className={`mb-7 sm:mb-8 lg:mb-12 ${split ? 'grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-10' : ''} ${center ? 'text-center' : ''} ${className}`}
    >
      <h2
        id={id}
        className={`max-w-[640px] font-serif text-[2.125rem] font-medium leading-[1.1] sm:text-[2.5rem] lg:text-[3.25rem] ${titleColor} ${
          split ? 'lg:col-span-7' : ''
        } ${center ? 'mx-auto' : ''}`}
      >
        {noWidow(title)}
      </h2>
      {(lead || children) && (
        <div className={split ? 'lg:col-span-5 lg:pb-2' : 'mt-4'}>
          {lead && (
            <p className={`max-w-[520px] text-base leading-relaxed lg:text-[1.0625rem] ${textColor} ${center ? 'mx-auto' : ''}`}>
              {noWidow(lead)}
            </p>
          )}
          {children}
        </div>
      )}
    </div>
  )
}
