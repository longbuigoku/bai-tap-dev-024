import { ASSET_CATEGORIES } from '../data/teamStandards.js';
import { CHECKLIST_ITEMS } from '../data/checklistItems.js';
import { escapeHtml, filterChecklistItems } from '../utils/checklistStats.js';

export function renderChecklistView(state) {
  const { meta, statuses, notes, checklistFilters, highlightedId } = state;
  const filteredItems = filterChecklistItems(
    CHECKLIST_ITEMS,
    statuses,
    checklistFilters,
  );

  const groupedSections = ASSET_CATEGORIES.map((category) => {
    const items = filteredItems.filter((item) => item.categoryId === category.id);
    if (items.length === 0) return '';

    const groupAll = CHECKLIST_ITEMS.filter(
      (item) => item.categoryId === category.id,
    );
    const groupDone = groupAll.filter(
      (item) => (statuses[item.id] || 'pending') === 'pass',
    ).length;

    const cardsHtml = items
      .map((item) => {
        const status = statuses[item.id] || 'pending';
        const note = notes[item.id] || '';
        const isMandatory = item.severity === 'mandatory';
        const isHighlighted = highlightedId === item.id;

        const relatedMistakesHtml = (item.relatedMistakeIds || [])
          .map(
            (mistakeId) => `
              <button
                type="button"
                class="chip-link"
                data-action="jump-mistake"
                data-mistake-id="${escapeHtml(mistakeId)}"
              >
                Xem lỗi ${escapeHtml(mistakeId)}
              </button>
            `,
          )
          .join('');

        return `
          <article
            id="item-${escapeHtml(item.id)}"
            class="checklist-item status-${status} ${isHighlighted ? 'is-highlighted' : ''}"
          >
            <div class="item-header">
              <div class="item-meta-row">
                <span class="item-id">${escapeHtml(item.id)}</span>
                <span class="badge ${isMandatory ? 'badge-mandatory' : 'badge-recommended'}">
                  ${isMandatory ? 'Bắt buộc' : 'Khuyến nghị'}
                </span>
                <span class="owner-tag">Phụ trách: ${escapeHtml(item.owner)}</span>
              </div>

              <div class="status-toggle" role="group" aria-label="Trạng thái ${escapeHtml(item.id)}">
                <button
                  type="button"
                  class="status-btn ${status === 'pending' ? 'active-pending' : ''}"
                  data-action="set-status"
                  data-item-id="${escapeHtml(item.id)}"
                  data-status="pending"
                >
                  Chưa kiểm
                </button>
                <button
                  type="button"
                  class="status-btn ${status === 'pass' ? 'active-pass' : ''}"
                  data-action="set-status"
                  data-item-id="${escapeHtml(item.id)}"
                  data-status="pass"
                >
                  Đạt
                </button>
                <button
                  type="button"
                  class="status-btn ${status === 'fail' ? 'active-fail' : ''}"
                  data-action="set-status"
                  data-item-id="${escapeHtml(item.id)}"
                  data-status="fail"
                >
                  Không đạt
                </button>
              </div>
            </div>

            <h3 class="item-title">${escapeHtml(item.title)}</h3>
            <p class="item-detail"><strong>Tiêu chuẩn đạt:</strong> ${escapeHtml(item.criteria)}</p>
            <p class="item-detail item-check"><strong>Cách kiểm tra:</strong> ${escapeHtml(item.howToCheck)}</p>

            <div class="item-footer">
              <label class="note-field">
                <span class="sr-only">Ghi chú phản hồi cho ${escapeHtml(item.id)}</span>
                <input
                  type="text"
                  data-note-id="${escapeHtml(item.id)}"
                  value="${escapeHtml(note)}"
                  placeholder="Ghi chú / phản hồi gửi lại Designer (tự động lưu)..."
                />
              </label>
              <div class="chip-row">${relatedMistakesHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');

    return `
      <section class="category-section">
        <div class="category-header">
          <div>
            <h2>${escapeHtml(category.label)}</h2>
            <p>${escapeHtml(category.description)}</p>
          </div>
          <span class="category-count">${groupDone}/${groupAll.length} đạt</span>
        </div>
        <div class="item-list">${cardsHtml}</div>
      </section>
    `;
  })
    .filter(Boolean)
    .join('');

  return `
    <div class="view-stack">
      <section class="panel">
        <div class="panel-header">
          <div>
            <h2>Thông tin đợt bàn giao</h2>
            <p>Dùng để xuất báo cáo Markdown dán vào PR, Jira hoặc nhóm chat Design–Dev.</p>
          </div>
          <div class="action-row">
            <button type="button" class="btn btn-secondary" data-action="apply-pass-sample">
              Áp dụng mẫu đạt chuẩn
            </button>
            <button type="button" class="btn btn-ghost" data-action="reset-checklist">
              Reset checklist
            </button>
            <button type="button" class="btn btn-primary" data-action="copy-report">
              Sao chép báo cáo MD
            </button>
            <button type="button" class="btn btn-outline" data-action="download-report">
              Tải báo cáo .md
            </button>
          </div>
        </div>

        <div class="meta-grid">
          <label class="form-field">
            <span>Tính năng / Sprint</span>
            <input
              type="text"
              data-meta-field="featureName"
              value="${escapeHtml(meta.featureName)}"
              placeholder="VD: Trang Checkout — Sprint 24"
            />
          </label>
          <label class="form-field">
            <span>Link Figma / Ticket</span>
            <input
              type="text"
              data-meta-field="figmaUrl"
              value="${escapeHtml(meta.figmaUrl)}"
              placeholder="VD: https://figma.com/design/..."
            />
          </label>
          <label class="form-field">
            <span>Designer bàn giao</span>
            <input
              type="text"
              data-meta-field="sender"
              value="${escapeHtml(meta.sender)}"
              placeholder="VD: Minh Anh (UI)"
            />
          </label>
          <label class="form-field">
            <span>Dev tiếp nhận</span>
            <input
              type="text"
              data-meta-field="reviewer"
              value="${escapeHtml(meta.reviewer)}"
              placeholder="VD: Quốc Huy (FE)"
            />
          </label>
        </div>
      </section>

      <section class="panel filter-panel">
        <div class="filter-grid">
          <label class="form-field">
            <span>Tìm kiếm mục kiểm</span>
            <input
              type="search"
              data-filter-query="checklist"
              value="${escapeHtml(checklistFilters.query)}"
              placeholder="Tìm theo mã, SVG, WebP, font, sRGB..."
            />
          </label>
          <label class="form-field">
            <span>Nhóm</span>
            <select data-filter-field="categoryId" data-filter-scope="checklist">
              <option value="all" ${checklistFilters.categoryId === 'all' ? 'selected' : ''}>Tất cả nhóm</option>
              ${ASSET_CATEGORIES.map(
                (category) => `
                  <option value="${escapeHtml(category.id)}" ${checklistFilters.categoryId === category.id ? 'selected' : ''}>
                    ${escapeHtml(category.shortLabel)}
                  </option>
                `,
              ).join('')}
            </select>
          </label>
          <label class="form-field">
            <span>Mức độ</span>
            <select data-filter-field="severity" data-filter-scope="checklist">
              <option value="all" ${checklistFilters.severity === 'all' ? 'selected' : ''}>Tất cả</option>
              <option value="mandatory" ${checklistFilters.severity === 'mandatory' ? 'selected' : ''}>Bắt buộc</option>
              <option value="recommended" ${checklistFilters.severity === 'recommended' ? 'selected' : ''}>Khuyến nghị</option>
            </select>
          </label>
          <label class="form-field">
            <span>Trạng thái</span>
            <select data-filter-field="status" data-filter-scope="checklist">
              <option value="all" ${checklistFilters.status === 'all' ? 'selected' : ''}>Tất cả</option>
              <option value="pending" ${checklistFilters.status === 'pending' ? 'selected' : ''}>Chưa kiểm</option>
              <option value="pass" ${checklistFilters.status === 'pass' ? 'selected' : ''}>Đạt</option>
              <option value="fail" ${checklistFilters.status === 'fail' ? 'selected' : ''}>Không đạt</option>
            </select>
          </label>
        </div>
        <div class="filter-summary">
          <span>Hiển thị <strong>${filteredItems.length}</strong> / ${CHECKLIST_ITEMS.length} mục checklist.</span>
          <button type="button" class="text-btn" data-action="reset-checklist-filters">
            Xóa bộ lọc
          </button>
        </div>
      </section>

      ${
        groupedSections ||
        `<section class="panel empty-state">
          <p>Không có mục checklist nào khớp bộ lọc hiện tại.</p>
          <button type="button" class="btn btn-secondary" data-action="reset-checklist-filters">
            Hiện tất cả mục
          </button>
        </section>`
      }
    </div>
  `;
}
