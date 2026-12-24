import { useCallback, useEffect, useRef, useState } from 'react';
import { cx } from '../utils/misc';

export const angkaArab = (n: number) => n.toLocaleString('ar-EG');

/** Lencana nombor berbentuk bintang lapan (rub el hizb) */
export function NomborBintang({ n, size = 40, className }: { n: number | string; size?: number; className?: string }) {
  return (
    <span className={cx('relative grid shrink-0 place-items-center font-extrabold text-brand-700 dark:text-gold-100', className)} style={{ width: size, height: size }}>
      <span className="absolute inset-[12%] rotate-45 rounded-[6px] border-2 border-gold-400 bg-gold-50 dark:bg-navy-700" />
      <span className="absolute inset-[12%] rounded-[6px] border-2 border-gold-400 bg-gold-50 dark:bg-navy-700" />
      <span className="relative" style={{ fontSize: size * 0.34 }}>
        {n}
      </span>
    </span>
  );
}

/** Pemain audio berjujukan: main satu ayat atau berturut-turut */
export function useJujukanAudio() {
  const [aktif, setAktif] = useState<number | null>(null);
  const [memuat, setMemuat] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const senarai = useRef<{ id: number; src: string }[]>([]);
  const idx = useRef(0);

  const henti = useCallback(() => {
    audio.current?.pause();
    audio.current = null;
    senarai.current = [];
    setAktif(null);
    setMemuat(false);
  }, []);

  const mainIndeks = useCallback(
    (i: number) => {
      const item = senarai.current[i];
      if (!item) return henti();
      idx.current = i;
      audio.current?.pause();
      const a = new Audio(item.src);
      audio.current = a;
      setAktif(item.id);
      setMemuat(true);
      a.onplaying = () => setMemuat(false);
      a.onended = () => mainIndeks(i + 1);
      a.onerror = () => henti();
      a.play().catch(() => henti());
    },
    [henti]
  );

  const main = useCallback(
    (items: { id: number; src: string }[], mula = 0) => {
      senarai.current = items;
      mainIndeks(mula);
    },
    [mainIndeks]
  );

  useEffect(() => () => audio.current?.pause(), []);
  return { main, henti, aktif, memuat };
}
