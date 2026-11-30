import type { CSSProperties } from 'react'
import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FlowerLineArt } from '@/components/ui/FlowerLineArt'
import { PointerFollow } from '@/components/ui/PointerFollow'
import { WarpText } from '@/components/ui/WarpText'
import { bookingHref, galleryHref } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

const delay = (ms: number) => ({ '--hero-delay': `${ms}ms` }) as CSSProperties

/** Chữ băng rôn dọc — tên doanh nghiệp trên phiếu (REQUIREMENTS mục 2) */
const HERO_MARQUEE = siteConfig.legalName

/**
 * Section 1 — Hero theo ảnh tham chiếu (REQUIREMENTS 7.3):
 * nền chia đôi cream | tan, ảnh móng khung viên thuốc nằm giữa đường chia (ảnh bên trong đi theo con trỏ chuột),
 * băng rôn chữ dọc "NAIL MOLI ĐÀ LẠT" chạy lặp làm nền mờ, tiêu đề + nút bên trái, "Nails & More" + mô tả bên phải, hoa nét mảnh góc phải.
 *
 * Desktop: lưới 3 cột [1fr | ảnh | 1fr], nền chia đôi đúng 50% nên ảnh luôn nằm trên đường chia.
 * Mobile: xếp dọc — chữ (cream) → ảnh trên nền chia ngang cream/tan → khối tan.
 * Trên nền tan chỉ dùng chữ espresso đặc (5.47:1), không đặt nút.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-cream lg:-mt-(--header-h) lg:bg-[linear-gradient(to_right,var(--color-cream)_50%,var(--color-tan)_50%)] lg:pt-(--header-h)"
    >
      {/* Băng rôn chữ dọc "NAIL MOLI ĐÀ LẠT" — cao hết màn hình (desktop: hero nằm dưới header trong suốt), chạy lặp từ trên xuống (thuần trang trí).
          2 bản giống hệt xếp chồng, dịch -50% → 0 nên vòng lặp liền mạch. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[calc(50%+min(9rem,11vw))] -z-10 hidden overflow-hidden select-none lg:block"
      >
        <div className="hero-marquee flex flex-col">
          {[0, 1].map((copy) => (
            <p
              key={copy}
              className="rotate-180 whitespace-nowrap py-[0.25em] font-serif text-[clamp(10rem,16vw,16rem)] leading-none tracking-[0.04em] text-tan/30 [writing-mode:vertical-rl]"
            >
              {HERO_MARQUEE} · {HERO_MARQUEE} ·{' '}
            </p>
          ))}
        </div>
      </div>
      {/* Hoa nét mảnh — góc phải dưới, trên nền tan */}
      <FlowerLineArt className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden h-[34%] max-h-[300px] text-espresso/60 lg:block" />

      <div className="lg:container-moli lg:grid lg:min-h-[min(calc(100svh-var(--header-h)),760px)] lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* ——— Trái: tiêu đề + nút ——— */}
        {/* Tablet (md → trước lg): căn giữa theo chiều ngang; desktop trở lại căn trái */}
        <div className="px-4 pt-8 pb-10 sm:px-6 sm:pt-12 md:text-center lg:px-0 lg:py-16 lg:pr-12 lg:text-left xl:pr-16">
          <h1
            id="hero-title"
            className="hero-rise mt-4 max-w-[520px] md:mx-auto lg:mx-0 font-serif text-[2.5rem] font-medium leading-[1.06] text-brown sm:text-[3.25rem] lg:text-[clamp(2.75rem,3.7vw,4.25rem)]"
            style={delay(120)}
          >
            <WarpText text={noWidow('Móng kiểu Hàn nhẹ nhàng, tinh tế giữa lòng Đà Lạt')} />
          </h1>
          <div className="hero-rise mt-7 flex gap-3 md:justify-center lg:mt-10 lg:justify-start" style={delay(260)}>
            <ButtonLink href={bookingHref} className="flex-1 px-4 sm:flex-none sm:px-8">
              Đặt lịch ngay
            </ButtonLink>
            <ButtonLink href={galleryHref} variant="outline" className="flex-1 px-4 sm:flex-none sm:px-7">
              Xem bộ sưu tập
            </ButtonLink>
          </div>
        </div>

        {/* ——— Giữa: khung viên thuốc đứng yên, chỉ ảnh bên trong đi theo con trỏ ——— */}
        <div className="flex justify-center bg-[linear-gradient(to_bottom,var(--color-cream)_50%,var(--color-tan)_50%)] lg:bg-none">
          <PointerFollow className="w-[64%] max-w-[300px] lg:w-auto lg:max-w-none">
            <div
              className="hero-rise relative aspect-[3/5] w-full overflow-hidden rounded-full bg-beige shadow-soft lg:h-[min(640px,calc(100svh-var(--header-h)-6rem))] lg:min-h-[440px] lg:w-auto"
              style={delay(200)}
            >
              <div className="follow-photo absolute inset-0">
                <Image
                  src="/images/nail/mat-meo-anh-bac-cham-bi-01.jpg"
                  alt="Bộ móng nude phối mắt mèo ánh bạc, điểm chấm bi tinh tế do Moli thực hiện"
                  fill
                  preload
                  sizes="(min-width: 1024px) 380px, 64vw"
                  className="hero-settle object-cover object-[50%_45%]"
                />
              </div>
            </div>
          </PointerFollow>
        </div>

        {/* ——— Phải (nền tan): thương hiệu + mô tả — chỉ chữ espresso đặc ——— */}
        <div className="bg-tan px-4 pt-10 pb-16 sm:px-6 md:text-center lg:bg-transparent lg:px-0 lg:py-16 lg:pl-12 lg:text-left xl:pl-16">
          <p
            className="hero-rise font-serif text-[2.25rem] font-medium uppercase leading-none tracking-[0.06em] text-espresso sm:text-[2.75rem] lg:text-[clamp(2.5rem,3.4vw,3.75rem)]"
            style={delay(320)}
          >
            <WarpText text={siteConfig.slogan} pointerInfluence={0.4} />
          </p>
          <p className="hero-rise mt-5 max-w-[360px] md:mx-auto lg:mx-0 text-[1rem] leading-relaxed text-espresso lg:mt-6" style={delay(420)}>
            {noWidow(
              'Moli chăm chút từng bộ móng nude, ánh nhũ, tráng gương theo phong cách Hàn Quốc — nhẹ nhàng, sang trọng cho cả ngày thường lẫn khi đi chơi.',
            )}
          </p>
          <p
            className="hero-rise mt-6 max-w-[320px] md:mx-auto lg:mx-0 border-t border-espresso/30 pt-4 text-[0.875rem] text-espresso"
            style={delay(520)}
          >
            Làm nail · Lens Hàn Quốc · Đào tạo học viên
          </p>
        </div>
      </div>
    </section>
  )
}
