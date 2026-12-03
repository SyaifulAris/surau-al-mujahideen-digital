import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { load, save } from '../services/cache';
import { BADGES, DAILY_XP_CAP, LEVEL_NAMES, LEVEL_XP, type BadgeId } from '../data/permainan';
import { todayKey } from '../utils/date';

// Kemajuan pembelajaran disimpan SECARA LOKAL pada peranti sahaja. Tiada nama, telefon atau data peribadi dikumpul.
export interface Progress {
  xp: number;
  xpByDay: Record<string, number>;
  badges: BadgeId[];
  records: Record<string, { best: number; plays: number; last: string }>;
  missions: Record<string, string[]>; // tarikh -> id misi
  missionTotal: number;
  hadithRead: number[];
  favorites: number[];
  lastHadith: number | null;
  dailyChallenge: Record<string, number>; // tarikh -> skor
}

const EMPTY: Progress = { xp: 0, xpByDay: {}, badges: [], records: {}, missions: {}, missionTotal: 0, hadithRead: [], favorites: [], lastHadith: null, dailyChallenge: {} };

interface Ctx {
  p: Progress;
  addXp: (n: number) => number;
  record: (game: string, score: number) => void;
  award: (b: BadgeId) => void;
  toggleMission: (id: string) => void;
  markHadith: (no: number) => void;
  toggleFav: (no: number) => void;
  setDaily: (score: number) => void;
  reset: () => void;
  level: { index: number; name: string; current: number; next: number | null; pct: number };
  todayXp: number;
  newBadge: BadgeId | null;
  clearNewBadge: () => void;
}

const C = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Progress>(() => ({ ...EMPTY, ...load<Partial<Progress>>('progress', {}) }));
  const [newBadge, setNewBadge] = useState<BadgeId | null>(null);
  const pRef = useRef(p);
  pRef.current = p;

  const commit = useCallback((fn: (prev: Progress) => Progress) => {
    setP((prev) => {
      const next = fn(prev);
      // anugerah automatik
      const has = new Set(next.badges);
      const give = (b: BadgeId) => {
        if (!has.has(b)) {
          has.add(b);
          setTimeout(() => setNewBadge(b), 50);
        }
      };
      if (Object.keys(next.records).length > 0) give('jom-belajar');
      if (next.xp >= 500) give('pencinta-ilmu');
      if (next.missionTotal >= 10) give('anak-beradab');
      if (next.hadithRead.length >= 10) give('sahabat-hadis');
      const out = { ...next, badges: [...has] as BadgeId[] };
      save('progress', out);
      return out;
    });
  }, []);

  const today = todayKey();
  const todayXp = p.xpByDay[today] || 0;

  const addXp = useCallback(
    (n: number) => {
      const usedNow = pRef.current.xpByDay[today] || 0;
      const granted = Math.max(0, Math.min(n, DAILY_XP_CAP - usedNow));
      pRef.current = { ...pRef.current, xpByDay: { ...pRef.current.xpByDay, [today]: usedNow + granted } };
      commit((prev) => {
        const used = prev.xpByDay[today] || 0;
        const g = Math.max(0, Math.min(n, DAILY_XP_CAP - used));
        // simpan hanya 30 hari terakhir
        const days = Object.entries({ ...prev.xpByDay, [today]: used + g }).sort(([a], [b]) => b.localeCompare(a)).slice(0, 30);
        return { ...prev, xp: prev.xp + g, xpByDay: Object.fromEntries(days) };
      });
      return granted;
    },
    [commit, today]
  );

  const value = useMemo<Ctx>(() => {
    let index = 0;
    for (let i = 0; i < LEVEL_XP.length; i++) if (p.xp >= LEVEL_XP[i]) index = i;
    const next = LEVEL_XP[index + 1] ?? null;
    const cur = LEVEL_XP[index];
    return {
      p,
      addXp,
      todayXp,
      newBadge,
      clearNewBadge: () => setNewBadge(null),
      level: { index: index + 1, name: LEVEL_NAMES[index], current: cur, next, pct: next ? Math.round(((p.xp - cur) / (next - cur)) * 100) : 100 },
      record: (game, score) =>
        commit((prev) => {
          const r = prev.records[game];
          return { ...prev, records: { ...prev.records, [game]: { best: Math.max(score, r?.best || 0), plays: (r?.plays || 0) + 1, last: new Date().toISOString() } } };
        }),
      award: (b) => commit((prev) => (prev.badges.includes(b) ? prev : { ...prev, badges: [...prev.badges, b] })),
      toggleMission: (id) =>
        commit((prev) => {
          const list = prev.missions[today] || [];
          const on = list.includes(id);
          const missions = Object.fromEntries(Object.entries({ ...prev.missions, [today]: on ? list.filter((x) => x !== id) : [...list, id] }).sort(([a], [b]) => b.localeCompare(a)).slice(0, 14));
          return { ...prev, missions, missionTotal: Math.max(0, prev.missionTotal + (on ? -1 : 1)) };
        }),
      markHadith: (no) => commit((prev) => ({ ...prev, lastHadith: no, hadithRead: prev.hadithRead.includes(no) ? prev.hadithRead : [...prev.hadithRead, no] })),
      toggleFav: (no) => commit((prev) => ({ ...prev, favorites: prev.favorites.includes(no) ? prev.favorites.filter((x) => x !== no) : [...prev.favorites, no] })),
      setDaily: (score) => commit((prev) => ({ ...prev, dailyChallenge: { ...prev.dailyChallenge, [today]: Math.max(score, prev.dailyChallenge[today] || 0) } })),
      reset: () => {
        save('progress', EMPTY);
        setP(EMPTY);
      }
    };
  }, [p, addXp, todayXp, newBadge, commit, today]);

  // pastikan BADGES diguna untuk semakan jenis
  void BADGES;
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useProgress() {
  const c = useContext(C);
  if (!c) throw new Error('ProgressProvider tiada');
  return c;
}
