import { AntdIsland } from '@/components/layout/AntdIsland'
import { BookingForm } from '@/components/sections/BookingForm'
import { BookingTabs } from '@/components/sections/BookingTabs'
import { CourseRegisterForm } from '@/components/sections/CourseRegisterForm'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FormSkeleton } from '@/components/ui/FormResultPanel'
import { ArrowUpRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '@/components/ui/Icons'
import { courseAudience, courseCurriculum, courseReasons, courseSlogan, courseTuitionNote } from '@/data/courses'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

/** Cột phải — tab đặt lịch: thông tin tiệm, nút Gọi/Zalo, bản đồ (F7) */
function BookingAside() {
  const rows = [
    { icon: MapPinIcon, label: 'Địa chỉ', value: siteConfig.address.full },
    // TODO(DEMO-DATA): xác nhận với khách — khung giờ mở cửa thực tế (Q8)
    { icon: ClockIcon, label: 'Giờ mở cửa', value: siteConfig.openingHours },
    { icon: PhoneIcon, label: 'Điện thoại / Zalo', value: siteConfig.phone.display, href: siteConfig.phone.href },
    { icon: MailIcon, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ]

  return (
    <>
      <ul className="divide-y divide-cream/20 border-y border-cream/20">
        {rows.map(({ icon: Icon, label, value, href }) => (
          <li key={label} className="flex gap-4 py-4">
            <Icon className="mt-0.5 size-5 shrink-0 text-cream" />
            <div className="min-w-0">
              <p className="text-[0.8125rem] text-cream/85">{label}</p>
              <p className="mt-1 break-words text-[1rem] leading-relaxed text-cream">
                {href ? (
                  <a href={href} className="underline decoration-cream/40 underline-offset-4 hover:decoration-cream">
                    {noWidow(value)}
                  </a>
                ) : (
                  noWidow(value)
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ButtonLink href={siteConfig.phone.href} variant="light">
          <PhoneIcon className="size-4" />
          Gọi {siteConfig.phone.display}
        </ButtonLink>
        <ButtonLink href={siteConfig.zalo} external variant="outline-light">
          Nhắn Zalo
        </ButtonLink>
      </div>

      <div className="relative mt-6 min-h-[280px] flex-1 overflow-hidden rounded-2xl bg-beige lg:min-h-[300px]">
        {/* Nền chờ khi bản đồ chưa tải xong */}
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-brown">
          <span className="flex flex-col items-center gap-2 text-[0.8125rem]">
            <MapPinIcon className="size-6" />
            Đang tải bản đồ…
          </span>
        </div>
        <iframe
          src={siteConfig.maps.embed}
          title={`Bản đồ đường tới ${siteConfig.name} – ${siteConfig.address.full}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[18%]"
          allowFullScreen
        />
      </div>
      <a
        href={siteConfig.maps.link}
        target="_blank"
        rel="noopener noreferrer"
        className="press mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] font-medium text-cream underline decoration-cream/40 underline-offset-4 hover:decoration-cream"
      >
        Mở chỉ đường trên Google Maps
        <ArrowUpRightIcon className="size-4" />
      </a>
    </>
  )
}

/** Cột phải — tab khóa học: nội dung từ poster tuyển sinh của tiệm (chưa đưa cam kết chưa xác minh, Q3) */
function CourseAside() {
  return (
    <>
      <p className="font-serif text-[1.75rem] font-medium leading-tight text-cream lg:text-[2rem]">
        {noWidow(courseSlogan)}
      </p>

      <p className="mt-6 text-[0.8125rem] text-cream/85">Học những gì</p>
      <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {courseCurriculum.map((item) => (
          <li key={item} className="border-t border-cream/20 py-2.5 text-[0.9375rem] text-cream">
            {noWidow(item)}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[0.8125rem] text-cream/85">Phù hợp với</p>
      <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {courseAudience.map((item) => (
          <li key={item} className="border-t border-cream/20 py-2.5 text-[0.9375rem] text-cream">
            {noWidow(item)}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-[0.9375rem] leading-relaxed text-cream/85">
        {courseReasons.map((r) => r.title).join(' · ')}.
      </p>

      <div className="mt-6 rounded-2xl border border-cream/25 p-5">
        <p className="text-[0.8125rem] text-cream/85">Học phí</p>
        <p className="mt-1 font-serif text-[1.375rem] leading-snug text-cream">{noWidow(courseTuitionNote)}</p>
      </div>
    </>
  )
}

/**
 * Section 7 — Đặt lịch · Khóa học · Liên hệ (REQUIREMENTS 8.1): gộp F3 + F5 + F7 vào một khối nền brown.
 * Anchor #khoa-hoc mở sẵn tab khóa học, #lien-he trỏ về đầu khối.
 */
export function BookingSection() {
  return (
    <section id="dat-lich" aria-labelledby="dat-lich-title" className="relative bg-brown py-16 text-cream lg:py-26">
      <span id="khoa-hoc" aria-hidden="true" className="absolute top-0" />
      <span id="lien-he" aria-hidden="true" className="absolute top-0" />

      <div className="container-moli">
        <div className="mb-8 grid gap-4 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2
            id="dat-lich-title"
            className="max-w-[640px] font-serif text-[2.25rem] font-medium leading-[1.1] sm:text-[2.75rem] lg:col-span-7 lg:text-[3.5rem]"
          >
            {noWidow('Đặt lịch hẹn & đăng ký học tại Moli')}
          </h2>
          <p className="max-w-[520px] text-base leading-relaxed text-cream/85 lg:col-span-5 lg:pb-2 lg:text-[1.0625rem]">
            {noWidow(
              'Chọn dịch vụ hoặc mẫu, ngày và giờ bạn muốn ghé — hoặc đăng ký khóa học nail. Để giữ chỗ nhanh nhất, nhắn Zalo hoặc gọi cho Moli.',
            )}
          </p>
        </div>

        <BookingTabs
          bookingForm={
            <AntdIsland fallback={<FormSkeleton rows={5} />}>
              <BookingForm />
            </AntdIsland>
          }
          courseForm={
            <AntdIsland fallback={<FormSkeleton rows={4} />}>
              <CourseRegisterForm />
            </AntdIsland>
          }
          bookingAside={<BookingAside />}
          courseAside={<CourseAside />}
        />
      </div>
    </section>
  )
}
