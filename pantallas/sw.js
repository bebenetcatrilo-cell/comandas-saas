/* Pantallas Wik · v1.1 — permite que la TV arranque aunque no haya internet.
   Solo guarda una copia de tv.html; no toca el panel ni ninguna otra página. */
const SHELL = "pantallas-wik-shell-v1";

self.addEventListener("install", e => {
  self.skipWaiting();
  // guarda la copia de tv.html desde la primera visita
  e.waitUntil(caches.open(SHELL).then(c => c.add(new Request("tv.html", { cache: "reload" }))).catch(() => {}));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  if (!/\/tv\.html$/.test(u.pathname)) return;
  // Con internet: siempre la versión nueva (y guarda copia). Sin internet: la copia guardada.
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(SHELL).then(c => c.put(u.pathname, copia)); }
      return res;
    }).catch(() => caches.open(SHELL).then(c => c.match(u.pathname)).then(m => m || Response.error()))
  );
});
