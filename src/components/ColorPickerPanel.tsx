import { HexColorPicker, HexColorInput } from 'react-colorful';

interface ColorPickerPanelProps {
  color: string;
  onChange: (color: string) => void;
}

export function ColorPickerPanel({ color, onChange }: ColorPickerPanelProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start gap-6">
      <div className="rounded-xl overflow-hidden shadow-sm">
        <HexColorPicker color={color} onChange={onChange} />
      </div>
      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-gray-700">
          Hex Color
        </label>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-mono">#</span>
          <HexColorInput
            color={color}
            onChange={onChange}
            prefixed={false}
            className="font-mono text-sm border border-gray-300 rounded-lg px-3 py-2 w-28 uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div
          className="w-full h-12 rounded-lg border border-gray-200 shadow-inner"
          style={{ backgroundColor: color }}
        />
        <p className="text-xs text-gray-400">
          Pick your brand color or enter a hex code
        </p>
      </div>
    </div>
  );
}
