import Image from 'next/image'
import { FlowerLineArt } from '@/components/ui/FlowerLineArt'
import { aboutIntro, aboutTagline, usps } from '@/data/home'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

/** Ảnh khung polaroid nghiêng (cột phải) — ảnh móng tông nude cùng tinh thần poster */
const polaroid = {
  src: '/images/nail/french-nude-hoa-nho-01.jpg',
  alt: 'Bộ móng nude đầu French trắng mảnh, điểm hoa nhỏ',
}

/**
 * Section 2 — Giới thiệu & 4 USP, bố cục kiểu poster theo ảnh tham chiếu (REQUIREMENTS 7.3, 8.1 #2).
 * Trái: tagline, "MOLI nail" cỡ lớn, dải motto, giới thiệu, dải "Điểm khác biệt" + 4 USP có icon.
 * Phải: ảnh lớn khung bo hữu cơ, 1 ảnh polaroid nghiêng, huy hiệu "Nails & More".
 * Hoa nét mảnh ở khoảng trống giữa section; hoa & polaroid "nổi bồng bềnh" (.float-water).
 * Chỉ dùng USP trong phiếu, không số liệu giả.
 */
export function AboutSection() {
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="gioi-thieu-title"
      className="relative isolate overflow-hidden bg-beige py-16 lg:py-24"
    >
      <div className="container-moli relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Hoa nét mảnh — thuần trang trí, đặt ở khoảng trống giữa phía trên section, nổi bồng bềnh */}
        <div aria-hidden="true" className="float-water-slow pointer-events-none absolute top-0 left-[38%] hidden h-[220px] lg:block xl:h-[260px]">
          <FlowerLineArt className="h-full text-brown/40" />
        </div>
        {/* ——— Trái: chữ ——— */}
        {/* Tablet (md → trước lg): khối chữ căn giữa theo chiều ngang; desktop trở lại căn trái */}
        <div className="md:text-center lg:col-span-6 lg:text-left xl:col-span-6">
          <p className="font-serif text-[1.375rem] italic text-brown lg:text-[1.625rem]">{aboutTagline}</p>

          <h2 id="gioi-thieu-title" className="mt-2 font-serif text-brown">
            <span className="block text-[5.5rem] font-medium leading-[0.85] tracking-[0.02em] sm:text-[7.5rem] lg:text-[clamp(7rem,10vw,10rem)]">
              MOLI
            </span>
            <span className="-mt-1 block pl-[30%] md:pl-0 lg:pl-[30%] text-[3.5rem] italic leading-none sm:text-[4.5rem] lg:text-[clamp(4rem,5.6vw,5.75rem)]">
              nail
            </span>
            <span className="sr-only"> Đà Lạt</span>
          </h2>

          <p className="mt-7 max-w-[540px] md:mx-auto lg:mx-0 text-base leading-relaxed text-espresso/85 lg:text-[1.0625rem]">
            {noWidow(aboutIntro)}
          </p>

          {/* 4 USP: lưới 2×2, đường kẻ chữ thập ở giữa (dọc giữa 2 cột, ngang giữa 2 dòng); điện thoại: 1 cột, kẻ ngang */}
          <ul className="mt-6 grid max-w-[600px] sm:grid-cols-2 md:mx-auto lg:mx-0">
            {usps.map((usp) => (
              <li
                key={usp.title}
                className="flex items-center md:justify-center lg:justify-start border-b border-dashed border-brown/30 py-5 last:border-b-0 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6 sm:nth-[n+3]:border-b-0"
              >
                <h3 className="text-[0.9375rem] font-semibold uppercase leading-snug tracking-[0.08em] text-brown sm:text-base">
                  {usp.title}
                </h3>
              </li>
            ))}
          </ul>
        </div>

        {/* ——— Phải: bố cục ảnh kiểu poster ——— */}
        <div className="relative lg:col-span-6 lg:min-h-[620px]">
          {/* Ảnh lớn, mép trái bo hữu cơ */}
          <div
            data-reveal="up"
            className="relative aspect-[4/3] overflow-hidden bg-cream shadow-soft lg:absolute lg:right-0 lg:top-0 lg:aspect-auto lg:h-[72%] lg:w-[86%]"
            style={{ borderRadius: '42% 1.5rem 1.5rem 46% / 34% 1.5rem 1.5rem 30%' }}
          >
            <Image
              src="/images/nail/kem-cham-bi-01.jpg"
              alt="Bộ móng màu kem sữa phối nude, chấm bi nâu nhẹ nhàng do Moli thực hiện"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="reveal-zoom object-cover"
            />
          </div>

          {/* Huy hiệu tròn — slogan thật trên logo */}
          <p className="absolute right-3 top-3 z-10 flex size-24 rotate-[-8deg] flex-col items-center justify-center rounded-full border border-brown/50 bg-beige/95 text-center font-serif italic leading-tight text-brown shadow-softer sm:size-28 lg:left-[8%] lg:right-auto lg:top-[74%] lg:size-36 lg:text-[1.375rem]">
            {siteConfig.slogan.split(' & ').map((part, i) => (
              <span key={part}>
                {i > 0 && '& '}
                {part}
              </span>
            ))}
          </p>

          {/* Ảnh polaroid nghiêng, nổi bồng bềnh: chồng góc dưới ảnh lớn trên điện thoại, bên phải trên desktop.
              Lớp ngoài giữ độ nghiêng, lớp trong chạy animation (transform) để hai thứ không đè nhau. */}
          <div className="relative z-10 -mt-14 ml-auto w-[46%] rotate-[-4deg] sm:w-[36%] lg:absolute lg:right-0 lg:top-[55%] lg:mt-0 lg:w-[38%]">
            <div className="float-water bg-cream p-1.5 pb-4 shadow-soft sm:p-2 sm:pb-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-beige">
                <Image src={polaroid.src} alt={polaroid.alt} fill sizes="(min-width: 1024px) 18vw, 46vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
