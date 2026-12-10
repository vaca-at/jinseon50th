// 해외연수 '인터넷 없이 보기' (2026-12-10): 한 번 연 화면 · 부품을 이 기기에 담아 둬요.
// 화면(HTML · JS · CSS)은 인터넷을 먼저 3초 기다리고 → 안 되면 담아 둔 것. 글꼴 · 아이콘 · firebase 부품은 담아 둔 것 먼저.
// 위 [새로고침] 단추가 담아 둔 것을 비워요. 지도 바탕 그림 · 날씨 · 환율 · 길찾기는 담지 않아요.
const C = 'gt-v1';
const CDN = /^https:\/\/(www\.gstatic\.com\/firebasejs|cdn\.jsdelivr\.net|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['/gt/', '/gt/g2.js', '/gt/g2.css']).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin && u.pathname.startsWith('/gt/')) {
    // 인터넷이 없을 때 /gt/schedule/ 같은 쪽은 담아 둔 /gt/ 화면을 보여 줘요 (주소를 보고 그 쪽을 열어요)
    const back = () => caches.match(r).then((h) => h || (r.mode === 'navigate' ? caches.match('/gt/') : undefined));
    e.respondWith(Promise.race([fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); } return res; }), new Promise((ok) => setTimeout(ok, 3000))])
      .then((res) => res || back()).catch(back).then((res) => res || fetch(r)));
    return;
  }
  if (CDN.test(r.url)) e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)); } return res; })));
});
