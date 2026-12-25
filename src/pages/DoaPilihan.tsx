import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { HandHeart, Search, Sparkles } from 'lucide-react';
import { PageHeader, ReviewBadge } from '../components/ui';
import { DoaKad } from '../components/IlmuUI';
import { DOA_PILIHAN, KATEGORI_DOA, NOTA_DOA } from '../data/doaPilihan';
import { cx } from '../utils/misc';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’‘'`-]/g, '');

export default function DoaPilihan() {
  const [sp, setSp] = useSearchParams();
  const dPilih = DOA_PILIHAN.find((d) => d.id === sp.get('d'));
  const kat = KATEGORI_DOA.find((k) => k === (sp.get('k') || dPilih?.kategori)) || KATEGORI_DOA[0];
  const [q, setQ] = useState('');
  const k = norm(q.trim());
  const list = useMemo(() => (k ? DOA_PILIHAN.filter((d) => norm(`${d.tajuk} ${d.ms} ${d.kategori} ${d.rumi}`).includes(k)) : DOA_PILIHAN.filter((d) => d.kategori === kat)), [k, kat]);

  useEffect(() => {
    if (dPilih) setTimeout(() => document.getElementById(dPilih.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  }, [dPilih]);

  return (
    <div>
      <PageHeader
        title="Doa Pilihan"
        subtitle={`${DOA_PILIHAN.length} doa · Arab, rumi, maksud & sumber`}
        icon={HandHeart}
        c={['#f9a8d4', '#be185d']}
        right={
          <Link to="/ilmu/zikir-doa" className="btn3d ghost sm">
            <Sparkles size={16} /> Zikir
          </Link>
        }
      />
      <label className="clay-inset mb-3 flex items-center gap-2 px-3 py-2">
        <Search size={18} className="text-navy-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari doa — cth. tandas, musafir, hujan, rabitah" className="w-full bg-transparent py-1 text-sm outline-none" aria-label="Cari doa" />
      </label>
      {!k && (
        <div className="scrollbar-none -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1" role="tablist">
          {KATEGORI_DOA.map((c) => (
            <button key={c} role="tab" aria-selected={c === kat} onClick={() => setSp({ k: c }, { replace: true })} className={cx('btn3d sm shrink-0', c !== kat && 'ghost')}>
              {c}
            </button>
          ))}
        </div>
      )}
      {k && <p className="mb-3 text-sm text-navy-500 dark:text-navy-100">{list.length} doa ditemui untuk “{q.trim()}”</p>}
      <div className="space-y-3">
        {list.map((d) => (
          <DoaKad key={d.id} id={d.id} tajuk={d.tajuk} ar={d.ar} rumi={d.rumi} ms={d.ms} sumber={d.sumber} bilangan={d.bilangan} nota={d.nota} status={d.status} />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ReviewBadge text="Transliterasi & terjemahan menunggu semakan ustaz" />
      </div>
      <p className="mt-2 text-xs text-navy-400">{NOTA_DOA}</p>
    </div>
  );
}
