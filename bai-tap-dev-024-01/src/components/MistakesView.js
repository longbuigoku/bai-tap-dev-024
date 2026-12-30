import { ASSET_CATEGORIES, CATEGORY_MAP } from '../data/teamStandards.js';
import { COMMON_MISTAKES } from '../data/commonMistakes.js';
import { escapeHtml, filterMistakes } from '../utils/checklistStats.js';

function getSeverityMeta(severity) {
  if (severity === 'critical') {
    return { label: 'Nghiêm trọng', className: 'badge-fail' };
  }
  if (severity === 'high') {
    return { label: 'Cao', className: 'badge-warning' };
  }
  return { label: 'Trung bình', className: 'badge-info' };
}

export function renderMistakesView(state) {
  const { mistakeFilters, highlightedId } = state;
  const filtered = filterMistakes(COMMON_MISTAKES, mistakeFilters);

  const cardsHtml = filtered
    .map((mistake) => {
      const severityMeta = getSeverityMeta(mistake.severity);
      const category = CATEGORY_MAP[mistake.categoryId];
      const isHighlighted = highlightedId === mistake.id;

      const checklistChips = (mistake.relatedChecklistIds || [])
        .map(
          (itemId) => `
            <button
              type="button"
              class="chip-link"
              data-action="jump-checklist"
              data-item-id="${escapeHtml(itemId)}"
            >
              Mục ${escapeHtml(itemId)}
            </button>
          `,
        )
        .join('');

      return `
        <article
          id="mistake-${escapeHtml(mistake.id)}"
          class="mistake-card ${isHighlighted ? 'is-highlighted' : ''}"
        >
          <div class="item-meta-row">
            <span class="item-id">${escapeHtml(mistake.id)}</span>
            <span class="badge ${severityMeta.className}">${escapeHtml(severityMeta.label)}</span>
            <span class="owner-tag">${escapeHtml(category ? category.shortLabel : mistake.categoryId)}</span>
          </div>

          <h3 class="mistake-title">${escapeHtml(mistake.title)}</h3>

          <div class="compare-grid">
            <div class="compare-box compare-bad">
              <span class="compare-label">Hay làm sai (Don't)</span>
              <p>${escapeHtml(mistake.badExample)}</p>
            </div>
            <div class="compare-box compare-good">
              <span class="compare-label">Chuẩn team (Do)</span>
              <p>${escapeHtml(mistake.goodExample)}</p>
            </div>
          </div>

          <div class="mistake-notes">
            <p><strong>Hậu quả:</strong> ${escapeHtml(mistake.impact)}</p>
            <p><strong>Cách kiểm tra &amp; phòng tránh:</strong> ${escapeHtml(mistake.prevention)}</p>
          </div>

          <div class="chip-row">
            <span class="chip-label">Đối chiếu checklist:</span>
            ${checklistChips}
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <div class="view-stack">
      <section class="panel filter-panel">
        <div class="panel-header compact">
          <div>
            <h2>Tổng hợp các điểm hay sai khi nhận asset</h2>
            <p>Đối chiếu nhanh ví dụ Sai vs Đúng để chặn lỗi hiệu năng, lỗi CI/CD, lỗi hiển thị và rủi ro bản quyền ngay từ khâu bàn giao.</p>
          </div>
        </div>

        <div class="filter-grid three-cols">
          <label class="form-field">
            <span>Tìm kiếm lỗi</span>
            <input
              type="search"
              data-filter-query="mistakes"
              value="${escapeHtml(mistakeFilters.query)}"
              placeholder="Tìm PNG, SVG, clip0, CMYK, tiếng Việt, public/..."
            />
          </label>
          <label class="form-field">
            <span>Nhóm</span>
            <select data-filter-field="categoryId" data-filter-scope="mistakes">
              <option value="all" ${mistakeFilters.categoryId === 'all' ? 'selected' : ''}>Tất cả nhóm</option>
              ${ASSET_CATEGORIES.map(
                (category) => `
                  <option value="${escapeHtml(category.id)}" ${mistakeFilters.categoryId === category.id ? 'selected' : ''}>
                    ${escapeHtml(category.shortLabel)}
                  </option>
                `,
              ).join('')}
            </select>
          </label>
          <label class="form-field">
            <span>Mức độ rủi ro</span>
            <select data-filter-field="severity" data-filter-scope="mistakes">
              <option value="all" ${mistakeFilters.severity === 'all' ? 'selected' : ''}>Tất cả</option>
              <option value="critical" ${mistakeFilters.severity === 'critical' ? 'selected' : ''}>Nghiêm trọng</option>
              <option value="high" ${mistakeFilters.severity === 'high' ? 'selected' : ''}>Cao</option>
              <option value="medium" ${mistakeFilters.severity === 'medium' ? 'selected' : ''}>Trung bình</option>
            </select>
          </label>
        </div>

        <div class="filter-summary">
          <span>Hiển thị <strong>${filtered.length}</strong> / ${COMMON_MISTAKES.length} lỗi phổ biến.</span>
          <button type="button" class="text-btn" data-action="reset-mistake-filters">
            Xóa bộ lọc
          </button>
        </div>
      </section>

      ${
        cardsHtml
          ? `<div class="mistake-list">${cardsHtml}</div>`
          : `<section class="panel empty-state">
              <p>Không tìm thấy lỗi nào khớp bộ lọc hiện tại.</p>
              <button type="button" class="btn btn-secondary" data-action="reset-mistake-filters">
                Hiện tất cả lỗi
              </button>
            </section>`
      }
    </div>
  `;
}
