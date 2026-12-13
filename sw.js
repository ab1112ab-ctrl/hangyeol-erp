// 12/13 한결ERP가 /erp/로 옮겨서 맨 앞 서비스워커는 스스로 지움 (GO ETF·건강 앱과 안 섞이게)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
