import { ASSET_CATEGORIES } from '../data/teamStandards.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function computeChecklistSummary(items, statuses = {}) {
  const total = items.length;
  let passed = 0;
  let failed = 0;
  let pending = 0;
  let mandatoryTotal = 0;
  let mandatoryPassed = 0;
  let mandatoryFailed = 0;

  for (const item of items) {
    const status = statuses[item.id] || 'pending';
    const isMandatory = item.severity === 'mandatory';

    if (isMandatory) {
      mandatoryTotal += 1;
    }

    if (status === 'pass') {
      passed += 1;
      if (isMandatory) mandatoryPassed += 1;
    } else if (status === 'fail') {
      failed += 1;
      if (isMandatory) mandatoryFailed += 1;
    } else {
      pending += 1;
    }
  }

  const checked = passed + failed;
  const progressPercent = total > 0 ? Math.round((checked / total) * 100) : 0;

  let gateStatus = 'IN_PROGRESS';
  if (failed > 0 || mandatoryFailed > 0) {
    gateStatus = 'REJECT';
  } else if (mandatoryTotal > 0 && mandatoryPassed === mandatoryTotal) {
    gateStatus = 'PASS';
  }

  return {
    total,
    checked,
    passed,
    failed,
    pending,
    progressPercent,
    mandatoryTotal,
    mandatoryPassed,
    mandatoryFailed,
    gateStatus,
  };
}

export function filterChecklistItems(items, statuses = {}, filters = {}) {
  const {
    categoryId = 'all',
    severity = 'all',
    status = 'all',
    query = '',
  } = filters;
  const normalizedQuery = normalizeText(query);

  return items.filter((item) => {
    if (categoryId !== 'all' && item.categoryId !== categoryId) {
      return false;
    }
    if (severity !== 'all' && item.severity !== severity) {
      return false;
    }
    const itemStatus = statuses[item.id] || 'pending';
    if (status !== 'all' && itemStatus !== status) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = normalizeText(
        `${item.id} ${item.title} ${item.criteria} ${item.howToCheck} ${item.owner}`,
      );
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function filterMistakes(mistakes, filters = {}) {
  const { categoryId = 'all', severity = 'all', query = '' } = filters;
  const normalizedQuery = normalizeText(query);

  return mistakes.filter((mistake) => {
    if (categoryId !== 'all' && mistake.categoryId !== categoryId) {
      return false;
    }
    if (severity !== 'all' && mistake.severity !== severity) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = normalizeText(
        `${mistake.id} ${mistake.title} ${mistake.badExample} ${mistake.goodExample} ${mistake.impact} ${mistake.prevention}`,
      );
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

function formatGateLabel(gateStatus) {
  if (gateStatus === 'PASS') return 'ĐẠT GATE — Sẵn sàng tích hợp';
  if (gateStatus === 'REJECT') return 'CHƯA ĐẠT — Cần trả sửa lại';
  return 'ĐANG RÀ SOÁT';
}

export function generateMarkdownReport({
  meta = {},
  items = [],
  statuses = {},
  notes = {},
}) {
  const summary = computeChecklistSummary(items, statuses);
  const lines = [
    '# Báo cáo nghiệm thu nhận Asset',
    '',
    `- **Tính năng / Sprint:** ${meta.featureName || '(chưa điền)'}`,
    `- **Link Figma / Ticket:** ${meta.figmaUrl || '(chưa điền)'}`,
    `- **Người bàn giao (Design):** ${meta.sender || '(chưa điền)'}`,
    `- **Người tiếp nhận (Dev):** ${meta.reviewer || '(chưa điền)'}`,
    `- **Kết luận Gate:** **${formatGateLabel(summary.gateStatus)}**`,
    `- **Tiến độ:** ${summary.checked}/${summary.total} mục (${summary.progressPercent}%) — Đạt: ${summary.passed} | Không đạt: ${summary.failed} | Chưa kiểm: ${summary.pending}`,
    `- **Mục bắt buộc:** ${summary.mandatoryPassed}/${summary.mandatoryTotal} đạt (Không đạt: ${summary.mandatoryFailed})`,
    '',
  ];

  for (const category of ASSET_CATEGORIES) {
    const groupItems = items.filter((item) => item.categoryId === category.id);
    if (groupItems.length === 0) continue;

    lines.push(`## ${category.label}`, '');
    for (const item of groupItems) {
      const status = statuses[item.id] || 'pending';
      const marker = status === 'pass' ? 'x' : status === 'fail' ? '!' : ' ';
      const severityTag =
        item.severity === 'mandatory' ? '[Bắt buộc]' : '[Khuyến nghị]';
      const statusText =
        status === 'pass'
          ? 'Đạt'
          : status === 'fail'
            ? 'Không đạt'
            : 'Chưa kiểm';
      lines.push(
        `- [${marker}] **${item.id}** ${severityTag} ${item.title} — *${statusText}*`,
      );
      const note = (notes[item.id] || '').trim();
      if (note) {
        lines.push(`  - Ghi chú: ${note}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n').trim() + '\n';
}
