import { cx } from '../utils/misc';

/** Ilustrasi masjid 3D yang comel (SVG bergradien) — asli, bukan logo rasmi */
export function MosqueHero({ className, night }: { className?: string; night?: boolean }) {
  return (
    <svg viewBox="0 0 320 220" className={cx('h-auto w-full', className)} role="img" aria-label="Ilustrasi masjid">
      <defs>
        <radialGradient id="dome" cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.35" stopColor="#e9c75a" />
          <stop offset="1" stopColor="#a5801d" />
        </radialGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e6efe9" />
        </linearGradient>
        <linearGradient id="wallSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d6e5dd" />
          <stop offset="1" stopColor="#bcd2c6" />
        </linearGradient>
        <radialGradient id="mdome" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#7fe0bd" />
          <stop offset="1" stopColor="#145a46" />
        </radialGradient>
        <linearGradient id="door" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d7a5b" />
          <stop offset="1" stopColor="#0c382c" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#0c382c" floodOpacity="0.28" />
        </filter>
      </defs>
      {/* bintang & bulan */}
      <g className="animate-float-slow" style={{ transformOrigin: '270px 40px' }}>
        <path d="M268 18a22 22 0 1 0 18 34 18 18 0 1 1-18-34z" fill={night ? '#fde68a' : '#f5d77a'} opacity="0.95" />
      </g>
      {[
        [40, 30, 3],
        [70, 55, 2],
        [235, 75, 2.4],
        [200, 30, 1.8],
        [120, 22, 2]
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fde68a" opacity="0.9">
          <animate attributeName="opacity" values="0.3;1;0.3" dur={`${2 + i * 0.6}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <ellipse cx="160" cy="204" rx="132" ry="12" fill="#0c382c" opacity="0.14" />
      <g filter="url(#soft)">
        {/* menara kiri */}
        <rect x="42" y="88" width="26" height="112" rx="8" fill="url(#wall)" />
        <rect x="42" y="88" width="9" height="112" rx="4" fill="#ffffff" opacity="0.7" />
        <path d="M38 92h34l-4-10H42z" fill="#d4af37" />
        <path d="M55 46c-10 10-14 22-14 36h28c0-14-4-26-14-36z" fill="url(#mdome)" />
        <circle cx="55" cy="42" r="3" fill="#d4af37" />
        {/* menara kanan */}
        <rect x="252" y="88" width="26" height="112" rx="8" fill="url(#wall)" />
        <rect x="252" y="88" width="9" height="112" rx="4" fill="#ffffff" opacity="0.7" />
        <path d="M248 92h34l-4-10h-26z" fill="#d4af37" />
        <path d="M265 46c-10 10-14 22-14 36h28c0-14-4-26-14-36z" fill="url(#mdome)" />
        <circle cx="265" cy="42" r="3" fill="#d4af37" />
        {/* badan */}
        <rect x="78" y="112" width="164" height="88" rx="14" fill="url(#wall)" />
        <rect x="222" y="112" width="20" height="88" rx="10" fill="url(#wallSide)" opacity="0.8" />
        <rect x="78" y="106" width="164" height="14" rx="7" fill="#145a46" />
        <rect x="78" y="106" width="164" height="5" rx="2.5" fill="#2f8a6c" />
        {/* kubah utama */}
        <path d="M160 34c-34 18-52 44-52 72h104c0-28-18-54-52-72z" fill="url(#dome)" />
        <path d="M128 70c6-14 16-24 26-30" stroke="#fffbe6" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        <rect x="156" y="16" width="8" height="20" rx="4" fill="#d4af37" />
        <path d="M168 6a9 9 0 1 0 2 16 7 7 0 1 1-2-16z" fill="#d4af37" />
        {/* pintu & tingkap */}
        <path d="M144 200v-34a16 16 0 0 1 32 0v34z" fill="url(#door)" />
        <path d="M150 170a10 10 0 0 1 10-10" stroke="#7fe0bd" strokeWidth="2.5" fill="none" opacity="0.6" />
        {[98, 206].map((x) => (
          <g key={x}>
            <path d={`M${x} 160v-14a10 10 0 0 1 20 0v14z`} fill="#145a46" opacity="0.85" />
            <path d={`M${x + 4} 150a6 6 0 0 1 6-6`} stroke="#a2d4c1" strokeWidth="2" fill="none" />
          </g>
        ))}
        {[118, 186].map((x) => (
          <rect key={x} x={x} y="134" width="16" height="10" rx="5" fill="#d4af37" opacity="0.8" />
        ))}
      </g>
    </svg>
  );
}

export type PawnType = 'imam' | 'lelaki' | 'wanita' | 'kanak' | 'baru';
const PAWN: Record<PawnType, { baju: [string, string]; topi: [string, string] | null; telekung?: boolean; scale?: number }> = {
  imam: { baju: ['#ffffff', '#cfd8d3'], topi: ['#2f8a6c', '#0c382c'] },
  lelaki: { baju: ['#93c5fd', '#2563eb'], topi: ['#ffffff', '#cbd5e1'] },
  baru: { baju: ['#fdba74', '#ea580c'], topi: ['#ffffff', '#cbd5e1'] },
  kanak: { baju: ['#fde68a', '#d97706'], topi: ['#ffffff', '#cbd5e1'], scale: 0.82 },
  wanita: { baju: ['#f5d0fe', '#c026d3'], topi: null, telekung: true }
};

/** Watak "pawn" comel 3D untuk permainan saf */
export function Pawn({ type, className, happy = true, hat = true }: { type: PawnType; className?: string; happy?: boolean; hat?: boolean }) {
  const p = { ...PAWN[type], topi: hat ? PAWN[type].topi : null };
  const id = `pw-${type}${hat ? '' : '-nh'}`;
  return (
    <svg viewBox="0 0 60 74" className={cx('h-auto w-full overflow-visible', className)} aria-hidden>
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.baju[0]} />
          <stop offset="1" stopColor={p.baju[1]} />
        </linearGradient>
        <radialGradient id={`${id}-s`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffe8d6" />
          <stop offset="1" stopColor="#e9b48f" />
        </radialGradient>
        {p.topi && (
          <linearGradient id={`${id}-t`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.topi[0]} />
            <stop offset="1" stopColor={p.topi[1]} />
          </linearGradient>
        )}
      </defs>
      <g transform={p.scale ? `translate(${30 - 30 * p.scale} ${74 - 74 * p.scale}) scale(${p.scale})` : undefined}>
        <ellipse cx="30" cy="70" rx="18" ry="4" fill="#000" opacity="0.18" />
        <path d="M10 68c0-16 8-26 20-26s20 10 20 26z" fill={`url(#${id}-b)`} />
        <path d="M16 60c2-8 7-13 14-14" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" fill="none" />
        {p.telekung && <path d="M8 40c0-18 10-30 22-30s22 12 22 30c0 8-6 12-22 12S8 48 8 40z" fill="#fdf4ff" stroke="#e9d5ff" strokeWidth="1.5" />}
        <circle cx="30" cy="30" r="15" fill={`url(#${id}-s)`} />
        {p.telekung && <path d="M15 28c1-10 7-16 15-16s14 6 15 16c-4-5-9-7-15-7s-11 2-15 7z" fill="#fdf4ff" />}
        {p.topi && (
          <>
            <path d="M15.5 24c0-8 6.5-12 14.5-12s14.5 4 14.5 12z" fill={`url(#${id}-t)`} />
            <rect x="15" y="22" width="30" height="4" rx="2" fill={p.topi[1]} opacity="0.6" />
          </>
        )}
        <ellipse cx="24.5" cy="31" rx="2" ry="2.4" fill="#2b2b2b" />
        <ellipse cx="35.5" cy="31" rx="2" ry="2.4" fill="#2b2b2b" />
        <circle cx="25.2" cy="30.2" r="0.7" fill="#fff" />
        <circle cx="36.2" cy="30.2" r="0.7" fill="#fff" />
        <circle cx="21" cy="36" r="2.4" fill="#fb7185" opacity="0.45" />
        <circle cx="39" cy="36" r="2.4" fill="#fb7185" opacity="0.45" />
        <path d={happy ? 'M26 37q4 3.5 8 0' : 'M26 39q4-3 8 0'} stroke="#7c2d12" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Maskot "Adik Mujahid" untuk ruangan kanak-kanak */
export function Mascot({ className, mood = 'happy' }: { className?: string; mood?: 'happy' | 'wow' | 'think' }) {
  return (
    <svg viewBox="0 0 120 120" className={cx('h-auto w-full', className)} aria-hidden>
      <defs>
        <radialGradient id="mskin" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffe8d6" />
          <stop offset="1" stopColor="#e7ad86" />
        </radialGradient>
        <linearGradient id="mbaju" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fd3a6" />
          <stop offset="1" stopColor="#145a46" />
        </linearGradient>
        <linearGradient id="mkop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d7dee6" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="114" rx="30" ry="5" fill="#000" opacity="0.15" />
      <path d="M26 112c0-24 15-38 34-38s34 14 34 38z" fill="url(#mbaju)" />
      <path d="M52 76l8 10 8-10" fill="#d4af37" />
      <circle cx="60" cy="50" r="28" fill="url(#mskin)" />
      <path d="M32 42c0-16 12-24 28-24s28 8 28 24z" fill="url(#mkop)" />
      <path d="M36 30c6-6 14-8 22-8" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <rect x="31" y="39" width="58" height="6" rx="3" fill="#d4af37" />
      {mood === 'think' ? (
        <>
          <path d="M44 54h8M68 54h8" stroke="#2b2b2b" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 66q8-3 16 0" stroke="#7c2d12" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="48" cy="54" rx="3.6" ry="4.4" fill="#2b2b2b" />
          <ellipse cx="72" cy="54" rx="3.6" ry="4.4" fill="#2b2b2b" />
          <circle cx="49.2" cy="52.4" r="1.3" fill="#fff" />
          <circle cx="73.2" cy="52.4" r="1.3" fill="#fff" />
          {mood === 'wow' ? <ellipse cx="60" cy="67" rx="5" ry="6" fill="#7c2d12" /> : <path d="M51 64q9 8 18 0" stroke="#7c2d12" strokeWidth="2.6" fill="none" strokeLinecap="round" />}
        </>
      )}
      <circle cx="40" cy="62" r="4.5" fill="#fb7185" opacity="0.4" />
      <circle cx="80" cy="62" r="4.5" fill="#fb7185" opacity="0.4" />
    </svg>
  );
}
