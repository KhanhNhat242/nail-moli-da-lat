@AGENTS.md

# Rules dự án — Moli Nail Đà Lạt

Mọi thay đổi (tính năng mới, sửa lỗi, nội dung, giao diện) **bắt buộc** tuân theo file này và [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).
Thứ tự ưu tiên khi có mâu thuẫn: **yêu cầu mới của người dùng đã được ghi vào REQUIREMENTS.md** > REQUIREMENTS.md > file rules này > thói quen/trí nhớ của agent.

## 0. Quy trình bắt buộc cho mọi thay đổi

1. Đọc [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) (ít nhất các mục liên quan) trước khi làm.
2. Kiểm tra yêu cầu có nằm trong phạm vi không (mục 8 và 8.2 của REQUIREMENTS).
   - Nằm ngoài phạm vi / mâu thuẫn / đụng tới dữ liệu chuẩn → **dừng lại, hỏi người dùng**, được đồng ý thì **cập nhật REQUIREMENTS.md trước**, rồi mới code.
3. Với API của Next.js → đọc tài liệu trong `node_modules/next/dist/docs/` trước khi viết.
4. Code theo các mục 1–5 dưới đây.
5. Tự kiểm tra theo mục 6 rồi mới báo "xong", báo kết quả thật (kể cả khi lỗi).

## 1. Phạm vi — bám đúng phiếu yêu cầu

- Đây là **website giới thiệu**. Không thêm: giỏ hàng, thanh toán online, đăng nhập/tài khoản, admin, blog, đa ngôn ngữ, đánh giá/bình luận, chatbot, dark mode — trừ khi người dùng yêu cầu rõ và REQUIREMENTS.md được cập nhật.
- Website **một trang**: chỉ có route `/` (+ `not-found`); mọi chức năng là các section trên `/` theo đúng thứ tự & `id` ở REQUIREMENTS mục 8.1. URL cũ (`/bang-gia`, `/bo-suu-tap`, `/dat-lich`, `/lens`, `/khoa-hoc`, `/lien-he`) chỉ còn là redirect trong `next.config.ts`. Link nội bộ dùng anchor khai báo trong `lib/navigation.ts`.
- Lens chỉ có **nút "Hỏi mua qua Zalo"**, không có "Mua ngay"/"Thêm vào giỏ". Không đưa lời khuyên/khẳng định y tế cho lens.
- **Không bịa thông tin**: không thêm số năm kinh nghiệm, số khách, chứng chỉ, giải thưởng, testimonial/đánh giá giả, khuyến mãi, mạng xã hội không có trong REQUIREMENTS.
- Poster tuyển sinh trong kho ảnh có thông tin mẫu **sai** ("0123 456 789", "123 Đường ABC, Quận 1, TP.HCM", "@moli.nail.studio") → **cấm dùng**. Chỉ dùng nội dung chữ đã liệt kê ở REQUIREMENTS mục 8 ("Nội dung khóa học có sẵn").
- Dữ liệu chưa có (giá nail, lens, học phí, bài giới thiệu, ảnh lens…) → dùng dữ liệu mẫu, **luôn đánh dấu** `// TODO(DEMO-DATA): xác nhận với khách` ngay tại chỗ khai báo. Khi khách gửi dữ liệu thật → thay vào `data/` và xóa TODO tương ứng.

## 2. Nguồn dữ liệu tập trung — không hardcode rải rác

- Thông tin doanh nghiệp (tên, slogan, địa chỉ, SĐT, link gọi, Zalo, email, giờ mở cửa, link Facebook/Messenger/Maps, URL nhúng bản đồ) chỉ khai báo **một lần** trong `lib/site-config.ts`. Component nào cần thì import — **cấm** gõ lại SĐT/địa chỉ/link trong JSX, metadata hay data khác.
- Dữ liệu nội dung tách khỏi UI, đặt trong `data/`: `nail-prices.ts`, `nail-gallery.ts`, `lenses.ts`, `courses.ts`. Mỗi loại có type TypeScript rõ ràng; menu điều hướng khai báo một chỗ (vd. `lib/navigation.ts`).
- Giá trị chuẩn (phải khớp REQUIREMENTS mục 2):
  - Tên hiển thị: `Moli Nail Đà Lạt` — slogan logo: `Nails & More`
  - Địa chỉ: `34 Hải Thượng, Cam Ly - Đà Lạt, Lâm Đồng 66100, Việt Nam` (rút gọn: `34 Hải Thượng, Đà Lạt`)
  - SĐT hiển thị: `038 888 2386` — `tel:+84388882386` — Zalo: `https://zalo.me/0388882386`
  - Email: `lekhahan7777@gmail.com`
  - Google Maps: `https://maps.app.goo.gl/fdXDQz8pFUWFuuiS6`
  - Facebook (tạm, cũng dùng cho Messenger tới khi có link Page): `https://www.facebook.com/photo/?fbid=122093938226583718&set=a.122093936024583718`
  - Giờ mở cửa: `Luôn mở cửa`

## 3. Ngôn ngữ & nội dung

- Toàn bộ text hiển thị bằng **tiếng Việt có dấu**, giọng văn nhẹ nhàng, lịch sự, xưng "Moli", gọi khách "bạn".
- `<html lang="vi">`. Trang `/` và `not-found` có `metadata` riêng (title, description tiếng Việt) theo API của Next.js 16; layout gốc dùng title template `%s | Moli Nail Đà Lạt`.
- Giữ nguyên thuật ngữ khách dùng: "bộ móng tiền củ", "nude, ánh nhũ, tráng gương", "lens Hàn Quốc", "học viên".
- Nội dung giới thiệu chỉ được viết dựa trên dịch vụ & USP ở REQUIREMENTS mục 4–5.

## 4. Thiết kế (UI)

- **Màu**: chỉ dùng token ở REQUIREMENTS mục 7.1 — `cream #FEFAEE`, `beige #F4ECDF`, `line #EFE8DC`, `tan #B8A08A`, `brown #533D25`, `espresso #3A2B1C`, `error #9A4A3A`. Khai báo ở **ba nơi cùng một bảng màu**: CSS variables trong `app/globals.css`, `@theme` của Tailwind, `ConfigProvider` theme của antd. Không dùng mã màu hex/tên màu Tailwind mặc định (blue, purple, red…) trong component. Không dark mode.
  - `tan` cho đường kẻ, viền/hoạ tiết trang trí và chữ thuần trang trí (`aria-hidden`) — **không** cho chữ mang nghĩa hay icon mang nghĩa (tương phản 2.39:1). Icon dùng `brown`. Ngoại lệ: `tan` làm mảng nền lớn ở nửa phải hero, chữ trên đó **chỉ** `espresso` đặc (5.47:1), không nút/ô nhập trên nền `tan`.
  - Chữ giảm độ mờ: `brown` ≥ `/80`, `espresso` ≥ `/70`. Viền ô nhập liệu: `brown/60` (≥ 3:1); `line` chỉ cho viền card/phân cách.
- Phong cách **tối giản kiểu Hàn** theo REQUIREMENTS mục 7.3: **Soft UI Evolution** (card/form/nút: bóng mềm `shadow-soft`/`shadow-softer`, bo 12–16px, tương tác 200–300ms, có phản hồi khi bấm) + **Nature Distilled** không texture; **Bento** cho khối dịch vụ & mẫu nổi bật ở trang chủ; **Micro-interactions** cho lọc mẫu, lightbox, form, nút Zalo. Nhiều khoảng trắng, ảnh là trọng tâm, ít icon/hoạ tiết.
- **Font**: tiêu đề `Cormorant Garamond`, nội dung `Be Vietnam Pro`, nạp bằng `next/font/google` với `subsets: ['vietnamese']` (+ `latin`). Không dùng Geist; không dùng font script cho nội dung.
- **Logo**: `public/images/main-logo.jpg` (logo thật). Không dùng `temp-logo.png` (quả địa cầu template).
- **Mobile-first**: thiết kế cho 360px trước, kiểm tra tới 1440px. Không tràn ngang. Vùng chạm ≥ 44px.
- Nút liên hệ nổi (Gọi / Zalo / Messenger) có mặt trên **mọi trang** (đặt trong layout gốc).
- Hiệu ứng: tái sử dụng hệ thống `data-reveal` và các class có sẵn trong `app/globals.css` (`reveal-zoom`, `lightbox-fade`, `hero-rise`, `glass-panel` chỉ cho header). Chỉ **một** kiểu chuyển động khi cuộn: ảnh lớn "lắng" vào (`data-reveal` + `reveal-zoom`) — không stagger từng card/từng section. Không hoạ tiết trang trí (vòng tròn, thẻ kính, khung lệch), không eyebrow lặp tiêu đề, không đánh số khi không có thứ tự thật, không lưới thẻ icon-tiêu đề-mô tả. Không thêm thư viện animation. Luôn tôn trọng `prefers-reduced-motion`.
- **Ảnh**:
  - Dùng `next/image`, có `alt` tiếng Việt mô tả đúng nội dung, có `sizes` phù hợp.
  - `public/images/library/` là **kho thô** (tên file Facebook) — không import trực tiếp. Ảnh được dùng phải copy sang thư mục nhóm với tên kebab-case không dấu: `public/images/nail/`, `public/images/tiem/`, `public/images/lens/`, `public/images/khoa-hoc/`.
  - Phân loại ảnh có sẵn: xem REQUIREMENTS mục 6.2. Không đăng nguyên ảnh poster tuyển sinh lên web.

## 5. Kỹ thuật

- Stack cố định: **Next.js 16.4 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + Ant Design 6** (`@ant-design/nextjs-registry`). **Không thêm dependency mới** nếu chưa hỏi người dùng.
- Next.js 16 có nhiều thay đổi — **đọc tài liệu trong `node_modules/next/dist/docs/` trước khi dùng API** (đặc biệt: `cacheComponents` đang bật, `partialPrefetching`, Server Actions, metadata, forms, `next/image`). Không viết theo trí nhớ của Next 13/14.
- Mặc định là **Server Component**. Chỉ thêm `'use client'` cho phần thật sự tương tác (form, lightbox, bộ lọc, observer animation, nút nổi nếu cần) và tách component client nhỏ nhất có thể.
- **Form** (đặt lịch, đăng ký học):
  - Validate ở cả client và server (Server Action); schema/hàm validate dùng chung đặt trong `lib/`.
  - Bắt buộc họ tên + SĐT. SĐT VN: `0` + 9 số, chấp nhận khoảng trắng/dấu chấm (chuẩn hoá trước khi kiểm tra).
  - Hiển thị trạng thái đang gửi / thành công / lỗi bằng tiếng Việt.
  - Luôn có phương án dự phòng "Gọi / Zalo".
  - Chưa có kênh nhận thật (REQUIREMENTS Q9) → không giả vờ đã gửi email/Zalo; ghi `TODO(DEMO-DATA)` tại chỗ xử lý submit.
- Layer CSS đã khai báo `theme, base, antd, components, utilities` — giữ nguyên thứ tự để Tailwind và antd không đè nhau. Ưu tiên Tailwind cho layout, antd cho component phức tạp (Form, DatePicker, Select, Image preview…).
- Cấu trúc thư mục: `app/` (route), `components/` (`layout/`, `sections/`, `ui/`), `data/`, `lib/`, `public/images/<nhóm>/`.
- Đặt tên: component PascalCase, file component `PascalCase.tsx`, data/lib `kebab-case.ts`. Comment trong code được phép viết tiếng Việt.
- Không để `console.log`, code chết, file template thừa (`public/*.svg` của Next…) khi đã không dùng.

## 6. Trước khi báo "xong"

1. Đối chiếu checklist **Definition of Done** (REQUIREMENTS mục 11) cho phần vừa làm.
2. Chạy `npm run lint` và `npm run build` — phải pass, báo lại kết quả thật.
3. Kiểm tra lại mọi thông tin liên hệ hiển thị khớp `lib/site-config.ts`; tìm (grep) để chắc không có SĐT/địa chỉ hardcode và không có thông tin mẫu sai của poster.
4. Kiểm tra mọi dữ liệu mẫu mới có `TODO(DEMO-DATA)`.
5. Nếu thêm/đổi phạm vi, màu, font, route hay dữ liệu chuẩn → cập nhật [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) **và** file rules này trong cùng thay đổi. Khi dọn xong một dòng ở REQUIREMENTS mục 9 → cập nhật bảng đó.
