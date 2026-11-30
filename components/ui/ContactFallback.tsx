import { ButtonLink } from '@/components/ui/ButtonLink'
import { PhoneIcon } from '@/components/ui/Icons'
import { siteConfig } from '@/lib/site-config'

/** Phương án dự phòng "Gọi / Zalo" — luôn đặt cạnh form (CLAUDE.md mục 5) */
export function ContactFallback({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      <ButtonLink href={siteConfig.zalo} external variant="outline">
        Nhắn Zalo cho Moli
      </ButtonLink>
      <ButtonLink href={siteConfig.phone.href} variant="outline">
        <PhoneIcon className="size-4" />
        Gọi {siteConfig.phone.display}
      </ButtonLink>
    </div>
  )
}
