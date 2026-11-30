import Image from 'next/image'
import Link from 'next/link'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { bookingHref } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { HeaderShell } from './HeaderShell'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

export function Header() {
  return (
    <HeaderShell>
      {/* Lớp kính tách riêng: backdrop-filter trên chính header sẽ làm menu mobile (fixed) bị định vị sai.
          Đang ở hero → lớp kính mờ đi: desktop header trong suốt (hero nằm ngay dưới, chạy cả sau header); mobile hiện nền cream. */}
      <div
        aria-hidden="true"
        className="glass-panel absolute inset-0 -z-10 border-b border-line/80 transition-opacity duration-500 ease-moli group-data-[at-hero=true]/header:opacity-0"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-cream opacity-0 transition-opacity duration-500 ease-moli group-data-[at-hero=true]/header:opacity-100 lg:hidden"
      />
      <div className="container-moli flex h-full items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label={`${siteConfig.name} — về trang chủ`}>
          <Image
            src={siteConfig.logo}
            alt={`Logo ${siteConfig.name}`}
            width={52}
            height={52}
            className="size-11 rounded-full lg:size-13"
            preload
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.375rem] font-semibold tracking-[0.08em] text-brown lg:text-2xl">
              MOLI
            </span>
            <span className="mt-1 whitespace-nowrap text-[0.625rem] font-medium uppercase tracking-[0.2em] text-brown/80 sm:tracking-[0.3em]">
              Nail · Đà Lạt
            </span>
          </span>
        </Link>

        {/* Menu: giữa header khi bình thường; ở hero thì trượt sang phải, thẳng mép phải khung nội dung */}
        <nav
          aria-label="Điều hướng chính"
          className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 transition-[left,translate] duration-700 ease-moli group-data-[at-hero=true]/header:left-[calc(100%-max(2.5rem,calc((100%-92rem)/2+2.5rem)))] group-data-[at-hero=true]/header:-translate-x-full lg:block"
        >
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          {/* Ở hero: ẩn nút (hero đã có CTA "Đặt lịch ngay"); `invisible` để không nhận focus bàn phím khi ẩn */}
          <div className="transition-[opacity,scale,visibility] duration-500 ease-moli group-data-[at-hero=true]/header:invisible group-data-[at-hero=true]/header:scale-90 group-data-[at-hero=true]/header:opacity-0">
            <ButtonLink href={bookingHref} className="min-h-11! px-5 lg:px-6">
              Đặt lịch
            </ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </div>
    </HeaderShell>
  )
}
