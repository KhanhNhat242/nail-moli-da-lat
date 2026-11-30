# Yêu cầu dự án — Website Moli Nail Đà Lạt

> **Nguồn chính:** Phiếu Dev 79 – NAIL MOLI ĐÀ LẠT (file `nails-moli-da-lat.pdf`, sale ghi, ngày giao hồ sơ 26/11/2026).
> **Nguồn phụ:** logo và ảnh tiệm đã tải về `public/images/` (lấy từ Drive/Facebook của tiệm) — xem [mục 6](#6-tài-nguyên-logo--ảnh).
>
> Tài liệu này là **nguồn sự thật duy nhất** về phạm vi dự án. Mọi tính năng, nội dung, màu sắc, route phải bám theo đây.
> Thông tin nào phiếu **không ghi** → nằm ở [mục 10. Câu hỏi mở](#10-câu-hỏi-mở--thông-tin-còn-thiếu), **không được tự bịa**.
> Muốn đổi phạm vi → cập nhật file này **trước**, rồi mới code (xem `CLAUDE.md`).

---

## 1. Thông tin phiếu

| Trường | Giá trị |
|---|---|
| STT phiếu | 79 |
| Dev phụ trách | _(ô vàng — dev chọn tên)_ |
| Trạng thái demo | _(ô vàng — dev chọn)_ |
| Link demo | _(ô vàng — dev dán link)_ |
| Trạng thái gửi sale | _(ô vàng — chọn "Xong - chờ sale gửi" thì phiếu tự đóng)_ |
| Ngày giao hồ sơ | 26/11/2026 |
| **Hạn giao demo** | **26/11/2026** (trùng ngày giao hồ sơ — tính đến 27/11/2026 đã **quá hạn**, cần báo sale) |
| Sale phụ trách | Khánh Duy |
| Mã DN (file sale) | DN0084 |
| Khách đồng ý xem demo | Có |
| Ưu tiên (GĐ chọn) | _(trống)_ |
| Lưu ý / điều cần tránh | _(trống)_ |
| Website tham khảo khách thích | _(trống)_ |
| Ngày gửi khách / Phản hồi của khách / Nhắc | _(trống)_ |

---

## 2. Thông tin doanh nghiệp (dữ liệu chuẩn)

Các giá trị dưới đây là **chuẩn duy nhất**, chỉ khai báo trong `lib/site-config.ts`.

| Trường | Giá trị |
|---|---|
| Tên doanh nghiệp (phiếu) | NAIL MOLI ĐÀ LẠT |
| **Tên hiển thị trên web** | **Moli Nail Đà Lạt** |
| Các tên khác đang dùng | "Nails Moli Đà Lạt" (phiếu); "MOLI – Nails & More" (logo); "MoLi Nail – Academy", "Mo Li Nail Studio" (poster khóa học) |
| Slogan trên logo | NAILS & MORE |
| Người liên hệ / tên Facebook | Lens Nail - Moli Khả Ái |
| Ngành | Spa / Thẩm mỹ / Làm đẹp |
| Địa chỉ đầy đủ | 34 Hải Thượng, Cam Ly - Đà Lạt, Lâm Đồng 66100, Việt Nam |
| Địa chỉ rút gọn | 34 Hải Thượng, Đà Lạt |
| SĐT / Zalo (hiển thị) | 038 888 2386 |
| Link gọi | `tel:+84388882386` |
| Link Zalo | `https://zalo.me/0388882386` |
| Email | lekhahan7777@gmail.com |
| Giờ mở cửa | Luôn mở cửa _(theo Facebook — chờ xác nhận, Q8)_ |
| Facebook | https://www.facebook.com/photo/?fbid=122093938226583718&set=a.122093936024583718 _(đây là link **một bức ảnh**, chưa phải link Page — Q7)_ |
| Messenger | _(chưa có — cần username Page để tạo `https://m.me/<page>`; tạm trỏ về link Facebook ở trên — Q7)_ |
| Google Maps | https://maps.app.goo.gl/fdXDQz8pFUWFuuiS6 |
| Website hiện tại | Không có |
| Ngôn ngữ | Tiếng Việt (duy nhất) |

> ⚠️ Poster tuyển sinh trong kho ảnh có ghi **"0123 456 789", "123 Đường ABC, Quận 1, TP.HCM", "@moli.nail.studio"** — đó là **chữ mẫu của template poster, SAI**. Tuyệt đối không dùng các thông tin này.

---

## 3. Mục tiêu & đối tượng

**Mục tiêu website:** Giới thiệu công ty / dịch vụ. Đây là **website giới thiệu**, **không phải** web bán hàng (không giỏ hàng, không thanh toán online, không tài khoản).

**Khách hàng mục tiêu:**
1. Nữ 18–35 tuổi ở Đà Lạt: sinh viên, nhân viên văn phòng, **khách du lịch** muốn làm móng đẹp khi đi chơi.
2. Người muốn **học nghề nail** tại Đà Lạt.

**Hệ quả thiết kế:**
- **Mobile-first** — khách đến từ Facebook / Zalo / Google Maps trên điện thoại.
- Nút **Gọi / Zalo / Messenger** và **Đặt lịch** luôn trong tầm tay.
- Chỉ đường rõ ràng (bản đồ + nút mở Google Maps) cho khách du lịch.
- Có lối đi riêng, dễ thấy cho người muốn học nghề (trang Khóa học + form đăng ký).

---

## 4. Sản phẩm / dịch vụ chính

1. **Làm nail, thiết kế móng**: sơn gel, vẽ, đính đá, mẫu theo mùa như **"bộ móng tiền củ"**.
2. **Bán lens Hàn Quốc** (kính áp tròng).
3. **Đào tạo học viên làm nail**.

Thuật ngữ phải giữ nguyên như khách dùng: "bộ móng tiền củ", "nude, ánh nhũ, tráng gương", "lens Hàn Quốc", "học viên".

## 5. Điểm mạnh / khác biệt (USP)

- Làm nail, bán lens và dạy nghề **ở cùng một tiệm**.
- Mẫu móng **kiểu Hàn**: nude, ánh nhũ, tráng gương.
- Có **lớp đào tạo học viên**.
- **Địa chỉ trung tâm**: 34 Hải Thượng, Đà Lạt.

> Chỉ dùng đúng các USP này. **Cấm** thêm số liệu/khẳng định không có nguồn: "10 năm kinh nghiệm", "5000+ khách", "chứng nhận quốc tế", giải thưởng, đánh giá 5 sao / testimonial giả, khuyến mãi tự nghĩ ra.

---

## 6. Tài nguyên (logo & ảnh)

**Drive gốc (logo + ảnh/tư liệu, cùng một thư mục):** https://drive.google.com/drive/u/0/folders/14eBctvW1lJ33V8i9rdNp1bpZLhOxsi8O

### 6.1 Logo

- `public/images/main-logo.jpg` — **logo thật** (960×960): vòng tròn + chữ lồng "ML", chữ "MOLI", slogan "NAILS & MORE"; nền kem `#FEFAEE`, nét nâu `#533D25`.
- `public/images/temp-logo.png` — icon quả địa cầu xanh của template cũ → **không dùng**, xóa khi dựng xong header/favicon.
- Chưa có bản logo nền trong suốt / SVG → hỏi khách (Q5). Tạm thời đặt logo JPG trên nền `cream` để không lộ viền.

### 6.2 Kho ảnh thô `public/images/library/` (28 ảnh, tên file gốc từ Facebook)

Phân loại sơ bộ (dev kiểm tra lại khi gắn tag cho bộ sưu tập):

| Nhóm | Ảnh số (theo thứ tự tên file) | Ghi chú |
|---|---|---|
| Móng nude / pastel nhẹ | 3, 12, 16, 18, 20, 25 | French nude, chấm bi, cherry, hoa nhỏ |
| Móng tráng gương / chrome / ánh nhũ | 5, 7, 10, 23, 24, 27 | Xám-xanh mắt mèo, đỏ rượu ánh nhũ, trắng ngọc trai |
| Móng chrome tối + đính đá / charm | 19, 21, 22, 28 | Bạc ánh kim, charm nổi |
| Móng vẽ nghệ thuật / 3D | 1, 2, 4, 6, 11, 13, 26 | Vẽ hoa, xoáy trừu tượng, nơ, ong, trái cây |
| Không gian tiệm | 15, 17 | Quầy và ghế làm móng — dùng cho trang chủ / khóa học / liên hệ |
| Poster tuyển sinh khóa học | 8, 9, 14 | **Không** đăng nguyên poster lên web (8 chứa SĐT/địa chỉ mẫu sai; 8, 9 có người mẫu không rõ là ai). Chỉ lấy **nội dung chữ** — xem mục 8.F5 |

- Ảnh số 13 (khung móng úp trong hộp) có watermark nhỏ không phải của Moli → xác nhận đây là mẫu của tiệm trước khi dùng (Q6).
- **Ảnh lens** (người dùng bổ sung 30/11/2026, `public/images/lens/`, 8 ảnh ghép mắt + lens tông xám / xanh dương / xanh lá — **chưa xác nhận là sản phẩm của tiệm**, Q2):
  - Đang dùng 6 ảnh (đã đổi tên kebab-case): `xam-tu-nhien`, `xam-sang`, `xam-xanh-anh-nau`, `xanh-duong-xam`, `xanh-duong-sang`, `xanh-la-reu`. Hiển thị kèm nhãn "Ảnh tham khảo" cho tới khi khách xác nhận.
  - `cd7963e8…jpg` có watermark thương hiệu **"EYESHARE"** → **không dùng** (quy tắc không hiển thị thương hiệu chưa xác nhận).
  - `d804b71c…jpg` (xám xanh băng) gần giống `xanh-duong-xam` → để dự phòng, chưa dùng.
- Chưa có ảnh "bộ móng tiền củ" → hỏi khách (Q6).
- Quy ước: `library/` là kho thô, **không import trực tiếp** vào trang. Ảnh được dùng phải copy/đổi tên sang thư mục nhóm, tên kebab-case không dấu, ví dụ `public/images/nail/trang-guong-01.jpg`, `public/images/tiem/khong-gian-01.jpg`.

---

## 7. Thiết kế

- **Màu chủ đạo:** kem/be và nâu, **theo logo**.
- **Phong cách:** nhẹ nhàng, sang, **tối giản kiểu Hàn** — nhiều khoảng trắng, góc bo mềm, bóng rất nhẹ, ảnh là trọng tâm, ít icon/hoạ tiết.
- Poster khóa học của tiệm (ảnh 8, 9, 14) là tham chiếu tốt cho tông màu & typography: serif mảnh tương phản cao cho tiêu đề, sans-serif gọn cho nội dung, nền kem ấm, chữ nâu.
- Không dark mode.

### 7.1 Bảng màu (bắt buộc — chỉ dùng các token này)

| Token | Mã | Dùng cho | Nguồn |
|---|---|---|---|
| `cream` | `#FEFAEE` | Nền chính | Nền logo |
| `beige` | `#F4ECDF` | Nền section xen kẽ, card | Phái sinh |
| `line` | `#EFE8DC` | Viền, đường kẻ | Đã có trong `globals.css` |
| `tan` | `#B8A08A` | Đường kẻ, viền/hoạ tiết trang trí, chữ **thuần trang trí** (`aria-hidden`); **mảng nền lớn** của hero (chữ trên đó chỉ dùng `espresso` đặc) | Màu chữ "NAIL" trên poster |
| `brown` | `#533D25` | Nút chính, tiêu đề, logo | Nét logo |
| `espresso` | `#3A2B1C` | Chữ nội dung | Phái sinh (đậm hơn `brown`) |

- Chữ nội dung dùng `espresso` hoặc `brown` trên nền `cream`/`beige` (tương phản đạt WCAG AA). Khi giảm độ mờ: `brown` ≥ 80%, `espresso` ≥ 70% (đều ≥ 4.5:1 trên cả `cream` và `beige`).
- **`tan` không đạt tương phản khi làm chữ** (2.39:1 trên `cream`, 2.12:1 trên `beige` — dưới cả mức 3:1 cho chữ lớn). Vì vậy `tan` **không** dùng cho chữ mang nghĩa ở mọi cỡ và icon mang nghĩa (Gọi, Zalo, bản đồ, đồng hồ, USP…). Icon dùng `brown`.
- `tan` **được** làm mảng nền lớn (hiện chỉ ở nửa phải hero) với điều kiện chữ/icon trên nền đó là `espresso` **đặc, không giảm độ mờ** (5.47:1). `brown` trên `tan` chỉ 4.09:1 → chỉ cho chữ ≥ 24px; `cream` trên `tan` (2.39:1) và `espresso` có độ mờ (≤ 4.2:1) bị cấm. Không đặt nút/ô nhập trên nền `tan`.
- `line` (1.17:1) chỉ dùng cho viền card / đường phân cách trang trí. **Viền ô nhập liệu** (input, select, date/time picker) phải đạt ≥ 3:1 → dùng `brown` độ mờ 60% (3.28:1 trên `cream`, 3.13:1 trên `beige`) — không thêm token mới.
- Trạng thái lỗi form: dùng sắc nâu đỏ trầm duy nhất `#9A4A3A` (`error`); trạng thái thành công dùng `brown`. Không thêm màu khác.

### 7.2 Typography

- Font phải có subset **`vietnamese`** và phải nạp subset đó trong `next/font`.
- Tiêu đề: **Cormorant Garamond** (serif mảnh, gần chữ "MOLI" trên logo).
- Nội dung: **Be Vietnam Pro**.
- Không dùng font script/viết tay cho nội dung.

### 7.3 Phong cách giao diện áp dụng (chốt 30/11/2026)

| Mức | Style | Áp dụng | Ghi chú |
|---|---|---|---|
| Chính | **Soft UI Evolution** | Ngôn ngữ component trên mọi route: card, form, nút | Bóng mềm nhiều lớp, bo góc 12–16px, chuyển động tương tác 200–300ms, focus rõ. **Không** lấy palette pastel của style. |
| Chính | **Nature Distilled** (bỏ texture) | Tông màu & không khí: nền kem, chữ nâu, easing ease-out chậm | Chỉ dùng bảng màu 7.1; **không** grain/texture, không terracotta. |
| Bổ trợ | **Bento Box Grid** | Trang chủ: khối mẫu móng nổi bật (khối 3 dịch vụ đã chuyển sang 3 cột bằng nhau, xem 8.1 #3) | Lưới bất đối xứng 1×1 / 2×1 / 2×2, hover phóng ≤ 1.03. |
| Bổ trợ | **Micro-interactions** | Lọc bộ sưu tập, lightbox (vuốt trên mobile), "Đặt lịch mẫu này" điền sẵn form, "Hỏi mua qua Zalo", kiểm tra SĐT khi nhập, nút nổi Gọi/Zalo/Messenger | Phản hồi khi bấm; form chỉ báo "đã ghi nhận" + nút Gọi/Zalo (Q9). |
| Nền tảng | **Accessible & Ethical** | Vùng chạm ≥ 44px, label form, focus rõ, `prefers-reduced-motion`, tương phản 7.1 | "Ethical": không bịa USP/số liệu, không đưa "chứng chỉ" / "thực hành 100%" khi chưa xác nhận. |

- Trang lens (F4): lưới card Soft UI trung tính (ảnh, tên, giá, nút "Hỏi mua qua Zalo"); không phong cách vui nhộn, không lời khuyên y tế.
- **Hero (theo ảnh tham chiếu người dùng gửi 30/11/2026):** nền chia đôi `cream` | `tan`; ảnh móng khung bo tròn dạng viên thuốc nằm giữa đường chia; chữ "NAILS" dọc cỡ lớn làm nền mờ (thuần trang trí); tiêu đề + nút bên trái, "Nails & More" + mô tả bên phải; tranh nét mảnh hoa (line-art SVG tự vẽ, trang trí) góc phải dưới. Hiệu ứng: ảnh giữa dịch nhẹ và phóng nhẹ theo hướng con trỏ chuột (chỉ thiết bị có chuột, tắt khi `prefers-reduced-motion`). Tiêu đề hero và "Nails & More" dùng hiệu ứng **WarpText** (chữ uốn nhẹ theo nhiễu + thấu kính theo con trỏ, gợn sóng khi bấm) bằng WebGL2 thuần — không thêm thư viện; chữ thật vẫn trong DOM, tự về chữ thường khi không có WebGL; tĩnh khi `prefers-reduced-motion`. Đây là ngoại lệ có chủ đích cho quy tắc "không hoạ tiết" bên dưới — chỉ áp dụng trong hero.
- **Giới thiệu (theo poster người dùng gửi 30/11/2026):** được dùng danh sách USP có icon trong vòng tròn, dải chữ nền nâu, ảnh polaroid nghiêng, huy hiệu tròn, hoa nét mảnh; hoa nét mảnh và ảnh polaroid có chuyển động "nổi bồng bềnh" chậm, lặp (yêu cầu người dùng 30/11/2026; tắt khi `prefers-reduced-motion`) — ngoại lệ có chủ đích cho quy tắc "không lưới icon-tiêu đề-mô tả / không hoạ tiết", chỉ trong section này.
- **Chống "AI slop" (rà soát 30/11/2026):** không eyebrow lặp lại tiêu đề; không đánh số "01, 02…" khi không có thứ tự thật; không lưới thẻ icon-tiêu-đề-mô-tả đồng loạt (dùng danh sách có đường kẻ mảnh); không hoạ tiết trang trí (vòng tròn bồng bềnh, thẻ kính, khung lệch, hiệu ứng nhấp nháy); chỉ một kiểu chuyển động khi cuộn (ảnh "lắng" vào). Tiêu đề section căn trái, đoạn dẫn bên phải trên desktop.
- **Tránh:** Exaggerated Minimalism, Minimalist Monochrome, 3D Product Preview, Claymorphism, Vintage Analog / E-Ink / Anti-Polish, Y2K / Gen Z Chaos / Vibrant Block-based.

---

## 8. Chức năng bắt buộc

| # | Chức năng | Yêu cầu chi tiết |
|---|---|---|
| F1 | **Bảng giá nail** | Dịch vụ nail theo nhóm (sơn gel, vẽ, đính đá, mẫu theo mùa…) kèm giá. Ghi rõ "Giá tham khảo" khi còn là dữ liệu mẫu. CTA "Đặt lịch". |
| F2 | **Bộ sưu tập mẫu móng** | Lưới ảnh mẫu móng; lọc theo phong cách (tất cả / nude / ánh nhũ – tráng gương / đính đá / vẽ nghệ thuật / theo mùa); bấm xem ảnh lớn (lightbox). CTA "Đặt lịch mẫu này". |
| F3 | **Đặt lịch online** | Form: họ tên\*, SĐT\*, dịch vụ, ngày, giờ, ghi chú, ô xác nhận\* (Moli cam kết bảo mật thông tin khách cung cấp và chỉ dùng đúng mục đích theo quy định pháp luật — phải tick mới gửi được). Validate client + server. Thông báo gửi / thành công / lỗi bằng tiếng Việt. Luôn kèm phương án dự phòng "Gọi / Zalo". |
| F4 | **Trang lens Hàn** | Danh sách mẫu lens: ảnh, tên, giá (và thông tin mô tả trung tính như màu/độ dãn nếu khách cung cấp). Mỗi mẫu có **nút "Hỏi mua qua Zalo"**. Không giỏ hàng, không "Mua ngay", không thanh toán. Không đưa lời khuyên / khẳng định y tế. |
| F5 | **Trang khóa học nail** | Nội dung khóa học, đối tượng, học phí, **form đăng ký học** (họ tên\*, SĐT\*, khóa quan tâm, ghi chú) — cùng quy tắc validate/thông báo như F3. |
| F6 | **Liên hệ nhanh** | Nút **Gọi**, **Zalo**, **Messenger** nổi/cố định trên **mọi trang**, luôn thấy trên mobile, vùng chạm ≥ 44px. |
| F7 | **Google Maps** | Bản đồ nhúng vị trí 34 Hải Thượng + nút "Chỉ đường" mở link Google Maps chuẩn ở mục 2. |

### Nội dung khóa học có sẵn (từ poster tuyển sinh của tiệm — ảnh 8, 9, 14)

Được phép dùng làm nội dung trang `/khoa-hoc` (nguồn: tài liệu của chính tiệm), **vẫn đánh dấu TODO xác nhận**:

- Khẩu hiệu: "Học nail chuyên nghiệp – Tự tin làm chủ tay nghề".
- **Nội dung khóa học:** Chăm sóc móng cơ bản · Sơn gel, sơn thường · Vẽ móng nghệ thuật · Đắp gel, đắp bột · Nail design nâng cao · Đính đá, charm, phụ kiện · Kỹ thuật tạo form · Và nhiều kỹ thuật khác.
- **Dành cho:** Người mới bắt đầu muốn học nghề · Những ai đam mê nail, yêu thích làm đẹp · Kỹ thuật viên muốn nâng cao tay nghề · Chủ tiệm muốn đào tạo bài bản cho nhân viên.
- **Vì sao chọn Moli:** Giáo trình bài bản (từ cơ bản đến nâng cao) · Thực hành trên mẫu thật · Cập nhật xu hướng.
- "Chứng chỉ sau khóa học" và "Thực hành 100%" có trên poster nhưng là **khẳng định cần kiểm chứng** → **chưa đưa lên web** cho tới khi khách xác nhận (Q3).
- Chưa có: số buổi, thời lượng, lịch khai giảng, học phí → dữ liệu mẫu hoặc "Liên hệ để nhận học phí".

### Nội dung chung

- **Website một trang (one-page)** — quyết định 30/11/2026 theo yêu cầu người dùng: mọi chức năng F1–F7 nằm trên cùng trang `/`, điều hướng bằng anchor (`/#id`).
- Header: logo, menu 6 mục trỏ tới các section (Giới thiệu · Bảng giá · Bộ sưu tập · Lens Hàn Quốc · Khóa học · Liên hệ) + nút "Đặt lịch" → `#dat-lich`; mục đang xem được đánh dấu khi cuộn.
  - **Khi đang ở trong hero:** header trong suốt trên desktop (hero kéo lên nằm dưới header, băng rôn chữ dọc cao hết hero; hero cao bằng màn hình nhưng tối đa 760px + header để màn hình lớn không bị hero quá cao), nền cream trên mobile, không viền, ẩn nút "Đặt lịch" (hero đã có CTA), menu dồn sang phải (logo giữ bên trái), chữ menu `espresso` đặc vì nằm trên nền tan. Cuộn qua hết hero → header trở về như cũ (nền kính, viền, nút "Đặt lịch", menu ở giữa) kèm chuyển động; tắt chuyển động khi `prefers-reduced-motion`.
- Footer: tên, địa chỉ, SĐT, email (không hiển thị giờ mở cửa — yêu cầu người dùng 30/11/2026; giờ mở cửa vẫn có ở section Liên hệ), link Facebook/Zalo/Maps, liên kết nhanh tới các section.

### 8.1 Sơ đồ trang (route & section) — chỉ có đúng các route này

| Route | Nội dung |
|---|---|
| `/` | Trang duy nhất, gồm các section theo thứ tự bên dưới |
| `not-found` | 404 tiếng Việt |

| # | Section (`id`) | Chức năng | Nền |
|---|---|---|---|
| 1 | Hero (`top`) | Ảnh móng thật + tên + CTA đặt lịch (bố cục chia đôi, xem 7.3) | cream \| tan |
| 2 | Giới thiệu & USP (`gioi-thieu`) | Bố cục kiểu poster (ảnh tham chiếu người dùng gửi 30/11/2026): trái — tagline nhỏ, chữ "MOLI" rất lớn + "nail" nghiêng (Cormorant italic, không dùng font script), dải nâu "Nhẹ nhàng · Chỉn chu · Tinh tế", đoạn giới thiệu, 4 USP (chỉ tiêu đề) xếp lưới 2×2 có đường kẻ chữ thập ở giữa; phải — ảnh lớn khung bo hữu cơ, 1 ảnh khung polaroid nghiêng, huy hiệu tròn "Nails & More"; hoa nét mảnh đặt ở khoảng trống giữa phía trên section; hoa và polaroid nổi bồng bềnh | beige |
| 3 | Dịch vụ (`dich-vu`) | 3 dịch vụ chính dạng "showcase": 3 thẻ xếp ngang, thẻ đang active rộng & cao hơn (ảnh nền + gradient + tiêu đề, mô tả, link), thẻ còn lại thấp hơn chỉ hiện ảnh. Section được ghim (sticky) khi cuộn: cuộn trong phạm vi section tự chuyển active 1 → 2 → 3; thanh tiến độ + số "1 2 3" ở góc dưới. Bấm thẻ phụ / số để nhảy tới thẻ đó (chuột, bàn phím, cảm ứng). Dẫn tới các section bên dưới | cream |
| 4 | Bảng giá (`bang-gia`) | F1 — bố cục "price list" theo ảnh tham chiếu người dùng gửi 30/11/2026 (giữ bảng màu của dự án, không dùng nền đen): tiêu đề lớn căn giữa + đường kẻ mảnh có dấu ✦, ghi chú giá tham khảo; mỗi nhóm giá là một thẻ viền bo góc (nhãn tiêu đề dạng viên thuốc nền `brown` chữ `cream`, ảnh móng tròn chồng bên trái; danh sách có ký hiệu ✦ trang trí, tên trái — giá phải, chữ "từ"/đơn vị nhỏ dưới giá); các thẻ xếp 2 cột (1 cột trên điện thoại, theo thứ tự dữ liệu, khối hành động ở cuối); khối hành động nổi bật cuối cột trái, "Đính đá & charm" cuối cột phải, hai thẻ cuối giãn để đáy 2 cột thẳng hàng; nút Đặt lịch / Zalo; hoa nét mảnh hai góc. **Không** dùng các huy hiệu cam kết (sản phẩm cao cấp, vệ sinh…) vì chưa có xác nhận | beige |
| 5 | Bộ sưu tập (`bo-suu-tap`) | F2 — mẫu nổi bật, "Xem tất cả" mở toàn bộ ảnh tại chỗ; "Đặt lịch mẫu này" điền sẵn form ở #dat-lich (`/?mau=<id>#dat-lich`) | cream |
| 6 | Lens Hàn Quốc (`lens`) | F4 — lưới sản phẩm 4 cột bằng nhau (desktop; 3 cột tablet, 2 cột điện thoại): ảnh vuông (không gắn nhãn trên ảnh), tên trái — giá phải, nút "Hỏi mua qua Zalo" trong từng thẻ. Không giỏ hàng / yêu thích | beige |
| 7 | Đặt lịch · Khóa học · Liên hệ (`dat-lich`, anchor `khoa-hoc`, `lien-he`) | F3 + F5 + F7 gộp một khối: thẻ form bên trái có 2 tab "Đặt lịch làm đẹp" / "Đăng ký khóa học"; cột phải đổi theo tab — tab đặt lịch: địa chỉ, giờ, SĐT/Zalo, email, nút Gọi/Zalo, bản đồ + "Mở chỉ đường"; tab khóa học: nội dung, đối tượng, học phí. Link `#khoa-hoc` tự mở tab khóa học | brown |

- F6 (nút nổi Gọi/Zalo/Messenger) đặt ở layout, luôn hiển thị.
- Các URL cũ `/bang-gia`, `/bo-suu-tap`, `/dat-lich`, `/lens`, `/khoa-hoc`, `/lien-he` **chuyển hướng (redirect)** về section tương ứng trên `/` để link đã chia sẻ không bị hỏng.
- Thêm route hoặc section → phải cập nhật bảng này trước.

### 8.2 Ngoài phạm vi (không làm khi chưa có yêu cầu mới)

Giỏ hàng · thanh toán online · đăng nhập / tài khoản · trang quản trị · blog / tin tức · đa ngôn ngữ · đánh giá/bình luận của khách · chatbot · dark mode.

---

## 9. Hiện trạng repo (ghi nhận 27/11/2026) — việc phải dọn

| Vị trí | Hiện trạng | Phải sửa thành |
|---|---|---|
| `app/layout.tsx` | `title: "Booking Homestay"`, description "Generated by create next app" | Metadata tiếng Việt của Moli Nail Đà Lạt (title template, description) |
| `app/layout.tsx` | `<html lang="en">` | `lang="vi"` |
| `app/layout.tsx` | Geist / Geist Mono chỉ nạp subset `latin` | Cormorant Garamond + Be Vietnam Pro, subset `vietnamese` |
| `app/globals.css` | `--background #fff`, `--foreground #171717`, có khối dark mode `prefers-color-scheme: dark`, `body` dùng Arial | Token màu mục 7.1, bỏ dark mode, font từ `next/font` |
| `app/page.tsx` | `'use client'` + placeholder "Home page..." | Server Component trang chủ thật |
| `app/favicon.ico` | Favicon mặc định Next | Icon từ logo Moli |
| `public/*.svg`, `temp-logo.png` | File của template | Xóa khi không còn dùng |
| `README.md` | README mặc định create-next-app | Hướng dẫn ngắn của dự án |
| Chưa có | `lib/site-config.ts`, `data/*`, `components/*`, provider antd theme | Tạo theo `CLAUDE.md` mục 2 & 5 |

---

## 10. Câu hỏi mở / thông tin còn thiếu

Phiếu ghi rõ: **"Chưa có bảng giá nail, giá lens, học phí, bài giới thiệu"**. Bản demo dùng dữ liệu mẫu, **đánh dấu `// TODO(DEMO-DATA): xác nhận với khách`**, và hỏi khách qua sale (Khánh Duy):

| # | Thiếu | Cách xử lý ở bản demo |
|---|---|---|
| Q1 | Bảng giá nail | Giá mẫu hợp lý cho Đà Lạt, ghi "Giá tham khảo". |
| Q2 | Danh sách, giá lens; xác nhận ảnh lens là hàng tiệm bán | Mẫu lens giả định theo tông màu của ảnh trong `public/images/lens/`, tên trung tính (không dùng tên thương hiệu thật chưa xác nhận), nhãn "Ảnh tham khảo". |
| Q3 | Thời lượng, lịch học, học phí khóa học; xác nhận "chứng chỉ", "thực hành 100%" | Dùng nội dung poster (mục 8); học phí mẫu hoặc "Liên hệ để nhận học phí". |
| Q4 | Bài giới thiệu tiệm | Viết ngắn gọn **chỉ dựa trên** mục 4–5. |
| Q5 | Logo nền trong suốt / SVG | Tạm dùng `main-logo.jpg` trên nền `cream`. |
| Q6 | Ảnh "bộ móng tiền củ", xác nhận ảnh số 13 là mẫu của tiệm, ảnh thêm nếu có | Dùng ảnh trong `library/` đã phân loại ở mục 6.2. |
| Q7 | Link Facebook Page & Messenger | Phiếu chỉ có link **ảnh**. Tạm trỏ Messenger về link FB đang có. |
| Q8 | Giờ mở cửa thực tế | Hiển thị "Luôn mở cửa"; form đặt lịch không giới hạn giờ cho tới khi có khung giờ thật. |
| Q9 | Form đặt lịch / đăng ký học gửi về đâu? | Demo: Server Action validate + trả thông báo thành công, kèm nút Gọi/Zalo dự phòng. Kênh nhận thật (email / Zalo / Google Sheet) chờ xác nhận. |
| Q10 | Tên hiển thị chính thức | Có nhiều cách gọi (mục 2). Dùng **Moli Nail Đà Lạt**, khai báo 1 chỗ trong `site-config`. |
| Q11 | Instagram / TikTok của tiệm | Không có trong phiếu → không hiển thị. (`@moli.nail.studio` trên poster là chữ mẫu, không dùng.) |
| Q12 | Lưu ý / điều cần tránh, Ưu tiên (GĐ chọn), website tham khảo | Trống trên phiếu. |

---

## 11. Tiêu chí hoàn thành bản demo (Definition of Done)

- [ ] Trang `/` có đủ 7 section ở mục 8.1, đáp ứng F1–F7; URL cũ redirect đúng section; có trang 404 tiếng Việt.
- [ ] Toàn bộ nội dung tiếng Việt có dấu đúng, `<html lang="vi">`, mỗi trang có `metadata` riêng (title + description).
- [ ] Thông tin liên hệ (tên, địa chỉ, SĐT, email, giờ, link) **khớp 100%** mục 2 và chỉ lấy từ `lib/site-config.ts`.
- [ ] Không xuất hiện thông tin mẫu sai từ poster ("0123 456 789", "123 Đường ABC", "@moli.nail.studio").
- [ ] Màu chỉ từ bảng mục 7.1 (globals.css, `@theme` Tailwind và theme antd đồng bộ); phong cách tối giản kiểu Hàn; không dark mode.
- [ ] Không còn dấu vết template cũ (mục 9): "Booking Homestay", Geist latin-only, logo quả địa cầu, favicon Next, README mặc định.
- [ ] Logo thật hiển thị ở header, footer, favicon.
- [ ] Hiển thị tốt 360px → 1440px, không tràn ngang, vùng chạm ≥ 44px.
- [ ] Nút Gọi / Zalo / Messenger có trên mọi trang và hoạt động trên mobile.
- [ ] Form đặt lịch & đăng ký học: validate client + server (bắt buộc họ tên + SĐT VN `0` + 9 số), thông báo rõ trạng thái, có nút Gọi/Zalo dự phòng.
- [ ] Mọi ảnh dùng `next/image`, có `alt` tiếng Việt, nằm trong thư mục nhóm (không lấy trực tiếp từ `library/`).
- [ ] Mọi dữ liệu mẫu có `// TODO(DEMO-DATA): xác nhận với khách`.
- [ ] Hiệu ứng tôn trọng `prefers-reduced-motion`.
- [ ] `npm run lint` và `npm run build` chạy không lỗi.
- [ ] Deploy, dán link demo vào ô vàng trên phiếu, cập nhật trạng thái demo / gửi sale.
