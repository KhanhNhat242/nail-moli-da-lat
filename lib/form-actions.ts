'use server'

import { courseInterestOptions } from '@/data/courses'
import { nailGallery } from '@/data/nail-gallery'
import { bookingServiceOptions } from '@/data/nail-prices'
import {
  normalizePhone,
  todayInVietnam,
  validateBooking,
  validateCourseRegistration,
  type BookingInput,
  type CourseRegistrationInput,
  type FormResult,
} from '@/lib/form-validation'

const INVALID = 'Thông tin chưa hợp lệ, bạn kiểm tra lại các ô được đánh dấu nhé.'

function text(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed ? trimmed : undefined
}

/** Server Action: nhận yêu cầu đặt lịch (F3). Validate lại ở server, không tin dữ liệu client. */
export async function submitBooking(raw: BookingInput): Promise<FormResult<BookingInput>> {
  const input: BookingInput = {
    name: text(raw?.name) ?? '',
    phone: text(raw?.phone) ?? '',
    service: text(raw?.service),
    design: text(raw?.design),
    date: text(raw?.date),
    time: text(raw?.time),
    note: text(raw?.note),
    consent: raw?.consent === true,
  }

  const errors = validateBooking(input, {
    services: bookingServiceOptions,
    designs: nailGallery.map((item) => item.id),
    today: todayInVietnam(),
  })
  if (Object.keys(errors).length > 0) return { status: 'error', message: INVALID, errors }

  const booking = { ...input, phone: normalizePhone(input.phone) }
  // TODO(DEMO-DATA): xác nhận với khách — chưa có kênh nhận thật (email / Zalo / Google Sheet, Q9).
  // Bản demo chỉ validate rồi trả kết quả; KHÔNG gửi `booking` đi đâu cả.
  void booking

  return {
    status: 'success',
    message: `Moli đã ghi nhận yêu cầu đặt lịch của ${input.name}. Để giữ chỗ chắc chắn, bạn nhắn Zalo hoặc gọi cho Moli giúp nhé.`,
  }
}

/** Server Action: nhận đăng ký khóa học (F5). */
export async function submitCourseRegistration(
  raw: CourseRegistrationInput,
): Promise<FormResult<CourseRegistrationInput>> {
  const input: CourseRegistrationInput = {
    name: text(raw?.name) ?? '',
    phone: text(raw?.phone) ?? '',
    course: text(raw?.course),
    note: text(raw?.note),
  }

  const errors = validateCourseRegistration(input, { courses: courseInterestOptions })
  if (Object.keys(errors).length > 0) return { status: 'error', message: INVALID, errors }

  const registration = { ...input, phone: normalizePhone(input.phone) }
  // TODO(DEMO-DATA): xác nhận với khách — chưa có kênh nhận thật (Q9). Bản demo không gửi đi đâu.
  void registration

  return {
    status: 'success',
    message: `Moli đã ghi nhận đăng ký của ${input.name}. Để được tư vấn lịch học và học phí sớm nhất, bạn nhắn Zalo hoặc gọi cho Moli nhé.`,
  }
}
