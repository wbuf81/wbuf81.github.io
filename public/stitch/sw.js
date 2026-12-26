// App files: network first so updates arrive. Engine files from the CDN are versioned: cache first.
const C = "stitch-desk-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const cdn = u.hostname === "cdn.jsdelivr.net";
  if (!cdn && u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    if (cdn) { const hit = await c.match(e.request.url); if (hit) return hit; }
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request.url, r.clone());
      return r;
    } catch (err) { const hit = await c.match(e.request.url); if (hit) return hit; throw err; }
  })());
});
