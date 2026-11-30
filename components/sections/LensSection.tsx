import Image from 'next/image'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { lenses } from '@/data/lenses'
import { formatPrice } from '@/lib/format'
import { siteConfig } from '@/lib/site-config'

/**
 * Section 6 — Lens Hàn Quốc (F4), lưới sản phẩm theo ảnh tham chiếu: 4 cột bằng nhau trên desktop.
 * Mỗi thẻ: ảnh vuông, nhãn tông màu (trái trên), tên trái — giá phải, nút "Hỏi mua qua Zalo" ở cuối thẻ.
 * Không giỏ hàng / yêu thích / "Mua ngay" (ngoài phạm vi), không lời khuyên y tế.
 */
export function LensSection() {
  return (
    <section id="lens" aria-labelledby="lens-title" className="bg-beige py-16 lg:py-26">
      <div className="container-moli">
        <SectionHeading
          id="lens-title"
          title="Lens Hàn Quốc tại Moli"
          lead="Các tông lens phong cách Hàn, từ xám tự nhiên đến xanh dương, xanh lá. Nhắn Zalo để Moli báo mẫu đang có sẵn và giá."
        />

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {lenses.map((lens) => (
            <li key={lens.id} className="group flex flex-col rounded-2xl bg-cream p-2.5 shadow-softer transition-shadow duration-300 hover:shadow-soft sm:p-3">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-beige">
                <Image
                  src={lens.image.src}
                  alt={lens.image.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                  className="object-cover transition-transform duration-700 ease-moli group-hover:scale-[1.05]"
                />
                {/* Nhãn tông màu (thay cho "Best Seller/New" — không có số liệu bán hàng nên không khẳng định) */}
                <span
                  title={lens.tone}
                  className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-cream/90 px-2.5 py-1 text-[0.75rem] font-medium leading-none text-brown sm:left-3 sm:top-3"
                >
                  {lens.tone}
                </span>
              </div>
              {/* Điện thoại: tên và giá xếp dọc (cột hẹp); từ sm: tên trái — giá phải như ảnh tham chiếu */}
              <div className="mt-3 flex flex-1 flex-col gap-0.5 px-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                <h3 className="min-w-0 text-[0.875rem] leading-snug text-espresso sm:text-[0.9375rem]">{lens.name}</h3>
                <p className="shrink-0 text-[0.875rem] font-medium tabular-nums text-brown sm:text-[0.9375rem]">
                  {formatPrice(lens.price)}
                </p>
              </div>
              {/* Hành động duy nhất: hỏi mua qua Zalo (F4) — mỗi thẻ một nút */}
              <ButtonLink
                href={siteConfig.zalo}
                external
                variant="outline"
                ariaLabel={`Hỏi mua ${lens.name} qua Zalo`}
                className="mt-3 min-h-11! w-full px-2! text-[0.8125rem]! sm:text-[0.875rem]!"
              >
                Hỏi mua qua Zalo
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
