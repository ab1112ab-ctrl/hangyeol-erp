// 화면 파일은 휴대폰에 저장해 두고 바로 띄움 + 뒤에서 새 버전 받아 둠 (다음에 열 때 반영)
const C = 'hg-erp';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'wall.html', 'tab.html','manifest.json', 'icon-192.png', 'icon-512.png', 'icon-mask-192.png', 'icon-mask-512.png', 'badge-96.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  if (u.pathname.endsWith('ver.txt')) return;  // 12/7 새 버전 확인은 늘 인터넷에서
  // 11/30: 화면(html)은 인터넷에서 먼저 새로 받음(4초 안에 안 오면 저장해 둔 것) — 예전엔 저장본을 먼저 띄워 새 버전이 두세 번 열어야 보였음
  const page = e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html');
  e.respondWith(caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const net = fetch(e.request, { cache: 'no-store' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    if (!page) return hit || net;
    return hit ? Promise.race([net, new Promise(r => setTimeout(() => r(hit), 4000))]) : net;
  })));
});
// 앱 알림 (PC app_push.py → 휴대폰). 누르면 앱의 🔔 알림함이 열림
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) { d = { title: '한결연마', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '한결연마', { body: d.body || '', icon: 'icon-192.png', badge: 'badge-96.png', data: { url: './?bell=1' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) { if ('focus' in c && c.url.startsWith(self.registration.scope)) { c.postMessage('bell'); return c.focus(); } }  // 12/13 같은 주소의 GO·건강 앱 창은 건드리지 않음
    return clients.openWindow(e.notification.data.url);
  }));
});
