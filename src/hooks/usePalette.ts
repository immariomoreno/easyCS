import { useMemo } from 'react';
import { generatePalette } from '../lib/colorGenerator';
import type { ColorPalette } from '../lib/types';

export function usePalette(baseColor: string): ColorPalette {
  return useMemo(() => generatePalette(baseColor), [baseColor]);
}
