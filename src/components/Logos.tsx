import { asset, cx } from '../utils/misc';

// Logo rasmi — dipaparkan tanpa diubah (hanya latar putih dibuang). Sentiasa di atas latar cerah supaya identiti logo kekal.
export function LogoSurau({ className }: { className?: string }) {
  return <img src={asset('images/logo-surau.png')} alt="Logo Surau Al-Mujahideen, Residensi Desa Satumas" className={cx('h-auto w-full object-contain', className)} draggable={false} />;
}
export function LogoSatumas({ className }: { className?: string }) {
  return <img src={asset('images/logo-satumas.png')} alt="Logo Residensi Desa Satumas" className={cx('h-auto w-full object-contain', className)} draggable={false} />;
}

export function LogoPair({ compact }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cx('flex items-center rounded-2xl bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5', compact ? 'h-11 w-28' : 'h-14 w-36 sm:w-40')}>
        <LogoSurau />
      </span>
      <span className={cx('flex items-center rounded-2xl bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5', compact ? 'h-11 w-24' : 'h-14 w-28 sm:w-32')}>
        <LogoSatumas />
      </span>
    </div>
  );
}
