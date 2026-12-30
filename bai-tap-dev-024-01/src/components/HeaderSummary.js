import { COMMON_MISTAKES } from '../data/commonMistakes.js';
import { escapeHtml } from '../utils/checklistStats.js';

function getGateBadge(gateStatus) {
  if (gateStatus === 'PASS') {
    return {
      className: 'badge-pass',
      label: 'ĐẠT GATE — Sẵn sàng tích hợp',
    };
  }
  if (gateStatus === 'REJECT') {
    return {
      className: 'badge-fail',
      label: 'CHƯA ĐẠT — Cần trả sửa lại',
    };
  }
  return {
    className: 'badge-pending',
    label: 'ĐANG RÀ SOÁT',
  };
}

export function renderHeaderSummary({ activeTab, summary, toastMessage }) {
  const gate = getGateBadge(summary.gateStatus);

  return `
    <header class="app-header">
      <div class="header-top">
        <div>
          <div class="badge-row">
            <span class="badge badge-info">bai-tap-dev-024-01</span>
            <span class="badge ${gate.className}">${escapeHtml(gate.label)}</span>
          </div>
          <h1>Checklist Nhận Asset Chuẩn Team</h1>
          <p class="subtitle">
            Chuẩn hóa quy trình bàn giao Design → Dev và tổng hợp các lỗi hay gặp khi tiếp nhận asset vào dự án Vite.
          </p>
        </div>
        ${
          toastMessage
            ? `<div class="toast-banner" role="status">${escapeHtml(toastMessage)}</div>`
            : ''
        }
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Tiến độ kiểm tra</span>
          <strong class="kpi-value">${summary.progressPercent}%</strong>
          <span class="kpi-sub">${summary.checked}/${summary.total} mục đã đánh giá</span>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width: ${summary.progressPercent}%"></div>
          </div>
        </div>
        <div class="kpi-card kpi-pass">
          <span class="kpi-label">Mục bắt buộc đạt</span>
          <strong class="kpi-value">${summary.mandatoryPassed}/${summary.mandatoryTotal}</strong>
          <span class="kpi-sub">Phải đạt 100% để PASS gate</span>
        </div>
        <div class="kpi-card ${summary.failed > 0 ? 'kpi-fail' : ''}">
          <span class="kpi-label">Không đạt (trả sửa)</span>
          <strong class="kpi-value">${summary.failed}</strong>
          <span class="kpi-sub">${summary.mandatoryFailed} mục bắt buộc bị lỗi</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Điểm hay sai đã ghi</span>
          <strong class="kpi-value">${COMMON_MISTAKES.length}</strong>
          <span class="kpi-sub">Liên kết chéo với checklist</span>
        </div>
      </div>

      <nav class="tab-bar" role="tablist" aria-label="Điều hướng chính">
        <button
          type="button"
          class="tab-btn ${activeTab === 'checklist' ? 'active' : ''}"
          data-action="switch-tab"
          data-tab="checklist"
          role="tab"
          aria-selected="${activeTab === 'checklist'}"
        >
          1. Checklist nhận asset
        </button>
        <button
          type="button"
          class="tab-btn ${activeTab === 'mistakes' ? 'active' : ''}"
          data-action="switch-tab"
          data-tab="mistakes"
          role="tab"
          aria-selected="${activeTab === 'mistakes'}"
        >
          2. Điểm hay sai khi nhận (${COMMON_MISTAKES.length})
        </button>
        <button
          type="button"
          class="tab-btn ${activeTab === 'validator' ? 'active' : ''}"
          data-action="switch-tab"
          data-tab="validator"
          role="tab"
          aria-selected="${activeTab === 'validator'}"
        >
          3. Kiểm tra nhanh &amp; Quy chuẩn
        </button>
      </nav>
    </header>
  `;
}
