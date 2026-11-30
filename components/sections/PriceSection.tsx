import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FlowerLineArt } from '@/components/ui/FlowerLineArt'
import type { CSSProperties } from 'react'
import { priceGroups, type PriceGroup, type PriceItem } from '@/data/nail-prices'
import { formatPrice } from '@/lib/format'
import { bookingHref } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

/** Giá bên phải dòng; chữ "từ" / đơn vị nằm nhỏ phía dưới (kiểu "ONWARDS" trên bảng giá tham chiếu) */
function PriceValue({ item }: { item: PriceItem }) {
  if (item.price === null) return <span className="whitespace-nowrap text-right font-medium text-brown">Liên hệ</span>
  const sub = [item.from && 'từ', item.unit].filter(Boolean).join(' ')
  return (
    <span className="flex flex-col items-end whitespace-nowrap text-right leading-tight">
      <span className="font-serif text-[1.375rem] font-semibold tabular-nums text-brown">{formatPrice(item.price)}</span>
      {sub && <span className="text-[0.6875rem] uppercase tracking-[0.08em] text-espresso/75">{sub}</span>}
    </span>
  )
}

/**
 * Chia nhóm giá vào 2 cột (desktop). Cột trái kết thúc bằng khối hành động, cột phải kết thúc bằng
 * "Đính đá & charm" — hai thẻ cuối được giãn để đáy 2 cột bằng nhau. Nhóm mới thêm vào data sẽ vào cột phải.
 */
const LEFT_IDS = ['son-gel', 've-nghe-thuat']
const RIGHT_LAST_ID = 'dinh-da'
const leftColumn = priceGroups.filter((g) => LEFT_IDS.includes(g.id))
const rightColumn = [
  ...priceGroups.filter((g) => !LEFT_IDS.includes(g.id) && g.id !== RIGHT_LAST_ID),
  ...priceGroups.filter((g) => g.id === RIGHT_LAST_ID),
]

/** Đường kẻ mảnh hai bên một dấu ✦ dưới tiêu đề — thuần trang trí */
function TitleDivider() {
  return (
    <span aria-hidden="true" className="mt-4 flex items-center gap-3 text-tan">
      <span className="h-px w-16 bg-tan sm:w-24" />
      <span className="text-sm">✦</span>
      <span className="h-px w-16 bg-tan sm:w-24" />
    </span>
  )
}

/**
 * Section 4 — Bảng giá nail (F1), bố cục theo ảnh tham chiếu "price list" (REQUIREMENTS 8.1 #4):
 * tiêu đề lớn căn giữa; mỗi nhóm giá là một thẻ viền bo góc với nhãn tiêu đề dạng viên thuốc
 * (ảnh móng tròn bên trái), danh sách tên — giá; các thẻ xếp 2 cột kiểu masonry, khối hành động
 * nổi bật nằm cuối cột như ô "shipping" của ảnh tham chiếu.
 */
export function PriceSection() {
  return (
    <section id="bang-gia" aria-labelledby="bang-gia-title" className="relative isolate overflow-hidden bg-beige py-16 lg:py-26">
      {/* Hoa nét mảnh hai góc — thuần trang trí */}
      <FlowerLineArt className="pointer-events-none absolute -left-8 -top-4 -z-10 hidden h-72 -scale-x-100 rotate-[200deg] text-tan/70 lg:block" />
      <FlowerLineArt className="pointer-events-none absolute -right-4 bottom-0 -z-10 hidden h-72 text-tan/70 lg:block" />

      <div className="container-moli">
        {/* ——— Tiêu đề căn giữa ——— */}
        <header className="mx-auto mb-10 flex max-w-[760px] flex-col items-center text-center lg:mb-14">
          <h2
            id="bang-gia-title"
            className="font-serif text-[3rem] font-medium uppercase leading-none tracking-[0.04em] text-brown sm:text-[4rem] lg:text-[5rem]"
          >
            Bảng giá
          </h2>
          <TitleDivider />
          {/* TODO(DEMO-DATA): xác nhận với khách — đang là giá mẫu (Q1) */}
          <p className="mt-4 max-w-[560px] text-[0.9375rem] leading-relaxed text-espresso/85">
            <strong className="font-medium text-brown">Giá tham khảo.</strong>{' '}
            {noWidow('Nhắn Zalo kèm ảnh mẫu để Moli báo giá chính xác cho bộ móng của bạn.')}
          </p>
        </header>

        {/* ——— Các thẻ nhóm giá: 2 cột tường minh (md+), thẻ cuối mỗi cột giãn ra để đáy 2 cột thẳng hàng.
            Điện thoại: cột dùng `display: contents` để mọi thẻ thành một danh sách, sắp theo thứ tự dữ liệu
            (biến --o), khối hành động luôn nằm cuối ——— */}
        <div className="mx-auto flex max-w-[1040px] flex-col gap-6 md:grid md:grid-cols-2 lg:gap-8">
          <div className="contents md:flex md:flex-col md:gap-6 lg:gap-8">
            {leftColumn.map((group) => (
              <PriceCard key={group.id} group={group} />
            ))}
            <BookingCard />
          </div>
          <div className="contents md:flex md:flex-col md:gap-6 lg:gap-8">
            {rightColumn.map((group, i) => (
              <PriceCard key={group.id} group={group} grow={i === rightColumn.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Thẻ một nhóm giá */
function PriceCard({ group, grow = false }: { group: PriceGroup; grow?: boolean }) {
  return (
    <article
      aria-labelledby={`gia-${group.id}`}
      style={{ '--o': priceGroups.indexOf(group) } as CSSProperties}
      className={`order-(--o) rounded-2xl border border-tan/60 bg-cream/70 p-5 shadow-softer sm:p-6 md:order-none ${grow ? 'md:flex-1' : ''}`}
    >
      {/* Nhãn tiêu đề: ảnh tròn chồng lên viên thuốc nâu */}
      <div className="flex items-center">
        <div className="relative z-10 size-16 shrink-0 overflow-hidden rounded-full bg-cream ring-1 ring-tan ring-offset-2 ring-offset-cream sm:size-[4.5rem]">
          <Image src={group.image.src} alt={group.image.alt} fill sizes="72px" className="object-cover" />
        </div>
        <h3
          id={`gia-${group.id}`}
          className="-ml-5 flex min-h-11 flex-1 items-center rounded-r-full bg-brown py-2 pl-8 pr-5 font-serif text-[1.25rem] font-medium uppercase leading-tight tracking-[0.1em] text-cream sm:text-[1.375rem]"
        >
          {group.title}
        </h3>
      </div>

      <p className="mt-4 text-[0.875rem] leading-relaxed text-espresso/80">{noWidow(group.description)}</p>

      <ul className="mt-2 divide-y divide-dashed divide-tan/50">
        {group.items.map((item) => (
          <li key={item.name} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 py-3 text-[0.9375rem] sm:text-base">
            <span aria-hidden="true" className="text-[0.625rem] text-tan">
              ✦
            </span>
            <span className="min-w-0 text-espresso">
              {item.name}
              {item.note && <span className="mt-0.5 block text-[0.8125rem] text-espresso/80">{item.note}</span>}
            </span>
            <PriceValue item={item} />
          </li>
        ))}
      </ul>
    </article>
  )
}

/** Khối hành động nổi bật (vị trí ô "shipping" của ảnh tham chiếu) — cuối cột trái, giãn cho đáy thẳng hàng cột phải */
function BookingCard() {
  return (
    <div className="order-last flex flex-col justify-center rounded-2xl border border-tan/60 bg-cream p-5 text-center shadow-softer sm:p-6 md:order-none md:flex-1">
      <p className="font-serif text-[1.5rem] font-medium leading-snug text-brown">{noWidow('Bạn đã có mẫu ưng ý?')}</p>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-espresso/80">
        {noWidow('Đặt lịch trước để Moli chuẩn bị chu đáo cho bạn.')}
      </p>
      <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row md:flex-col lg:flex-row">
        <ButtonLink href={bookingHref}>Đặt lịch ngay</ButtonLink>
        <ButtonLink href={siteConfig.zalo} external variant="outline">
          Nhắn Zalo báo giá
        </ButtonLink>
            </div>
          </div>
  )
}
