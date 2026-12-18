// 설치 가능한 앱으로 인식되기 위한 최소 서비스 워커.
// 가계부 데이터는 저장하지 않고, 앱 껍데기(아이콘·첫 화면)만 캐시합니다.
const CACHE = 'budget-shell-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-add-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;            // 구글(웹앱) 요청은 손대지 않음
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));  // 항상 최신, 오프라인일 때만 캐시
});
