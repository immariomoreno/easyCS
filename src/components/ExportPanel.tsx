import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import {
  generateCSSExport,
  generateTailwindExport,
  generateSwiftUIExport,
  generateFlutterExport,
  generateComposeExport,
} from '../lib/exportFormats';
import type { ColorPalette } from '../lib/types';

type ExportTab = 'css' | 'tailwind' | 'swiftui' | 'flutter' | 'compose';

const TABS: { id: ExportTab; label: string }[] = [
  { id: 'css', label: 'CSS' },
  { id: 'tailwind', label: 'Tailwind' },
  { id: 'swiftui', label: 'SwiftUI' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'compose', label: 'Compose' },
];

interface ExportPanelProps {
  palette: ColorPalette;
}

const generators: Record<ExportTab, (p: ColorPalette) => string> = {
  css: generateCSSExport,
  tailwind: generateTailwindExport,
  swiftui: generateSwiftUIExport,
  flutter: generateFlutterExport,
  compose: generateComposeExport,
};

export function ExportPanel({ palette }: ExportPanelProps) {
  const [tab, setTab] = useState<ExportTab>('css');
  const [copied, setCopied] = useState(false);

  const code = generators[tab](palette);

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 px-4 py-2">
        <div className="flex gap-1 flex-wrap">
          {TABS.map(({ id, label }) => (
            <TabButton
              key={id}
              active={tab === id}
              onClick={() => setTab(id)}
              label={label}
            />
          ))}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors cursor-pointer bg-transparent border-0 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 shrink-0 ml-2"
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
      <pre className="p-4 text-xs font-mono text-gray-700 dark:text-gray-300 overflow-x-auto max-h-80 bg-gray-50 dark:bg-gray-950">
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
          ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900'
          : 'bg-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      {label}
    </button>
  );
}
