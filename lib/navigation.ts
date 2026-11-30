// Điều hướng của website MỘT TRANG — mọi link nội bộ là anchor tới section trên "/"
// (REQUIREMENTS mục 8.1). Khai báo một chỗ, component chỉ import.

export type SectionId =
  | 'top'
  | 'gioi-thieu'
  | 'dich-vu'
  | 'bang-gia'
  | 'bo-suu-tap'
  | 'lens'
  | 'khoa-hoc'
  | 'dat-lich'
  | 'lien-he'

export type NavItem = {
  label: string
  /** id section đích — dùng để đánh dấu mục đang xem khi cuộn */
  id: SectionId
  href: string
}

/** "/#id" để link chạy đúng cả khi đang ở trang 404 */
export const sectionHref = (id: SectionId) => `/#${id}`

export const homeHref = '/'
export const priceHref = sectionHref('bang-gia')
export const galleryHref = sectionHref('bo-suu-tap')
export const bookingHref = sectionHref('dat-lich')
export const lensHref = sectionHref('lens')
export const courseHref = sectionHref('khoa-hoc')
export const contactHref = sectionHref('lien-he')

const item = (label: string, id: SectionId): NavItem => ({ label, id, href: sectionHref(id) })

/** Menu chính (header + menu di động). "Đặt lịch" là nút riêng bên phải header. */
export const navItems: NavItem[] = [
  item('Giới thiệu', 'gioi-thieu'),
  item('Bảng giá', 'bang-gia'),
  item('Bộ sưu tập', 'bo-suu-tap'),
  item('Lens Hàn Quốc', 'lens'),
  item('Khóa học', 'khoa-hoc'),
  item('Liên hệ', 'lien-he'),
]

/** Liên kết nhanh ở footer */
export const footerNavItems: NavItem[] = [
  ...navItems,
  item('Đặt lịch', 'dat-lich'),
]

/** Đặt lịch kèm mẫu móng đã chọn ở bộ sưu tập — form ở #dat-lich tự điền mẫu */
export function bookingHrefForDesign(designId: string) {
  return `/?mau=${encodeURIComponent(designId)}#dat-lich`
}

/** URL các trang cũ (trước khi gộp thành một trang) → section tương ứng; dùng trong next.config.ts */
export const legacyRedirects: { source: string; id: SectionId }[] = [
  { source: '/bang-gia', id: 'bang-gia' },
  { source: '/bo-suu-tap', id: 'bo-suu-tap' },
  { source: '/dat-lich', id: 'dat-lich' },
  { source: '/lens', id: 'lens' },
  { source: '/khoa-hoc', id: 'khoa-hoc' },
  { source: '/lien-he', id: 'lien-he' },
]
