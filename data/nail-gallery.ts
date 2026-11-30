// Ảnh mẫu móng thật của tiệm (lấy từ public/images/library, đã đổi tên sang public/images/nail).
// Tab "Tất cả": 8 mẫu nổi bật (featuredOrder) dạng Bento. Tab theo phong cách: cả nhóm dạng BounceCards.
// Nút "Xem tất cả" ở tab "Tất cả": mở toàn bộ ảnh tại chỗ.

export type NailStyle = 'nude-pastel' | 'trang-guong' | 've-dinh-da'

export type NailStyleFilter = {
  value: NailStyle | 'tat-ca'
  label: string
}

export type GalleryItem = {
  id: string
  src: string
  width: number
  height: number
  title: string
  alt: string
  style: NailStyle
  /** Thứ tự hiển thị ở tab "Tất cả" trên trang chủ; không có = chỉ hiện khi lọc nhóm */
  featuredOrder?: number
}

export const nailStyleFilters: NailStyleFilter[] = [
  { value: 'tat-ca', label: 'Tất cả' },
  { value: 'nude-pastel', label: 'Nude / Pastel' },
  { value: 'trang-guong', label: 'Tráng gương / Ánh nhũ' },
  { value: 've-dinh-da', label: 'Vẽ nghệ thuật / Đính đá' },
]

export const nailGallery: GalleryItem[] = [
  // — Nude / Pastel
  {
    id: 'french-cham-bi-hoa',
    src: '/images/nail/french-cham-bi-hoa-01.jpg',
    width: 1536,
    height: 2048,
    title: 'French chấm bi hoa nhí',
    alt: 'Bộ móng nude đầu French trắng, chấm bi đen và hoa nhí',
    style: 'nude-pastel',
    featuredOrder: 1,
  },
  {
    id: 'nude-cham-bi-cherry',
    src: '/images/nail/nude-cham-bi-cherry-01.jpg',
    width: 2048,
    height: 1534,
    title: 'Nude chấm bi cherry',
    alt: 'Bộ móng nude hồng chấm bi đen, điểm hình quả cherry đỏ',
    style: 'nude-pastel',
    featuredOrder: 4,
  },
  {
    id: 'kem-cham-bi',
    src: '/images/nail/kem-cham-bi-01.jpg',
    width: 1320,
    height: 991,
    title: 'Kem sữa chấm bi',
    alt: 'Bộ móng màu kem sữa phối nude, chấm bi nâu nhẹ nhàng',
    style: 'nude-pastel',
    featuredOrder: 7,
  },
  {
    id: 'pastel-nhieu-mau',
    src: '/images/nail/pastel-nhieu-mau-01.jpg',
    width: 2048,
    height: 1536,
    title: 'Pastel nhiều màu',
    alt: 'Bộ móng sơn gel pastel nhiều màu trên nền nude',
    style: 'nude-pastel',
  },
  {
    id: 'french-nude-hoa-nho',
    src: '/images/nail/french-nude-hoa-nho-01.jpg',
    width: 2048,
    height: 1536,
    title: 'French nude hoa nhỏ',
    alt: 'Bộ móng nude đầu French trắng mảnh, điểm hoa nhỏ tinh tế',
    style: 'nude-pastel',
  },
  // — Tráng gương / Ánh nhũ
  {
    id: 'mat-meo-xam-xanh',
    src: '/images/nail/mat-meo-xam-xanh-01.jpg',
    width: 2048,
    height: 1536,
    title: 'Mắt mèo xám xanh',
    alt: 'Bộ móng mắt mèo ánh xám xanh phối nude chấm bi',
    style: 'trang-guong',
    featuredOrder: 2,
  },
  {
    id: 'trang-guong-ngoc-trai',
    src: '/images/nail/trang-guong-ngoc-trai-01.jpg',
    width: 1440,
    height: 1378,
    title: 'Tráng gương ngọc trai',
    alt: 'Bộ móng dài tráng gương ánh ngọc trai tông trắng xám',
    style: 'trang-guong',
    featuredOrder: 5,
  },
  {
    id: 'trang-guong-hoa-3d',
    src: '/images/nail/trang-guong-hoa-3d-01.jpg',
    width: 940,
    height: 960,
    title: 'Tráng gương hoa nổi',
    alt: 'Bộ móng tráng gương ánh ngọc trai, đính hoa trắng nổi',
    style: 'trang-guong',
    featuredOrder: 8,
  },
  {
    id: 'do-ruou-mat-meo',
    src: '/images/nail/do-ruou-mat-meo-01.jpg',
    width: 1320,
    height: 1404,
    title: 'Đỏ rượu ánh nhũ',
    alt: 'Bộ móng màu đỏ rượu ánh nhũ mắt mèo sang trọng',
    style: 'trang-guong',
  },
  {
    id: 'mat-meo-anh-bac-cham-bi',
    src: '/images/nail/mat-meo-anh-bac-cham-bi-01.jpg',
    width: 2048,
    height: 1932,
    title: 'Mắt mèo ánh bạc chấm bi',
    alt: 'Bộ móng nude phối mắt mèo ánh bạc, điểm chấm bi tinh tế',
    style: 'trang-guong',
  },
  // — Vẽ nghệ thuật / Đính đá
  {
    id: 'do-anh-nhu-ve-sao-bien',
    src: '/images/nail/do-anh-nhu-ve-sao-bien-01.jpg',
    width: 2048,
    height: 1552,
    title: 'Đỏ ánh nhũ vẽ sao biển',
    alt: 'Bộ móng nhọn đỏ ánh nhũ, vẽ sao biển và trái tim',
    style: 've-dinh-da',
    featuredOrder: 3,
  },
  {
    id: 've-3d-xoay-den-trang',
    src: '/images/nail/ve-3d-xoay-den-trang-01.jpg',
    width: 1180,
    height: 1466,
    title: 'Vẽ 3D xoáy đen trắng',
    alt: 'Bộ móng vẽ 3D họa tiết xoáy đen trắng phối ánh hologram',
    style: 've-dinh-da',
    featuredOrder: 6,
  },
  {
    id: 'chrome-bac-dinh-charm',
    src: '/images/nail/chrome-bac-dinh-charm-01.jpg',
    width: 2048,
    height: 1536,
    title: 'Chrome bạc đính charm',
    alt: 'Bộ móng chrome xám bạc đính charm nổi ánh kim',
    style: 've-dinh-da',
  },
  {
    id: 'hoa-3d-pastel',
    src: '/images/nail/hoa-3d-pastel-01.jpg',
    width: 1320,
    height: 1044,
    title: 'Hoa 3D pastel',
    alt: 'Bộ móng pastel đắp hoa 3D, vẽ ngôi sao và ombre xanh vàng',
    style: 've-dinh-da',
  },
  {
    id: 'vang-cham-bi-ong',
    src: '/images/nail/vang-cham-bi-ong-01.jpg',
    width: 2048,
    height: 1536,
    title: 'Vàng pastel vẽ chú ong',
    alt: 'Bộ móng vàng pastel chấm bi, vẽ chú ong và hoa nhỏ',
    style: 've-dinh-da',
  },
]

export function findGalleryItem(id: string | null | undefined) {
  return id ? nailGallery.find((item) => item.id === id) : undefined
}

export const featuredNails = nailGallery
  .filter((item) => item.featuredOrder !== undefined)
  .sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0))
