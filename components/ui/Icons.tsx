// Bộ icon nét mảnh tự vẽ (không thêm thư viện icon). Màu theo currentColor.
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function PhoneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M5.2 3.5h3l1.6 4-2 1.3a11 11 0 0 0 7.4 7.4l1.3-2 4 1.6v3a1.7 1.7 0 0 1-1.8 1.7A16.5 16.5 0 0 1 3.5 5.3 1.7 1.7 0 0 1 5.2 3.5Z" />
    </Base>
  )
}

export function MessengerIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3.2c-4.9 0-8.8 3.6-8.8 8.2 0 2.5 1.2 4.7 3.1 6.2v3.2l2.9-1.6c.9.3 1.8.4 2.8.4 4.9 0 8.8-3.6 8.8-8.2S16.9 3.2 12 3.2Z" />
      <path d="m7.5 13.6 3-3.2 2.2 2.1 3.8-2.1-3 3.2-2.2-2.1-3.8 2.1Z" />
    </Base>
  )
}

export function MapPinIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Base>
  )
}

export function MailIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Base>
  )
}

export function ClockIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Base>
  )
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 12h15M14 6.5l5.5 5.5-5.5 5.5" />
    </Base>
  )
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Base>
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </Base>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  )
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M15 5.5 8.5 12l6.5 6.5" />
    </Base>
  )
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M9 5.5 15.5 12 9 18.5" />
    </Base>
  )
}

export function MenuIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 8h16M4 16h16" />
    </Base>
  )
}

export function ExpandIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4.5 9.5v-5h5M19.5 9.5v-5h-5M4.5 14.5v5h5M19.5 14.5v5h-5" />
    </Base>
  )
}

/** Ba vòng tròn lồng nhau — làm nail, lens, đào tạo ở một nơi */

/** Móng tay */


// —— Icon USP khối giới thiệu (nét mảnh, cùng hệ với bộ icon trên) ——

/** Tiệm: mái hiên + cửa — "ba dịch vụ trong một tiệm" */
export function ShopIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 9.5V20h16V9.5" />
      <path d="M3 9.5 4.6 4h14.8L21 9.5c0 1.4-1.2 2.5-2.6 2.5S15.8 10.9 15.8 9.5c0 1.4-1.2 2.5-2.6 2.5h-2.4c-1.4 0-2.6-1.1-2.6-2.5 0 1.4-1.2 2.5-2.6 2.5S3 10.9 3 9.5Z" />
      <path d="M10 20v-5h4v5" />
    </Base>
  )
}

/** Lọ sơn móng — "mẫu móng chuẩn kiểu Hàn" */
export function PolishIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10 3h4v5h-4z" />
      <path d="M8.5 8h7l1.5 3.5V19a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-7.5L8.5 8Z" />
      <path d="M9.5 14.5h5" />
    </Base>
  )
}

/** Mũ tốt nghiệp — "lớp đào tạo học viên" */
export function AcademyIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11v4.5c1.4 1.3 3.3 2 5.5 2s4.1-.7 5.5-2V11" />
      <path d="M21.5 9v5" />
    </Base>
  )
}
