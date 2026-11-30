const vnd = new Intl.NumberFormat('vi-VN')

/** 120000 → "120.000đ" */
export function formatPrice(value: number): string {
  return `${vnd.format(value)}đ`
}
