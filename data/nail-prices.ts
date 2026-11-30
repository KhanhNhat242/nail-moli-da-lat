// Bảng giá dịch vụ nail (F1).
// TODO(DEMO-DATA): xác nhận với khách — phiếu ghi "chưa có bảng giá nail" (Q1). Toàn bộ giá dưới đây là GIÁ MẪU.

export type PriceItem = {
  name: string
  /** Giá VNĐ; null = "Liên hệ" */
  price: number | null
  /** Hiển thị chữ "từ" trước giá */
  from?: boolean
  /** Đơn vị phía sau giá, vd. "/ ngón" */
  unit?: string
  note?: string
}

export type PriceGroup = {
  id: string
  title: string
  description: string
  /** Ảnh móng tròn cạnh bảng giá của nhóm (ảnh thật của tiệm trong public/images/nail) */
  image: { src: string; alt: string }
  items: PriceItem[]
}

export const priceGroups: PriceGroup[] = [
  {
    id: 'son-gel',
    title: 'Sơn gel',
    description: 'Các tông nude, ánh nhũ, tráng gương nhẹ nhàng kiểu Hàn.',
    image: { src: '/images/nail/mat-meo-xam-xanh-01.jpg', alt: 'Bộ móng sơn gel mắt mèo ánh xám xanh' },
    items: [
      { name: 'Sơn gel trơn một màu', price: 120000 },
      { name: 'Sơn gel mắt mèo / ánh nhũ', price: 160000 },
      { name: 'Tráng gương (chrome)', price: 170000 },
      { name: 'French đầu móng', price: 160000 },
    ],
  },
  {
    id: 've-nghe-thuat',
    title: 'Vẽ nghệ thuật',
    description: 'Chấm bi, hoa nhí đến vẽ 3D, làm tỉ mỉ theo mẫu bạn chọn.',
    image: { src: '/images/nail/ve-3d-xoay-den-trang-01.jpg', alt: 'Bộ móng vẽ 3D họa tiết xoáy đen trắng' },
    items: [
      { name: 'Vẽ đơn giản (chấm bi, hoa nhí)', price: 10000, from: true, unit: '/ ngón' },
      { name: 'Vẽ nghệ thuật theo mẫu', price: 25000, from: true, unit: '/ ngón' },
      { name: 'Vẽ nổi 3D', price: 35000, from: true, unit: '/ ngón' },
    ],
  },
  {
    id: 'dinh-da',
    title: 'Đính đá & charm',
    description: 'Điểm nhấn lấp lánh cho bộ móng thêm nổi bật.',
    image: { src: '/images/nail/chrome-bac-dinh-charm-01.jpg', alt: 'Bộ móng chrome bạc đính charm nổi' },
    items: [
      { name: 'Đính đá nhỏ', price: 5000, from: true, unit: '/ viên' },
      { name: 'Charm, phụ kiện nổi', price: 20000, from: true, unit: '/ ngón' },
    ],
  },
  {
    id: 'theo-mua',
    title: 'Mẫu theo mùa',
    description: 'Mẫu thiết kế riêng theo dịp, thay đổi theo từng mùa.',
    image: { src: '/images/nail/do-anh-nhu-ve-sao-bien-01.jpg', alt: 'Bộ móng đỏ ánh nhũ vẽ sao biển' },
    items: [
      { name: 'Bộ móng tiền củ', price: null, note: 'Nhắn Moli để xem mẫu' },
      { name: 'Mẫu theo dịp lễ, Tết', price: null, note: 'Nhắn Moli để xem mẫu' },
    ],
  },
  {
    id: 'cham-soc',
    title: 'Chăm sóc móng',
    description: 'Làm sạch và chuẩn bị móng trước khi sơn.',
    image: { src: '/images/nail/french-nude-hoa-nho-01.jpg', alt: 'Bộ móng nude đầu French gọn gàng sau khi chăm sóc' },
    items: [
      { name: 'Cắt da, dũa form', price: 40000 },
      { name: 'Phá gel cũ', price: 30000 },
    ],
  },
]

/** Danh sách dịch vụ cho ô chọn của form đặt lịch */
export const bookingServiceOptions: string[] = [
  ...priceGroups.map((g) => g.title),
  'Chưa chắc, cần Moli tư vấn',
]
