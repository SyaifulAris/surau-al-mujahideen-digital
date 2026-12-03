import { useState } from 'react';
import { Archive, Megaphone } from 'lucide-react';
import { AnnouncementCard, KATEGORI_PENGUMUMAN } from '../components/AnnouncementCard';
import { DataStatus } from '../components/DataStatus';
import { EmptyState, PageHeader, PendaftarButton } from '../components/ui';
import { useTable } from '../hooks/useTable';
import { qAnnouncements, qArchivedAnnouncements } from '../services/content';
import type { Announcement } from '../types';
import { cx } from '../utils/misc';

export default function Pengumuman() {
  const [tab, setTab] = useState<'aktif' | 'arkib'>('aktif');
  const [cat, setCat] = useState('Semua');
  const act = useTable<Announcement>('ann-all', qAnnouncements(60), { realtime: ['announcements'] });
  const arc = useTable<Announcement>('ann-archive', qArchivedAnnouncements());
  const src = tab === 'aktif' ? act : arc;
  const list = src.rows.filter((a) => cat === 'Semua' || a.category === cat);
  return (
    <div>
      <PageHeader title="Pengumuman Surau" subtitle="Dikemas kini secara langsung oleh wakil surau" icon={Megaphone} c={['#fca5a5', '#b91c1c']} right={<PendaftarButton label="Kemas kini" compact />} />
      <div className="mb-3 flex gap-2">
        <button className={cx('btn3d sm', tab !== 'aktif' && 'ghost')} onClick={() => setTab('aktif')}>
          <Megaphone size={16} /> Terkini
        </button>
        <button className={cx('btn3d sm', tab !== 'arkib' && 'ghost')} onClick={() => setTab('arkib')}>
          <Archive size={16} /> Arkib
        </button>
      </div>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        {['Semua', ...KATEGORI_PENGUMUMAN].map((k) => (
          <button key={k} onClick={() => setCat(k)} className={cx('chip shrink-0 py-2', cat === k ? 'bg-brand-600 text-white' : 'bg-white text-navy-500 shadow-sm dark:bg-navy-700 dark:text-navy-100')}>
            {k}
          </button>
        ))}
      </div>
      <div className="grid gap-4">
        {list.map((a) => (
          <AnnouncementCard key={a.id} a={a} full />
        ))}
      </div>
      {!list.length && <EmptyState icon={tab === 'aktif' ? Megaphone : Archive} title={tab === 'aktif' ? 'Tiada pengumuman aktif' : 'Arkib kosong'} text="Pengumuman yang tamat tempoh dipindahkan ke arkib secara automatik." />}
      <DataStatus status={src.status} updatedAt={src.updatedAt} onRetry={src.reload} />
    </div>
  );
}
