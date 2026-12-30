const TEMP_NAME_PATTERN = /(^|[-_\s.])(final|draft|temp|tmp|copy|new|moi|sua|v\d+)([-_\s.]|$)|\(\d+\)/i;
const KEBAB_BASENAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const SAMPLE_ASSET_SCENARIOS = [
  {
    id: 'sample-pass',
    label: 'Mẫu đạt chuẩn',
    description: 'Bộ file hero WebP + icon SVG sạch + font WOFF2 đúng chuẩn team.',
    files: [
      {
        name: 'hero-checkout-desktop.webp',
        sizeBytes: 148 * 1024,
        width: 1920,
        height: 1080,
      },
      {
        name: 'icon-arrow-right.svg',
        sizeBytes: 1240,
        svgContent:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      },
      {
        name: 'inter-variable-vn.woff2',
        sizeBytes: 98 * 1024,
      },
    ],
  },
  {
    id: 'sample-raster-bad',
    label: 'Mẫu ảnh lỗi nặng',
    description: 'Tên tiếng Việt có dấu + hậu tố Final (1), ảnh PNG 4K quá nặng.',
    files: [
      {
        name: 'Ảnh bìa Final (1).PNG',
        sizeBytes: 3.4 * 1024 * 1024,
        width: 3840,
        height: 2160,
      },
      {
        name: 'Card_Banner copy.jpg',
        sizeBytes: 420 * 1024,
        width: 2400,
        height: 1600,
      },
      {
        name: 'Roboto-Regular.ttf',
        sizeBytes: 310 * 1024,
      },
    ],
  },
  {
    id: 'sample-svg-bad',
    label: 'Mẫu SVG lỗi kinh điển',
    description: 'SVG thiếu viewBox, nhúng PNG base64, còn <text>, trùng clip0 ID.',
    files: [
      {
        name: 'Hero Icon.svg',
        sizeBytes: 86 * 1024,
        svgContent:
          '<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="clip0_12_34"><rect width="24" height="24"/></clipPath></defs><g clip-path="url(#clip0_12_34)"><image href="data:image/png;base64,iVBORw0KGgo=" /><text>Logo</text><path fill="#111827" d="M0 0h24v24H0z"/></g></svg>',
      },
      {
        name: 'promo-bg.mp4',
        sizeBytes: 6.2 * 1024 * 1024,
      },
    ],
  },
];

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getExtension(filename) {
  const clean = String(filename ?? '').trim();
  const lastDot = clean.lastIndexOf('.');
  if (lastDot <= 0 || lastDot === clean.length - 1) return '';
  return clean.slice(lastDot + 1);
}

export function validateFilename(filename) {
  const issues = [];
  const passes = [];
  const raw = String(filename ?? '').trim();

  if (!raw) {
    return {
      issues: [{ level: 'error', code: 'EMPTY_NAME', message: 'Thiếu tên file.' }],
      passes: [],
    };
  }

  const lastDot = raw.lastIndexOf('.');
  const baseName = lastDot > 0 ? raw.slice(0, lastDot) : raw;
  const ext = lastDot > 0 ? raw.slice(lastDot + 1) : '';

  if (/[^\x00-\x7F]/.test(raw)) {
    issues.push({
      level: 'error',
      code: 'NON_ASCII',
      message: 'Tên file chứa dấu tiếng Việt hoặc ký tự non-ASCII (dễ lỗi CI/URL).',
    });
  }

  if (/\s/.test(raw)) {
    issues.push({
      level: 'error',
      code: 'HAS_SPACE',
      message: 'Tên file chứa khoảng trắng (dễ bị encode %20 khi triển khai).',
    });
  }

  if (/[A-Z]/.test(raw)) {
    issues.push({
      level: 'error',
      code: 'HAS_UPPERCASE',
      message: 'Tên file có chữ HOA (dễ gây lỗi 404 trên Linux CI/CD).',
    });
  }

  if (TEMP_NAME_PATTERN.test(baseName)) {
    issues.push({
      level: 'warning',
      code: 'TEMP_SUFFIX',
      message:
        'Tên file có hậu tố tạm (final, copy, draft, v2, (1)...). Nên đặt theo ngữ nghĩa thành phần.',
    });
  }

  if (
    baseName &&
    !/[^\x00-\x7F]/.test(raw) &&
    !/\s/.test(raw) &&
    !/[A-Z]/.test(raw) &&
    !KEBAB_BASENAME_PATTERN.test(baseName)
  ) {
    issues.push({
      level: 'warning',
      code: 'NOT_KEBAB_CASE',
      message: 'Nên dùng kebab-case (chỉ a-z, 0-9 và dấu gạch ngang "-").',
    });
  }

  if (ext && /[A-Z]/.test(ext)) {
    // Đã được báo trong HAS_UPPERCASE, không lặp thêm.
  }

  if (issues.length === 0) {
    passes.push('Tên file chuẩn kebab-case ASCII.');
  }

  return { issues, passes };
}

export function inspectSvgContent(svgText) {
  const issues = [];
  const passes = [];
  const content = String(svgText ?? '');

  if (!content.trim()) {
    return { issues, passes };
  }

  const hasViewBox = /\bviewBox\s*=\s*["'][^"']+["']/i.test(content);
  if (!hasViewBox) {
    issues.push({
      level: 'error',
      code: 'SVG_MISSING_VIEWBOX',
      message: 'SVG thiếu thuộc tính viewBox nên không co giãn chuẩn theo CSS.',
    });
  } else {
    passes.push('SVG có viewBox chuẩn.');
  }

  if (/<image\b/i.test(content) || /data:image\//i.test(content)) {
    issues.push({
      level: 'error',
      code: 'SVG_EMBEDDED_BITMAP',
      message:
        'SVG có nhúng ảnh bitmap/base64 (<image> hoặc data:image/). Hãy export vector thuần hoặc dùng WebP.',
    });
  }

  if (/<text\b/i.test(content)) {
    issues.push({
      level: 'warning',
      code: 'SVG_HAS_TEXT',
      message:
        'SVG chứa thẻ <text> chưa convert to outlines (có thể bị lệch font trên máy người dùng).',
    });
  }

  if (/\bid\s*=\s*["'](clip\d+|mask\d+|paint\d+|[a-z])["'_]/i.test(content)) {
    issues.push({
      level: 'warning',
      code: 'SVG_COLLISION_ID',
      message:
        'SVG chứa ID mặc định (clip0, mask0, paint0...) dễ xung đột DOM khi inline nhiều icon cùng trang.',
    });
  }

  const hasFixedSize =
    /\bwidth\s*=\s*["']\d+(px)?["']/i.test(content) &&
    /\bheight\s*=\s*["']\d+(px)?["']/i.test(content);
  const hasHardcodedHexFill = /\b(fill|stroke)\s*=\s*["']#[0-9a-f]{3,8}["']/i.test(
    content,
  );
  const usesCurrentColor = /currentColor/i.test(content);

  if (hasHardcodedHexFill && !usesCurrentColor) {
    issues.push({
      level: 'warning',
      code: 'SVG_HARDCODED_COLOR',
      message:
        'SVG hardcode mã màu hex thay vì currentColor (khó đổi màu theo Dark Mode/hover nếu là UI icon).',
    });
  }

  if (hasFixedSize && !hasViewBox) {
    // Đã báo thiếu viewBox, thêm gợi ý cụ thể.
    issues.push({
      level: 'warning',
      code: 'SVG_FIXED_SIZE',
      message:
        'SVG đang cố định width/height cứng; UI icon nên giữ viewBox và chỉnh kích thước qua CSS.',
    });
  }

  return { issues, passes };
}

export function validateAssetSpec({
  name,
  sizeBytes = 0,
  width = null,
  height = null,
  svgContent = '',
}) {
  const issues = [];
  const passes = [];

  const nameResult = validateFilename(name);
  issues.push(...nameResult.issues);
  passes.push(...nameResult.passes);

  const ext = getExtension(name).toLowerCase();
  const safeSize = Number(sizeBytes) || 0;

  if (['jpg', 'jpeg', 'png', 'webp', 'avif'].includes(ext)) {
    if (ext === 'png' && safeSize > 250 * 1024) {
      issues.push({
        level: 'warning',
        code: 'PNG_TOO_LARGE',
        message: `Ảnh PNG nặng ${formatBytes(safeSize)}. Nên chuyển sang WebP/AVIF hoặc nén mạnh trước khi tích hợp.`,
      });
    } else if (safeSize > 300 * 1024) {
      issues.push({
        level: 'error',
        code: 'RASTER_OVER_LIMIT',
        message: `Dung lượng ảnh ${formatBytes(safeSize)} vượt ngưỡng tối đa 300KB của team.`,
      });
    } else if (safeSize > 150 * 1024) {
      issues.push({
        level: 'warning',
        code: 'RASTER_HERO_ONLY',
        message: `Dung lượng ${formatBytes(safeSize)} chỉ phù hợp cho Hero Banner (≤ 250KB); vượt ngưỡng Card/Thumbnail (≤ 100KB).`,
      });
    } else {
      passes.push(`Dung lượng ảnh đạt chuẩn (${formatBytes(safeSize)}).`);
    }

    if (width && width > 2400) {
      issues.push({
        level: 'warning',
        code: 'DIMENSION_TOO_LARGE',
        message: `Chiều rộng ảnh ${width}px quá lớn (nguy cơ thừa 4K). Khuyến nghị ≤ 1920–2400px cho Hero.`,
      });
    } else if (width && height) {
      passes.push(`Kích thước ảnh hợp lý (${width}×${height}px).`);
    }
  } else if (ext === 'svg') {
    if (safeSize > 40 * 1024) {
      issues.push({
        level: 'error',
        code: 'SVG_OVER_LIMIT',
        message: `File SVG nặng ${formatBytes(safeSize)} (vượt ngưỡng minh họa 40KB; icon nên ≤ 5KB).`,
      });
    } else if (safeSize > 5 * 1024) {
      passes.push(
        `Dung lượng SVG ${formatBytes(safeSize)} (chấp nhận cho illustration ≤ 40KB, cần nén nếu là UI icon).`,
      );
    } else {
      passes.push(`Dung lượng SVG gọn nhẹ (${formatBytes(safeSize)}).`);
    }

    const svgResult = inspectSvgContent(svgContent);
    issues.push(...svgResult.issues);
    passes.push(...svgResult.passes);
  } else if (ext === 'woff2') {
    if (safeSize > 250 * 1024) {
      issues.push({
        level: 'warning',
        code: 'FONT_LARGE',
        message: `File WOFF2 nặng ${formatBytes(safeSize)}. Nên subset tiếng Việt/Latin để giảm tải.`,
      });
    } else {
      passes.push(`Font WOFF2 đạt chuẩn (${formatBytes(safeSize)}).`);
    }
  } else if (['ttf', 'otf'].includes(ext)) {
    issues.push({
      level: 'error',
      code: 'FONT_LEGACY_FORMAT',
      message: `Định dạng .${ext} chưa tối ưu cho web. Vui lòng chuyển sang .woff2.`,
    });
  } else if (['mp4', 'webm'].includes(ext)) {
    if (safeSize > 2.5 * 1024 * 1024) {
      issues.push({
        level: 'error',
        code: 'VIDEO_OVER_LIMIT',
        message: `Video nặng ${formatBytes(safeSize)} (vượt ngưỡng 2.5MB cho autoplay loop). Nhớ strip audio track và kèm poster.`,
      });
    } else {
      passes.push(
        `Dung lượng video đạt chuẩn (${formatBytes(safeSize)}). Nhớ kiểm tra đã tắt audio track & có ảnh poster.`,
      );
    }
  } else if (ext === 'json') {
    if (safeSize > 100 * 1024) {
      issues.push({
        level: 'warning',
        code: 'LOTTIE_LARGE',
        message: `File JSON/Lottie nặng ${formatBytes(safeSize)} (vượt khuyến nghị 100KB).`,
      });
    }
    if (/data:image\//i.test(String(svgContent ?? ''))) {
      issues.push({
        level: 'error',
        code: 'LOTTIE_BASE64',
        message: 'File Lottie chứa ảnh base64 nhúng bên trong JSON.',
      });
    }
  }

  const hasError = issues.some((issue) => issue.level === 'error');
  const hasWarning = issues.some((issue) => issue.level === 'warning');
  const status = hasError ? 'fail' : hasWarning ? 'warning' : 'pass';

  return {
    name,
    ext: ext || 'unknown',
    sizeBytes: safeSize,
    width,
    height,
    status,
    issues,
    passes,
  };
}
