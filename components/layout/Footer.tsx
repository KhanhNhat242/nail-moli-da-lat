import Image from 'next/image'
import Link from 'next/link'
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '@/components/ui/Icons'
import { footerNavItems } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { noWidow } from '@/lib/typography'

export function Footer() {
  const contacts = [
    { icon: MapPinIcon, label: siteConfig.address.full, href: siteConfig.maps.link, external: true },
    { icon: PhoneIcon, label: `${siteConfig.phone.display} (Gọi / Zalo)`, href: siteConfig.phone.href },
    { icon: MailIcon, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: ClockIcon, label: siteConfig.openingHours },
  ]

  return (
    <footer className="border-t border-line bg-beige py-11 lg:py-14">
      <div className="container-moli">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4" aria-label={`${siteConfig.name} — về trang chủ`}>
              <Image
                src={siteConfig.logo}
                alt={`Logo ${siteConfig.name} – ${siteConfig.slogan}`}
                width={88}
                height={88}
                className="size-20 rounded-full ring-1 ring-line"
              />
              <span>
                <span className="block font-serif text-3xl font-semibold tracking-[0.06em] text-brown">MOLI</span>
                <span className="mt-1 block text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-brown/80">
                  {siteConfig.slogan}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-[440px] text-[0.9375rem] leading-relaxed text-espresso/80">
              {noWidow(
                `${siteConfig.name} – làm nail kiểu Hàn, lens Hàn Quốc và đào tạo học viên nail tại ${siteConfig.address.short}. Moli luôn sẵn lòng đón bạn ghé tiệm.`,
              )}
            </p>
          </div>

          <nav aria-label="Liên kết nhanh" className="lg:col-span-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-brown/80">Khám phá</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {footerNavItems.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-[0.9375rem] text-espresso/85 transition-colors hover:text-brown">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-brown/80">Liên hệ</h2>
            <ul className="mt-4 space-y-1">
              {contacts.map(({ icon: Icon, label, href, external }) => {
                const content = (
                  <>
                    <Icon className="mt-0.5 size-4.5 shrink-0 text-brown" />
                    <span>{noWidow(label)}</span>
                  </>
                )
                const cls = 'flex min-h-11 items-start gap-3 py-2 text-[0.9375rem] leading-relaxed text-espresso/85'
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className={`${cls} transition-colors hover:text-brown`}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      <p className={cls}>{content}</p>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 pr-16 text-[0.8125rem] text-espresso/70 sm:flex-row sm:items-center sm:justify-between lg:pr-20">
          <p>© {siteConfig.name}. Bảo lưu mọi quyền.</p>
          <p>{noWidow(siteConfig.address.short)}</p>
        </div>
      </div>
    </footer>
  )
}
