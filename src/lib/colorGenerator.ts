import { clampChroma, formatHex } from 'culori';
import { hexToOklch, clamp } from './colorUtils';
import type {
  ShadeScale,
  AccentScale,
  ShadeNumber,
  AccentShadeNumber,
  ColorPalette,
} from './types';

const SHADE_LIGHTNESS: Record<ShadeNumber, number> = {
  100: 0.95,
  200: 0.88,
  300: 0.80,
  400: 0.71,
  500: 0.62,
  600: 0.53,
  700: 0.44,
  800: 0.35,
  900: 0.27,
};

const ACCENT_SHADE_LIGHTNESS: Record<AccentShadeNumber, number> = {
  200: 0.88,
  300: 0.80,
  400: 0.71,
  500: 0.62,
  600: 0.53,
  700: 0.44,
  800: 0.35,
};

const ACCENT_CONFIG = {
  success: { hue: 145, chroma: 0.17 },
  warning: { hue: 85, chroma: 0.18 },
  danger: { hue: 25, chroma: 0.22 },
} as const;

const FALLBACK_HUE = 260;

function generateShadeScale(
  hue: number | undefined,
  baseChroma: number,
  baseLightness: number,
  lightnessMap: Record<number, number>,
  anchorLightness: number,
): Record<number, string> {
  const offset = baseLightness - anchorLightness;
  const resolvedHue = hue ?? FALLBACK_HUE;
  const shades: Record<number, string> = {};

  for (const [shadeStr, targetL] of Object.entries(lightnessMap)) {
    const shade = Number(shadeStr);
    const adjustedL = clamp(targetL + offset, 0.05, 0.99);

    // Chroma scales down for extreme light/dark shades
    const distanceFrom500 = Math.abs(shade - 500);
    const chromaScale = 1 - (distanceFrom500 / 800) * 0.3;
    const adjustedC = baseChroma * chromaScale;

    const clamped = clampChroma(
      { mode: 'oklch', l: adjustedL, c: adjustedC, h: resolvedHue },
      'oklch',
    );
    shades[shade] = formatHex(clamped);
  }

  return shades;
}

function generatePrimaryScale(baseHex: string): ShadeScale {
  const oklch = hexToOklch(baseHex);
  if (!oklch) {
    return generatePrimaryScale('#6366f1');
  }

  return generateShadeScale(
    oklch.h,
    oklch.c,
    oklch.l,
    SHADE_LIGHTNESS,
    SHADE_LIGHTNESS[500],
  ) as ShadeScale;
}

function generateNeutralScale(baseHex: string): ShadeScale {
  const oklch = hexToOklch(baseHex);
  if (!oklch) {
    return generateNeutralScale('#6366f1');
  }

  const isAchromatic = oklch.c < 0.01;
  const neutralChroma = isAchromatic ? 0 : oklch.c * 0.06;

  return generateShadeScale(
    isAchromatic ? undefined : oklch.h,
    neutralChroma,
    0.62, // neutral always uses the default anchor
    SHADE_LIGHTNESS,
    SHADE_LIGHTNESS[500],
  ) as ShadeScale;
}

function generateAccentScale(
  hue: number,
  baseChroma: number,
): AccentScale {
  return generateShadeScale(
    hue,
    baseChroma,
    0.62, // accents always use default anchor
    ACCENT_SHADE_LIGHTNESS,
    ACCENT_SHADE_LIGHTNESS[500],
  ) as AccentScale;
}

export function generatePalette(baseHex: string): ColorPalette {
  return {
    primary: generatePrimaryScale(baseHex),
    neutral: generateNeutralScale(baseHex),
    success: generateAccentScale(ACCENT_CONFIG.success.hue, ACCENT_CONFIG.success.chroma),
    warning: generateAccentScale(ACCENT_CONFIG.warning.hue, ACCENT_CONFIG.warning.chroma),
    danger: generateAccentScale(ACCENT_CONFIG.danger.hue, ACCENT_CONFIG.danger.chroma),
  };
}
