import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BadgeCheck, Clapperboard, ExternalLink, FileText, MonitorPlay, Scale, Search, Share2 } from 'lucide-react';
import { EmptyState, PageHeader, Pill, SectionTitle } from '../components/ui';
import { Icon } from '../components/Icon';
import { DataStatus } from '../components/DataStatus';
import { KATEGORI_FIQH, MUFTIWP_SEKSYEN, MUFTIWP_YT, SOALAN_CONTOH, webSearch, ytSearch } from '../data/fiqh';
import { PANDUAN_SOLAT } from '../data/panduanSolat';
import { ZIKIR_DOA } from '../data/zikirDoa';
import { HADIS40 } from '../data/hadis40';
import { useTable } from '../hooks/useTable';
import { qPublished } from '../services/content';
import type { ArticleItem, VideoItem } from '../types';
import { cx, safeUrl, youtubeId, ytThumb } from '../utils/misc';
import { shareWhatsApp } from '../utils/share';

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ');
const STOP = new Set(['apa', 'hukum', 'bagaimana', 'adakah', 'jika', 'yang', 'dan', 'di', 'ke', 'cara', 'untuk', 'dalam', 'saya', 'ini', 'itu', 'menjadi']);

export default function Fiqh() {
  const loc = useLocation();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<string>('semua');
  const videos = useTable<VideoItem>('video_library', qPublished('video_library'), { realtime: ['video_library'] });
  const articles = useTable<ArticleItem>('religious_articles', qPublished('religious_articles'), { realtime: ['religious_articles'] });

  useEffect(() => {
    if (loc.hash === '#video') setTimeout(() => document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' }), 150);
  }, [loc.hash]);

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
    if (!words.length) return [];
    const score = (text: string) => words.reduce((s, w) => s + (norm(text).includes(w) ? 1 : 0), 0);
    const items = [
      ...PANDUAN_SOLAT.map((t) => ({ to: `/ilmu/panduan-solat/${t.id}`, title: t.tajuk, kind: 'Panduan Solat', s: score(`${t.tajuk} ${t.tajuk} ${t.ringkasan} ${t.poin.join(' ')} ${t.khilaf || ''}`) })),
      ...HADIS40.map((h) => ({ to: `/ilmu/hadis-40/${h.no}`, title: `Hadis ${h.no}: ${h.tema}`, kind: 'Hadis 40', s: score(`${h.tema} ${h.terjemahan}`) * 0.8 })),
      ...ZIKIR_DOA.map((z) => ({ to: '/ilmu/zikir-doa', title: `${z.tajuk} (${z.kategori})`, kind: 'Zikir & Doa', s: score(`${z.tajuk} ${z.kategori} ${z.ms}`) * 0.7 })),
      ...articles.rows.map((a) => ({ to: a.url, title: a.title, kind: 'Artikel', s: score(`${a.title} ${a.summary || ''} ${a.category}`), ext: true })),
      ...videos.rows.map((v) => ({ to: v.youtube_url, title: v.title, kind: 'Video', s: score(`${v.title} ${v.description || ''} ${v.category}`), ext: true }))
    ];
    return items.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 8);
  }, [q, articles.rows, videos.rows]);

  const vids = videos.rows.filter((v) => cat === 'semua' || v.category === KATEGORI_FIQH.find((k) => k.id === cat)?.label);
  const cats = KATEGORI_FIQH.filter((k) => cat === 'semua' || k.id === cat);

  return (
    <div>
      <PageHeader title="Fiqh Harian & Video Ilmu" subtitle="Rujukan utama: Jabatan Mufti Wilayah Persekutuan" icon={Scale} c={['#a5b4fc', '#4338ca']} />

      <div className="clay p-4">
        <label className="relative block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-300" size={20} />
          <input className="input pl-12" placeholder="Tanya soalan… cth: Apa hukum tertinggal qunut?" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="scrollbar-none -mx-1 mt-3 flex gap-2 overflow-x-auto px-1">
          {SOALAN_CONTOH.map((s) => (
            <button key={s.q} onClick={() => setQ(s.q)} className="chip shrink-0 bg-brand-50 py-2 text-brand-700 dark:bg-brand-900/50 dark:text-brand-100">
              {s.q}
            </button>
          ))}
        </div>
        {q.trim() && (
          <div className="mt-4 space-y-2">
            {results.length ? (
              results.map((r) =>
                'ext' in r ? (
                  <a key={r.to + r.title} href={safeUrl(r.to) || '#'} target="_blank" rel="noopener noreferrer" className="clay-inset flex items-center gap-2 p-3">
                    <Pill tone="navy">{r.kind}</Pill> <span className="flex-1 font-semibold">{r.title}</span> <ExternalLink size={15} />
                  </a>
                ) : (
                  <Link key={r.to + r.title} to={r.to} className="clay-inset flex items-center gap-2 p-3">
                    <Pill>{r.kind}</Pill> <span className="flex-1 font-semibold">{r.title}</span>
                  </Link>
                )
              )
            ) : (
              <p className="text-sm text-navy-400">Tiada padanan dalam kandungan aplikasi.</p>
            )}
            <div className="flex flex-wrap gap-2 pt-1">
              <a className="btn3d red sm" href={ytSearch(q)} target="_blank" rel="noopener noreferrer">
                <Clapperboard size={16} /> Cari di YouTube Mufti WP
              </a>
              <a className="btn3d ghost sm" href={webSearch(q)} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} /> Cari di laman Mufti WP
              </a>
            </div>
            <p className="text-[11px] text-navy-400">Aplikasi ini tidak menjana fatwa. Untuk persoalan kompleks, rujuk Pejabat Mufti atau pihak berautoriti agama.</p>
          </div>
        )}
      </div>

      <SectionTitle>📚 Laman rasmi Mufti WP</SectionTitle>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {MUFTIWP_SEKSYEN.map((s) => (
          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="clay press flex items-center gap-2 p-3 text-sm font-bold">
            <FileText size={18} className="shrink-0 text-indigo-500" /> {s.label}
          </a>
        ))}
      </div>

      {articles.rows.length > 0 && (
        <>
          <SectionTitle>📰 Artikel pilihan surau</SectionTitle>
          <div className="grid gap-2.5">
            {articles.rows.map((a) => (
              <a key={a.id} href={safeUrl(a.url) || '#'} target="_blank" rel="noopener noreferrer" className="clay press block p-4">
                <div className="mb-1 flex flex-wrap gap-1.5">
                  <Pill tone="navy">{a.category}</Pill>
                  <Pill>{a.source_name}</Pill>
                </div>
                <p className="font-extrabold">{a.title}</p>
                {a.summary && <p className="mt-1 text-sm text-navy-500 dark:text-navy-100">{a.summary}</p>}
                {a.reviewed_at && <p className="mt-1 text-xs text-navy-400">Disemak: {a.reviewed_at}</p>}
              </a>
            ))}
          </div>
        </>
      )}

      <div id="video" className="scroll-mt-4" />
      <SectionTitle>🎬 Video Ilmu</SectionTitle>
      <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4">
        <button onClick={() => setCat('semua')} className={cx('btn3d sm shrink-0', cat !== 'semua' && 'ghost')}>
          Semua
        </button>
        {KATEGORI_FIQH.map((k) => (
          <button key={k.id} onClick={() => setCat(k.id)} className={cx('btn3d sm shrink-0', cat !== k.id && 'ghost')}>
            {k.label}
          </button>
        ))}
      </div>

      {vids.length > 0 && (
        <div className="mb-5 grid gap-3 sm:grid-cols-2">
          {vids.map((v) => {
            const id = youtubeId(v.youtube_url);
            const url = safeUrl(v.youtube_url);
            return (
              <article key={v.id} className="clay overflow-hidden p-0!">
                <div className="relative aspect-video bg-navy-100 dark:bg-navy-800">
                  {(v.thumbnail_url || id) && <img src={safeUrl(v.thumbnail_url) || ytThumb(id!)} alt="" loading="lazy" className="size-full object-cover" />}
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid size-14 place-items-center rounded-full bg-red-600/90 text-white shadow-lg">
                      <MonitorPlay />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <div className="mb-1 flex flex-wrap gap-1.5">
                    <Pill tone="navy">{v.category}</Pill>
                    {v.verified && (
                      <Pill>
                        <BadgeCheck size={13} /> Pautan disahkan
                      </Pill>
                    )}
                  </div>
                  <p className="font-extrabold leading-snug">{v.title}</p>
                  <p className="text-xs font-semibold text-navy-400">{v.source_name}</p>
                  {v.description && <p className="mt-1 line-clamp-3 text-sm text-navy-500 dark:text-navy-100">{v.description}</p>}
                  <div className="mt-3 flex gap-2">
                    {url && (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="btn3d red sm">
                        <MonitorPlay size={16} /> Tonton di YouTube
                      </a>
                    )}
                    <button className="btn3d ghost sm" onClick={() => shareWhatsApp(`🎬 ${v.title}\n${v.youtube_url}`)}>
                      <Share2 size={16} /> Kongsi
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mb-3 text-sm text-navy-500 dark:text-navy-200">
        Pautan di bawah membuka <b>carian</b> pada saluran rasmi{' '}
        <a href={MUFTIWP_YT} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-600 underline dark:text-brand-200">
          YouTube Jabatan Mufti Wilayah Persekutuan
        </a>{' '}
        mengikut kategori. Video tertentu yang telah disahkan boleh ditambah oleh pentadbir surau.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {cats.map((k) => (
          <article key={k.id} className="clay flex gap-3 p-4">
            <span className="icon3d" style={{ width: 56, height: 56, ['--c1' as string]: k.c[0], ['--c2' as string]: k.c[1] }}>
              <Icon name={k.icon} size={26} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <p className="font-extrabold">{k.label}</p>
                <Pill tone="gold">Pautan carian</Pill>
              </div>
              <p className="text-xs text-navy-400">Sumber: Jabatan Mufti Wilayah Persekutuan</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={ytSearch(k.query)} target="_blank" rel="noopener noreferrer" className="btn3d red sm">
                  <MonitorPlay size={16} /> Tonton di YouTube
                </a>
                <button className="btn3d ghost sm" onClick={() => shareWhatsApp(`🎬 Video ${k.label} — Jabatan Mufti Wilayah Persekutuan\n${ytSearch(k.query)}`)}>
                  <Share2 size={16} /> Kongsi
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!videos.rows.length && videos.status !== 'loading' && (
        <div className="mt-4">
          <EmptyState icon={Clapperboard} title="Belum ada video disahkan oleh surau" text="Pentadbir boleh menambah pautan video YouTube yang telah disahkan melalui Portal Pentadbir tanpa mengubah kod." />
        </div>
      )}
      <DataStatus status={videos.status} updatedAt={videos.updatedAt} onRetry={videos.reload} />
    </div>
  );
}
