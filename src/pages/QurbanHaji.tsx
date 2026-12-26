import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, ExternalLink, Landmark } from 'lucide-react';
import { Arabic, PageHeader, ReviewBadge } from '../components/ui';
import { AyatKad, DoaKad, Senarai, SenaraiDalil, SenaraiItem, Tajuk } from '../components/IlmuUI';
import { cx, safeUrl } from '../utils/misc';
import type { DoaPuasa } from '../data/puasa';
import {
  AGIHAN_DAGING,
  AMALAN_ZULHIJJAH,
  AYAT_HAJI,
  AYAT_QURBAN,
  AYAT_ZULHIJJAH,
  CACAT_SAH,
  CACAT_TIDAK_SAH,
  CARA_SEMBELIH,
  DOA_ARAFAH,
  DOA_HAJI,
  DOA_SEMBELIH,
  HAIWAN_QURBAN,
  HARI_RAYA_AIDILADHA,
  HUKUM_QURBAN,
  JENIS_HAJI,
  KELEBIHAN_HAJI,
  KELEBIHAN_ZULHIJJAH,
  NIAT_WAKALAH,
  NOTA_BUKAN_ISLAM,
  NOTA_DAM_2026,
  NOTA_HADIS_PALSU,
  NOTA_HAIWAN,
  NOTA_QURBAN,
  NOTA_RUKUN_WAJIB,
  PENAFIAN_PLATFORM,
  PENGENALAN_ZULHIJJAH,
  PERJALANAN_HAJI,
  PLATFORM_QURBAN,
  RUKUN_HAJI,
  RUKUN_UMRAH,
  SUMBER_CACAT,
  SUMBER_HAIWAN,
  SUMBER_RUKUN_HAJI,
  SUMBER_SEMBELIH,
  SYARAT_WAJIB_HAJI,
  TABUNG_HAJI,
  TAB_QURBAN,
  TAKBIR_RAYA,
  TIPS_PLATFORM,
  WAJIB_HAJI,
  WAKTU_QURBAN,
  ayatQurban,
  type BlokAyat,
  type TabQurban
} from '../data/qurban';

export default function QurbanHaji() {
  const [sp, setSp] = useSearchParams();
  const tab: TabQurban = (TAB_QURBAN.find((t) => t.id === sp.get('t'))?.id ?? 'zulhijjah') as TabQurban;
  const atas = useRef<HTMLDivElement>(null);
  const pilih = (t: TabQurban) => {
    setSp({ t }, { replace: true });
    requestAnimationFrame(() => atas.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const i = TAB_QURBAN.findIndex((t) => t.id === tab);
  const seterus = TAB_QURBAN[i + 1];

  return (
    <div>
      <PageHeader title="Qurban, Haji & Zulhijjah" subtitle="Kelebihan, hukum, tatacara & platform korban" icon={Landmark} c={['#fcd34d', '#7c2d12']} />

      <div className="clay relative mb-4 overflow-hidden bg-gradient-to-br from-amber-700 via-amber-600 to-brand-700 p-5! text-white">
        <span className="pointer-events-none absolute -right-3 -top-5 text-[6.5rem] opacity-15" aria-hidden>
          🕋
        </span>
        <Arabic size="text-3xl sm:text-4xl" className="text-gold-100">
          فَصَلِّ لِرَبِّكَ وَانْحَرْ
        </Arabic>
        <p className="mt-1 text-sm text-white/90">“Maka dirikanlah solat kerana Tuhanmu dan sembelihlah korban” (al-Kauthar: 2). Panduan bulan Zulhijjah, ibadah korban, haji dan umrah — serta pilihan platform korban di Malaysia.</p>
      </div>

      <div ref={atas} className="scroll-mt-2" />
      <div className="sticky top-2 z-20 -mx-4 mb-4 px-4">
        <div className="scrollbar-none clay flex gap-1.5 overflow-x-auto p-1.5!" role="tablist" aria-label="Bahagian">
          {TAB_QURBAN.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => pilih(t.id)} className={cx('press shrink-0 rounded-xl px-3 py-2 text-xs font-extrabold transition', tab === t.id ? 'bg-amber-700 text-white shadow-sm dark:bg-gold-500 dark:text-navy-900' : 'text-navy-500 hover:bg-navy-50 dark:text-navy-100 dark:hover:bg-navy-700')}>
              <span aria-hidden>{t.e}</span> {t.t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'zulhijjah' && <TabZulhijjah />}
      {tab === 'qurban' && <TabQurban />}
      {tab === 'haji' && <TabHaji />}
      {tab === 'platform' && <TabPlatform />}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <ReviewBadge text="Kandungan menunggu semakan ustaz" />
        {seterus && (
          <button className="btn3d ghost sm" onClick={() => pilih(seterus.id)}>
            Seterusnya: {seterus.e} {seterus.t} <ChevronRight size={15} />
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-navy-400">{NOTA_QURBAN}</p>
    </div>
  );
}

function SenaraiAyat({ blok }: { blok: BlokAyat[] }) {
  return (
    <div className="space-y-3">
      {blok.map((b) => (
        <AyatKad key={b.kunci} tajuk={b.tajuk} rujukan={b.rujukan} ayat={ayatQurban(b.kunci)} tazkirah={b.tazkirah} surah={b.surah} mula={b.ayat} />
      ))}
    </div>
  );
}

function Doa({ d, kecil }: { d: DoaPuasa; kecil?: boolean }) {
  return <DoaKad id={d.id} tajuk={d.tajuk} ar={d.ar} rumi={d.rumi} ms={d.ms} sumber={d.sumber} status={d.status} bilangan={d.bilangan} nota={d.nota} saizAr={kecil ? 'text-xl sm:text-2xl' : undefined} />;
}

function KotakSenarai({ tajuk, items, tanda = '#', sumber, className }: { tajuk?: string; items: string[]; tanda?: string; sumber?: string; className?: string }) {
  return (
    <div className={cx('clay p-4', className)}>
      {tajuk && <h3 className="mb-2 font-extrabold text-navy-700 dark:text-white">{tajuk}</h3>}
      <Senarai items={items} tanda={tanda} />
      {sumber && <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {sumber}</p>}
    </div>
  );
}

/* ───────── ZULHIJJAH ───────── */
function TabZulhijjah() {
  return (
    <div>
      <p className="clay p-4 text-[0.95rem] leading-relaxed text-navy-700 dark:text-navy-50">🌙 {PENGENALAN_ZULHIJJAH}</p>

      <Tajuk>📅 Garis masa 1–13 Zulhijjah</Tajuk>
      <div className="clay p-3!">
        <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
          {(
            [
              ['1–9', 'Sepuluh hari terbaik — perbanyak zikir, puasa sunat, sedekah. Yang ingin berkorban tidak memotong kuku & rambut.'],
              ['8', 'Hari Tarwiyah — jemaah haji bergerak ke Mina; digalakkan berpuasa.'],
              ['9', 'Hari Arafah — wukuf bagi jemaah haji; puasa sunat Arafah bagi yang lain. Takbir muqayyad bermula selepas Subuh.'],
              ['10', 'Hari Raya Aidiladha — solat sunat raya, kemudian sembelihan korban.'],
              ['11–13', 'Hari-hari Tasyriq — korban diteruskan, takbir selepas solat, haram berpuasa. Berakhir terbenam matahari 13 Zulhijjah.']
            ] as const
          ).map(([h, d]) => (
            <div key={h} className="contents">
              <span className="grid h-9 min-w-[3.25rem] place-items-center rounded-xl bg-amber-100 px-2 text-xs font-extrabold text-amber-800 dark:bg-amber-900/40 dark:text-amber-100">{h}</span>
              <p className="py-1 leading-relaxed text-navy-700 dark:text-navy-50">{d}</p>
            </div>
          ))}
        </div>
      </div>

      <Tajuk>⭐ Kelebihan bulan Zulhijjah</Tajuk>
      <SenaraiItem items={KELEBIHAN_ZULHIJJAH} />

      <Tajuk>📖 Ayat al-Quran</Tajuk>
      <SenaraiAyat blok={AYAT_ZULHIJJAH} />

      <Tajuk>💎 Amalan sepuluh hari awal Zulhijjah</Tajuk>
      <SenaraiItem items={AMALAN_ZULHIJJAH} />
      <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">⚠️ {NOTA_HADIS_PALSU}</p>

      <Tajuk>⛰️ Doa hari Arafah</Tajuk>
      <Doa d={DOA_ARAFAH} />

      <Tajuk>🎉 Hari Raya Aidiladha & hari Tasyriq</Tajuk>
      <SenaraiItem items={HARI_RAYA_AIDILADHA} />
      <div className="mt-3">
        <Doa d={TAKBIR_RAYA} kecil />
      </div>
      <Link to="/ilmu/solat-sunat/hari-raya" className="clay tilt press mt-3 flex items-center gap-3 p-3.5!">
        <span className="text-2xl" aria-hidden>
          🕌
        </span>
        <span className="flex-1 font-extrabold text-navy-700 dark:text-white">Tatacara solat sunat Hari Raya</span>
        <ChevronRight size={18} className="text-navy-300" />
      </Link>
    </div>
  );
}

/* ───────── QURBAN ───────── */
function TabQurban() {
  return (
    <div>
      <Tajuk>⚖️ Hukum & kelebihan korban</Tajuk>
      <SenaraiDalil dalil={HUKUM_QURBAN} />

      <Tajuk>📖 Asal-usul & ayat korban</Tajuk>
      <SenaraiAyat blok={AYAT_QURBAN} />

      <Tajuk>🐄 Haiwan korban & umur minimum</Tajuk>
      <div className="grid gap-3 sm:grid-cols-2">
        {HAIWAN_QURBAN.map((h) => (
          <article key={h.nama} className="clay p-4 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-amber-50 text-4xl dark:bg-navy-700" aria-hidden>
                {h.e}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold text-navy-700 dark:text-white">{h.nama}</h3>
                <span className="chip bg-brand-100 text-brand-800 dark:bg-brand-900/50 dark:text-brand-100">🧩 {h.bahagian}</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-navy-700 dark:text-navy-50">
              <b>Umur minimum:</b> {h.umur}
            </p>
            {h.nota && <p className="mt-1 text-xs text-navy-500 dark:text-navy-200">{h.nota}</p>}
          </article>
        ))}
      </div>
      <KotakSenarai items={NOTA_HAIWAN} tanda="•" sumber={SUMBER_HAIWAN} className="mt-3" />

      <Tajuk>🩺 Syarat haiwan — bebas kecacatan ketara</Tajuk>
      <div className="grid gap-3 sm:grid-cols-2">
        <KotakSenarai tajuk="❌ Tidak sah dijadikan korban" items={CACAT_TIDAK_SAH} tanda="✗" />
        <KotakSenarai tajuk="✅ Masih sah" items={CACAT_SAH} tanda="✓" />
      </div>
      <p className="mt-2 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {SUMBER_CACAT}</p>

      <Tajuk>⏰ Waktu sembelihan</Tajuk>
      <SenaraiDalil dalil={WAKTU_QURBAN} />

      <Tajuk>🤝 Niat, wakalah & korban luar negara</Tajuk>
      <SenaraiItem items={NIAT_WAKALAH} />

      <Tajuk>🔪 Adab & cara sembelihan</Tajuk>
      <KotakSenarai items={CARA_SEMBELIH} sumber={SUMBER_SEMBELIH} />
      <div className="mt-3">
        <Doa d={DOA_SEMBELIH} />
      </div>

      <Tajuk>🥩 Agihan daging korban</Tajuk>
      <SenaraiItem items={AGIHAN_DAGING} />
      <p className="mt-3 rounded-2xl bg-ivory p-3 text-sm text-navy-600 dark:bg-navy-800 dark:text-navy-100">ℹ️ {NOTA_BUKAN_ISLAM}</p>

      <Link to="/ilmu/qurban-haji?t=platform" replace className="clay tilt press mt-4 flex items-center gap-3 p-3.5!">
        <span className="text-2xl" aria-hidden>
          📱
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold text-navy-700 dark:text-white">Mahu berkorban secara dalam talian?</span>
          <span className="block text-sm text-navy-500 dark:text-navy-100">Lihat platform korban, bank & Tabung Haji</span>
        </span>
        <ChevronRight size={18} className="shrink-0 text-navy-300" />
      </Link>
    </div>
  );
}

/* ───────── HAJI ───────── */
function TabHaji() {
  return (
    <div>
      <SenaraiAyat blok={AYAT_HAJI} />

      <Tajuk>✅ Syarat wajib haji</Tajuk>
      <KotakSenarai items={SYARAT_WAJIB_HAJI} />

      <Tajuk>🧱 Rukun & wajib haji</Tajuk>
      <div className="grid gap-3 sm:grid-cols-2">
        <KotakSenarai tajuk="Rukun haji (6)" items={RUKUN_HAJI} />
        <KotakSenarai tajuk="Wajib haji (6)" items={WAJIB_HAJI} />
      </div>
      <p className="mt-2 rounded-2xl bg-amber-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">⚠️ {NOTA_RUKUN_WAJIB}</p>
      <p className="mt-1 text-xs font-semibold text-navy-400 dark:text-navy-200">📚 {SUMBER_RUKUN_HAJI}</p>

      <Tajuk>🕋 Rukun umrah (5)</Tajuk>
      <KotakSenarai items={RUKUN_UMRAH} />

      <Tajuk>🧭 Jenis-jenis haji</Tajuk>
      <SenaraiItem items={JENIS_HAJI} lg={1} />
      <p className="mt-2 text-sm text-navy-600 dark:text-navy-100">ℹ️ {NOTA_DAM_2026}</p>

      <Tajuk>🗺️ Perjalanan hari-hari haji</Tajuk>
      <ol className="relative ml-3 space-y-3 border-l-2 border-dashed border-amber-300 pl-5 dark:border-amber-700">
        {PERJALANAN_HAJI.map((p, n) => (
          <li key={p.hari} className="relative">
            <span className="absolute -left-[2.05rem] top-3 grid size-7 place-items-center rounded-full bg-amber-600 text-xs font-extrabold text-white ring-4 ring-white dark:ring-navy-900">{n + 1}</span>
            <div className="clay p-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-amber-700 dark:text-amber-300">{p.hari}</p>
              <h3 className="font-extrabold text-navy-700 dark:text-white">{p.nama}</h3>
              <p className="mt-1 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{p.amalan}</p>
            </div>
          </li>
        ))}
      </ol>

      <Tajuk>⭐ Kelebihan haji & umrah</Tajuk>
      <SenaraiDalil dalil={KELEBIHAN_HAJI} />

      <Tajuk>🤲 Talbiyah & doa</Tajuk>
      <div className="space-y-3">
        {DOA_HAJI.map((d) => (
          <Doa key={d.id} d={d} />
        ))}
        <Doa d={DOA_ARAFAH} />
      </div>

      <Tajuk>🏦 Urusan haji di Malaysia — Lembaga Tabung Haji</Tajuk>
      <SenaraiItem items={TABUNG_HAJI} />
      <div className="mt-3 flex flex-wrap gap-2">
        <a href="https://tabunghaji.gov.my/en/hajj/general-info/guidance" target="_blank" rel="noopener noreferrer" className="btn3d sm">
          Bimbingan haji TH <ExternalLink size={14} />
        </a>
        <a href="https://www.malaysia.gov.my/en/digital-services/application-for-opening-a-tabung-haji-account" target="_blank" rel="noopener noreferrer" className="btn3d ghost sm">
          THiJARI (MyGOV) <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

/* ───────── PLATFORM ───────── */
function TabPlatform() {
  const kumpulan = ['Institusi kewangan', 'Platform & NGO'] as const;
  return (
    <div>
      <p className="clay p-4 text-sm leading-relaxed text-navy-700 dark:text-navy-50">📱 Ibadah korban boleh dilaksanakan melalui wakil (wakalah) — termasuk bank, Tabung Haji dan platform dalam talian. Ketik kad untuk ke laman rasmi penyedia.</p>
      {kumpulan.map((k) => (
        <section key={k}>
          <Tajuk>{k === 'Institusi kewangan' ? '🏦 Bank & Tabung Haji' : '🌐 Aplikasi, platform & NGO'}</Tajuk>
          <div className="grid gap-3 sm:grid-cols-2">
            {PLATFORM_QURBAN.filter((p) => p.jenis === k).map((p) => {
              const u = safeUrl(p.url);
              return (
                <article key={p.id} className="clay flex flex-col p-4 animate-fade-up">
                  <div className="flex items-start gap-3">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-3xl dark:bg-navy-700" aria-hidden>
                      {p.e}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold leading-snug text-navy-700 dark:text-white">{p.nama}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-navy-600 dark:text-navy-100">{p.ringkas}</p>
                    </div>
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {p.ciri.map((c) => (
                      <li key={c} className="chip bg-ivory text-[11px] text-navy-600 dark:bg-navy-800 dark:text-navy-100">
                        {c}
                      </li>
                    ))}
                  </ul>
                  {u && (
                    <a href={u} target="_blank" rel="noopener noreferrer" className="btn3d ghost sm mt-3 self-start">
                      {p.pautan} <ExternalLink size={14} />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <Tajuk>🛡️ Tips memilih penganjur korban</Tajuk>
      <KotakSenarai items={TIPS_PLATFORM} tanda="✓" sumber="Lembaga Tabung Haji; nasihat Syariah Bank Rakyat (Bernama, 27 Mei 2026)" />
      <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm leading-relaxed text-navy-700 dark:bg-navy-800 dark:text-navy-50">ℹ️ {PENAFIAN_PLATFORM}</p>
    </div>
  );
}
