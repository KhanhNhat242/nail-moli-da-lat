import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FlowerLineArt } from '@/components/ui/FlowerLineArt'
import { priceGroups, type PriceItem } from '@/data/nail-prices'
import { formatPrice } from '@/lib/format'
import { bookingHref } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

function PriceValue({ item }: { item: PriceItem }) {
  if (item.price === null) return <span className="whitespace-nowrap text-brown">Liên hệ</span>
  return (
    <span className="whitespace-nowrap text-brown">
      {item.from && <span className="mr-1 text-[0.8125rem] text-espresso/80">từ</span>}
      <span className="font-medium tabular-nums">{formatPrice(item.price)}</span>
      {item.unit && <span className="ml-1 text-[0.8125rem] text-espresso/80">{item.unit}</span>}
    </span>
  )
}

/** Dòng chữ chạy vòng tròn cạnh tiêu đề (kiểu "NAIL ESSENCE" trên menu tham chiếu) — thuần trang trí */
function CircleText({ text }: { text: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" className="size-24 text-brown/80 sm:size-28 lg:size-32">
      <defs>
        <path id="gia-vong-chu" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
      </defs>
      <text className="fill-current font-sans text-[9px] font-medium uppercase">
        {/* textLength = chu vi (2π·44) → chữ trải đều kín vòng */}
        <textPath href="#gia-vong-chu" textLength={276} lengthAdjust="spacing">{`${text} ✦ ${text} ✦ `}</textPath>
      </text>
    </svg>
  )
}

/**
 * Section 4 — Bảng giá nail (F1), bố cục theo ảnh tham chiếu "price list" (REQUIREMENTS 8.1 #4):
 * tiêu đề lớn căn giữa kèm vòng chữ trang trí; mỗi nhóm giá là một hàng gồm ảnh móng tròn + khối
 * tiêu đề kẻ hai đường mảnh trên/dưới và danh sách tên — giá; ảnh đổi bên trái/phải xen kẽ theo hàng.
 */
export function PriceSection() {
  return (
    <section id="bang-gia" aria-labelledby="bang-gia-title" className="relative isolate overflow-hidden bg-beige py-16 lg:py-26">
      {/* Hoa nét mảnh hai góc — thuần trang trí */}
      <FlowerLineArt className="pointer-events-none absolute -left-8 -top-4 -z-10 hidden h-72 -scale-x-100 rotate-[200deg] text-tan/70 lg:block" />
      <FlowerLineArt className="pointer-events-none absolute -right-4 bottom-0 -z-10 hidden h-72 text-tan/70 lg:block" />

      <div className="container-moli">
        {/* ——— Tiêu đề + vòng chữ ——— */}
        <header className="mx-auto mb-12 flex max-w-[760px] flex-col items-center text-center lg:mb-16">
          <div className="flex items-center gap-3 sm:gap-5">
            <h2
              id="bang-gia-title"
              className="font-serif text-[2.75rem] font-medium uppercase leading-none tracking-[0.04em] text-brown sm:text-[3.75rem] lg:text-[4.75rem]"
            >
              Bảng giá
            </h2>
            <CircleText text={siteConfig.name} />
          </div>
          {/* TODO(DEMO-DATA): xác nhận với khách — đang là giá mẫu (Q1) */}
          <p className="mt-4 max-w-[560px] text-[0.9375rem] leading-relaxed text-espresso/85">
            <strong className="font-medium text-brown">Giá tham khảo.</strong>{' '}
            {noWidow('Nhắn Zalo kèm ảnh mẫu để Moli báo giá chính xác cho bộ móng của bạn.')}
          </p>
        </header>

        {/* ——— Các nhóm giá: lưới 2 cột (mỗi cột một nhóm), ảnh tròn đặt đối xứng ra mép ngoài;
            nhóm lẻ cuối cùng nằm giữa hàng ——— */}
        <div className="grid gap-14 md:grid-cols-2 md:gap-x-10 lg:gap-x-16 lg:gap-y-20">
          {priceGroups.map((group, i) => {
            const flip = i % 2 === 1
            const lastAlone = i === priceGroups.length - 1 && priceGroups.length % 2 === 1
            return (
              <article
                key={group.id}
                aria-labelledby={`gia-${group.id}`}
                className={`flex flex-col gap-5 lg:items-start lg:gap-8 ${flip ? 'lg:flex-row-reverse' : 'lg:flex-row'} ${
                  lastAlone ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-1.25rem)] lg:w-[calc(50%-2rem)]' : ''
                }`}
              >
                {/* Ảnh móng tròn */}
                <div
                  className={`relative size-32 shrink-0 overflow-hidden rounded-full shadow-soft ring-1 ring-tan/70 ring-offset-4 ring-offset-beige sm:size-36 lg:size-40 ${
                    flip ? 'self-end lg:self-auto' : 'self-start lg:self-auto'
                  }`}
                >
                  <Image src={group.image.src} alt={group.image.alt} fill sizes="160px" className="object-cover" />
                </div>

                {/* Tiêu đề kẻ đường trên/dưới + danh sách */}
                <div className="min-w-0 flex-1">
                  <h3
                    id={`gia-${group.id}`}
                    className="border-y border-tan py-2 font-serif text-[1.75rem] font-medium uppercase leading-tight tracking-[0.08em] text-brown sm:text-[2rem]"
                  >
                    {group.title}
                  </h3>
                  <p className="mt-3 text-[0.875rem] leading-relaxed text-espresso/80">{noWidow(group.description)}</p>

                  <ul className="mt-3">
                    {group.items.map((item) => (
                      <li key={item.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-2 text-[0.9375rem] sm:text-base">
                        <span className="min-w-0 text-espresso">
                          {item.name}
                          {item.note && <span className="mt-0.5 block text-[0.8125rem] text-espresso/80">{item.note}</span>}
                        </span>
                        <PriceValue item={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>

        {/* ——— Hành động ——— */}
        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row lg:mt-20">
          <ButtonLink href={bookingHref}>Đặt lịch ngay</ButtonLink>
          <ButtonLink href={siteConfig.zalo} external variant="outline">
            Nhắn Zalo báo giá
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
