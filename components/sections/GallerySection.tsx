import { SectionHeading } from '@/components/ui/SectionHeading'
import { GalleryGrid } from './GalleryGrid'

/** Section 5 — Bộ sưu tập mẫu móng (F2): lọc theo phong cách, lightbox, xem tất cả tại chỗ */
export function GallerySection() {
  return (
    <section id="bo-suu-tap" aria-labelledby="bo-suu-tap-title" className="bg-cream py-18 lg:py-28">
      <div className="container-moli">
        <SectionHeading
          id="bo-suu-tap-title"
          title="Bộ sưu tập mẫu móng"
          layout="center"
        />
        <GalleryGrid />
      </div>
    </section>
  )
}
