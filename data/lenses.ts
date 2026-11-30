// Mẫu lens Hàn Quốc (F4) — chỉ giới thiệu, mua bằng cách nhắn Zalo. Không giỏ hàng, không "Mua ngay".
// TODO(DEMO-DATA): xác nhận với khách — tên mẫu, giá, và việc các ảnh trong public/images/lens
// đúng là hàng tiệm đang bán (Q2). Tên mẫu đặt theo tông màu của ảnh, KHÔNG dùng tên thương hiệu.
// Không ghi công dụng/khẳng định y tế cho lens.

export type Lens = {
  id: string
  name: string
  /** Mô tả trung tính: tông màu, phong cách */
  tone: string
  style: string
  /** Giá VNĐ / cặp */
  price: number
  image: {
    src: string
    width: number
    height: number
    alt: string
  }
}

export const lenses: Lens[] = [
  {
    id: 'xam-tu-nhien',
    name: 'Lens xám tự nhiên',
    tone: 'Xám trầm',
    style: 'Đi học, đi làm',
    price: 250000,
    image: {
      src: '/images/lens/xam-tu-nhien-01.jpg',
      width: 735,
      height: 490,
      alt: 'Mắt đeo lens màu xám trầm tự nhiên, bên dưới là chiếc lens đặt trên đầu ngón tay',
    },
  },
  {
    id: 'xam-sang',
    name: 'Lens xám sáng',
    tone: 'Xám sáng',
    style: 'Trong trẻo, nhẹ nhàng',
    price: 280000,
    image: {
      src: '/images/lens/xam-sang-01.jpg',
      width: 1200,
      height: 1500,
      alt: 'Ảnh ghép mắt đeo lens xám sáng và chiếc lens xám được cầm trên tay',
    },
  },
  {
    id: 'xam-xanh-anh-nau',
    name: 'Lens xám xanh ánh nâu',
    tone: 'Xám xanh, lòng ánh nâu',
    style: 'Hợp makeup kiểu Hàn',
    price: 280000,
    image: {
      src: '/images/lens/xam-xanh-anh-nau-01.jpg',
      width: 736,
      height: 736,
      alt: 'Đôi mắt đeo lens xám xanh có vòng trong ánh nâu, kèm ảnh cận cảnh mắt và lens',
    },
  },
  {
    id: 'xanh-duong-xam',
    name: 'Lens xanh dương xám',
    tone: 'Xanh dương pha xám',
    style: 'Sang, cá tính',
    price: 300000,
    image: {
      src: '/images/lens/xanh-duong-xam-01.jpg',
      width: 736,
      height: 736,
      alt: 'Ảnh ghép mắt đeo lens xanh dương pha xám và cận cảnh chiếc lens',
    },
  },
  {
    id: 'xanh-duong-sang',
    name: 'Lens xanh dương sáng',
    tone: 'Xanh dương sáng',
    style: 'Đi chơi, chụp ảnh',
    price: 300000,
    image: {
      src: '/images/lens/xanh-duong-sang-01.jpg',
      width: 736,
      height: 589,
      alt: 'Mắt đeo lens xanh dương sáng, kèm ảnh chiếc lens đặt trên đầu ngón tay',
    },
  },
  {
    id: 'xanh-la-reu',
    name: 'Lens xanh lá rêu',
    tone: 'Xanh lá rêu',
    style: 'Nổi bật, cá tính',
    price: 300000,
    image: {
      src: '/images/lens/xanh-la-reu-01.jpg',
      width: 800,
      height: 800,
      alt: 'Ảnh ghép mắt đeo lens xanh lá rêu và cận cảnh chiếc lens',
    },
  },
]
