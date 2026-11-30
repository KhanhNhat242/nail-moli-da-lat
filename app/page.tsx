import type { Metadata } from 'next'
import { AboutSection } from '@/components/sections/AboutSection'
import { BookingSection } from '@/components/sections/BookingSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { HeroSection } from '@/components/sections/HeroSection'
import { LensSection } from '@/components/sections/LensSection'
import { PriceSection } from '@/components/sections/PriceSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} – Nail kiểu Hàn, lens Hàn Quốc & khóa học nail`,
  },
  description: `${siteConfig.name} tại ${siteConfig.address.short}: làm nail kiểu Hàn (nude, ánh nhũ, tráng gương), bảng giá, bộ sưu tập mẫu móng, lens Hàn Quốc và khóa học nail. Đặt lịch online hoặc qua Zalo ${siteConfig.phone.display}.`,
}

/**
 * Website MỘT TRANG — 7 section theo đúng thứ tự & id ở REQUIREMENTS mục 8.1.
 * Nền xen kẽ cream / beige; khối cuối (đặt lịch + khóa học + liên hệ) nền brown; footer trong layout.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PriceSection />
      <GallerySection />
      <LensSection />
      <BookingSection />
    </>
  )
}
