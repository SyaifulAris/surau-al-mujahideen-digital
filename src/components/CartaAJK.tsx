import { ChevronRight, MessageCircle, Phone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AhliAJK } from '../types';
import { assetUrl, cx } from '../utils/misc';

/** Nombor Malaysia → { papar: "011-2616 3172", tel: "+601126163172", wa: "601126163172" } */
export function formatTelefon(raw?: string | null) {
  let d = (raw || '').replace(/\D/g, '');
  if (!d) return null;
  if (d.startsWith('60')) d = '0' + d.slice(2);
  if (!d.startsWith('0') || d.length < 9 || d.length > 11) return { papar: raw!, tel: raw!, wa: null as string | null };
  const papar = d.length === 11 ? `${d.slice(0, 3)}-${d.slice(3, 7)} ${d.slice(7)}` : d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)} ${d.slice(6)}` : d;
  const intl = '60' + d.slice(1);
  return { papar, tel: '+' + intl, wa: d.startsWith('01') ? intl : null };
}

const SKIP = new Set(['bin', 'binti', 'bt', 'bt.', 'b.', 'bte', 'al']);
const inisial = (nama: string) =>
  nama
    .split(/\s+/)
    .filter((w) => w && !SKIP.has(w.toLowerCase()))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');

const tier = (j: string) => {
  const s = j.toLowerCase();
  if (/^(pengerusi|nazir|ketua)\b/.test(s) && !/timbalan|naib|penolong/.test(s)) return 0;
  if (/timbalan|naib|setiausaha|bendahari|penolong|imam/.test(s)) return 1;
  return 2;
};
const WARNA: [string, string][] = [
  ['#fde68a', '#b45309'],
  ['#6ee7b7', '#145a46'],
  ['#93c5fd', '#1e3a8a']
];

function Ahli({ a, t }: { a: AhliAJK; t: number }) {
  const tel = formatTelefon(a.telefon);
  const [c1, c2] = WARNA[t];
  const foto = assetUrl(a.foto);
  return (
    <div className={cx('clay relative flex w-full flex-col items-center p-3 text-center', t === 0 && 'sm:max-w-xs', t === 1 && 'px-1.5 sm:px-3')}>
      {foto ? (
        <span className="mb-2 block overflow-hidden rounded-2xl p-[3px] shadow-lg" style={{ background: `linear-gradient(145deg, ${c1}, ${c2})`, width: t === 0 ? 104 : 84 }}>
          <img src={foto} alt={`Foto ${a.nama}`} loading="lazy" className="aspect-[4/5] w-full rounded-[13px] bg-white object-cover object-top" />
        </span>
      ) : (
        <span
          className="icon3d mb-2 text-lg font-extrabold text-white"
          style={{ width: t === 0 ? 72 : 60, height: t === 0 ? 72 : 60, ['--c1' as string]: c1, ['--c2' as string]: c2 }}
          aria-hidden
        >
          {inisial(a.nama) || '؟'}
        </span>
      )}
      <span className="chip mb-1 text-[11px]" style={{ background: `${c1}55`, color: c2 }}>
        {a.jawatan || 'AJK'}
      </span>
      <p className={cx('font-extrabold leading-tight text-navy-700 dark:text-white', t === 0 ? 'text-base' : t === 1 ? 'text-xs sm:text-sm' : 'text-sm')}>{a.nama}</p>
      {tel ? (
        <>
          <p className="mt-0.5 text-[11px] font-semibold text-navy-400 sm:text-xs dark:text-navy-200">{tel.papar}</p>
          <div className="mt-2 flex gap-1.5">
            <a href={`tel:${tel.tel}`} className="btn3d navy sm px-3!" aria-label={`Panggil ${a.nama}`}>
              <Phone size={15} />
            </a>
            {tel.wa && (
              <a href={`https://wa.me/${tel.wa}`} target="_blank" rel="noopener noreferrer" className="btn3d sm px-3!" aria-label={`WhatsApp ${a.nama}`}>
                <MessageCircle size={15} />
              </a>
            )}
          </div>
        </>
      ) : (
        <p className="mt-0.5 text-[11px] italic text-navy-300">Hubungi melalui Setiausaha</p>
      )}
    </div>
  );
}

export function CartaAJK({ list }: { list: AhliAJK[] }) {
  const tiers = [0, 1, 2].map((t) => list.filter((a) => tier(a.jawatan) === t)).filter((x) => x.length);
  return (
    <div className="grid gap-0">
      {tiers.map((row, i) => {
        const t = tier(row[0].jawatan);
        return (
          <div key={i}>
            {i > 0 && (
              <div className="flex justify-center" aria-hidden>
                <span className="h-5 w-0.5 bg-gold-300 dark:bg-gold-700" />
              </div>
            )}
            <div
              className={cx(
                'grid justify-items-center gap-3 rounded-3xl',
                t === 0 || row.length === 1 ? 'grid-cols-1' : row.length === 2 ? 'grid-cols-2' : row.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
                i > 0 && 'border-t-2 border-gold-200 pt-4 dark:border-gold-800'
              )}
            >
              {row.map((a, k) => (
                <Ahli key={k} a={a} t={t} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Jalur ringkas pengurusan tertinggi (foto) — untuk halaman Surau Kita */
export function PengurusanStrip({ list }: { list: AhliAJK[] }) {
  const atas = list.filter((a) => tier(a.jawatan) <= 1).slice(0, 4);
  const lain = list.length - atas.length;
  if (!atas.length) return null;
  return (
    <Link to="/surau/tentang?ajk=1" className="clay tilt press mb-5 block p-4">
      <p className="mb-3 flex items-center gap-2 font-extrabold">
        <Users size={19} className="text-brand-500" /> Pengurusan Surau <span className="ml-auto flex items-center text-xs font-bold text-brand-600 dark:text-brand-200">Carta penuh <ChevronRight size={15} /></span>
      </p>
      <div className="grid grid-cols-4 gap-2">
        {atas.map((a, i) => {
          const t = tier(a.jawatan);
          const foto = assetUrl(a.foto);
          const [c1, c2] = WARNA[t];
          return (
            <div key={i} className="flex flex-col items-center text-center">
              {foto ? (
                <span className="block w-full max-w-[84px] overflow-hidden rounded-2xl p-[3px] shadow" style={{ background: `linear-gradient(145deg, ${c1}, ${c2})` }}>
                  <img src={foto} alt={`Foto ${a.nama}`} loading="lazy" className="aspect-[4/5] w-full rounded-[13px] bg-white object-cover object-top" />
                </span>
              ) : (
                <span className="icon3d font-extrabold text-white" style={{ width: 56, height: 56, ['--c1' as string]: c1, ['--c2' as string]: c2 }}>
                  {inisial(a.nama)}
                </span>
              )}
              <span className="mt-1 text-[10px] font-bold uppercase leading-tight tracking-wide" style={{ color: c2 }}>
                {a.jawatan}
              </span>
              <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-navy-600 dark:text-navy-100">{a.nama.split(/\s+(bin|binti)\s+/i)[0]}</span>
            </div>
          );
        })}
      </div>
      {lain > 0 && <p className="mt-2 text-center text-xs text-navy-400">+ {lain} ahli jawatankuasa lagi</p>}
    </Link>
  );
}
