import './style.css';
import { CHECKLIST_ITEMS } from './data/checklistItems.js';
import { appStore } from './state/appStore.js';
import { renderHeaderSummary } from './components/HeaderSummary.js';
import { renderChecklistView } from './components/ChecklistView.js';
import { renderMistakesView } from './components/MistakesView.js';
import { renderValidatorView } from './components/ValidatorView.js';
import {
  computeChecklistSummary,
  generateMarkdownReport,
} from './utils/checklistStats.js';
import {
  getExtension,
  SAMPLE_ASSET_SCENARIOS,
  validateAssetSpec,
} from './utils/assetValidator.js';

const app = document.querySelector('#app');

function render(state) {
  const activeEl = document.activeElement;
  const focusedQueryScope =
    activeEl && activeEl.matches('input[data-filter-query]')
      ? activeEl.dataset.filterQuery
      : null;
  const selectionStart = focusedQueryScope ? activeEl.selectionStart : null;
  const selectionEnd = focusedQueryScope ? activeEl.selectionEnd : null;

  const summary = computeChecklistSummary(CHECKLIST_ITEMS, state.statuses);

  let viewHtml = '';
  if (state.activeTab === 'mistakes') {
    viewHtml = renderMistakesView(state);
  } else if (state.activeTab === 'validator') {
    viewHtml = renderValidatorView(state);
  } else {
    viewHtml = renderChecklistView(state);
  }

  app.innerHTML = `
    <div class="app-shell">
      ${renderHeaderSummary({
        activeTab: state.activeTab,
        summary,
        toastMessage: state.toastMessage,
      })}
      <main>${viewHtml}</main>
    </div>
  `;

  if (focusedQueryScope) {
    const nextInput = app.querySelector(
      `input[data-filter-query="${focusedQueryScope}"]`,
    );
    if (nextInput) {
      nextInput.focus();
      if (selectionStart !== null && selectionEnd !== null) {
        nextInput.setSelectionRange(selectionStart, selectionEnd);
      }
    }
  }

  if (state.highlightedId) {
    const targetCard =
      document.getElementById(`mistake-${state.highlightedId}`) ||
      document.getElementById(`item-${state.highlightedId}`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

function readImageDimensions(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    const done = (result) => {
      URL.revokeObjectURL(url);
      resolve(result);
    };
    img.onload = () =>
      done({ width: img.naturalWidth || null, height: img.naturalHeight || null });
    img.onerror = () => done({ width: null, height: null });
    img.src = url;
  });
}

async function inspectUploadedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;

  const results = [];
  for (const file of files) {
    const ext = getExtension(file.name).toLowerCase();
    let width = null;
    let height = null;
    let svgContent = '';

    if (['png', 'jpg', 'jpeg', 'webp', 'avif'].includes(ext)) {
      const dims = await readImageDimensions(file);
      width = dims.width;
      height = dims.height;
    } else if (ext === 'svg' || ext === 'json') {
      try {
        svgContent = await file.text();
      } catch {
        svgContent = '';
      }
    }

    results.push(
      validateAssetSpec({
        name: file.name,
        sizeBytes: file.size,
        width,
        height,
        svgContent,
      }),
    );
  }

  appStore.setValidatorResults(results, `File tải lên (${files.length} file)`);
  appStore.showToast(`Đã kiểm tra xong ${files.length} file asset.`);
}

async function copyMarkdownReport() {
  const state = appStore.getState();
  const report = generateMarkdownReport({
    meta: state.meta,
    items: CHECKLIST_ITEMS,
    statuses: state.statuses,
    notes: state.notes,
  });

  try {
    await navigator.clipboard.writeText(report);
    appStore.showToast('Đã sao chép báo cáo Markdown vào clipboard.');
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = report;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    appStore.showToast('Đã sao chép báo cáo Markdown.');
  }
}

function downloadMarkdownReport() {
  const state = appStore.getState();
  const report = generateMarkdownReport({
    meta: state.meta,
    items: CHECKLIST_ITEMS,
    statuses: state.statuses,
    notes: state.notes,
  });

  const blob = new Blob([report], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'asset-handoff-report.md';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  appStore.showToast('Đã tải xuống file asset-handoff-report.md.');
}

app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;

  const { action, tab, itemId, status, mistakeId, sampleId } = target.dataset;

  switch (action) {
    case 'switch-tab':
      appStore.setActiveTab(tab);
      break;
    case 'set-status':
      appStore.setItemStatus(itemId, status);
      break;
    case 'apply-pass-sample':
      appStore.applyPassSample();
      break;
    case 'reset-checklist':
      appStore.resetChecklist();
      break;
    case 'copy-report':
      copyMarkdownReport();
      break;
    case 'download-report':
      downloadMarkdownReport();
      break;
    case 'reset-checklist-filters':
      appStore.resetChecklistFilters();
      break;
    case 'reset-mistake-filters':
      appStore.resetMistakeFilters();
      break;
    case 'jump-mistake':
      appStore.jumpToMistake(mistakeId);
      break;
    case 'jump-checklist':
      appStore.jumpToChecklistItem(itemId);
      break;
    case 'run-sample': {
      const scenario = SAMPLE_ASSET_SCENARIOS.find(
        (item) => item.id === sampleId,
      );
      if (scenario) {
        appStore.setValidatorResults(
          scenario.files.map((file) => validateAssetSpec(file)),
          scenario.label,
        );
        appStore.showToast(`Đang hiển thị kết quả: ${scenario.label}.`);
      }
      break;
    }
    default:
      break;
  }
});

app.addEventListener('input', (event) => {
  const metaInput = event.target.closest('input[data-meta-field]');
  if (metaInput) {
    appStore.updateMetaSilent(metaInput.dataset.metaField, metaInput.value);
    return;
  }

  const noteInput = event.target.closest('input[data-note-id]');
  if (noteInput) {
    appStore.updateNoteSilent(noteInput.dataset.noteId, noteInput.value);
    return;
  }

  const searchInput = event.target.closest('input[data-filter-query]');
  if (searchInput) {
    const scope = searchInput.dataset.filterQuery;
    if (scope === 'checklist') {
      appStore.setChecklistFilter('query', searchInput.value);
    } else if (scope === 'mistakes') {
      appStore.setMistakeFilter('query', searchInput.value);
    }
  }
});

app.addEventListener('change', (event) => {
  const select = event.target.closest('select[data-filter-field]');
  if (select) {
    const { filterField, filterScope } = select.dataset;
    if (filterScope === 'checklist') {
      appStore.setChecklistFilter(filterField, select.value);
    } else if (filterScope === 'mistakes') {
      appStore.setMistakeFilter(filterField, select.value);
    }
    return;
  }

  const fileInput = event.target.closest('input[data-role="asset-file-input"]');
  if (fileInput && fileInput.files) {
    inspectUploadedFiles(fileInput.files);
    fileInput.value = '';
  }
});

app.addEventListener('dragover', (event) => {
  const dropzone = event.target.closest('[data-role="dropzone"]');
  if (!dropzone) return;
  event.preventDefault();
  dropzone.classList.add('is-dragover');
});

app.addEventListener('dragleave', (event) => {
  const dropzone = event.target.closest('[data-role="dropzone"]');
  if (!dropzone) return;
  dropzone.classList.remove('is-dragover');
});

app.addEventListener('drop', (event) => {
  const dropzone = event.target.closest('[data-role="dropzone"]');
  if (!dropzone) return;
  event.preventDefault();
  dropzone.classList.remove('is-dragover');
  if (event.dataTransfer?.files?.length) {
    inspectUploadedFiles(event.dataTransfer.files);
  }
});

appStore.subscribe(render);
render(appStore.getState());
