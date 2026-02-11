import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ColorPickerPanel } from './components/ColorPickerPanel';
import { PaletteDisplay } from './components/PaletteDisplay';
import { ExportPanel } from './components/ExportPanel';
import { usePalette } from './hooks/usePalette';
import './App.css';

function App() {
  const [baseColor, setBaseColor] = useState('#6366f1');
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const palette = usePalette(baseColor);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="mx-auto max-w-5xl px-4 pb-16">
        <Header dark={dark} onToggleDark={() => setDark(!dark)} />
        <div className="mt-6">
          <ColorPickerPanel color={baseColor} onChange={setBaseColor} />
        </div>
        <div className="mt-10">
          <PaletteDisplay palette={palette} />
        </div>
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4">Export</h2>
          <ExportPanel palette={palette} />
        </div>
      </div>
    </div>
  );
}

export default App;
