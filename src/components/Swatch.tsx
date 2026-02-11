import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { shouldUseWhiteText } from '../lib/colorUtils';

interface SwatchProps {
  shade: number;
  hex: string;
}

export function Swatch({ shade, hex }: SwatchProps) {
  const [copied, setCopied] = useState(false);
  const isLight = !shouldUseWhiteText(hex);
  const textColor = isLight ? 'text-gray-900' : 'text-white';

  function handleCopy() {
    navigator.clipboard.writeText(hex).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <button
      onClick={handleCopy}
      className={`group relative flex flex-col items-center justify-center rounded-lg p-3 min-w-[72px] h-20 cursor-pointer shadow-sm shadow-black/10 hover:shadow-md hover:shadow-black/15 dark:shadow-white/10 dark:hover:shadow-white/15 transition-shadow`}
      style={{
        backgroundColor: hex,
        transition: 'background-color 150ms ease',
        border: '1px solid rgba(128, 128, 128, 0.15)',
      }}
      title={`Copy ${hex}`}
    >
      <span className={`text-xs font-semibold ${textColor} opacity-80`}>
        {shade}
      </span>
      <span className={`text-[10px] font-mono ${textColor} mt-1 uppercase`}>
        {hex}
      </span>
      <span
        className={`absolute top-1 right-1 opacity-0 group-hover:opacity-70 transition-opacity ${textColor}`}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
      </span>
    </button>
  );
}
