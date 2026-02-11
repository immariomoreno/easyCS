import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { usageGuides } from '../data/usageGuides';
import type { PaletteName } from '../lib/types';

interface UsageGuideProps {
  paletteName: PaletteName;
  shades: Record<number, string>;
}

export function UsageGuide({ paletteName, shades }: UsageGuideProps) {
  const [open, setOpen] = useState(false);
  const guide = usageGuides[paletteName];

  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors cursor-pointer bg-transparent border-0 p-0"
      >
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        Usage guide
      </button>
      {open && (
        <div className="mt-2 grid gap-1 pl-1">
          {guide.map(({ shade, usage }) => (
            <div key={shade} className="flex items-center gap-2 text-xs">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: shades[shade] ?? '#ccc' }}
              />
              <span className="font-mono text-gray-500 dark:text-gray-400 w-6">{shade}</span>
              <span className="text-gray-600 dark:text-gray-300">{usage}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
