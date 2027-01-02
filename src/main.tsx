import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import '@fontsource/amiri/400.css';
import '@fontsource/amiri/700.css';
import './index.css';
import { registerSW } from 'virtual:pwa-register';
import App from './App';

// Kemas kini automatik: semak versi baharu setiap 20 minit dan setiap kali aplikasi dibuka semula
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    const check = () => {
      if (navigator.onLine) reg.update().catch(() => undefined);
    };
    setInterval(check, 20 * 60 * 1000);
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
    // Pastikan langganan notifikasi waktu solat di pelayan masih terkini
    setTimeout(() => import('./services/notifikasi').then((m) => m.sinkron()).catch(() => undefined), 5000);
  }
});

// Aplikasi sentiasa dibuka di paparan awam. Portal pendaftar hanya dibuka apabila pengguna
// menekan "Login Pendaftar" dalam aplikasi (bendera sesi ditetapkan oleh AdminApp).
// Pengecualian: pautan tetapan semula kata laluan (#/admin/reset).
try {
  const h = window.location.hash;
  if (/^#\/admin(\/|$|\?)/.test(h) && !/^#\/admin\/reset/.test(h) && sessionStorage.getItem('sam:portal') !== '1') {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#/`);
  }
} catch {
  /* sessionStorage tidak tersedia — teruskan seperti biasa */
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
