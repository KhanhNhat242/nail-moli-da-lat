import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServicesShowcase } from './ServicesShowcase'

/**
 * Section 3 — 3 dịch vụ chính dạng showcase ghim khi cuộn (REQUIREMENTS 8.1 #3).
 * Phần tương tác (theo dõi cuộn, chuyển thẻ) nằm trong ServicesShowcase (client);
 * tiêu đề render ở server rồi truyền vào làm slot.
 */
export function ServicesSection() {
  return (
    <section id="dich-vu" aria-labelledby="dich-vu-title" className="bg-cream">
      <ServicesShowcase
        heading={
          <SectionHeading
            id="dich-vu-title"
            title="Ba dịch vụ chính tại Moli"
            layout="center"
            className="mb-6! lg:mb-8!"
          />
        }
      />
    </section>
  )
}
