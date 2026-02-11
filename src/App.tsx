import { useState } from 'react';
import { Header } from './components/Header';
import { ColorPickerPanel } from './components/ColorPickerPanel';
import { PaletteDisplay } from './components/PaletteDisplay';
import { ExportPanel } from './components/ExportPanel';
import { usePalette } from './hooks/usePalette';
import './App.css';

function App() {
  const [baseColor, setBaseColor] = useState('#6366f1');
  const palette = usePalette(baseColor);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 pb-16">
        <Header />
        <div className="mt-6">
          <ColorPickerPanel color={baseColor} onChange={setBaseColor} />
        </div>
        <div className="mt-10">
          <PaletteDisplay palette={palette} />
        </div>
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Export</h2>
          <ExportPanel palette={palette} />
        </div>
      </div>
    </div>
  );
}

export default App;
