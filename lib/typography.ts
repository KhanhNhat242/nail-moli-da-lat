const NBSP = '\u00A0'

/**
 * Chống "rớt 1 chữ" xuống dòng cuối: nối các chữ cuối bằng khoảng trắng không ngắt,
 * để dòng cuối luôn có ít nhất `words` chữ trên mọi kích thước màn hình.
 * Dùng kèm CSS `text-wrap: pretty/balance` trong globals.css (CSS là lớp phụ,
 * hàm này là lớp đảm bảo cho cả trình duyệt chưa hỗ trợ text-wrap).
 */
export function noWidow(text: string, words = 2): string {
  const parts = text.trim().split(/\s+/)
  if (parts.length <= words) return parts.join(NBSP)
  return `${parts.slice(0, -words).join(' ')} ${parts.slice(-words).join(NBSP)}`
}
