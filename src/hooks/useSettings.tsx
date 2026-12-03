import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { load, save } from '../services/cache';

export type Theme = 'light' | 'dark' | 'auto';
export interface Settings {
  theme: Theme;
  fontScale: number; // 1, 1.125, 1.25, 1.375
  haptics: boolean;
  showRumi: boolean;
  reduceMotion: boolean;
}

const DEFAULTS: Settings = { theme: 'auto', fontScale: 1, haptics: true, showRumi: true, reduceMotion: false };
const Ctx = createContext<{ settings: Settings; update: (p: Partial<Settings>) => void; isDark: boolean } | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => ({ ...DEFAULTS, ...load<Partial<Settings>>('settings', {}) }));
  const [systemDark, setSystemDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const fn = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq?.addEventListener?.('change', fn);
    return () => mq?.removeEventListener?.('change', fn);
  }, []);

  const isDark = settings.theme === 'dark' || (settings.theme === 'auto' && systemDark);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('reduce-motion', settings.reduceMotion);
    root.style.fontSize = `${16 * settings.fontScale}px`;
    document.querySelector('meta[name="theme-color"]:not([media])')?.setAttribute('content', isDark ? '#0E1E30' : '#145A46');
    save('settings', settings);
  }, [settings, isDark]);

  const value = useMemo(() => ({ settings, isDark, update: (p: Partial<Settings>) => setSettings((s) => ({ ...s, ...p })) }), [settings, isDark]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const c = useContext(Ctx);
  if (!c) throw new Error('SettingsProvider tiada');
  return c;
}
