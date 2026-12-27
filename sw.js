const CACHE_NAME = "apexfit-pwa-v14-10";
const APP_SHELL = [
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(APP_SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("apexfit-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // SDK do Firebase (URLs versionadas): cache-first p/ funcionar offline.
  if (url.origin === "https://www.gstatic.com" && url.pathname.startsWith("/firebasejs/")) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Páginas: rede primeiro p/ receber atualizações; só cacheia resposta ok.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html").then((cached) => cached || new Response(
          "<!doctype html><html lang=\"pt-BR\"><meta charset=\"utf-8\"><title>ApexFit offline</title><body style=\"font-family:sans-serif;background:#0b0f14;color:#fff;padding:24px\"><h1>ApexFit</h1><p>Sem conexão e sem cache ainda. Conecte-se uma vez para usar offline.</p></body></html>",
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        )))
    );
    return;
  }

  if (url.pathname.endsWith("/manifest.json")) {
    event.respondWith(fetch(request).catch(() => caches.match(request)));
    return;
  }

  // Mídia dos exercícios (imagens/vídeos): stale-while-revalidate —
  // abre rápido do cache e atualiza em segundo plano se houver versão nova.
  const isMedia = /\/(exercicios-imagens\.js|exercicios-videos\/[^/]+\.js)$/.test(url.pathname);
  if (isMedia) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) => cache.match(request).then((cached) => {
        const network = fetch(request).then((response) => {
          if (response.status === 200) cache.put(request, response.clone());
          return response;
        }).catch(() => cached);
        return cached || network;
      }))
    );
    return;
  }

  // Demais arquivos locais: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(request).then((response) => {
      if (response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
