/* PC Remote: приложение открывается даже без связи — берём свежую версию из сети, а если сети нет, из кэша */
const CACHE = "pcr-preview";
const SHELL = ["./", "s/app.js?v=4.3.2", "s/style.css?v=4.3.2", "s/manifest.json", "s/icons/icon-180.png", "s/icons/icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const key = e.request.mode === "navigate" ? "./" : e.request;
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 4000);
      const r = await fetch(e.request.mode === "navigate" ? u.href : e.request, { cache: "no-cache", signal: ctl.signal }); clearTimeout(t);
      if (r.ok) c.put(key, r.clone());
      return r;
    } catch {
      return (await c.match(key, { ignoreSearch: e.request.mode === "navigate" })) || (await c.match("./")) || Response.error();
    }
  })());
});
