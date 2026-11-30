import { CheckIcon } from '@/components/ui/Icons'
import { ContactFallback } from '@/components/ui/ContactFallback'
import { noWidow } from '@/lib/typography'

type FormResultPanelProps = {
  title: string
  message: string
  onReset: () => void
  resetLabel: string
}

/** Màn hình sau khi gửi form thành công — luôn kèm nút Gọi / Zalo */
export function FormResultPanel({ title, message, onReset, resetLabel }: FormResultPanelProps) {
  return (
    <div role="status" aria-live="polite" className="lightbox-fade flex flex-col items-center py-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brown text-cream">
        <CheckIcon className="size-7" />
      </span>
      <h3 className="mt-5 font-serif text-[1.875rem] font-medium leading-tight text-brown">{title}</h3>
      <p className="mt-3 max-w-[460px] text-[0.9375rem] leading-relaxed text-espresso/85">{noWidow(message)}</p>
      <ContactFallback className="mt-7 w-full max-w-[460px]" />
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-brown underline decoration-tan underline-offset-4 hover:text-espresso"
      >
        {resetLabel}
      </button>
    </div>
  )
}

/** Thông báo lỗi chung của form (màu error duy nhất trong bảng màu) */
export function FormErrorMessage({ message }: { message: string }) {
  return (
    <p role="alert" className="mb-5 rounded-xl border border-error/30 bg-error/5 px-4 py-3 text-[0.9375rem] text-error">
      {message}
    </p>
  )
}

/** Khung chờ cùng kích thước khi antd đang tải (fallback của AntdIsland) */
export function FormSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-hidden="true" className="space-y-5">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i}>
          <div className="mb-2 h-4 w-28 rounded bg-beige" />
          <div className="h-12 rounded-xl border border-line bg-cream" />
        </div>
      ))}
      <div className="h-12 rounded-full bg-beige" />
    </div>
  )
}
