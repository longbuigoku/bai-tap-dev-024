export const COMMON_MISTAKES = [
  {
    id: 'ERR-01',
    categoryId: 'raster',
    severity: 'critical',
    title: 'Nhận ảnh PNG 4K chưa nén dùng thẳng cho hero hoặc thumbnail',
    badExample:
      'banner-home.png — kích thước 3840×2160px, dung lượng 4.8MB cho khung hiển thị 1200×675px hoặc card 320px.',
    goodExample:
      'hero-home-desktop.webp — kích thước 1920×1080px, nén q80 còn ~180KB (hoặc card 640px @2x ≤ 80KB).',
    impact:
      'Kéo tụt điểm LCP/Core Web Vitals, ngốn băng thông 4G của người dùng di động và tăng chi phí CDN hàng tháng.',
    prevention:
      'Luôn đối chiếu naturalWidth với kích thước CSS tối đa × 2, chuyển sang WebP/AVIF và chặn vượt ngưỡng bằng checklist/CI.',
    relatedChecklistIds: ['CHK-05', 'CHK-06', 'CHK-07'],
  },
  {
    id: 'ERR-02',
    categoryId: 'naming',
    severity: 'critical',
    title: 'Tên file có dấu tiếng Việt, khoảng trắng, chữ HOA hoặc hậu tố tạm',
    badExample:
      'Ảnh bìa Final (1) copy.PNG, Header Logo.svg, icon_Mũi_Tên_mới.svg',
    goodExample:
      'course-cover-hero.webp, brand-logo-primary.svg, icon-arrow-right.svg',
    impact:
      'Build chạy ngon trên macOS/Windows (không phân biệt hoa/thường) nhưng vỡ import 404 trên Linux CI/CD hoặc bị encode %20 xấu URL.',
    prevention:
      'Quy định bắt buộc kebab-case ASCII thường 100%, không dấu, không khoảng trắng; kiểm tra nhanh bằng validator trước khi commit.',
    relatedChecklistIds: ['CHK-01'],
  },
  {
    id: 'ERR-03',
    categoryId: 'svg',
    severity: 'critical',
    title: 'SVG "ruột PNG" (nhúng base64) hoặc text chưa convert to outlines',
    badExample:
      '<svg>...<image href="data:image/png;base64,iVBORw0KGgo..." /></svg> hoặc <text font-family="SVN-Gilroy">Brand</text>',
    goodExample:
      'Đường <path> vector thuần; chữ trong logo đã outline thành path hoặc tách thành HTML text dùng webfont.',
    impact:
      'File SVG phình hàng trăm KB–vài MB, phóng to bị mờ như ảnh thường; <text> bị lỗi font/lệch vị trí trên máy không cài sẵn font đó.',
    prevention:
      'Mở SVG kiểm tra thẻ <image> và <text>; yêu cầu Design export đúng vector/outline hoặc đổi sang WebP nếu là minh họa 3D/phức tạp.',
    relatedChecklistIds: ['CHK-11', 'CHK-19'],
  },
  {
    id: 'ERR-04',
    categoryId: 'svg',
    severity: 'high',
    title: 'Trùng id="clip0_..." / id="a" giữa nhiều inline SVG trên cùng 1 trang',
    badExample:
      '2 icon inline xuất từ Figma đều chứa <clipPath id="clip0_12_34"> và <g clip-path="url(#clip0_12_34)">.',
    goodExample:
      'Chạy SVGO với plugin prefixIds theo tên file hoặc loại bỏ clipPath thừa không cần thiết.',
    impact:
      'Khi icon đầu tiên bị ẩn (display: none) hoặc render khác kích thước, icon thứ hai bị cắt mất hình hoặc mất màu gradient cực kỳ khó debug.',
    prevention:
      'Tích hợp SVGO/vite-plugin-svgr tự prefix ID hoặc rà soát thẻ <defs> khi inline SVG vào component.',
    relatedChecklistIds: ['CHK-13'],
  },
  {
    id: 'ERR-05',
    categoryId: 'raster',
    severity: 'high',
    title: 'Nhầm hệ màu CMYK (in ấn) hoặc Display P3 gây xỉn/lệch màu trên web',
    badExample:
      'File export thẳng từ Illustrator/Photoshop dùng profile CMYK hoặc Display P3 không embed sRGB.',
    goodExample:
      'Tất cả raster web được Convert to Profile: sRGB IEC61966-2.1 (8-bit/channel).',
    impact:
      'Màu thương hiệu trên trình duyệt trở nên nhợt nhạt, quá gắt hoặc lệch tông rõ rệt giữa macOS Safari và Windows Chrome.',
    prevention:
      'Quy định cấu hình Export preset sRGB trong Figma/Photoshop và kiểm tra color profile trước khi duyệt ảnh hero/brand.',
    relatedChecklistIds: ['CHK-09'],
  },
  {
    id: 'ERR-06',
    categoryId: 'raster',
    severity: 'medium',
    title: 'Thừa khoảng trong suốt (padding rác) hoặc sai bounding box khi export',
    badExample:
      'Logo cao thực tế 32px nhưng xuất kèm khung 500×500px trong suốt; icon thiếu khoảng lề khiến nét stroke bị xén mất 1px.',
    goodExample:
      'Logo được trim sát viền; UI icon căn giữa trên grid vuông đồng nhất (24×24px) có padding quang học chuẩn.',
    impact:
      'Dev phải dùng margin âm hoặc hack CSS để căn thẳng hàng; khoảng cách spacing trên web sai lệch so với Figma.',
    prevention:
      'Kiểm tra asset trên nền tương phản (xám tối/đỏ) và thống nhất một bộ grid kích thước icon cho cả team.',
    relatedChecklistIds: ['CHK-10', 'CHK-12'],
  },
  {
    id: 'ERR-07',
    categoryId: 'raster',
    severity: 'high',
    title: 'Thiếu ảnh biến thể Mobile / Retina @2x hoặc sai aspect-ratio',
    badExample:
      'Chỉ gửi 1 ảnh ngang 16:9 chứa chữ ở hai bên rìa cho banner cả Desktop lẫn Mobile; hoặc chỉ xuất @1x (48×48px) cho avatar lớn.',
    goodExample:
      'Gửi riêng bản Desktop (16:9) & Mobile (4:5 hoặc 1:1) có safe-area; ảnh raster đủ độ nét @2x cho màn hình Retina.',
    impact:
      'Lên màn hình 375px ảnh bị crop cụt đầu/mất chữ, hoặc chữ nhỏ quá không đọc được; ảnh @1x bị mờ nhòe trên MacBook/iPhone.',
    prevention:
      'Dùng thẻ <picture> hoặc srcset cho responsive art-direction và luôn test trên viewport 375px, 768px, 1440px.',
    relatedChecklistIds: ['CHK-06', 'CHK-08', 'CHK-22'],
  },
  {
    id: 'ERR-08',
    categoryId: 'font',
    severity: 'high',
    title: 'Webfont thiếu bộ dấu tiếng Việt hoặc thiếu weight thật (gây faux-bold)',
    badExample:
      'Chỉ nhận file Font-Regular.ttf (không có glyph tiếng Việt ư/ơ/đ/ắ hoặc thiếu file Medium 500 / Bold 700).',
    goodExample:
      'Font WOFF2 đã subset Vietnamese + Latin, đủ các weight cần dùng (400, 500, 600, 700) hoặc variable font chuẩn.',
    impact:
      'Các chữ có dấu bị fallback sang Arial/Times tạo cảnh "lỗ chỗ" mất thẩm mỹ; faux-bold làm chữ nhòe và sai chiều rộng nút bấm.',
    prevention:
      'Luôn paste câu test tiếng Việt đầy đủ 5 dấu ở tất cả font-weight khi nghiệm thu font.',
    relatedChecklistIds: ['CHK-15', 'CHK-16'],
  },
  {
    id: 'ERR-09',
    categoryId: 'svg',
    severity: 'medium',
    title: 'UI icon SVG hardcode fill="#000" và width/height cố định',
    badExample:
      '<svg width="24" height="24"><path fill="#111827" d="..."/></svg> — không đổi màu khi bật Dark Mode hay hover.',
    goodExample:
      '<svg viewBox="0 0 24 24" fill="none"><path stroke="currentColor" d="..."/></svg> — ăn theo color & size từ CSS.',
    impact:
      'Dev phải duplicate 2 file icon (light/dark) hoặc sửa tay từng file SVG; icon bị tàng hình trên nền tối.',
    prevention:
      'Chuẩn hóa SVG đơn sắc dùng currentColor và điều khiển kích thước qua class CSS (w-5 h-5 / font-size).',
    relatedChecklistIds: ['CHK-12', 'CHK-14', 'CHK-21'],
  },
  {
    id: 'ERR-10',
    categoryId: 'handoff',
    severity: 'critical',
    title: 'Lẫn ảnh placeholder, dính watermark stock hoặc thiếu bản quyền/alt text',
    badExample:
      'Nhận folder chưa ghi chú bản Final, còn lẫn ảnh demo Shutterstock mờ hoặc font tải lậu không có web license.',
    goodExample:
      'Chỉ bàn giao file đã được PM/Design duyệt Final, sạch watermark, kèm thông tin license và gợi ý alt text cho SEO/A11y.',
    impact:
      'Rủi ro pháp lý về bản quyền, phải hotfix gấp khi sản phẩm đã lên production, trải nghiệm kém với người dùng screen reader.',
    prevention:
      'Ghi rõ link Figma Ready-for-Dev + license trong mô tả bàn giao và ký xác nhận gate trước khi merge.',
    relatedChecklistIds: ['CHK-04', 'CHK-17', 'CHK-20', 'CHK-22'],
  },
  {
    id: 'ERR-11',
    categoryId: 'naming',
    severity: 'high',
    title: 'Đặt nhầm asset giữa public/ và src/assets/ trong dự án Vite',
    badExample:
      'Thả toàn bộ ảnh UI vào public/images/banner.png rồi hardcode <img src="/images/banner.png" /> hoặc sửa đè tên cũ.',
    goodExample:
      'Import ES module từ src/assets/ để Vite hash file; chỉ dùng public/ cho file cần đường dẫn cố định và nối import.meta.env.BASE_URL.',
    impact:
      'Deploy lên subpath (/app/) bị lỗi 404 hàng loạt; thay ảnh giữ nguyên tên cũ làm user vẫn thấy ảnh cũ do cache trình duyệt/CDN.',
    prevention:
      'Tuân thủ bảng phân loại thư mục Vite (Tab 3) và kiểm tra build preview trước khi deploy.',
    relatedChecklistIds: ['CHK-02', 'CHK-03'],
  },
  {
    id: 'ERR-12',
    categoryId: 'media',
    severity: 'high',
    title: 'Video nền thiếu ảnh poster hoặc còn audio track bị chặn autoplay',
    badExample:
      'hero-loop.mp4 nặng 15MB, còn audio track im lặng bên trong, không có poster khi mạng chậm.',
    goodExample:
      'hero-loop.mp4 (H.264) + .webm nén ≤ 2.5MB, strip hẳn audio track, thuộc tính muted playsInline loop poster="...".',
    impact:
      'Chrome/Safari chặn autoplay để lại khung đen trơn; tốn dung lượng tải cực lớn và giật layout (CLS) khi video chưa load xong.',
    prevention:
      'Dùng ffmpeg bỏ audio (-an), xuất kèm poster cùng aspect-ratio và tôn trọng prefers-reduced-motion.',
    relatedChecklistIds: ['CHK-18'],
  },
];
