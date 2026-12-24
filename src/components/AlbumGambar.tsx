import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Images, X } from 'lucide-react';
import { assetUrl, cx, isFacebook } from '../utils/misc';

/** Gambar kecil: gambar arkib dalam app ada versi "-t.jpg"; gambar storan guna gambar asal */
export const thumbOf = (p: string) => (/^images\/aktiviti\/[\w-]+\.jpg$/.test(p) ? p.replace(/\.jpg$/, '-t.jpg') : p);

export function gambarSah(list: string[] | null | undefined): string[] {
  return (list || []).filter((p) => !!assetUrl(p));
}

/** Mozek gambar (1 besar + 2 kecil) — ketik untuk paparan penuh */
export function AlbumGambar({ photos, title, caption, link }: { photos: string[]; title: string; caption?: string; link?: string | null }) {
  const [buka, setBuka] = useState<number | null>(null);
  const list = gambarSah(photos);
  if (!list.length) return null;
  const n = list.length;
  const tunjuk = list.slice(0, 3);
  return (
    <>
      <div className={cx('grid gap-1.5 overflow-hidden rounded-2xl', n === 1 ? 'grid-cols-1' : n === 2 ? 'grid-cols-2' : 'grid-cols-3 grid-rows-2')}>
        {tunjuk.map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => setBuka(i)}
            className={cx('press relative overflow-hidden bg-navy-100 dark:bg-navy-700', n === 1 ? 'aspect-video' : n === 2 ? 'aspect-[4/3]' : i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square')}
            aria-label={`Buka gambar ${i + 1} daripada ${n}: ${title}`}
          >
            <img src={assetUrl(thumbOf(p))!} alt={`${title} — gambar ${i + 1}`} loading="lazy" decoding="async" className="size-full object-cover transition duration-300 hover:scale-105" />
            {i === 2 && n > 3 && (
              <span className="absolute inset-0 grid place-items-center bg-navy-900/55 text-lg font-extrabold text-white">
                <span className="flex items-center gap-1">
                  <Images size={18} /> +{n - 3}
                </span>
              </span>
            )}
          </button>
        ))}
      </div>
      {buka !== null && <Lightbox photos={list} start={buka} title={title} caption={caption} link={link} onClose={() => setBuka(null)} />}
    </>
  );
}

function Lightbox({ photos, start, title, caption, link, onClose }: { photos: string[]; start: number; title: string; caption?: string; link?: string | null; onClose: () => void }) {
  const [i, setI] = useState(start);
  const n = photos.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  const tutupRef = useRef<HTMLButtonElement>(null);
  const sentuh = useRef<number | null>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    tutupRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  }, [go, onClose]);

  // pramuat gambar bersebelahan
  useEffect(() => {
    [photos[(i + 1) % n], photos[(i - 1 + n) % n]].forEach((p) => {
      const u = assetUrl(p);
      if (u) new Image().src = u;
    });
  }, [i, n, photos]);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-navy-900 text-white animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label={`Album: ${title}`}
      onTouchStart={(e) => (sentuh.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (sentuh.current === null) return;
        const dx = e.changedTouches[0].clientX - sentuh.current;
        sentuh.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center gap-3 px-4 pb-2 pt-[max(env(safe-area-inset-top),12px)]">
        <div className="min-w-0 flex-1">
          <p className="truncate font-extrabold">{title}</p>
          <p className="text-xs text-white/70">
            {caption ? `${caption} · ` : ''}
            {i + 1} / {n}
          </p>
        </div>
        <button ref={tutupRef} type="button" onClick={onClose} className="press grid size-11 place-items-center rounded-full bg-white/15" aria-label="Tutup">
          <X size={22} />
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={photos[i]} src={assetUrl(photos[i])!} alt={`${title} — gambar ${i + 1}`} className="max-h-full max-w-full select-none rounded-xl object-contain shadow-2xl" draggable={false} />
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className="press absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur" aria-label="Gambar sebelum">
              <ChevronLeft size={24} />
            </button>
            <button type="button" onClick={() => go(1)} className="press absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 backdrop-blur" aria-label="Gambar seterusnya">
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 overflow-x-auto px-4 pb-[max(env(safe-area-inset-bottom),12px)] pt-3">
        {n > 1 &&
          photos.map((p, j) => (
            <button key={p} type="button" onClick={() => setI(j)} className={cx('press size-12 shrink-0 overflow-hidden rounded-lg ring-2', j === i ? 'ring-gold-300' : 'opacity-60 ring-transparent')} aria-label={`Gambar ${j + 1}`}>
              <img src={assetUrl(thumbOf(p))!} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-3 py-2 text-xs font-bold">
            {isFacebook(link) ? 'Facebook' : 'Pautan'} <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>,
    document.body
  );
}
