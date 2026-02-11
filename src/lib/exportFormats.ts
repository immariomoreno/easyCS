import type { ColorPalette, PaletteName } from './types';

const PALETTE_ORDER: PaletteName[] = ['primary', 'neutral', 'success', 'warning', 'danger'];

export function generateCSSExport(palette: ColorPalette): string {
  const lines: string[] = [':root {'];

  for (const name of PALETTE_ORDER) {
    const shades = palette[name];
    const sortedShades = Object.entries(shades)
      .map(([s, hex]) => [Number(s), hex] as const)
      .sort(([a], [b]) => a - b);

    lines.push('');
    for (const [shade, hex] of sortedShades) {
      lines.push(`  --color-${name}-${shade}: ${hex};`);
    }
  }

  lines.push('}');
  return lines.join('\n');
}

export function generateTailwindExport(palette: ColorPalette): string {
  const colorObj: Record<string, Record<string, string>> = {};

  for (const name of PALETTE_ORDER) {
    const shades = palette[name];
    const sorted: Record<string, string> = {};
    const entries = Object.entries(shades)
      .map(([s, hex]) => [Number(s), hex] as const)
      .sort(([a], [b]) => a - b);

    for (const [shade, hex] of entries) {
      sorted[String(shade)] = hex;
    }
    colorObj[name] = sorted;
  }

  return JSON.stringify({ colors: colorObj }, null, 2);
}
