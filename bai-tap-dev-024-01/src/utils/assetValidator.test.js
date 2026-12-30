import { describe, expect, it } from 'vitest';
import {
  formatBytes,
  inspectSvgContent,
  SAMPLE_ASSET_SCENARIOS,
  validateAssetSpec,
  validateFilename,
} from './assetValidator.js';

describe('assetValidator', () => {
  it('formats byte sizes cleanly', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(2048)).toBe('2.0 KB');
    expect(formatBytes(1.5 * 1024 * 1024)).toBe('1.50 MB');
  });

  it('accepts clean kebab-case ASCII filenames', () => {
    const result = validateFilename('hero-checkout-desktop.webp');
    expect(result.issues).toEqual([]);
    expect(result.passes.length).toBe(1);
  });

  it('flags Vietnamese accents, spaces, uppercase and temp suffixes', () => {
    const result = validateFilename('Ảnh bìa Final (1).PNG');
    const codes = result.issues.map((issue) => issue.code);
    expect(codes).toContain('NON_ASCII');
    expect(codes).toContain('HAS_SPACE');
    expect(codes).toContain('HAS_UPPERCASE');
    expect(codes).toContain('TEMP_SUFFIX');
  });

  it('detects common SVG defects', () => {
    const badSvg =
      '<svg width="24" height="24"><defs><clipPath id="clip0_12"></clipPath></defs><image href="data:image/png;base64,AAA"/><text>Hi</text><path fill="#000"/></svg>';
    const result = inspectSvgContent(badSvg);
    const codes = result.issues.map((issue) => issue.code);

    expect(codes).toContain('SVG_MISSING_VIEWBOX');
    expect(codes).toContain('SVG_EMBEDDED_BITMAP');
    expect(codes).toContain('SVG_HAS_TEXT');
    expect(codes).toContain('SVG_COLLISION_ID');
    expect(codes).toContain('SVG_HARDCODED_COLOR');
  });

  it('validates clean SVG icon as pass', () => {
    const result = validateAssetSpec({
      name: 'icon-check.svg',
      sizeBytes: 980,
      svgContent:
        '<svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor"/></svg>',
    });
    expect(result.status).toBe('pass');
    expect(result.issues).toEqual([]);
  });

  it('validates raster limits, legacy fonts and oversized video', () => {
    const bigRaster = validateAssetSpec({
      name: 'hero-home.webp',
      sizeBytes: 420 * 1024,
      width: 3840,
      height: 2160,
    });
    expect(bigRaster.status).toBe('fail');
    expect(bigRaster.issues.map((i) => i.code)).toContain('RASTER_OVER_LIMIT');
    expect(bigRaster.issues.map((i) => i.code)).toContain('DIMENSION_TOO_LARGE');

    const ttfFont = validateAssetSpec({
      name: 'inter-regular.ttf',
      sizeBytes: 180 * 1024,
    });
    expect(ttfFont.status).toBe('fail');
    expect(ttfFont.issues.map((i) => i.code)).toContain('FONT_LEGACY_FORMAT');

    const bigVideo = validateAssetSpec({
      name: 'hero-bg.mp4',
      sizeBytes: 5 * 1024 * 1024,
    });
    expect(bigVideo.status).toBe('fail');
    expect(bigVideo.issues.map((i) => i.code)).toContain('VIDEO_OVER_LIMIT');
  });

  it('evaluates sample scenarios consistently', () => {
    const passScenario = SAMPLE_ASSET_SCENARIOS[0].files.map(validateAssetSpec);
    expect(passScenario.every((item) => item.status === 'pass')).toBe(true);

    const badRasterScenario =
      SAMPLE_ASSET_SCENARIOS[1].files.map(validateAssetSpec);
    expect(badRasterScenario.every((item) => item.status === 'fail')).toBe(true);

    const badSvgScenario =
      SAMPLE_ASSET_SCENARIOS[2].files.map(validateAssetSpec);
    expect(badSvgScenario.every((item) => item.status === 'fail')).toBe(true);
  });
});
