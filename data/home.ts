// Nội dung trang chủ — chỉ dựa trên dịch vụ & USP ở REQUIREMENTS mục 4–5.
// TODO(DEMO-DATA): xác nhận với khách — phiếu ghi "chưa có bài giới thiệu" (Q4), đây là bản viết tạm.

import { siteConfig } from '@/lib/site-config'

export type UspIcon = 'shop' | 'polish' | 'academy' | 'location'

export type Usp = {
  icon: UspIcon
  title: string
  /** Dòng từ khoá ngắn dưới tiêu đề (kiểu poster) */
  tags: string
  text: string
}

/** Tagline & dải chữ của khối giới thiệu kiểu poster — chỉ dựa trên phong cách đã nêu trong phiếu */
export const aboutTagline = 'Đẹp từ đầu ngón tay'
export const aboutMotto = 'Nhẹ nhàng · Chỉn chu · Tinh tế'

export const aboutIntro =
  'Moli Nail Đà Lạt là nơi bạn có thể làm móng, chọn lens Hàn Quốc và học nghề nail ở cùng một tiệm. Moli theo đuổi phong cách Hàn tối giản: nhẹ nhàng, chỉn chu và hợp với từng bàn tay.'

export const usps: Usp[] = [
  {
    icon: 'shop',
    title: 'Ba dịch\u00A0vụ trong một\u00A0tiệm',
    tags: 'Nail · Lens Hàn Quốc · Đào tạo',
    text: 'Làm nail, chọn lens Hàn Quốc và học nghề nail, tất cả ở cùng một địa chỉ.',
  },
  {
    icon: 'polish',
    title: 'Mẫu\u00A0móng chuẩn kiểu\u00A0Hàn',
    tags: 'Nude · Ánh nhũ · Tráng gương',
    text: 'Các tông nude, ánh nhũ, tráng gương thanh lịch, hợp đi học, đi làm lẫn đi chơi.',
  },
  {
    icon: 'academy',
    title: 'Lớp đào\u00A0tạo học\u00A0viên',
    tags: 'Cơ bản · Nâng cao · Mẫu thật',
    text: 'Giáo trình từ cơ bản đến nâng cao cho người mới bắt đầu và người muốn nâng tay nghề.',
  },
  {
    icon: 'location',
    title: 'Vị\u00A0trí trung\u00A0tâm Đà\u00A0Lạt',
    tags: `${siteConfig.address.street} · Dễ tìm`,
    text: `Tiệm ở ${siteConfig.address.street}, dễ tìm cho cả khách địa phương lẫn khách du lịch.`,
  },
]

export type ServiceCard = {
  id: 'nail' | 'lens' | 'khoa-hoc'
  title: string
  text: string
  image: { src: string; alt: string }
}

export const services: ServiceCard[] = [
  {
    id: 'nail',
    title: 'Làm nail & thiết kế móng',
    text: 'Sơn gel, vẽ nghệ thuật, đính đá và các mẫu theo mùa như “bộ móng tiền củ”, làm tỉ mỉ theo ý bạn.',
    image: {
      src: '/images/nail/vang-cham-bi-ong-01.jpg',
      alt: 'Bộ móng vàng pastel chấm bi, vẽ chú ong và hoa nhỏ',
    },
  },
  {
    id: 'lens',
    title: 'Lens Hàn Quốc',
    text: 'Kính áp tròng Hàn Quốc được Moli giới thiệu ngay tại tiệm. Xem các tông màu và nhắn Zalo để hỏi giá.',
    image: {
      // TODO(DEMO-DATA): xác nhận với khách — ảnh lens tham khảo, chưa xác nhận là hàng tiệm bán (Q2)
      src: '/images/lens/xam-tu-nhien-01.jpg',
      alt: 'Mắt đeo lens màu xám trầm tự nhiên, bên dưới là chiếc lens đặt trên đầu ngón tay',
    },
  },
  {
    id: 'khoa-hoc',
    title: 'Đào tạo học viên làm nail',
    text: 'Khóa học từ chăm sóc móng cơ bản, sơn gel đến đắp gel, đắp bột và kỹ thuật tạo form.',
    image: {
      src: '/images/nail/french-nude-hoa-nho-01.jpg',
      alt: 'Bộ móng nude đầu French trắng mảnh, điểm hoa nhỏ tinh tế',
    },
  },
]
