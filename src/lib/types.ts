export type ShadeNumber = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;
export type AccentShadeNumber = 200 | 300 | 400 | 500 | 600 | 700 | 800;

export type ShadeScale = Record<ShadeNumber, string>;
export type AccentScale = Record<AccentShadeNumber, string>;

export interface ColorPalette {
  primary: ShadeScale;
  neutral: ShadeScale;
  success: AccentScale;
  warning: AccentScale;
  danger: AccentScale;
}

export type PaletteName = keyof ColorPalette;
