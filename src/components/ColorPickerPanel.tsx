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
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Hex Color
        </label>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 dark:text-gray-500 text-sm font-mono">#</span>
          <HexColorInput
            color={color}
            onChange={onChange}
            prefixed={false}
            className="font-mono text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 w-28 uppercase bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div
          className="w-full h-12 rounded-lg border border-gray-200 dark:border-gray-700 shadow-inner"
          style={{ backgroundColor: color }}
        />
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Pick your brand color or enter a hex code
        </p>
      </div>
    </div>
  );
}
