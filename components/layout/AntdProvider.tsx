'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import type { ReactNode } from 'react'
import { antdTheme } from '@/lib/theme'

/** Theme antd dùng chung bảng màu Moli (lib/theme.ts) */
export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider theme={antdTheme} locale={viVN}>
      {children}
    </ConfigProvider>
  )
}
