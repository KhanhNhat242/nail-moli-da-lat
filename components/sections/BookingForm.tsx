'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'
import { Button, Checkbox, DatePicker, Form, Input, Select, TimePicker, type DatePickerProps } from 'antd'
import { CloseIcon } from '@/components/ui/Icons'
import { FormErrorMessage, FormResultPanel } from '@/components/ui/FormResultPanel'
import { findGalleryItem } from '@/data/nail-gallery'
import { bookingServiceOptions } from '@/data/nail-prices'
import { toRule } from '@/lib/antd-rules'
import { galleryHref } from '@/lib/navigation'
import { submitBooking } from '@/lib/form-actions'
import {
  NOTE_MAX,
  formatPhoneInput,
  todayInVietnam,
  validateConsent,
  validateName,
  validateNote,
  validatePhone,
  type BookingInput,
  type FormResult,
} from '@/lib/form-validation'

// Kiểu ngày của antd (dayjs) — lấy qua antd để không phải thêm dependency dayjs
type Dayjs = Parameters<NonNullable<DatePickerProps['disabledDate']>>[0]

type Values = {
  name: string
  phone: string
  service?: string
  date?: Dayjs
  time?: Dayjs
  note?: string
  consent?: boolean
}

const FIELDS = ['name', 'phone', 'service', 'date', 'time', 'note', 'consent'] as const

/** Form đặt lịch (F3) — validate ở client (rules) và server (Server Action submitBooking) */
export function BookingForm() {
  const [form] = Form.useForm<Values>()
  const searchParams = useSearchParams()
  // Mẫu được chọn lấy trực tiếp từ URL (?mau=…): trên trang một trang, bấm "Đặt lịch mẫu này"
  // chỉ đổi query chứ không tạo lại form, nên không thể chỉ đọc một lần lúc khởi tạo.
  const mau = searchParams.get('mau')
  const [dismissed, setDismissed] = useState<string | null>(null)
  const design = mau && mau !== dismissed ? findGalleryItem(mau) : undefined
  const clearDesign = () => setDismissed(mau)
  const [result, setResult] = useState<FormResult<BookingInput> | null>(null)
  const [pending, startTransition] = useTransition()

  const onFinish = (values: Values) => {
    setResult(null)
    startTransition(async () => {
      try {
        const res = await submitBooking({
          name: values.name,
          phone: values.phone,
          service: values.service,
          design: design?.id,
          date: values.date?.format('YYYY-MM-DD'),
          time: values.time?.format('HH:mm'),
          note: values.note,
          consent: values.consent === true,
        })
        setResult(res)
        if (res.status === 'error' && res.errors) {
          form.setFields(
            FIELDS.filter((name) => res.errors?.[name]).map((name) => ({ name, errors: [res.errors![name]!] })),
          )
        }
      } catch {
        setResult({
          status: 'error',
          message: 'Chưa gửi được yêu cầu, bạn thử lại hoặc nhắn Zalo / gọi cho Moli giúp nhé.',
        })
      }
    })
  }

  if (result?.status === 'success') {
    return (
      <FormResultPanel
        title="Cảm ơn bạn!"
        message={result.message}
        resetLabel="Đặt thêm một lịch khác"
        onReset={() => {
          form.resetFields()
          clearDesign()
          setResult(null)
        }}
      />
    )
  }

  const disabledDate: DatePickerProps['disabledDate'] = (current) =>
    current.format('YYYY-MM-DD') < todayInVietnam()

  return (
    <Form<Values>
      form={form}
      layout="vertical"
      size="large"
      onFinish={onFinish}
      disabled={pending}
      // Kiểm tra khi rời ô — không báo lỗi giữa chừng lúc khách đang gõ (bấm gửi vẫn kiểm tra toàn bộ)
      validateTrigger="onBlur"
      scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
      noValidate
    >
      {result?.status === 'error' && <FormErrorMessage message={result.message} />}

      {design && (
        <div className="lightbox-fade mb-6 flex items-center gap-4 rounded-2xl border border-brown/20 bg-beige/60 p-3 shadow-softer">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
            <Image src={design.src} alt={design.alt} fill sizes="64px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-brown/80">Mẫu bạn chọn</p>
            <p className="mt-0.5 font-serif text-xl leading-tight text-brown">{design.title}</p>
            <Link
              href={galleryHref}
              className="-my-1.5 inline-flex min-h-11 items-center text-[0.8125rem] text-brown underline decoration-tan underline-offset-4 hover:decoration-brown"
            >
              Đổi mẫu khác
            </Link>
          </div>
          <button
            type="button"
            onClick={clearDesign}
            aria-label={`Bỏ chọn mẫu ${design.title}`}
            className="press flex size-11 shrink-0 items-center justify-center rounded-full text-brown hover:bg-cream"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
      )}

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item<Values> label="Họ tên" name="name" required rules={[toRule(validateName)]}>
          <Input autoComplete="name" placeholder="Nguyễn Thu Hà" maxLength={60} />
        </Form.Item>
        {/* Micro-interaction: tự định dạng 3-3-4 khi gõ, hiện dấu ✓ khi hợp lệ */}
        <Form.Item<Values>
          label="Số điện thoại / Zalo"
          name="phone"
          required
          hasFeedback
          normalize={formatPhoneInput}
          rules={[toRule(validatePhone)]}
        >
          <Input type="tel" inputMode="numeric" autoComplete="tel" placeholder="09x xxx xxxx" />
        </Form.Item>
      </div>

      <Form.Item<Values> label="Dịch vụ" name="service">
        <Select
          placeholder="Chọn dịch vụ bạn muốn làm"
          allowClear
          options={bookingServiceOptions.map((value) => ({ value, label: value }))}
        />
      </Form.Item>

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item<Values> label="Ngày hẹn" name="date">
          <DatePicker
            className="w-full"
            format="DD/MM/YYYY"
            placeholder="Chọn ngày"
            disabledDate={disabledDate}
            inputReadOnly
          />
        </Form.Item>
        {/* TODO(DEMO-DATA): xác nhận với khách — chưa có khung giờ mở cửa thật (Q8), tạm không giới hạn giờ */}
        <Form.Item<Values> label="Giờ hẹn" name="time">
          <TimePicker
            className="w-full"
            format="HH:mm"
            minuteStep={15}
            placeholder="Chọn giờ"
            needConfirm={false}
            inputReadOnly
          />
        </Form.Item>
      </div>

      <Form.Item<Values> label="Ghi chú" name="note" rules={[toRule(validateNote)]}>
        <Input.TextArea
          rows={4}
          maxLength={NOTE_MAX}
          showCount
          placeholder="Mẫu móng, màu sắc bạn thích hoặc số người đi cùng…"
        />
      </Form.Item>

      {/* Bắt buộc tick mới gửi được — kiểm tra cả client (rule) và server (validateConsent) */}
      <Form.Item<Values>
        name="consent"
        valuePropName="checked"
        validateTrigger="onChange"
        rules={[toRule(validateConsent)]}
      >
        <Checkbox className="text-[0.875rem] leading-relaxed text-espresso/80">
          Tôi đồng ý cung cấp thông tin để Moli liên hệ xác nhận lịch. Moli cam kết bảo mật thông tin bạn cung cấp
          và chỉ sử dụng đúng mục đích, theo quy định của pháp luật.
        </Checkbox>
      </Form.Item>

      <Button type="primary" htmlType="submit" shape="round" block loading={pending} className="mt-2">
        {pending ? 'Đang gửi…' : 'Gửi yêu cầu đặt lịch'}
      </Button>
    </Form>
  )
}
