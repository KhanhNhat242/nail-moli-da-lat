import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense, type ReactNode } from 'react'
import { AntdProvider } from './AntdProvider'

/**
 * Bọc RIÊNG phần giao diện dùng component antd (Form, DatePicker, Select...).
 *
 * Không đặt AntdRegistry ở layout gốc: nó gọi Math.random() khi render nên với
 * `cacheComponents` bắt buộc phải nằm trong <Suspense>. Bọc cả trang sẽ khiến
 * TOÀN BỘ website bị render phía trình duyệt (HTML trống, hại SEO & tốc độ).
 * Chỉ bọc đúng "hòn đảo" antd và truyền `fallback` (khung chờ) cùng kích thước.
 */
export function AntdIsland({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <Suspense fallback={fallback}>
      <AntdRegistry>
        <AntdProvider>{children}</AntdProvider>
      </AntdRegistry>
    </Suspense>
  )
}
