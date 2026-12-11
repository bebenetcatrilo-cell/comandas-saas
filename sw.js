// Service worker mínimo: habilita "instalar como app" sin cachear el HTML
// (así los updates automáticos siguen llegando siempre frescos).
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => { /* passthrough: no intercepta, red normal */ });
