# Checklist Nhận Asset Theo Chuẩn Team & Các Điểm Hay Sai

Tài liệu chuẩn hóa quy trình tiếp nhận asset từ **Design / Content → Frontend Dev** trong dự án Vite.
Mọi mục gắn nhãn **`[Bắt buộc]`** phải đạt **100%** (và không còn mục nào bị đánh dấu lỗi) thì gói bàn giao mới **PASS Gate** để tích hợp.

---

## Bảng quy chuẩn định dạng & ngưỡng dung lượng

| Mục đích sử dụng | Định dạng ưu tiên | Fallback | Ngưỡng dung lượng | Ghi chú kỹ thuật |
| --- | --- | --- | --- | --- |
| Ảnh chụp, Hero Banner, Thumbnail | `WebP` / `AVIF` | `JPG (progressive)` | Hero ≤ 250KB • Card ≤ 100KB | Xuất đúng kích thước hiển thị (tối đa `@2x`), hệ màu `sRGB`. |
| Ảnh có nền trong suốt / Đồ họa chi tiết | `WebP` | `PNG-8` / `PNG-24` đã nén | ≤ 150KB (≤ 300KB nếu hero) | Trim sạch viền trong suốt thừa. |
| UI Icon, Logo, Minh họa phẳng | `SVG` (tối ưu SVGO) | `WebP` / `PNG @2x` | Icon ≤ 5KB • Illustration ≤ 40KB | Có `viewBox`, dùng `currentColor` cho icon đơn sắc. |
| Webfont | `WOFF2` | `WOFF` (hiếm) | ≤ 120KB/weight (≤ 250KB variable) | Đủ Vietnamese subset & đúng font-weight thật. |
| Background Video (autoplay loop) | `MP4 (H.264)` + `WebM (VP9)` | Ảnh `poster` tĩnh | ≤ 2.5MB (5–12s) | Strip bỏ audio track, kèm ảnh `poster`. |
| Animation vector (Lottie) | `JSON` nén / `.lottie` | SVG/CSS animation | ≤ 100KB | Không nhúng ảnh base64 trong JSON. |
| OG Image / Social Share | `JPG` / `PNG` | — | ≤ 300KB (1200×630px) | Test hiển thị trên Zalo, Facebook, Slack. |

### Quy ước thư mục trong Vite

- **`src/assets/`**: Dùng mặc định cho ảnh UI, minh họa, icon SVG, font đóng gói cùng app (import qua ES module để Vite hash tên file và báo lỗi build nếu sai đường dẫn).
- **`public/`**: Chỉ dùng cho file cần URL cố định (`favicon.ico`, `robots.txt`, `manifest.json`, `og-image.jpg`, tài liệu tải về) và tham chiếu qua `import.meta.env.BASE_URL`.

---

## Phần 1 — Checklist nhận asset (22 mục)

### 1. Đặt tên & Cấu trúc thư mục
- [ ] **CHK-01** `[Bắt buộc]` Tên file tuân thủ `kebab-case` ASCII (`a-z`, `0-9`, `-`), không dấu tiếng Việt, không khoảng trắng, không chữ HOA, không hậu tố tạm (`final`, `copy`, `v2`, `(1)`).
- [ ] **CHK-02** `[Bắt buộc]` Đặt đúng thư mục `src/assets/` hoặc `public/` theo chuẩn Vite.
- [ ] **CHK-03** `[Khuyến nghị]` Không ghi đè file cũ đang dùng ở màn hình khác khi chưa kiểm tra tham chiếu toàn repo.
- [ ] **CHK-04** `[Bắt buộc]` Kèm link Figma frame & ticket nguồn ngay trong gói bàn giao.

### 2. Hình ảnh Raster (PNG/JPG/WebP/AVIF)
- [ ] **CHK-05** `[Bắt buộc]` Đúng định dạng theo mục đích sử dụng (`WebP`/`AVIF`/`PNG`/`JPG`).
- [ ] **CHK-06** `[Bắt buộc]` Đủ độ phân giải `@1x/@2x` và đúng kích thước hiển thị (không thừa 4K cho thumbnail).
- [ ] **CHK-07** `[Bắt buộc]` Dung lượng ảnh đã nén đạt ngưỡng team (Hero ≤ 250KB, Card ≤ 100KB, OG ≤ 300KB).
- [ ] **CHK-08** `[Bắt buộc]` Đúng tỉ lệ khung hình (`aspect-ratio`) và đủ biến thể Desktop/Mobile với safe-area rõ ràng.
- [ ] **CHK-09** `[Bắt buộc]` Hệ màu xuất chuẩn `sRGB` 8-bit (không CMYK / Display P3 lệch màu).
- [ ] **CHK-10** `[Khuyến nghị]` Không thừa khoảng trong suốt (`transparent padding`) hoặc viền rác 1px do export lỗi.

### 3. Icon & Vector SVG
- [ ] **CHK-11** `[Bắt buộc]` SVG là vector thật, không nhúng ảnh bitmap `data:image/...` và đã outline `<text>` trong logo/illustration.
- [ ] **CHK-12** `[Bắt buộc]` Có `viewBox` chuẩn, thống nhất kích thước grid (16/20/24px) và không bị cắt nét stroke.
- [ ] **CHK-13** `[Bắt buộc]` Đã tối ưu SVGO và xử lý trùng lặp ID (`clip0`, `mask0`, `paint0`, `<defs>`).
- [ ] **CHK-14** `[Khuyến nghị]` UI icon đơn sắc dùng `currentColor` và không khóa cứng `width`/`height`.

### 4. Font & Typography
- [ ] **CHK-15** `[Bắt buộc]` File font ở định dạng `WOFF2` tối ưu cho web (không commit `.ttf`/`.otf` thô).
- [ ] **CHK-16** `[Bắt buộc]` Đủ bộ ký tự tiếng Việt (Vietnamese subset) và đủ `font-weight` thật (không faux-bold).
- [ ] **CHK-17** `[Bắt buộc]` Xác nhận bản quyền (web license) hợp lệ cho môi trường thương mại.

### 5. Video, Lottie & Media động
- [ ] **CHK-18** `[Bắt buộc]` Video nền đã nén `MP4/WebM` (≤ 2.5MB), strip bỏ audio track, kèm ảnh `poster` và hỗ trợ `prefers-reduced-motion`.
- [ ] **CHK-19** `[Khuyến nghị]` File Lottie JSON / `.lottie` gọn nhẹ (≤ 100KB), không nhúng ảnh base64.

### 6. Bản quyền, Accessibility & Sign-off
- [ ] **CHK-20** `[Bắt buộc]` Sạch watermark, rõ bản quyền ảnh stock và đúng bản chốt Final (`Ready for Dev`).
- [ ] **CHK-21** `[Khuyến nghị]` Đủ biến thể Light/Dark và các trạng thái tương tác (hover/disabled/empty/error).
- [ ] **CHK-22** `[Bắt buộc]` Đảm bảo Accessibility: có gợi ý `alt text` (hoặc `alt=""` trang trí) và độ tương phản chữ trên ảnh đạt WCAG AA (≥ 4.5:1).

---

## Phần 2 — 12 điểm hay sai khi nhận asset

1. **ERR-01 — Ảnh PNG 4K chưa nén** (`[Nghiêm trọng]`)
   - *Sai:* `banner-home.png` 3840×2160px nặng 4.8MB cho card/hero nhỏ.
   - *Đúng:* `hero-home-desktop.webp` 1920×1080px nén còn ~180KB.
   - *Hậu quả:* Tụt điểm LCP/Core Web Vitals, chậm 4G, tốn CDN.
2. **ERR-02 — Tên file có dấu, khoảng trắng, chữ HOA hoặc hậu tố tạm** (`[Nghiêm trọng]`)
   - *Sai:* `Ảnh bìa Final (1) copy.PNG`, `Header Logo.svg`.
   - *Đúng:* `course-cover-hero.webp`, `brand-logo-primary.svg`.
   - *Hậu quả:* Chạy được trên macOS/Windows nhưng vỡ 404 trên Linux CI/CD.
3. **ERR-03 — SVG "ruột PNG" (base64) hoặc `<text>` chưa outline** (`[Nghiêm trọng]`)
   - *Sai:* `<image href="data:image/png;base64,..."/>` hoặc `<text font-family="SVN-Gilroy">`.
   - *Đúng:* Vector `<path>` thuần; chữ đã outline hoặc dùng HTML text.
   - *Hậu quả:* Phình file, phóng to bị mờ, nhảy font trên máy người dùng.
4. **ERR-04 — Trùng `id="clip0_..."` giữa nhiều inline SVG** (`[Cao]`)
   - *Sai:* Giữ nguyên ID mặc định từ Figma trên mọi icon.
   - *Đúng:* Chạy SVGO prefixIds hoặc bỏ `clipPath` thừa.
   - *Hậu quả:* Icon khác bị cắt mất hình hoặc mất gradient khi ẩn/hiện DOM.
5. **ERR-05 — Nhầm hệ màu CMYK / Display P3** (`[Cao]`)
   - *Sai:* Export thẳng profile in ấn CMYK hoặc Display P3.
   - *Đúng:* Convert to `sRGB IEC61966-2.1` (8-bit).
   - *Hậu quả:* Lệch màu thương hiệu giữa macOS Safari và Windows Chrome.
6. **ERR-06 — Thừa padding trong suốt hoặc cắt stroke** (`[Trung bình]`)
   - *Sai:* Logo 32px nằm trong khung 500×500px trong suốt; icon mất 1px viền.
   - *Đúng:* Trim sát biên; UI icon căn giữa grid đồng nhất (24×24px).
   - *Hậu quả:* Phải hack margin âm, spacing lệch so với Figma.
7. **ERR-07 — Thiếu biến thể Mobile / Retina `@2x`** (`[Cao]`)
   - *Sai:* Dùng chung 1 ảnh ngang 16:9 có chữ hai bên rìa cho cả Mobile, hoặc chỉ gửi `@1x`.
   - *Đúng:* Tách Desktop (16:9) & Mobile (4:5/1:1) có safe-area, xuất đủ `@2x`.
   - *Hậu quả:* Cắt mất chữ trên 375px, mờ nhòe trên màn hình Retina.
8. **ERR-08 — Webfont thiếu dấu tiếng Việt hoặc thiếu weight thật** (`[Cao]`)
   - *Sai:* Chỉ nhận `.ttf` bản Latin Regular.
   - *Đúng:* `.woff2` có Vietnamese subset + đủ weight (400/500/600/700).
   - *Hậu quả:* Lỗi font "lỗ chỗ" khi gõ tiếng Việt, faux-bold làm nhòe chữ.
9. **ERR-09 — SVG hardcode `fill="#000"` và `width/height` cứng** (`[Trung bình]`)
   - *Sai:* `<svg width="24" height="24"><path fill="#111827"/></svg>`.
   - *Đúng:* `<svg viewBox="0 0 24 24"><path stroke="currentColor"/></svg>`.
   - *Hậu quả:* Không đổi màu theo Dark Mode/hover, phải duplicate file.
10. **ERR-10 — Lẫn placeholder, watermark hoặc thiếu license/alt text** (`[Nghiêm trọng]`)
    - *Sai:* Còn ảnh demo Shutterstock mờ, chưa rõ bản Final, font không có web license.
    - *Đúng:* Bản đã duyệt Ready for Dev, sạch watermark, kèm license và gợi ý `alt`.
    - *Hậu quả:* Rủi ro pháp lý, phải hotfix sau release, kém A11y.
11. **ERR-11 — Đặt nhầm `public/` và `src/assets/` trong Vite** (`[Cao]`)
    - *Sai:* Đưa toàn bộ ảnh UI vào `public/` rồi hardcode `/images/...`.
    - *Đúng:* Import từ `src/assets/`; `public/` chỉ dành cho URL cố định + `BASE_URL`.
    - *Hậu quả:* Lỗi 404 khi deploy subpath và dính cache cũ khi thay ảnh.
12. **ERR-12 — Video nền thiếu `poster` hoặc còn audio track** (`[Cao]`)
    - *Sai:* MP4 15MB còn track âm thanh ẩn, không có ảnh `poster`.
    - *Đúng:* MP4/WebM ≤ 2.5MB, bỏ audio (`-an`), có `poster`, tôn trọng `prefers-reduced-motion`.
    - *Hậu quả:* Trình duyệt chặn autoplay, hiện màn đen và gây giật layout (CLS).
