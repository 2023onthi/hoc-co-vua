// Lưu sẵn tool trên máy để dùng khi không có mạng (chỉ chạy khi mở bằng https hoặc localhost).
// Máy đánh cờ (7 MB) và hình quân cờ: dùng bản đã lưu, không tải lại.
// Các file còn lại: mở bản đã lưu cho nhanh, đồng thời tải bản mới về để lần mở sau dùng.
// Nhờ vậy khi kho trên GitHub được cập nhật, máy tự nhận bản mới ở lần mở tiếp theo.
const CACHE = 'covua-gh-v5';
const FILES = [
  './', './index.html', './manifest.json', './css/style.css',
  './js/app.js', './js/board.js', './js/bots.js', './js/check.js', './js/elo.js', './js/engine.js',
  './js/lessons.js', './js/puzzles.js', './js/puzzles3.js', './js/puzzles456.js', './js/review.js', './js/stickers.js', './js/sound.js', './js/speech.js', './js/stats.js', './js/store.js', './vendor/chess.js',
  './engine/stockfish-17.1-lite-single-03e3232.js', './engine/stockfish-17.1-lite-single-03e3232.wasm',
  './icons/icon-192.png', './icons/icon-512.png',
  ...['w', 'b'].flatMap((c) => ['P', 'N', 'B', 'R', 'Q', 'K'].map((p) => `./pieces/${c}${p}.svg`)),
];
const FIXED = /\/(engine|pieces|icons)\//;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => {
    if (hit && FIXED.test(new URL(req.url).pathname)) return hit;
    const fresh = fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })));
});
