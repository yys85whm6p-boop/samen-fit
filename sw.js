// Verhoog VERSIE bij elke wijziging, anders houden telefoons de oude versie.
const VERSIE = "samenfit-6";
const BESTANDEN = ["./", "index.html", "data.json", "manifest.webmanifest", "icoon-180.png", "icoon-192.png", "icoon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSIE).then((c) => c.addAll(BESTANDEN))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSIE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
// Eerst internet (nieuwste schema), anders uit de cache zodat hij ook offline werkt.
self.addEventListener("fetch", (e) => {
  // Alleen eigen bestanden; verzoeken naar Google (foto, sleuteltest) gaan altijd rechtstreeks.
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin || e.request.url.endsWith(".ics")) return;
  e.respondWith(fetch(e.request).then((r) => {
    const kopie = r.clone(); caches.open(VERSIE).then((c) => c.put(e.request, kopie)); return r;
  }).catch(() => caches.match(e.request)));
});
