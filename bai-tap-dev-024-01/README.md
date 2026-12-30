# Bài tập DEV 024-01 — Checklist Nhận Asset Chuẩn Team

Dự án Vite (Vanilla JS + Vitest) phục vụ hai mục tiêu:

1. **Lập checklist "nhận asset" theo chuẩn team** — xem tài liệu [ASSET_HANDOFF_CHECKLIST.md](./ASSET_HANDOFF_CHECKLIST.md) hoặc thao tác trực tiếp tại tab **1. Checklist nhận asset** (đánh dấu Đạt / Không đạt / Chưa kiểm, ghi chú phản hồi gửi Designer, tự động tính gate bàn giao, lưu `localStorage`, sao chép/tải báo cáo Markdown).
2. **Ghi các điểm hay sai khi nhận asset** — tổng hợp 12 lỗi thực chiến (ví dụ Sai vs Đúng, hậu quả, cách phòng tránh, liên kết chéo với từng mục checklist) tại tab **2. Điểm hay sai khi nhận**, kèm **Tab 3 — Kiểm tra nhanh & Quy chuẩn** giúp kiểm tra trực tiếp file asset trên trình duyệt.

## Cài đặt & chạy dự án

```bash
npm install
npm run dev      # Chạy Vite dev server
npm test         # Chạy toàn bộ unit test (Vitest)
npm run build    # Build production vào dist/
npm run preview  # Xem thử bản build production
```

## Cấu trúc thư mục

```text
bai-tap-dev-024-01/
├── index.html
├── package.json
├── vite.config.js
├── ASSET_HANDOFF_CHECKLIST.md       # Tài liệu chuẩn team (Checklist + 12 lỗi hay gặp)
├── README.md
└── src/
    ├── main.js                      # Khởi tạo app, event delegation & xuất báo cáo
    ├── style.css                    # Giao diện responsive sáng, tương phản cao
    ├── data/
    │   ├── teamStandards.js         # Nhóm checklist, bảng định dạng, quy ước Vite
    │   ├── checklistItems.js        # 22 mục kiểm theo chuẩn team (6 nhóm)
    │   └── commonMistakes.js        # 12 điểm hay sai khi nhận asset
    ├── state/
    │   └── appStore.js              # Quản lý state + tự động lưu localStorage
    ├── utils/
    │   ├── checklistStats.js        # Tính gate, lọc, escape XSS, xuất Markdown
    │   ├── checklistStats.test.js   # Unit test cho checklistStats
    │   ├── assetValidator.js        # Kiểm tra tên file, dung lượng, kích thước, SVG
    │   └── assetValidator.test.js   # Unit test cho assetValidator
    └── components/
        ├── HeaderSummary.js         # Header, gate badge, KPI & thanh chuyển tab
        ├── ChecklistView.js         # Tab 1: Form metadata, bộ lọc & checklist tương tác
        ├── MistakesView.js          # Tab 2: Danh sách 12 lỗi Sai vs Đúng
        └── ValidatorView.js         # Tab 3: Kiểm tra nhanh file & bảng quy chuẩn team
```

## Ghi chú về dữ liệu & quyền riêng tư

- Trạng thái checklist và ghi chú được lưu cục bộ trong `localStorage` (`bai-tap-dev-024-01:v1`).
- Tính năng kiểm tra nhanh file asset chạy 100% ở phía client (trình duyệt), không gửi file ra bên ngoài.
