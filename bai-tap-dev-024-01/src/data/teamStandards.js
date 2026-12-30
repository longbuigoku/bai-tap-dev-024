export const ASSET_CATEGORIES = [
  {
    id: 'naming',
    label: '1. Đặt tên & Cấu trúc thư mục',
    shortLabel: 'Đặt tên & Thư mục',
    description:
      'Đảm bảo tên file nhất quán, an toàn trên Linux CI/CD, đặt đúng thư mục Vite và truy vết được về bản thiết kế.',
  },
  {
    id: 'raster',
    label: '2. Hình ảnh Raster (PNG/JPG/WebP/AVIF)',
    shortLabel: 'Ảnh Raster',
    description:
      'Kiểm soát định dạng, kích thước, mật độ điểm ảnh, nén dung lượng, hệ màu sRGB và tỉ lệ khung hình.',
  },
  {
    id: 'svg',
    label: '3. Icon & Vector SVG',
    shortLabel: 'Icon & SVG',
    description:
      'Đảm bảo SVG là vector sạch, tối ưu bằng SVGO, không xung đột ID trong DOM và hỗ trợ đổi màu theo theme.',
  },
  {
    id: 'font',
    label: '4. Font & Typography',
    shortLabel: 'Font',
    description:
      'Kiểm tra định dạng WOFF2, hỗ trợ đầy đủ dấu tiếng Việt, đủ font-weight thật và bản quyền webfont.',
  },
  {
    id: 'media',
    label: '5. Video, Lottie & Media động',
    shortLabel: 'Media động',
    description:
      'Tối ưu thời gian tải, đảm bảo autoplay hoạt động trên trình duyệt và không gây giật lag hay nhảy layout.',
  },
  {
    id: 'handoff',
    label: '6. Bản quyền, Accessibility & Sign-off',
    shortLabel: 'Bản quyền & A11y',
    description:
      'Rà soát license, độ tương phản, alt text, biến thể Light/Dark và xác nhận bản Final trước khi merge.',
  },
];

export const FORMAT_STANDARDS = [
  {
    purpose: 'Ảnh chụp, Hero Banner, Thumbnail',
    preferred: 'WebP / AVIF',
    fallback: 'JPG (progressive)',
    maxSize: 'Hero ≤ 250KB • Card ≤ 100KB',
    note: 'Xuất đúng kích thước hiển thị (tối đa @2x), hệ màu sRGB.',
  },
  {
    purpose: 'Ảnh có nền trong suốt / Đồ họa chi tiết',
    preferred: 'WebP (lossy/lossless)',
    fallback: 'PNG-8 / PNG-24 đã nén',
    maxSize: '≤ 150KB (≤ 300KB nếu hero)',
    note: 'Trim sạch viền trong suốt thừa để tránh lệch căn chỉnh CSS.',
  },
  {
    purpose: 'UI Icon, Logo, Minh họa phẳng',
    preferred: 'SVG (tối ưu SVGO)',
    fallback: 'WebP / PNG @2x (chỉ khi quá phức tạp)',
    maxSize: 'Icon ≤ 5KB • Illustration ≤ 40KB',
    note: 'Có viewBox, bỏ width/height cố định với UI icon, dùng currentColor.',
  },
  {
    purpose: 'Webfont',
    preferred: 'WOFF2 (variable hoặc subset)',
    fallback: 'WOFF (trình duyệt cũ đặc thù)',
    maxSize: '≤ 120KB / weight (hoặc ≤ 250KB variable)',
    note: 'Bắt buộc có Vietnamese subset và đủ font-weight theo thiết kế.',
  },
  {
    purpose: 'Background Video (autoplay loop)',
    preferred: 'MP4 (H.264) + WebM (VP9)',
    fallback: 'Ảnh poster tĩnh khi reduce-motion',
    maxSize: '≤ 2.5MB (khuyến nghị 5–12s)',
    note: 'Strip bỏ audio track, kèm ảnh poster cùng kích thước.',
  },
  {
    purpose: 'Animation vector (Lottie)',
    preferred: 'JSON đã nén / dotLottie (.lottie)',
    fallback: 'SVG/CSS animation đơn giản',
    maxSize: '≤ 100KB',
    note: 'Không nhúng ảnh bitmap base64 bên trong JSON.',
  },
  {
    purpose: 'OG Image / Social Share',
    preferred: 'JPG / PNG',
    fallback: 'Không dùng WebP/AVIF cũ cho bot cũ',
    maxSize: '≤ 300KB (1200×630px)',
    note: 'Kiểm tra hiển thị trên Zalo, Facebook, Slack trước khi release.',
  },
];

export const FOLDER_RULES = [
  {
    location: 'src/assets/',
    usage: 'Asset import qua ES module (import hero from "./assets/hero.webp")',
    pros: 'Vite tự hash tên file (cache-busting an toàn), inline base64 file nhỏ, báo lỗi build ngay nếu gõ sai đường dẫn.',
    whenToUse: 'Mặc định cho hầu hết ảnh UI, minh họa, icon SVG và font đóng gói cùng app.',
  },
  {
    location: 'public/',
    usage: 'Tham chiếu tuyệt đối hoặc qua import.meta.env.BASE_URL',
    pros: 'Giữ nguyên tên file cố định cho các bên thứ 3 hoặc file hệ thống cần URL tĩnh.',
    whenToUse: 'favicon.ico, robots.txt, manifest.json, og-image.jpg, file tải về hoặc PDF tĩnh.',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  ASSET_CATEGORIES.map((category) => [category.id, category]),
);
