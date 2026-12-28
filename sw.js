// Naikkan VERSI bila mengganti ikon atau font. Perubahan index.html terambil otomatis saat online.
const VERSI = 'tapo-v1';
const BERKAS = ['./', 'manifest.webmanifest', 'fonts/baloo2.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI)
    .then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('tapo-') && k !== VERSI).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Halaman: jaringan dulu (maksimal 3 detik), lalu salinan offline.
async function halaman(req) {
  const c = await caches.open(VERSI);
  const batas = new AbortController();
  const t = setTimeout(() => batas.abort(), 3000);
  try {
    const r = await fetch(req.url, { cache: 'no-cache', signal: batas.signal });
    if (!r.ok) throw new Error(r.status);
    await c.put('./', r.clone());
    return r;
  } catch {
    return (await c.match('./')) || Response.error();
  } finally { clearTimeout(t); }
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const akar = new URL('./', location).pathname;
    if (u.pathname === akar || u.pathname === akar + 'index.html') e.respondWith(halaman(e.request));
    return;
  }
  e.respondWith(caches.open(VERSI).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
