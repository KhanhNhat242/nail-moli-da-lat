// Tranh nét mảnh hai bông hoa — thuần trang trí cho nửa phải hero (REQUIREMENTS 7.3).
// Tự vẽ bằng SVG, màu theo currentColor, ẩn với trình đọc màn hình.

export function FlowerLineArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 340"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Thân chính & thân phụ */}
      <path d="M120 340C118 290 112 250 116 200C119 165 126 140 124 110" />
      <path d="M119 318C128 296 146 270 160 240" />

      {/* Bông lớn */}
      <path d="M124 110C112 92 112 62 124 40C136 62 136 92 124 110Z" />
      <path d="M124 110C102 104 84 86 80 60C100 62 116 80 124 110" />
      <path d="M124 110C146 104 164 86 168 60C148 62 132 80 124 110" />
      <path d="M120 108C96 116 70 110 56 92C78 86 104 92 120 108" />
      <path d="M128 108C152 116 178 110 192 92C170 86 144 92 128 108" />
      <path d="M124 100L124 58M110 98C104 86 98 76 92 70M138 98C144 86 150 76 156 70" />

      {/* Bông nhỏ */}
      <path d="M160 240C156 222 162 204 176 194C182 210 176 228 160 240Z" />
      <path d="M160 240C150 226 136 220 122 222C130 236 146 242 160 240Z" />
      <path d="M160 240C172 232 188 232 198 238C188 248 172 248 160 240Z" />

      {/* Lá */}
      <path d="M116 228C96 220 80 204 76 184C96 188 112 206 116 228Z" />
      <path d="M116 228C104 212 90 198 78 186" />
      <path d="M118 282C136 272 152 270 168 276C154 290 136 292 118 282Z" />
      <path d="M118 282C134 278 150 276 166 277" />
    </svg>
  )
}
