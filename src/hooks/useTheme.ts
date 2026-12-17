import { useEffect, useState } from 'react';

export const THEMES = [
  { id: 'cobalt', label: 'Cobalt', hint: 'Deep blue with acid lime' },
  { id: 'cherry', label: 'Cherry', hint: 'Light pink with deep cherry' },
  { id: 'meadow', label: 'Meadow', hint: 'Mint white with forest green' },
  { id: 'grape', label: 'Grape', hint: 'Deep violet with sunflower' }
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

const THEME_KEY = 'overreach.theme.v2';
const THEME_IDS = new Set<string>(THEMES.map((theme) => theme.id));

export function readStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return 'cobalt';
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored && THEME_IDS.has(stored)) return stored as ThemeId;
  } catch {
    // Storage can be blocked in private browsing. Fall back to the default.
  }
  return 'cobalt';
}

export function applyTheme(theme: ThemeId): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
  const colors: Record<ThemeId, string> = {
    cobalt: '#0A1020',
    cherry: '#FFF2F4',
    meadow: '#F2FBEA',
    grape: '#140D26'
  };
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', colors[theme]);
}

export function useTheme(): [ThemeId, (theme: ThemeId) => void] {
  const [theme, setTheme] = useState<ThemeId>(readStoredTheme);

  useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Theme choice is optional; the app still works without storage.
    }
  }, [theme]);

  return [theme, setTheme];
}
