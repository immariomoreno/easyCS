import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { generateCSSExport, generateTailwindExport } from '../lib/exportFormats';
import type { ColorPalette } from '../lib/types';

type ExportTab = 'css' | 'tailwind';

interface ExportPanelProps {
  palette: ColorPalette;
}

export function ExportPanel({ palette }: ExportPanelProps) {
  const [tab, setTab] = useState<ExportTab>('css');
  const [copied, setCopied] = useState(false);

  const code = tab === 'css'
    ? generateCSSExport(palette)
    : generateTailwindExport(palette);

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-2">
        <div className="flex gap-1">
          <TabButton
            active={tab === 'css'}
            onClick={() => setTab('css')}
            label="CSS Variables"
          />
          <TabButton
            active={tab === 'tailwind'}
            onClick={() => setTab('tailwind')}
            label="Tailwind Config"
          />
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-800 transition-colors cursor-pointer bg-transparent border-0 px-2 py-1 rounded hover:bg-gray-100"
        >
          {copied ? (
            <>
              <Check size={14} />
              Copied!
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-gray-700 overflow-x-auto max-h-80 bg-gray-50">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer border-0 ${
        active
          ? 'bg-gray-900 text-white'
          : 'bg-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );
}
