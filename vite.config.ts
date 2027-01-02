import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// Base path untuk GitHub Pages: https://USERNAME.github.io/surau-al-mujahideen-digital/
// Boleh diubah melalui pemboleh ubah persekitaran BASE_PATH (contoh: "/" untuk domain sendiri).
export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = command === 'build' || isPreview ? env.BASE_PATH || '/surau-al-mujahideen-digital/' : '/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: null,
        includeAssets: ['icons/*.png', 'images/*.png'],
        manifest: {
          id: base,
          name: 'Surau Al-Mujahideen Digital',
          short_name: 'Al-Mujahideen',
          description: 'Mengimarahkan Surau, Menyuburkan Ilmu, Membina Ummah. Residensi Desa Satumas, Kuala Lumpur.',
          lang: 'ms',
          dir: 'ltr',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'portrait',
          background_color: '#FAF8F2',
          theme_color: '#145A46',
          categories: ['education', 'lifestyle'],
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
          ]
        },
        workbox: {
          importScripts: ['sw-push.js'],
          globPatterns: ['**/*.{js,css,html,png,svg,jpg,woff2,json}'],
          globIgnores: ['**/videos/**', '**/images/aktiviti/**', '**/*vietnamese*', '**/404.html'],
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          navigateFallback: 'index.html',
          cleanupOutdatedCaches: true,
          runtimeCaching: [
            {
              urlPattern: ({ url }) => url.pathname.endsWith('/data/waktu-solat.json'),
              handler: 'NetworkFirst',
              options: { cacheName: 'waktu-solat-statik', networkTimeoutSeconds: 4 }
            },
            {
              urlPattern: ({ url }) => url.hostname.includes('waktusolat.app') || url.hostname.includes('e-solat.gov.my'),
              handler: 'NetworkFirst',
              options: {
                cacheName: 'waktu-solat-api',
                networkTimeoutSeconds: 6,
                expiration: { maxEntries: 12, maxAgeSeconds: 60 * 60 * 24 * 45 }
              }
            },
            {
              urlPattern: ({ url }) => url.pathname.includes('/images/aktiviti/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'gambar-aktiviti',
                expiration: { maxEntries: 250, maxAgeSeconds: 60 * 60 * 24 * 60 },
                cacheableResponse: { statuses: [0, 200] }
              }
            },
            {
              urlPattern: ({ url }) => url.hostname.endsWith('supabase.co') && url.pathname.includes('/storage/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'media-surau',
                expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [0, 200] }
              }
            },
            {
              urlPattern: ({ url }) => url.hostname === 'api.quran.com' || url.hostname === 'api.alquran.cloud',
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'quran-teks',
                expiration: { maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 365 },
                cacheableResponse: { statuses: [200] }
              }
            },
            {
              urlPattern: ({ url }) => url.hostname === 'i.ytimg.com' || url.hostname === 'img.youtube.com',
              handler: 'CacheFirst',
              options: {
                cacheName: 'youtube-thumbnail',
                expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 30 },
                cacheableResponse: { statuses: [0, 200] }
              }
            },
            {
              urlPattern: ({ url }) => url.pathname.endsWith('.mp4') && url.pathname.includes('/videos/'),
              handler: 'CacheFirst',
              options: {
                cacheName: 'video-surau',
                rangeRequests: true,
                expiration: { maxEntries: 4 },
                cacheableResponse: { statuses: [200] }
              }
            }
          ]
        }
      })
    ],
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            supabase: ['@supabase/supabase-js']
          }
        }
      }
    }
  };
});
