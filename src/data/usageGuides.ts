import type { PaletteName } from '../lib/types';

export interface UsageEntry {
  shade: number;
  usage: string;
}

const primaryGuide: UsageEntry[] = [
  { shade: 900, usage: 'Primary text on light backgrounds' },
  { shade: 800, usage: 'Heading text' },
  { shade: 700, usage: 'Button hover state' },
  { shade: 600, usage: 'Button hover (alternative)' },
  { shade: 500, usage: 'Primary button background, links, active states' },
  { shade: 400, usage: 'Focus rings, secondary buttons' },
  { shade: 300, usage: 'Active/selected backgrounds' },
  { shade: 200, usage: 'Highlighted backgrounds, badges' },
  { shade: 100, usage: 'Subtle tinted backgrounds, cards' },
];

const neutralGuide: UsageEntry[] = [
  { shade: 900, usage: 'Primary body text' },
  { shade: 800, usage: 'Headings' },
  { shade: 700, usage: 'Secondary text, labels' },
  { shade: 600, usage: 'Placeholder text, icons' },
  { shade: 500, usage: 'Borders (strong)' },
  { shade: 400, usage: 'Borders (default)' },
  { shade: 300, usage: 'Borders (subtle), dividers' },
  { shade: 200, usage: 'Input backgrounds, hover states' },
  { shade: 100, usage: 'Page background, subtle cards' },
];

const accentGuide: UsageEntry[] = [
  { shade: 800, usage: 'Alert title text' },
  { shade: 700, usage: 'Icon color in alerts' },
  { shade: 500, usage: 'Badge background, status indicator' },
  { shade: 200, usage: 'Alert background tint' },
];

export const usageGuides: Record<PaletteName, UsageEntry[]> = {
  primary: primaryGuide,
  neutral: neutralGuide,
  success: accentGuide,
  warning: accentGuide,
  danger: accentGuide,
};
