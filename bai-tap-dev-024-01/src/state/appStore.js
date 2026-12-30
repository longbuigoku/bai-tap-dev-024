import { CHECKLIST_ITEMS } from '../data/checklistItems.js';
import {
  SAMPLE_ASSET_SCENARIOS,
  validateAssetSpec,
} from '../utils/assetValidator.js';

const STORAGE_KEY = 'bai-tap-dev-024-01:v1';

const DEFAULT_META = {
  featureName: '',
  figmaUrl: '',
  sender: '',
  reviewer: '',
};

const DEFAULT_CHECKLIST_FILTERS = {
  categoryId: 'all',
  severity: 'all',
  status: 'all',
  query: '',
};

const DEFAULT_MISTAKE_FILTERS = {
  categoryId: 'all',
  severity: 'all',
  query: '',
};

function createInitialState() {
  return {
    activeTab: 'checklist',
    meta: { ...DEFAULT_META },
    statuses: {},
    notes: {},
    checklistFilters: { ...DEFAULT_CHECKLIST_FILTERS },
    mistakeFilters: { ...DEFAULT_MISTAKE_FILTERS },
    highlightedId: null,
    validatorResults: SAMPLE_ASSET_SCENARIOS[0].files.map((file) =>
      validateAssetSpec(file),
    ),
    validatorSourceLabel: SAMPLE_ASSET_SCENARIOS[0].label,
    toastMessage: '',
  };
}

function loadPersistedData() {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function persistData(state) {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        meta: state.meta,
        statuses: state.statuses,
        notes: state.notes,
      }),
    );
  } catch {
    // Bỏ qua lỗi quota hoặc private mode của trình duyệt.
  }
}

const persisted = loadPersistedData();
const state = {
  ...createInitialState(),
  meta: { ...DEFAULT_META, ...(persisted.meta || {}) },
  statuses: persisted.statuses && typeof persisted.statuses === 'object' ? { ...persisted.statuses } : {},
  notes: persisted.notes && typeof persisted.notes === 'object' ? { ...persisted.notes } : {},
};

const listeners = new Set();
let toastTimer = null;

function emit() {
  for (const listener of listeners) {
    listener(state);
  }
}

export const appStore = {
  getState() {
    return state;
  },

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  setActiveTab(tab) {
    state.activeTab = tab;
    state.highlightedId = null;
    emit();
  },

  setItemStatus(itemId, status) {
    if (status === 'pending') {
      delete state.statuses[itemId];
    } else {
      state.statuses[itemId] = status;
    }
    persistData(state);
    emit();
  },

  updateMetaSilent(field, value) {
    if (!(field in DEFAULT_META)) return;
    state.meta[field] = value;
    persistData(state);
  },

  updateNoteSilent(itemId, value) {
    if (value.trim()) {
      state.notes[itemId] = value;
    } else {
      delete state.notes[itemId];
    }
    persistData(state);
  },

  setChecklistFilter(field, value) {
    state.checklistFilters = {
      ...state.checklistFilters,
      [field]: value,
    };
    emit();
  },

  resetChecklistFilters() {
    state.checklistFilters = { ...DEFAULT_CHECKLIST_FILTERS };
    emit();
  },

  setMistakeFilter(field, value) {
    state.mistakeFilters = {
      ...state.mistakeFilters,
      [field]: value,
    };
    emit();
  },

  resetMistakeFilters() {
    state.mistakeFilters = { ...DEFAULT_MISTAKE_FILTERS };
    emit();
  },

  applyPassSample() {
    const nextStatuses = {};
    for (const item of CHECKLIST_ITEMS) {
      nextStatuses[item.id] = 'pass';
    }
    state.statuses = nextStatuses;
    if (!state.meta.featureName) {
      state.meta.featureName = 'Landing Page Khóa học v2 — Sprint 24';
    }
    if (!state.meta.figmaUrl) {
      state.meta.figmaUrl = 'https://figma.com/design/team-ui/ready-for-dev';
    }
    if (!state.meta.sender) {
      state.meta.sender = 'Product Designer';
    }
    if (!state.meta.reviewer) {
      state.meta.reviewer = 'Frontend Dev';
    }
    persistData(state);
    this.showToast('Đã áp dụng mẫu đạt chuẩn cho toàn bộ checklist.');
    emit();
  },

  resetChecklist() {
    state.statuses = {};
    state.notes = {};
    state.meta = { ...DEFAULT_META };
    persistData(state);
    this.showToast('Đã đặt lại toàn bộ trạng thái và ghi chú.');
    emit();
  },

  jumpToMistake(mistakeId) {
    state.activeTab = 'mistakes';
    state.mistakeFilters = { ...DEFAULT_MISTAKE_FILTERS };
    state.highlightedId = mistakeId;
    emit();
  },

  jumpToChecklistItem(itemId) {
    state.activeTab = 'checklist';
    state.checklistFilters = { ...DEFAULT_CHECKLIST_FILTERS };
    state.highlightedId = itemId;
    emit();
  },

  setValidatorResults(results, sourceLabel) {
    state.validatorResults = results;
    state.validatorSourceLabel = sourceLabel;
    emit();
  },

  showToast(message) {
    state.toastMessage = message;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    emit();
    toastTimer = setTimeout(() => {
      state.toastMessage = '';
      toastTimer = null;
      emit();
    }, 2800);
  },
};
