import type { ThemeConfig } from 'antd'

// Bảng màu — PHẢI khớp @theme trong app/globals.css và REQUIREMENTS mục 7.1.
export const palette = {
  cream: '#FEFAEE',
  beige: '#F4ECDF',
  line: '#EFE8DC',
  tan: '#B8A08A',
  brown: '#533D25',
  espresso: '#3A2B1C',
  error: '#9A4A3A',
} as const

/** Viền ô nhập liệu: brown độ mờ 60% — đạt ≥ 3:1 trên cream (3.28) và beige (3.13), REQUIREMENTS 7.1 */
export const inputBorder = 'rgba(83, 61, 37, 0.6)'

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: palette.brown,
    colorInfo: palette.brown,
    colorSuccess: palette.brown,
    colorWarning: palette.tan,
    colorError: palette.error,
    colorLink: palette.brown,
    colorTextBase: palette.espresso,
    colorBgBase: palette.cream,
    // colorBorder = viền input / select / picker / nút mặc định → phải đạt 3:1
    colorBorder: inputBorder,
    colorBorderSecondary: palette.line,
    colorTextPlaceholder: 'rgba(58, 43, 28, 0.7)',
    // Chữ phụ (bộ đếm ký tự, mô tả) ≥ 4.5:1; icon phụ (lịch, đồng hồ, mũi tên select) ≥ 3:1 — mặc định antd quá nhạt
    colorTextDescription: 'rgba(58, 43, 28, 0.7)',
    colorTextTertiary: 'rgba(58, 43, 28, 0.7)',
    colorTextQuaternary: 'rgba(58, 43, 28, 0.6)',
    motionDurationMid: '0.25s',
    motionEaseOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
    borderRadius: 12,
    // Ô nhập size="large" cao 48px — đạt vùng chạm ≥ 44px trên mobile
    controlHeightLG: 48,
    fontSizeLG: 16,
    fontFamily: 'var(--font-be-vietnam), system-ui, sans-serif',
  },
}
