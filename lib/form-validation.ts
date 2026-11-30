// Hàm validate DÙNG CHUNG cho client (rules của antd Form) và server (Server Action).
// Không import gì phía server/client riêng để file chạy được ở cả hai môi trường.

export const NAME_MAX = 60
export const NOTE_MAX = 500

/** Bỏ khoảng trắng, dấu chấm, gạch ngang trong SĐT trước khi kiểm tra */
export function normalizePhone(value: string): string {
  return value.replace(/[\s.\-]/g, '')
}

/**
 * Định dạng SĐT khi đang gõ thành "038 888 2386" (3-3-4) cho dễ đọc lại.
 * Chỉ giữ chữ số, tối đa 10 số; dán "+84…" được đổi thành "0…".
 */
export function formatPhoneInput(value: unknown): string {
  if (typeof value !== 'string') return ''
  let digits = value.replace(/\D/g, '')
  if (value.trim().startsWith('+84') || (digits.startsWith('84') && digits.length === 11)) {
    digits = `0${digits.slice(2)}`
  }
  digits = digits.slice(0, 10)
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].filter(Boolean).join(' ')
}

/** SĐT Việt Nam: số 0 + 9 chữ số (vd. 038 888 2386) */
export function validatePhone(value: unknown): string | null {
  const raw = typeof value === 'string' ? value.trim() : ''
  if (!raw) return 'Bạn vui lòng nhập số điện thoại.'
  if (!/^0\d{9}$/.test(normalizePhone(raw))) {
    return 'Số điện thoại chưa đúng, vui lòng nhập số 0 và 9 chữ số (vd. 038 888 2386).'
  }
  return null
}

export function validateName(value: unknown): string | null {
  const name = typeof value === 'string' ? value.trim() : ''
  if (!name) return 'Bạn vui lòng nhập họ tên.'
  if (name.length < 2) return 'Họ tên cần ít nhất 2 ký tự.'
  if (name.length > NAME_MAX) return `Họ tên tối đa ${NAME_MAX} ký tự.`
  return null
}

export function validateNote(value: unknown): string | null {
  const note = typeof value === 'string' ? value : ''
  if (note.length > NOTE_MAX) return `Ghi chú tối đa ${NOTE_MAX} ký tự.`
  return null
}

function validateOption(value: unknown, options: readonly string[], message: string): string | null {
  if (value === undefined || value === null || value === '') return null
  return typeof value === 'string' && options.includes(value) ? null : message
}

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD */
export function todayInVietnam(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(now)
}

export function validateDate(value: unknown, today: string): string | null {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Ngày hẹn chưa hợp lệ.'
  if (value < today) return 'Ngày hẹn không thể ở trong quá khứ.'
  return null
}

export function validateTime(value: unknown): string | null {
  if (value === undefined || value === null || value === '') return null
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? null : 'Giờ hẹn chưa hợp lệ.'
}

type Errors<T> = Partial<Record<keyof T, string>>

function collect<T>(checks: Record<keyof T, string | null>): Errors<T> {
  const errors: Errors<T> = {}
  for (const key of Object.keys(checks) as (keyof T)[]) {
    if (checks[key]) errors[key] = checks[key]!
  }
  return errors
}

// —— Đặt lịch (F3) ——

export type BookingInput = {
  name: string
  phone: string
  service?: string
  design?: string
  date?: string
  time?: string
  note?: string
  /** Khách đã tick ô xác nhận bảo mật thông tin */
  consent: boolean
}

/** Ô xác nhận bảo mật thông tin — bắt buộc tick */
export function validateConsent(value: unknown): string | null {
  return value === true ? null : 'Bạn vui lòng tick xác nhận để gửi yêu cầu.'
}

export function validateBooking(
  input: BookingInput,
  opts: { services: readonly string[]; designs: readonly string[]; today: string },
): Errors<BookingInput> {
  return collect<BookingInput>({
    name: validateName(input.name),
    phone: validatePhone(input.phone),
    service: validateOption(input.service, opts.services, 'Dịch vụ không có trong danh sách.'),
    design: validateOption(input.design, opts.designs, 'Mẫu móng không có trong bộ sưu tập.'),
    date: validateDate(input.date, opts.today),
    time: validateTime(input.time),
    note: validateNote(input.note),
    consent: validateConsent(input.consent),
  })
}

// —— Đăng ký khóa học (F5) ——

export type CourseRegistrationInput = {
  name: string
  phone: string
  course?: string
  note?: string
}

export function validateCourseRegistration(
  input: CourseRegistrationInput,
  opts: { courses: readonly string[] },
): Errors<CourseRegistrationInput> {
  return collect<CourseRegistrationInput>({
    name: validateName(input.name),
    phone: validatePhone(input.phone),
    course: validateOption(input.course, opts.courses, 'Khóa học không có trong danh sách.'),
    note: validateNote(input.note),
  })
}

/** Kết quả trả về từ Server Action cho form */
export type FormResult<T> =
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; errors?: Errors<T> }
