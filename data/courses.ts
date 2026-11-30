// Nội dung khóa học lấy từ poster tuyển sinh của chính tiệm (REQUIREMENTS mục 8).
// TODO(DEMO-DATA): xác nhận với khách — số buổi, lịch khai giảng, học phí chưa có (Q3).
// Chưa đưa "chứng chỉ sau khóa học" và "thực hành 100%" lên web cho tới khi khách xác nhận.

export const courseSlogan = 'Học nail chuyên nghiệp – Tự tin làm chủ tay nghề'

export const courseIntro =
  'Moli mở lớp đào tạo học viên ngay tại tiệm, giáo trình đi từ cơ bản đến nâng cao, dành cho người mới lẫn kỹ thuật viên muốn nâng tay nghề.'

/** Kỹ thuật trọng tâm hiển thị ở trang chủ */
export const courseHighlights: string[] = [
  'Chăm sóc móng cơ bản',
  'Sơn gel, sơn thường',
  'Vẽ móng nghệ thuật',
  'Đắp gel, đắp bột & tạo form',
]

/** Toàn bộ nội dung khóa học theo poster — dùng cho trang /khoa-hoc */
export const courseCurriculum: string[] = [
  'Chăm sóc móng cơ bản',
  'Sơn gel, sơn thường',
  'Vẽ móng nghệ thuật',
  'Đắp gel, đắp bột',
  'Nail design nâng cao',
  'Đính đá, charm, phụ kiện',
  'Kỹ thuật tạo form',
  'Và nhiều kỹ thuật khác',
]

export const courseAudience: string[] = [
  'Người mới bắt đầu muốn học nghề',
  'Những ai đam mê nail, yêu thích làm đẹp',
  'Kỹ thuật viên muốn nâng cao tay nghề',
  'Chủ tiệm muốn đào tạo bài bản cho nhân viên',
]

/** "Vì sao chọn Moli" theo poster — đã bỏ "chứng chỉ" và "thực hành 100%" (chưa xác minh, Q3) */
export const courseReasons: { title: string; text: string }[] = [
  { title: 'Giáo trình bài bản', text: 'Đi từ cơ bản đến nâng cao, học chắc từng bước.' },
  { title: 'Thực hành trên mẫu thật', text: 'Luyện tay ngay tại tiệm để quen với khách thật.' },
  { title: 'Cập nhật xu hướng', text: 'Theo kịp các mẫu móng kiểu Hàn đang được yêu thích.' },
]

// TODO(DEMO-DATA): xác nhận với khách — chưa có số buổi, lịch khai giảng, học phí (Q3).
export const courseTuitionNote = 'Liên hệ để nhận học phí và lịch khai giảng gần nhất.'

/** Lựa chọn "khóa quan tâm" cho form đăng ký — dựng từ nhóm học viên trên poster.
 *  TODO(DEMO-DATA): xác nhận với khách — tên các khóa học thật. */
export const courseInterestOptions: string[] = [
  'Học nail từ cơ bản (người mới)',
  'Nâng cao tay nghề (kỹ thuật viên)',
  'Đào tạo cho nhân viên tiệm',
  'Chưa chắc, cần Moli tư vấn',
]
