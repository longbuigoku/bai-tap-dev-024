export const CHECKLIST_ITEMS = [
  // 1. Đặt tên & Cấu trúc thư mục
  {
    id: 'CHK-01',
    categoryId: 'naming',
    title: 'Tên file tuân thủ kebab-case ASCII (không dấu, không khoảng trắng)',
    severity: 'mandatory',
    criteria:
      'Chỉ dùng chữ thường a-z, số 0-9 và dấu gạch ngang (-); không dùng dấu tiếng Việt, khoảng trắng, chữ hoa hay hậu tố tạm như final, v2, copy, (1).',
    howToCheck:
      'Quét nhanh danh sách file bàn giao hoặc chạy ở Tab 3 (Kiểm tra nhanh). Ví dụ đạt: hero-checkout-desktop.webp.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-02'],
  },
  {
    id: 'CHK-02',
    categoryId: 'naming',
    title: 'Đặt đúng thư mục src/assets/ hoặc public/ theo chuẩn Vite',
    severity: 'mandatory',
    criteria:
      'Ảnh UI, icon, font đóng gói nằm trong src/assets/<feature>/. Chỉ đặt trong public/ các file cần URL cố định (favicon, og-image, robots.txt, file tải về).',
    howToCheck:
      'Kiểm tra cấu trúc PR và cách import (ES import cho src/assets/, import.meta.env.BASE_URL cho public/).',
    owner: 'Dev',
    relatedMistakeIds: ['ERR-11'],
  },
  {
    id: 'CHK-03',
    categoryId: 'naming',
    title: 'Không ghi đè file cũ đang dùng ở màn hình khác',
    severity: 'recommended',
    criteria:
      'Nếu thay đổi thiết kế ảnh/icon ở 1 feature riêng, đặt tên hoặc version riêng nếu asset cũ vẫn còn tham chiếu nơi khác để tránh regression ngoài ý muốn.',
    howToCheck:
      'Tìm kiếm tên file cũ trong toàn repo trước khi replace; kiểm tra git diff.',
    owner: 'Dev',
    relatedMistakeIds: ['ERR-11'],
  },
  {
    id: 'CHK-04',
    categoryId: 'naming',
    title: 'Kèm link Figma frame & ticket nguồn ngay trong gói bàn giao',
    severity: 'mandatory',
    criteria:
      'Ghi rõ node Figma, Jira/Linear ticket, ngày chốt và người bàn giao để truy vết khi cần export lại hoặc rà soát sau QA.',
    howToCheck:
      'Kiểm tra mô tả PR hoặc mục Thông tin đợt bàn giao ở đầu checklist.',
    owner: 'Design / PM',
    relatedMistakeIds: ['ERR-10'],
  },

  // 2. Hình ảnh Raster
  {
    id: 'CHK-05',
    categoryId: 'raster',
    title: 'Đúng định dạng theo mục đích sử dụng (WebP/AVIF/PNG/JPG)',
    severity: 'mandatory',
    criteria:
      'Ảnh chụp và hero dùng WebP/AVIF (hoặc JPG progressive fallback). Ảnh cần trong suốt dùng WebP/PNG đã nén. OG Image dùng JPG/PNG 1200×630px.',
    howToCheck:
      'Đối chiếu phần mở rộng file với Bảng quy chuẩn định dạng ở Tab 3.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-01'],
  },
  {
    id: 'CHK-06',
    categoryId: 'raster',
    title: 'Đủ độ phân giải @1x/@2x và đúng kích thước hiển thị (không thừa 4K)',
    severity: 'mandatory',
    criteria:
      'Chiều rộng ảnh xuất xấp xỉ 1x–2x kích thước CSS lớn nhất trên layout. Không gửi ảnh gốc 4000px cho card 320px, cũng không phóng to ảnh nhỏ gây vỡ hạt.',
    howToCheck:
      'So kích thước thực (naturalWidth × naturalHeight) với max-width trên Figma / DevTools.',
    owner: 'Design',
    relatedMistakeIds: ['ERR-01', 'ERR-07'],
  },
  {
    id: 'CHK-07',
    categoryId: 'raster',
    title: 'Dung lượng ảnh đã nén đạt ngưỡng team',
    severity: 'mandatory',
    criteria:
      'Hero ≤ 250KB, ảnh card/thumbnail ≤ 100KB, ảnh trong suốt ≤ 150KB, OG Image ≤ 300KB (chấp nhận ngoại lệ chỉ khi được Tech Lead duyệt).',
    howToCheck:
      'Kiểm tra file size trong Explorer/Finder, Tab 3 Validator hoặc Squoosh/TinyPNG.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-01'],
  },
  {
    id: 'CHK-08',
    categoryId: 'raster',
    title: 'Đúng tỉ lệ khung hình (aspect-ratio) & có đủ biến thể Desktop/Mobile',
    severity: 'mandatory',
    criteria:
      'Có riêng bản crop Desktop/Mobile khi bố cục khác nhau (ví dụ 16:9 vs 4:5), nội dung quan trọng nằm trong safe-area không bị cắt khi responsive.',
    howToCheck:
      'So sánh tỉ lệ file Desktop/Mobile trên khung responsive 375px, 768px và 1440px.',
    owner: 'Design',
    relatedMistakeIds: ['ERR-07'],
  },
  {
    id: 'CHK-09',
    categoryId: 'raster',
    title: 'Hệ màu xuất chuẩn sRGB (không CMYK / Display P3 lệch màu)',
    severity: 'mandatory',
    criteria:
      'Tất cả ảnh web phải xuất ở color profile sRGB 8-bit để màu hiển thị đồng nhất giữa macOS, Windows và trình duyệt di động.',
    howToCheck:
      'Mở Get Info (macOS) / Photoshop / ImageMagick kiểm tra Color space = sRGB.',
    owner: 'Design',
    relatedMistakeIds: ['ERR-05'],
  },
  {
    id: 'CHK-10',
    categoryId: 'raster',
    title: 'Không thừa khoảng trong suốt (transparent padding) hoặc viền rác 1px',
    severity: 'recommended',
    criteria:
      'Ảnh cutout/logo PNG phải được trim sát biên đối tượng và căn đều, không dính viền trắng/đen mảnh 1px do lỗi export frame.',
    howToCheck:
      'Đặt thử ảnh lên nền tương phản (đỏ/xám tối) để lộ viền thừa hoặc padding lệch.',
    owner: 'Design',
    relatedMistakeIds: ['ERR-06'],
  },

  // 3. Icon & Vector SVG
  {
    id: 'CHK-11',
    categoryId: 'svg',
    title: 'SVG là vector thật, không nhúng ảnh bitmap base64 và đã outline text',
    severity: 'mandatory',
    criteria:
      'Trong mã nguồn SVG không chứa thẻ <image href="data:image/..."> (vỏ SVG ruột PNG) và chữ trong logo/illustration phải convert to outlines để không nhảy font.',
    howToCheck:
      'Mở file SVG bằng editor hoặc chạy Tab 3 Validator để phát hiện <image> và <text>.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-03'],
  },
  {
    id: 'CHK-12',
    categoryId: 'svg',
    title: 'Có viewBox chuẩn, thống nhất kích thước grid và không bị cắt nét',
    severity: 'mandatory',
    criteria:
      'UI icon có viewBox vuông đồng bộ (16×16, 20×20 hoặc 24×24), căn giữa đúng optical grid và không bị crop stroke ở rìa.',
    howToCheck:
      'Kiểm tra thuộc tính viewBox trong thẻ <svg> và render thử ở cả 16px lẫn 32px.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-06', 'ERR-09'],
  },
  {
    id: 'CHK-13',
    categoryId: 'svg',
    title: 'Đã tối ưu SVGO và xử lý trùng lặp ID (<defs>, <clipPath>, <mask>)',
    severity: 'mandatory',
    criteria:
      'Xóa metadata Figma/Illustrator thừa; nếu có id trong <defs> phải prefix duy nhất hoặc inline qua component để tránh xung đột khi render nhiều icon cùng trang.',
    howToCheck:
      'Tìm chuỗi id="clip0, id="a", id="mask0" trong SVG hoặc chạy Tab 3 Validator.',
    owner: 'Dev',
    relatedMistakeIds: ['ERR-04'],
  },
  {
    id: 'CHK-14',
    categoryId: 'svg',
    title: 'UI icon đơn sắc dùng currentColor và bỏ width/height cứng khi cần',
    severity: 'recommended',
    criteria:
      'Icon đơn sắc thay mã màu hex cứng (#1A1A1A, #000) bằng currentColor để dễ đổi màu hover, disabled và Dark Mode bằng CSS.',
    howToCheck:
      'Đổi màu chữ cha (color) kiểm tra icon có đổi theo và co giãn đúng theo CSS class không.',
    owner: 'Dev',
    relatedMistakeIds: ['ERR-09'],
  },

  // 4. Font & Typography
  {
    id: 'CHK-15',
    categoryId: 'font',
    title: 'File font ở định dạng WOFF2 tối ưu cho web',
    severity: 'mandatory',
    criteria:
      'Ưu tiên WOFF2 (variable hoặc subset). Không commit file desktop .ttf/.otf thô dung lượng lớn vào production nếu không có lý do đặc biệt.',
    howToCheck:
      'Kiểm tra phần mở rộng file và dung lượng mỗi file font trong src/assets/fonts/.',
    owner: 'Dev',
    relatedMistakeIds: ['ERR-08'],
  },
  {
    id: 'CHK-16',
    categoryId: 'font',
    title: 'Đủ bộ ký tự tiếng Việt (Vietnamese subset) và đủ font-weight thật',
    severity: 'mandatory',
    criteria:
      'Kiểm thử không lỗi dấu với câu mẫu tiếng Việt đầy đủ (ă, â, đ, ê, ô, ơ, ư + 5 dấu). Có đúng file weight 400/500/600/700 theo design, tránh trình duyệt tự bôi đậm giả (faux-bold).',
    howToCheck:
      'Render chuỗi "Phở bò tái chín — Ắ Ằ Ẳ Ẵ Ặ Đ Ư Ữ Ự Ơ Ợ" với từng font-weight được thiết kế.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-08'],
  },
  {
    id: 'CHK-17',
    categoryId: 'font',
    title: 'Xác nhận bản quyền (license) sử dụng trên web/app thương mại',
    severity: 'mandatory',
    criteria:
      'Font tải về từ nguồn hợp pháp (Google Fonts OFL, Adobe Fonts hoặc gói commercial web license đã mua), không dùng bản chỉ cho cá nhân/desktop.',
    howToCheck:
      'Đối chiếu file LICENSE.txt hoặc ghi chú hợp đồng trong thư mục bàn giao / ticket.',
    owner: 'Design / Legal',
    relatedMistakeIds: ['ERR-10'],
  },

  // 5. Video, Lottie & Media động
  {
    id: 'CHK-18',
    categoryId: 'media',
    title: 'Video nền đã nén MP4/WebM, strip audio track và kèm ảnh poster',
    severity: 'mandatory',
    criteria:
      'Video autoplay loop có dung lượng ≤ 2.5MB, không còn kênh âm thanh ẩn (tránh browser chặn autoplay), có ảnh poster trùng khung hình đầu và tôn trọng prefers-reduced-motion.',
    howToCheck:
      'Mở DevTools kiểm tra dung lượng tải, test autoplay trên Safari iOS & Chrome ở chế độ incognito.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-12'],
  },
  {
    id: 'CHK-19',
    categoryId: 'media',
    title: 'File Lottie JSON / dotLottie gọn nhẹ (≤ 100KB), không nhúng ảnh base64',
    severity: 'recommended',
    criteria:
      'Animation mượt ở 60fps, không chứa asset bitmap khổng lồ bên trong JSON gây nặng bundle và lag trên thiết bị di động tầm trung.',
    howToCheck:
      'Kiểm tra kích thước file .json/.lottie và tìm từ khóa "data:image/" trong file JSON.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-03'],
  },

  // 6. Bản quyền, Accessibility & Sign-off
  {
    id: 'CHK-20',
    categoryId: 'handoff',
    title: 'Sạch watermark, rõ bản quyền ảnh stock và đúng bản chốt Final',
    severity: 'mandatory',
    criteria:
      'Không lẫn ảnh placeholder, Lorem ipsum, watermark (Shutterstock/Getty/iStock) hay bản nháp chưa được PM/Design duyệt Final.',
    howToCheck:
      'Xác nhận trạng thái Ready for Dev trên Figma và soi trực quan ảnh phóng to 100%.',
    owner: 'Design / PM',
    relatedMistakeIds: ['ERR-10'],
  },
  {
    id: 'CHK-21',
    categoryId: 'handoff',
    title: 'Đủ biến thể Light/Dark và các trạng thái tương tác cần thiết',
    severity: 'recommended',
    criteria:
      'Nếu sản phẩm hỗ trợ Dark Mode hoặc nhiều trạng thái (default, hover, active, disabled, empty, error), gói asset phải bàn giao đồng bộ một lần.',
    howToCheck:
      'Đối chiếu danh sách state trên Figma spec với thư mục asset đã nhận.',
    owner: 'Design',
    relatedMistakeIds: ['ERR-09'],
  },
  {
    id: 'CHK-22',
    categoryId: 'handoff',
    title: 'Đảm bảo Accessibility: có gợi ý alt text & kiểm tra độ tương phản',
    severity: 'mandatory',
    criteria:
      'Ảnh mang thông tin có mô tả alt text rõ nghĩa; ảnh trang trí gắn alt="" (aria-hidden). Chữ đặt đè trên banner/ảnh nền đạt tỉ lệ tương phản WCAG AA (≥ 4.5:1) ở cả Desktop và Mobile.',
    howToCheck:
      'Dùng Chrome DevTools Accessibility/Contrast checker hoặc plugin contrast trên Figma.',
    owner: 'Design / Dev',
    relatedMistakeIds: ['ERR-07', 'ERR-10'],
  },
];
