// Çevrim dışı çalışma + internet varken sessiz güncelleme.
// İçerik dosyalarını güncellersen VERSION numarasını artır.
const VERSION = "rusca-v2";
const FILES = [
  "./", "./index.html", "./style.css", "./app.js",
  "./data-alphabet.js", "./data-words.js", "./data-phrases.js", "./data-grammar.js",
  "./data-words2.js", "./data-phrases2.js", "./data-grammar2.js",
  "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Önce önbellekten ver (hızlı + çevrim dışı), arkada ağdan yenisini çekip önbelleği güncelle.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const net = fetch(req)
          .then((res) => {
            if (res && res.status === 200) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || net;
      })
    )
  );
});
