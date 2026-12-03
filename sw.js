// Generato in fase di build.
const CACHE = "cad-viewer-6675d2df0c";
const FILES = ["./","./index.html","./assets/index-C3_cvBBc.js","./assets/__vite-browser-external-DUYXA4-t.js","./assets/browser-CIFfeH8g.js","./assets/cad-BqPZnZ0l.js","./assets/detect-6485_RD4.js","./assets/dxf-fallback-CQWCYAkR.js","./assets/esm-XpJrG2aD.js","./assets/ifc-D-E8z-ud.js","./assets/igz-D0xu0vMV.js","./assets/mesh-BaMPyCju.js","./assets/skp-DofcRB4m.js","./assets/web-CeRYYlPU.js","./assets/index-DJsi1XBc.css","./assets/libredwg-web-CV83svMj.wasm","./assets/roboto-latin-400-normal-D27F5sTu.woff","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./manifest.webmanifest","./wasm/web-ifc.wasm"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // La pagina (index.html) arriva dalla rete quando possibile, così si apre sempre l'ultima versione;
  // offline si usa la copia in cache. I file con hash nel nome non cambiano mai: prima la cache.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("./index.html", copy));
        return res;
      }).catch(() => caches.match("./index.html"))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});
