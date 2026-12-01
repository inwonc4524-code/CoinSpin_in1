// Magic×Magic Coin Spin 서비스 워커 — 한 번 열면 인터넷 없이도 실행되게 파일을 저장해 둠
// 게임을 고쳐서 다시 올릴 때는 아래 버전 숫자를 하나 올리면 새 파일로 바뀜
const CACHE = 'coinspin-v77';
const FILES = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './fonts/coinpixel.ttf', './fonts/mck.woff2', './fonts/mckb.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// 게임 화면은 인터넷이 되면 최신 파일, 안 되면 저장본 / 글꼴·아이콘은 저장본 먼저
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isPage = e.request.mode === 'navigate';
  if (isPage) {   // 최신 파일을 먼저 받되, 2초 안에 안 오면 저장본으로 바로 시작 (느린 인터넷에서도 빨리 켜짐)
    const net = fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; });
    const slow = new Promise(res => setTimeout(res, 2000)).then(() => caches.match('./index.html'));
    e.respondWith(Promise.race([net.catch(() => caches.match('./index.html')), slow.then(hit => hit || net)]));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  })));
});
