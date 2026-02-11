import { PaletteRow } from './PaletteRow';
import type { ColorPalette } from '../lib/types';

interface PaletteDisplayProps {
  palette: ColorPalette;
}

const PALETTE_LABELS: { name: keyof ColorPalette; label: string }[] = [
  { name: 'primary', label: 'Primary' },
  { name: 'neutral', label: 'Neutral' },
  { name: 'success', label: 'Success' },
  { name: 'warning', label: 'Warning' },
  { name: 'danger', label: 'Danger' },
];

export function PaletteDisplay({ palette }: PaletteDisplayProps) {
  return (
    <div className="space-y-8">
      {PALETTE_LABELS.map(({ name, label }) => (
        <PaletteRow
          key={name}
          name={name}
          label={label}
          shades={palette[name]}
        />
      ))}
    </div>
  );
}
