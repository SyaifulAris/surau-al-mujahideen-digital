import { CalendarDays, Clock, ExternalLink, MapPin, Pin, Siren } from 'lucide-react';
import type { Announcement } from '../types';
import { format12, formatTarikh } from '../utils/date';
import { cx, safeUrl } from '../utils/misc';
import { ShareRow } from './ShareRow';
import { APP_URL } from '../utils/share';

export const KATEGORI_PENGUMUMAN = [
  'Kuliah Maghrib',
  'Kuliah Subuh',
  'Program Ramadan',
  'Majlis ilmu',
  'Program kanak-kanak',
  'Gotong-royong',
  'Aktiviti komuniti',
  'Makluman kecemasan',
  'Perubahan jadual',
  'Program khas'
];

export function AnnouncementCard({ a, full }: { a: Announcement; full?: boolean }) {
  const link = safeUrl(a.link_url);
  const poster = safeUrl(a.poster_url);
  const text = `📢 *${a.title}*\n${a.body ? a.body + '\n' : ''}${a.event_date ? `🗓 ${formatTarikh(a.event_date, { hari: true })}\n` : ''}${a.event_time ? `🕒 ${format12(a.event_time)}\n` : ''}${a.location ? `📍 ${a.location}\n` : ''}\n— Surau Al-Mujahideen Digital\n${APP_URL()}`;
  return (
    <article className={cx('clay overflow-hidden p-0!', a.is_emergency && 'ring-2 ring-red-400')}>
      {poster && full && <img src={poster} alt={`Poster: ${a.title}`} loading="lazy" className="max-h-[28rem] w-full bg-navy-50 object-contain dark:bg-navy-800" />}
      <div className="p-4">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          {a.is_emergency && (
            <span className="chip bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200">
              <Siren size={13} /> Kecemasan
            </span>
          )}
          {a.pinned && (
            <span className="chip bg-gold-100 text-gold-700 dark:bg-gold-700/30 dark:text-gold-100">
              <Pin size={13} /> Penting
            </span>
          )}
          <span className="chip bg-brand-50 text-brand-700 dark:bg-brand-800/50 dark:text-brand-100">{a.category}</span>
        </div>
        <div className="flex gap-3">
          {poster && !full && <img src={poster} alt="" loading="lazy" className="size-20 shrink-0 rounded-2xl object-cover" />}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold leading-snug text-navy-700 dark:text-white">{a.title}</h3>
            {a.body && <p className={cx('mt-1 whitespace-pre-line text-sm text-navy-500 dark:text-navy-100', !full && 'line-clamp-3')}>{a.body}</p>}
          </div>
        </div>
        {(a.event_date || a.event_time || a.location) && (
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-navy-500 dark:text-navy-100">
            {a.event_date && (
              <span className="flex items-center gap-1">
                <CalendarDays size={15} className="text-brand-500" /> {formatTarikh(a.event_date, { hari: true })}
              </span>
            )}
            {a.event_time && (
              <span className="flex items-center gap-1">
                <Clock size={15} className="text-brand-500" /> {format12(a.event_time)}
              </span>
            )}
            {a.location && (
              <span className="flex items-center gap-1">
                <MapPin size={15} className="text-brand-500" /> {a.location}
              </span>
            )}
          </div>
        )}
        {full && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {link && (
              <a href={link} target="_blank" rel="noopener noreferrer" className="btn3d navy sm">
                <ExternalLink size={16} /> Pautan
              </a>
            )}
            <ShareRow text={text} title={a.title} />
          </div>
        )}
      </div>
    </article>
  );
}
