import { useEffect, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, ExternalLink, X, ShieldAlert, UserCog } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cx, safeUrl } from '../utils/misc';
import type { SourceRef } from '../types';

export function Icon3D({ icon: I, c = ['#6ee7b7', '#145a46'], size = 56, iconSize, className }: { icon: LucideIcon; c?: readonly [string, string] | string[]; size?: number; iconSize?: number; className?: string }) {
  return (
    <span className={cx('icon3d shrink-0', className)} style={{ width: size, height: size, ['--c1' as string]: c[0], ['--c2' as string]: c[1] }}>
      <I size={iconSize ?? Math.round(size * 0.48)} strokeWidth={2.3} />
    </span>
  );
}

export function Card({ children, className, as: As = 'div', ...rest }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'article' } & React.HTMLAttributes<HTMLElement>) {
  return (
    <As className={cx('clay p-4 sm:p-5', className)} {...rest}>
      {children}
    </As>
  );
}

export function PageHeader({ title, subtitle, icon, c, back = true, right }: { title: string; subtitle?: string; icon?: LucideIcon; c?: readonly [string, string] | string[]; back?: boolean | string; right?: ReactNode }) {
  const nav = useNavigate();
  return (
    <header className="mb-5 flex items-center gap-3 animate-fade-up">
      {back && (
        <button
          onClick={() => (typeof back === 'string' ? nav(back) : window.history.length > 1 ? nav(-1) : nav('/'))}
          className="clay press grid size-11 shrink-0 place-items-center rounded-2xl!"
          aria-label="Kembali"
        >
          <ArrowLeft size={22} />
        </button>
      )}
      {icon && <Icon3D icon={icon} c={c} size={50} />}
      <div className="min-w-0 flex-1">
        <h1 className="text-xl font-extrabold leading-tight text-navy-700 sm:text-2xl dark:text-white">{title}</h1>
        {subtitle && <p className="mt-0.5 text-sm text-navy-400 dark:text-navy-200">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}

export function Arabic({ children, className, size = 'text-2xl' }: { children: ReactNode; className?: string; size?: string }) {
  return (
    <p lang="ar" dir="rtl" className={cx('arabic text-navy-700 dark:text-gold-100', size, className)}>
      {children}
    </p>
  );
}

export function ReviewBadge({ text = 'Menunggu semakan agama', className }: { text?: string; className?: string }) {
  return (
    <span className={cx('chip bg-gold-100 text-gold-700 dark:bg-gold-700/30 dark:text-gold-200', className)} title="Kandungan ini perlu disemak oleh pihak berautoriti agama sebelum dianggap muktamad">
      <ShieldAlert size={14} /> {text}
    </span>
  );
}

export function VerifiedBadge({ text = 'Disahkan' }: { text?: string }) {
  return (
    <span className="chip bg-brand-100 text-brand-700 dark:bg-brand-700/40 dark:text-brand-100">
      <BadgeCheck size={14} /> {text}
    </span>
  );
}

export function Sources({ items, title = 'Sumber rujukan' }: { items: SourceRef[]; title?: string }) {
  if (!items.length) return null;
  return (
    <div className="mt-3 rounded-2xl bg-navy-50 p-3 text-sm dark:bg-navy-800">
      <p className="mb-1 font-bold text-navy-500 dark:text-navy-200">{title}</p>
      <ul className="space-y-1">
        {items.map((s, i) => {
          const u = safeUrl(s.url);
          return (
            <li key={i} className="flex gap-1.5 text-navy-500 dark:text-navy-100">
              <span aria-hidden>•</span>
              {u ? (
                <a href={u} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-200">
                  {s.label} <ExternalLink size={13} />
                </a>
              ) : (
                <span>{s.label}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function EmptyState({ icon: I, title, text, action }: { icon: LucideIcon; title: string; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="clay-inset flex flex-col items-center px-5 py-8 text-center">
      <span className="mb-3 grid size-16 place-items-center rounded-3xl bg-white text-brand-500 shadow-sm dark:bg-navy-700 dark:text-brand-200">
        <I size={30} />
      </span>
      <p className="font-bold text-navy-600 dark:text-white">{title}</p>
      {text && <div className="mt-1 max-w-sm text-sm text-navy-400 dark:text-navy-200">{text}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', fn);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', fn);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-900/55 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className={cx('clay max-h-[92dvh] w-full overflow-y-auto rounded-b-none! p-5 animate-fade-up sm:rounded-b-[1.75rem]!', wide ? 'sm:max-w-3xl' : 'sm:max-w-lg')} onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-start justify-between gap-3">
          {title && <h2 className="text-lg font-extrabold text-navy-700 dark:text-white">{title}</h2>}
          <button onClick={onClose} className="press ml-auto grid size-10 place-items-center rounded-xl bg-navy-50 text-navy-500 dark:bg-navy-800 dark:text-navy-100" aria-label="Tutup">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({ children, to, more = 'Lihat semua' }: { children: ReactNode; to?: string; more?: string }) {
  return (
    <div className="mb-3 mt-7 flex items-end justify-between gap-2">
      <h2 className="text-lg font-extrabold text-navy-700 dark:text-white">{children}</h2>
      {to && (
        <Link to={to} className="text-sm font-bold text-brand-600 dark:text-brand-200">
          {more} →
        </Link>
      )}
    </div>
  );
}

export function Pill({ children, tone = 'brand' }: { children: ReactNode; tone?: 'brand' | 'gold' | 'navy' | 'red' }) {
  const t = {
    brand: 'bg-brand-100 text-brand-700 dark:bg-brand-700/40 dark:text-brand-100',
    gold: 'bg-gold-100 text-gold-700 dark:bg-gold-700/30 dark:text-gold-100',
    navy: 'bg-navy-100 text-navy-600 dark:bg-navy-600 dark:text-navy-50',
    red: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-200'
  }[tone];
  return <span className={cx('chip', t)}>{children}</span>;
}

/** Butang ke Login Pendaftar (wakil surau kemas kini pengumuman / jadual imam / kalendar) */
export function PendaftarButton({ label = 'Login Pendaftar', compact }: { label?: string; compact?: boolean }) {
  return (
    <Link to="/admin" className={cx('btn3d ghost sm', compact && 'px-3!')} title="Login Pendaftar — kemas kini pengumuman & jadual imam" aria-label="Login Pendaftar">
      <UserCog size={17} />
      <span className={compact ? 'hidden sm:inline' : undefined}>{label}</span>
    </Link>
  );
}

export function PendaftarBanner() {
  return (
    <Link to="/admin" className="clay press mt-6 flex items-center gap-3 p-3.5">
      <Icon3D icon={UserCog} c={['#cbd5e1', '#142c44']} size={44} />
      <div className="min-w-0 flex-1">
        <p className="font-extrabold text-navy-700 dark:text-white">Login Pendaftar</p>
        <p className="text-xs text-navy-400 dark:text-navy-200">Untuk wakil/AJK surau: kemas kini pengumuman, jadual imam & kalendar</p>
      </div>
      <span className="font-bold text-brand-600 dark:text-brand-200">→</span>
    </Link>
  );
}
