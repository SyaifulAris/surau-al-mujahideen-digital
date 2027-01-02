/* Pengendali Web Push — diimport oleh service worker (workbox importScripts).
   Notifikasi waktu solat dihantar oleh Edge Function Supabase `notifikasi-waktu-solat`. */
self.addEventListener('push', (event) => {
  let d = {};
  try {
    d = event.data ? event.data.json() : {};
  } catch (_) {
    d = { body: event.data ? event.data.text() : '' };
  }
  const base = self.registration.scope;
  const title = d.title || '🕌 Surau Al-Mujahideen';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: d.body || 'Telah masuk waktu solat. Jom ke rumah Allah menunaikan solat berjemaah.',
      icon: base + 'icons/icon-192.png',
      badge: base + 'icons/icon-192.png',
      tag: d.tag || 'waktu-solat',
      renotify: true,
      requireInteraction: false,
      vibrate: [200, 100, 200, 100, 400],
      data: { url: d.url || base + '#/waktu-solat' },
      lang: 'ms'
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.startsWith(self.registration.scope) && 'focus' in c) {
          c.navigate ? c.navigate(url).catch(() => {}) : null;
          return c.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});

// Pelayar boleh menukar langganan (cth. kunci diperbaharui) — langgan semula dengan kunci yang sama
self.addEventListener('pushsubscriptionchange', (event) => {
  const old = event.oldSubscription;
  const key = old && old.options && old.options.applicationServerKey;
  if (!key) return;
  event.waitUntil(
    self.registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }).then((sub) =>
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => list.forEach((c) => c.postMessage({ jenis: 'langganan-push-baharu', sub: sub.toJSON(), lama: old.endpoint })))
    )
  );
});
