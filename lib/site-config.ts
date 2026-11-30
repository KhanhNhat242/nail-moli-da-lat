// Nguồn DUY NHẤT cho thông tin doanh nghiệp — khớp docs/REQUIREMENTS.md mục 2.
// Component nào cần thì import, không gõ lại SĐT/địa chỉ/link trong JSX.

const fullAddress = '34 Hải Thượng, Cam Ly - Đà Lạt, Lâm Đồng 66100, Việt Nam'

export const siteConfig = {
  name: 'Moli Nail Đà Lạt',
  legalName: 'NAIL MOLI ĐÀ LẠT',
  slogan: 'Nails & More',
  logo: '/images/main-logo.jpg',
  address: {
    full: fullAddress,
    short: '34 Hải Thượng, Đà Lạt',
    street: '34 Hải Thượng',
  },
  phone: {
    display: '038 888 2386',
    href: 'tel:+84388882386',
  },
  zalo: 'https://zalo.me/0388882386',
  email: 'lekhahan7777@gmail.com',
  // TODO(DEMO-DATA): xác nhận với khách — Facebook ghi "Luôn mở cửa", chưa có khung giờ thật (Q8)
  openingHours: 'Luôn mở cửa',
  // TODO(DEMO-DATA): xác nhận với khách — phiếu chỉ có link một bức ảnh, chưa có link Page (Q7)
  facebook:
    'https://www.facebook.com/photo/?fbid=122093938226583718&set=a.122093936024583718',
  // TODO(DEMO-DATA): xác nhận với khách — cần username Page để tạo https://m.me/<page> (Q7)
  messenger:
    'https://www.facebook.com/photo/?fbid=122093938226583718&set=a.122093936024583718',
  maps: {
    link: 'https://maps.app.goo.gl/fdXDQz8pFUWFuuiS6',
    embed: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&hl=vi&z=17&output=embed`,
  },
} as const
