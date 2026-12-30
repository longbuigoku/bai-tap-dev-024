import { describe, expect, it } from 'vitest';
import { CHECKLIST_ITEMS } from '../data/checklistItems.js';
import { COMMON_MISTAKES } from '../data/commonMistakes.js';
import {
  computeChecklistSummary,
  escapeHtml,
  filterChecklistItems,
  filterMistakes,
  generateMarkdownReport,
} from './checklistStats.js';

describe('checklistStats', () => {
  it('escapes HTML special characters safely', () => {
    expect(escapeHtml('<img src=x onerror="alert(1)">\'&')).toBe(
      '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&#39;&amp;',
    );
  });

  it('computes IN_PROGRESS when mandatory items are still pending', () => {
    const sample = [
      { id: 'A', severity: 'mandatory' },
      { id: 'B', severity: 'mandatory' },
      { id: 'C', severity: 'recommended' },
    ];
    const summary = computeChecklistSummary(sample, { A: 'pass' });

    expect(summary).toEqual({
      total: 3,
      checked: 1,
      passed: 1,
      failed: 0,
      pending: 2,
      progressPercent: 33,
      mandatoryTotal: 2,
      mandatoryPassed: 1,
      mandatoryFailed: 0,
      gateStatus: 'IN_PROGRESS',
    });
  });

  it('computes PASS when all mandatory items pass even if recommended is pending', () => {
    const sample = [
      { id: 'A', severity: 'mandatory' },
      { id: 'B', severity: 'mandatory' },
      { id: 'C', severity: 'recommended' },
    ];
    const summary = computeChecklistSummary(sample, { A: 'pass', B: 'pass' });
    expect(summary.gateStatus).toBe('PASS');
    expect(summary.mandatoryPassed).toBe(2);
    expect(summary.pending).toBe(1);
  });

  it('computes REJECT whenever any item fails', () => {
    const sample = [
      { id: 'A', severity: 'mandatory' },
      { id: 'B', severity: 'recommended' },
    ];
    expect(
      computeChecklistSummary(sample, { A: 'fail' }).gateStatus,
    ).toBe('REJECT');
    expect(
      computeChecklistSummary(sample, { A: 'pass', B: 'fail' }).gateStatus,
    ).toBe('REJECT');
  });

  it('filters checklist items by category, severity, status and Vietnamese query', () => {
    const statuses = { 'CHK-01': 'pass', 'CHK-11': 'fail' };
    const byCategory = filterChecklistItems(CHECKLIST_ITEMS, statuses, {
      categoryId: 'svg',
    });
    expect(byCategory.length).toBe(4);
    expect(byCategory.every((item) => item.categoryId === 'svg')).toBe(true);

    const byStatus = filterChecklistItems(CHECKLIST_ITEMS, statuses, {
      status: 'fail',
    });
    expect(byStatus.map((item) => item.id)).toEqual(['CHK-11']);

    const byQuery = filterChecklistItems(CHECKLIST_ITEMS, statuses, {
      query: 'tieng viet',
    });
    expect(byQuery.some((item) => item.id === 'CHK-16')).toBe(true);
  });

  it('filters common mistakes by severity and query', () => {
    const criticals = filterMistakes(COMMON_MISTAKES, { severity: 'critical' });
    expect(criticals.length).toBeGreaterThanOrEqual(3);
    expect(criticals.every((m) => m.severity === 'critical')).toBe(true);

    const byQuery = filterMistakes(COMMON_MISTAKES, { query: 'clip0' });
    expect(byQuery.map((m) => m.id)).toEqual(['ERR-04']);
  });

  it('generates a readable Markdown report with metadata and notes', () => {
    const report = generateMarkdownReport({
      meta: {
        featureName: 'Trang chủ v2',
        figmaUrl: 'https://figma.com/file/abc',
        sender: 'An',
        reviewer: 'Bình',
      },
      items: CHECKLIST_ITEMS.slice(0, 2),
      statuses: { 'CHK-01': 'pass', 'CHK-02': 'fail' },
      notes: { 'CHK-02': 'Đang đặt nhầm trong public/' },
    });

    expect(report).toContain('# Báo cáo nghiệm thu nhận Asset');
    expect(report).toContain('Trang chủ v2');
    expect(report).toContain('CHƯA ĐẠT — Cần trả sửa lại');
    expect(report).toContain('- [x] **CHK-01**');
    expect(report).toContain('- [!] **CHK-02**');
    expect(report).toContain('Ghi chú: Đang đặt nhầm trong public/');
  });
});
