import { Swatch } from './Swatch';
import { UsageGuide } from './UsageGuide';
import type { PaletteName } from '../lib/types';

interface PaletteRowProps {
  name: PaletteName;
  label: string;
  shades: Record<number, string>;
}

export function PaletteRow({ name, label, shades }: PaletteRowProps) {
  const sortedShades = Object.entries(shades)
    .map(([shade, hex]) => ({ shade: Number(shade), hex }))
    .sort((a, b) => a.shade - b.shade);

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 capitalize">
        {label}
      </h3>
      <div className="flex gap-1.5 flex-wrap">
        {sortedShades.map(({ shade, hex }) => (
          <Swatch key={shade} shade={shade} hex={hex} />
        ))}
      </div>
      <UsageGuide paletteName={name} shades={shades} />
    </div>
  );
}
