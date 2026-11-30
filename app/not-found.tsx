import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { bookingHref, homeHref } from '@/lib/navigation'

export const metadata: Metadata = {
  title: 'Không tìm thấy trang',
}

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="bg-cream py-24 lg:py-32">
      <div className="container-moli flex flex-col items-center text-center">
        <p className="font-serif text-[5rem] leading-none text-brown/80 lg:text-[7rem]">404</p>
        <h1
          id="not-found-title"
          className="mt-4 font-serif text-[2.25rem] font-medium leading-tight text-brown lg:text-[3rem]"
        >
          Không tìm thấy trang
        </h1>
        <p className="mt-4 max-w-[480px] text-base leading-relaxed text-espresso/80">
          Trang bạn tìm có thể đã được đổi địa chỉ. Mời bạn quay về trang chủ hoặc đặt lịch cùng Moli nhé.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={homeHref}>Về trang chủ</ButtonLink>
          <ButtonLink href={bookingHref} variant="outline">
            Đặt lịch
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
