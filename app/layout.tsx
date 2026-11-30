import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { FloatingContact } from '@/components/layout/FloatingContact'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { RevealObserver } from '@/components/ui/RevealObserver'
import { siteConfig } from '@/lib/site-config'
import { palette } from '@/lib/theme'

// Font nội dung — bắt buộc subset vietnamese (CLAUDE.md mục 4)
const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['vietnamese', 'latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

// Font tiêu đề — serif mảnh, gần chữ "MOLI" trên logo
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['vietnamese', 'latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.name} – làm nail kiểu Hàn, lens Hàn Quốc và đào tạo học viên nail tại ${siteConfig.address.short}.`,
  applicationName: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: siteConfig.name,
    images: [{ url: '/images/nail/mat-meo-anh-bac-cham-bi-01.jpg', alt: `Mẫu móng kiểu Hàn tại ${siteConfig.name}` }],
  },
}

export const viewport: Viewport = {
  themeColor: palette.cream,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-espresso">
        {/* Không bọc AntdRegistry ở đây — xem components/layout/AntdIsland.tsx */}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
        <RevealObserver />
      </body>
    </html>
  )
}
