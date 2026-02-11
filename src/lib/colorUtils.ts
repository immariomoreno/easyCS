import { converter, formatHex, parse } from 'culori';

const toOklch = converter('oklch');

export function hexToOklch(hex: string) {
  const parsed = parse(hex);
  if (!parsed) return null;
  return toOklch(parsed);
}

export function oklchToHex(l: number, c: number, h: number | undefined): string {
  return formatHex({ mode: 'oklch', l, c, h: h ?? 0 });
}

export function isValidHex(hex: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function shouldUseWhiteText(hex: string): boolean {
  const oklch = hexToOklch(hex);
  if (!oklch) return false;
  return oklch.l < 0.6;
}
