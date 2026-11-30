'use client'

import { useState, useTransition } from 'react'
import { Button, Form, Input, Select } from 'antd'
import { FormErrorMessage, FormResultPanel } from '@/components/ui/FormResultPanel'
import { courseInterestOptions } from '@/data/courses'
import { toRule } from '@/lib/antd-rules'
import { submitCourseRegistration } from '@/lib/form-actions'
import {
  NOTE_MAX,
  formatPhoneInput,
  validateName,
  validateNote,
  validatePhone,
  type CourseRegistrationInput,
  type FormResult,
} from '@/lib/form-validation'

type Values = CourseRegistrationInput

const FIELDS = ['name', 'phone', 'course', 'note'] as const

/** Form đăng ký học (F5) — cùng quy tắc validate / thông báo với form đặt lịch */
export function CourseRegisterForm() {
  const [form] = Form.useForm<Values>()
  const [result, setResult] = useState<FormResult<Values> | null>(null)
  const [pending, startTransition] = useTransition()

  const onFinish = (values: Values) => {
    setResult(null)
    startTransition(async () => {
      try {
        const res = await submitCourseRegistration(values)
        setResult(res)
        if (res.status === 'error' && res.errors) {
          form.setFields(
            FIELDS.filter((name) => res.errors?.[name]).map((name) => ({ name, errors: [res.errors![name]!] })),
          )
        }
      } catch {
        setResult({
          status: 'error',
          message: 'Chưa gửi được đăng ký, bạn thử lại hoặc nhắn Zalo / gọi cho Moli giúp nhé.',
        })
      }
    })
  }

  if (result?.status === 'success') {
    return (
      <FormResultPanel
        title="Đăng ký thành công!"
        message={result.message}
        resetLabel="Đăng ký cho người khác"
        onReset={() => {
          form.resetFields()
          setResult(null)
        }}
      />
    )
  }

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

      <Form.Item<Values> label="Khóa học quan tâm" name="course">
        <Select
          placeholder="Chọn khóa học"
          allowClear
          options={courseInterestOptions.map((value) => ({ value, label: value }))}
        />
      </Form.Item>

      <Form.Item<Values> label="Ghi chú" name="note" rules={[toRule(validateNote)]}>
        <Input.TextArea
          rows={4}
          maxLength={NOTE_MAX}
          showCount
          placeholder="Bạn đã từng học nail chưa, muốn học vào buổi nào…"
        />
      </Form.Item>

      <Button type="primary" htmlType="submit" shape="round" block loading={pending} className="mt-2">
        {pending ? 'Đang gửi…' : 'Gửi đăng ký học'}
      </Button>
      <p className="mt-3 text-center text-[0.8125rem] text-espresso/70">
        Ô có dấu * là bắt buộc. Moli chỉ dùng số điện thoại để tư vấn khóa học cho bạn.
      </p>
    </Form>
  )
}
