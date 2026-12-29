const CACHE_VERBUM = "verbum-v1";
const ARCHIVOS_BASE = [
  "./", "./index.html", "./style.css", "./contenido.js", "./script.js",
  "./liturgia.js", "./biblioteca.js", "./oraciones.js", "./manifest.json",
  "./icono.svg", "./icono-192.png", "./icono-512.png", "./icono-180.png"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_VERBUM).then(cache => cache.addAll(ARCHIVOS_BASE)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_VERBUM).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) { const copia=response.clone(); caches.open(CACHE_VERBUM).then(cache => cache.put(event.request,copia)); }
    return response;
  }).catch(() => caches.match("./index.html"))));
});