import { FOLDER_RULES, FORMAT_STANDARDS } from '../data/teamStandards.js';
import {
  formatBytes,
  SAMPLE_ASSET_SCENARIOS,
} from '../utils/assetValidator.js';
import { escapeHtml } from '../utils/checklistStats.js';

function getResultBadge(status) {
  if (status === 'pass') return { label: 'Đạt', className: 'badge-pass' };
  if (status === 'warning') return { label: 'Cảnh báo', className: 'badge-warning' };
  return { label: 'Không đạt', className: 'badge-fail' };
}

export function renderValidatorView(state) {
  const { validatorResults, validatorSourceLabel } = state;

  const sampleButtonsHtml = SAMPLE_ASSET_SCENARIOS.map(
    (scenario) => `
      <button
        type="button"
        class="btn btn-outline"
        data-action="run-sample"
        data-sample-id="${escapeHtml(scenario.id)}"
        title="${escapeHtml(scenario.description)}"
      >
        Thử: ${escapeHtml(scenario.label)}
      </button>
    `,
  ).join('');

  const resultsRowsHtml = validatorResults
    .map((result) => {
      const badge = getResultBadge(result.status);
      const dims =
        result.width && result.height ? `${result.width}×${result.height}px` : '—';

      const notesList = [
        ...result.issues.map(
          (issue) => `
            <li class="finding-${issue.level}">
              <strong>${issue.level === 'error' ? 'Lỗi' : 'Lưu ý'}:</strong>
              ${escapeHtml(issue.message)}
            </li>
          `,
        ),
        ...result.passes.map(
          (passMsg) => `<li class="finding-pass">${escapeHtml(passMsg)}</li>`,
        ),
      ].join('');

      return `
        <tr>
          <td>
            <div class="file-name">${escapeHtml(result.name)}</div>
            <div class="file-meta">.${escapeHtml(result.ext)} • ${escapeHtml(formatBytes(result.sizeBytes))} • ${escapeHtml(dims)}</div>
          </td>
          <td><span class="badge ${badge.className}">${escapeHtml(badge.label)}</span></td>
          <td>
            <ul class="finding-list">${notesList || '<li class="finding-pass">Không phát hiện vấn đề tự động.</li>'}</ul>
          </td>
        </tr>
      `;
    })
    .join('');

  const standardsRowsHtml = FORMAT_STANDARDS.map(
    (row) => `
      <tr>
        <td><strong>${escapeHtml(row.purpose)}</strong></td>
        <td><span class="code-pill">${escapeHtml(row.preferred)}</span></td>
        <td>${escapeHtml(row.fallback)}</td>
        <td>${escapeHtml(row.maxSize)}</td>
        <td>${escapeHtml(row.note)}</td>
      </tr>
    `,
  ).join('');

  const folderCardsHtml = FOLDER_RULES.map(
    (rule) => `
      <div class="folder-card">
        <div class="folder-name"><code>${escapeHtml(rule.location)}</code></div>
        <p><strong>Cách tham chiếu:</strong> ${escapeHtml(rule.usage)}</p>
        <p><strong>Ưu điểm:</strong> ${escapeHtml(rule.pros)}</p>
        <p><strong>Dùng khi:</strong> ${escapeHtml(rule.whenToUse)}</p>
      </div>
    `,
  ).join('');

  return `
    <div class="view-stack">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Kiểm tra nhanh file asset (chạy 100% trên trình duyệt)</h2>
            <p>Phát hiện nhanh lỗi đặt tên, dung lượng vượt ngưỡng, kích thước thừa 4K, font cũ .ttf/.otf và các lỗi cấu trúc SVG/Lottie phổ biến.</p>
          </div>
          <div class="action-row">${sampleButtonsHtml}</div>
        </div>

        <label class="upload-dropzone" data-role="dropzone">
          <input
            type="file"
            multiple
            accept="image/*,.svg,.woff2,.woff,.ttf,.otf,.mp4,.webm,.json"
            data-role="asset-file-input"
            class="sr-only"
          />
          <strong>Chọn hoặc kéo-thả nhiều file asset vào đây</strong>
          <span>Hỗ trợ PNG, JPG, WebP, AVIF, SVG, WOFF2/TTF/OTF, MP4/WebM, Lottie JSON (không tải dữ liệu ra ngoài máy).</span>
        </label>

        <div class="validator-meta">
          <span>Nguồn kết quả hiện tại: <strong>${escapeHtml(validatorSourceLabel || 'Chưa chọn')}</strong> (${validatorResults.length} file)</span>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>File &amp; thông số</th>
                <th>Kết quả</th>
                <th>Chi tiết kiểm tra</th>
              </tr>
            </thead>
            <tbody>
              ${resultsRowsHtml || '<tr><td colspan="3" class="table-empty">Chưa có file nào được kiểm tra.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <h2>Bảng quy chuẩn định dạng &amp; ngưỡng dung lượng team</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mục đích sử dụng</th>
                <th>Định dạng ưu tiên</th>
                <th>Fallback</th>
                <th>Ngưỡng dung lượng</th>
                <th>Ghi chú kỹ thuật</th>
              </tr>
            </thead>
            <tbody>${standardsRowsHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <h2>Quy ước thư mục trong dự án Vite</h2>
        <div class="folder-grid">${folderCardsHtml}</div>
      </section>
    </div>
  `;
}
