// 12/13 예전 자리 서비스워커는 스스로 지움 (건강 앱은 /hk-health/)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
