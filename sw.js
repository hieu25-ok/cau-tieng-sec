// Lưu toàn bộ app vào máy để học ngoại tuyến. Tệp này do pwa.py tạo ra.
const V = 'cau-753022bc83', AUDIO = 'cau-audio';
const SHELL = ["./", "app.js", "apple-touch-icon.png", "core.js", "data/audio.json", "data/dialogs.json", "data/grammar.json", "data/units.json", "data/words.json", "fonts.css", "fonts/baloo-2-latin-700-normal.woff2", "fonts/baloo-2-latin-800-normal.woff2", "fonts/baloo-2-latin-ext-700-normal.woff2", "fonts/baloo-2-latin-ext-800-normal.woff2", "fonts/baloo-2-vietnamese-700-normal.woff2", "fonts/baloo-2-vietnamese-800-normal.woff2", "fonts/be-vietnam-pro-latin-400-normal.woff2", "fonts/be-vietnam-pro-latin-500-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2", "fonts/be-vietnam-pro-latin-700-normal.woff2", "fonts/be-vietnam-pro-latin-ext-400-normal.woff2", "fonts/be-vietnam-pro-latin-ext-500-normal.woff2", "fonts/be-vietnam-pro-latin-ext-600-normal.woff2", "fonts/be-vietnam-pro-latin-ext-700-normal.woff2", "fonts/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/be-vietnam-pro-vietnamese-500-normal.woff2", "fonts/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/be-vietnam-pro-vietnamese-700-normal.woff2", "icon-192.png", "icon-512.png", "index.html", "install.js", "manifest.webmanifest", "scenes.js"];
const SOUNDS = ["audio/d-byt.mp3", "audio/d-cesta.mp3", "audio/d-homeoffice.mp3", "audio/d-internet.mp3", "audio/d-kavarna.mp3", "audio/d-kolegove.mp3", "audio/d-lekar.mp3", "audio/d-obchod-2.mp3", "audio/d-obhajoba.mp3", "audio/d-plat-2.mp3", "audio/d-pohovor.mp3", "audio/d-posta.mp3", "audio/d-projekt.mp3", "audio/d-reklamace.mp3", "audio/d-revizor-2.mp3", "audio/d-rozhovor.mp3", "audio/d-seznameni.mp3", "audio/d-soused.mp3", "audio/d-urad.mp3", "audio/g-A1.mp3", "audio/g-A2.mp3", "audio/g-B1-2.mp3", "audio/g-B2.mp3", "audio/g-C1.mp3", "audio/p-all-2.mp3", "audio/pron-2.mp3", "audio/w-a1-adj.mp3", "audio/w-a1-city.mp3", "audio/w-a1-core-link.mp3", "audio/w-a1-core-prep.mp3", "audio/w-a1-core-verb.mp3", "audio/w-a1-core-who.mp3", "audio/w-a1-daily.mp3", "audio/w-a1-family.mp3", "audio/w-a1-food-2.mp3", "audio/w-a1-hello-2.mp3", "audio/w-a1-home-2.mp3", "audio/w-a1-numbers.mp3", "audio/w-a1-shop.mp3", "audio/w-a1-time.mp3", "audio/w-a2-clothes.mp3", "audio/w-a2-health.mp3", "audio/w-a2-hobby-2.mp3", "audio/w-a2-office-2.mp3", "audio/w-a2-rent.mp3", "audio/w-a2-services.mp3", "audio/w-a2-weather-2.mp3", "audio/w-a2-work.mp3", "audio/w-b1-career.mp3", "audio/w-b1-feeling.mp3", "audio/w-b1-opinion.mp3", "audio/w-b1-society-2.mp3", "audio/w-b1-study.mp3", "audio/w-b1-tech-2.mp3", "audio/w-b1-travel-2.mp3", "audio/w-b2-character-2.mp3", "audio/w-b2-economy.mp3", "audio/w-b2-law.mp3", "audio/w-b2-linkers.mp3", "audio/w-b2-media-2.mp3", "audio/w-c1-academic-2.mp3", "audio/w-c1-business-2.mp3", "audio/w-c1-colloquial.mp3", "audio/w-c1-idioms.mp3", "audio/w-c1-nuance.mp3"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('cau-') && k !== V && k !== AUDIO) await caches.delete(k);
    await self.clients.claim();
  })());
  sounds();
});
// Tải âm thanh lần lượt ở nền. Tên gói đổi khi nội dung đổi nên tệp đã có thì khỏi tải lại.
let busy = null;
const sounds = () => busy ||= (async () => {
  const c = await caches.open(AUDIO), want = new Set(SOUNDS.map(u => new URL(u, self.registration.scope).href)); let got = 0, bad = 0;
  for (const r of await c.keys()) if (!want.has(r.url)) await c.delete(r);
  for (const u of want) if (!await c.match(u)) { try { await c.add(u); got++; } catch { bad++; } }
  if (got && !bad) for (const w of await self.clients.matchAll()) w.postMessage('offline-ready');
})().finally(() => busy = null);
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.waitUntil(sounds()); // lần trước tải dở thì mở app là tải tiếp
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: true }); if (hit) return hit;
    if (e.request.mode === 'navigate') { const p = await caches.match('./'); if (p) return p; }
    const r = await fetch(e.request); if (r.ok && r.status === 200 && u.pathname.includes('/audio/')) { const c = await caches.open(AUDIO); await c.put(e.request, r.clone()); } return r;
  })());
});
