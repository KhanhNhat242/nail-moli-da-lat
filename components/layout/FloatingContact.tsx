import { MessengerIcon, PhoneIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/lib/site-config'

const itemBase =
  'group relative flex size-12 items-center justify-center rounded-full shadow-soft ring-1 transition-[translate,scale] duration-250 ease-moli hover:-translate-y-0.5 active:scale-90 lg:size-13'

function Tooltip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-espresso px-3 py-1.5 text-xs text-cream opacity-0 transition-opacity group-hover:opacity-100 lg:block">
      {children}
    </span>
  )
}

/** Cụm nút liên hệ nổi (Gọi / Zalo / Messenger) — có trên mọi trang */
export function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 lg:bottom-6 lg:right-6" aria-label="Liên hệ nhanh">
      <a
        href={siteConfig.messenger}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin Messenger cho Moli"
        className={`${itemBase} bg-cream text-brown ring-line`}
      >
        <MessengerIcon className="size-6" />
        <Tooltip>Messenger</Tooltip>
      </a>
      <a
        href={siteConfig.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo cho Moli: ${siteConfig.phone.display}`}
        className={`${itemBase} bg-beige text-brown ring-tan/40`}
      >
        <span className="text-[0.8125rem] font-semibold tracking-wide">Zalo</span>
        <Tooltip>{`Zalo ${siteConfig.phone.display}`}</Tooltip>
      </a>
      <a
        href={siteConfig.phone.href}
        aria-label={`Gọi Moli: ${siteConfig.phone.display}`}
        className={`${itemBase} bg-brown text-cream ring-brown`}
      >
        <PhoneIcon className="relative size-5" />
        <Tooltip>{`Gọi ${siteConfig.phone.display}`}</Tooltip>
      </a>
    </div>
  )
}
