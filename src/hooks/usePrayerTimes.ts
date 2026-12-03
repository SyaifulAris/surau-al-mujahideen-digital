import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dayOf, getCachedPrayer, getPrayerData, PRAYERS, type PrayerData, type PrayerKey, type PrayerStatus } from '../services/prayerTimes';
import { addDays, klEpoch, todayKey } from '../utils/date';
import { useNow } from './useNow';

export function usePrayerData() {
  const [data, setData] = useState<PrayerData | null>(() => getCachedPrayer());
  const [status, setStatus] = useState<PrayerStatus>(data ? 'cache' : 'none');
  const [error, setError] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async (force = false) => {
    setLoading(true);
    const r = await getPrayerData(force);
    if (r.data) setData(r.data);
    setStatus(r.status);
    setError(r.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
    const onOnline = () => refresh();
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [refresh]);

  // Muat semula apabila tarikh bertukar (tengah malam)
  const today = todayKey();
  const tried = useRef('');
  useEffect(() => {
    if (data && !dayOf(data, today) && tried.current !== today) {
      tried.current = today; // cuba sekali sahaja bagi setiap tarikh (elak gelung)
      refresh(true);
    }
  }, [today, data, refresh]);

  return { data, status, error, loading, refresh };
}

export interface PrayerMoment {
  key: PrayerKey;
  label: string;
  time: string;
  epoch: number;
}

export function usePrayerToday(data: PrayerData | null) {
  const now = useNow(1000);
  const today = todayKey();
  const day = dayOf(data, today);
  const tomorrow = dayOf(data, addDays(today, 1));

  return useMemo(() => {
    if (!day) return { day: null, current: null as PrayerMoment | null, next: null as PrayerMoment | null, remainingMs: 0 };
    const t = now.getTime();
    const list: PrayerMoment[] = PRAYERS.map((p) => ({ key: p.key, label: p.label, time: day[p.key], epoch: klEpoch(day.date, day[p.key]) }));
    let current: PrayerMoment | null = null;
    for (const m of list) if (m.epoch <= t) current = m;
    // "Solat seterusnya" tidak termasuk Syuruk (bukan waktu solat)
    let next = list.find((m) => m.epoch > t && m.key !== 'syuruk') || null;
    if (!next && tomorrow) next = { key: 'subuh', label: 'Subuh (esok)', time: tomorrow.subuh, epoch: klEpoch(tomorrow.date, tomorrow.subuh) };
    if (!current) current = { key: 'isyak', label: 'Isyak', time: '', epoch: 0 }; // selepas tengah malam sebelum Subuh
    return { day, current, next, remainingMs: next ? next.epoch - t : 0 };
  }, [day, tomorrow, now]);
}
