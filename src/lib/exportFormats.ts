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

function hexToArgbInt(hex: string): string {
  const raw = hex.replace('#', '');
  return `0xFF${raw.toUpperCase()}`;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function generateSwiftUIExport(palette: ColorPalette): string {
  const lines: string[] = [
    'import SwiftUI',
    '',
    'extension Color {',
  ];

  for (const name of PALETTE_ORDER) {
    const shades = palette[name];
    const sortedShades = Object.entries(shades)
      .map(([s, hex]) => [Number(s), hex] as const)
      .sort(([a], [b]) => a - b);

    lines.push('');
    for (const [shade, hex] of sortedShades) {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      lines.push(`    static let ${name}${shade} = Color(red: ${r.toFixed(3)}, green: ${g.toFixed(3)}, blue: ${b.toFixed(3)})`);
    }
  }

  lines.push('}');
  return lines.join('\n');
}

export function generateFlutterExport(palette: ColorPalette): string {
  const lines: string[] = [
    "import 'package:flutter/material.dart';",
    '',
    'class AppColors {',
  ];

  for (const name of PALETTE_ORDER) {
    const shades = palette[name];
    const sortedShades = Object.entries(shades)
      .map(([s, hex]) => [Number(s), hex] as const)
      .sort(([a], [b]) => a - b);

    lines.push('');
    for (const [shade, hex] of sortedShades) {
      lines.push(`  static const Color ${name}${shade} = Color(${hexToArgbInt(hex)});`);
    }
  }

  lines.push('}');
  return lines.join('\n');
}

export function generateComposeExport(palette: ColorPalette): string {
  const lines: string[] = [
    'import androidx.compose.ui.graphics.Color',
    '',
  ];

  for (const name of PALETTE_ORDER) {
    const shades = palette[name];
    const sortedShades = Object.entries(shades)
      .map(([s, hex]) => [Number(s), hex] as const)
      .sort(([a], [b]) => a - b);

    lines.push('');
    for (const [shade, hex] of sortedShades) {
      lines.push(`val ${capitalize(name)}${shade} = Color(${hexToArgbInt(hex)})`);
    }
  }

  return lines.join('\n');
}
