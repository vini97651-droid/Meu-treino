/* ApexFit service worker v14.88 (publicada: pacote v14.87 do ciclo 09:25 (caixinha 3 correcoes + interina longJump) + interina dip/Mergulho (4 declaracoes de texto: mostra-base, dica da variante com lastro e mostra das variantes banco/maquina passam a declarar a anilha pendurada por corrente na cintura que o video ja mostra; video nao trocado); contem v14.76-v14.87 nao publicadas sobre a integracao publicada v14.75; videos pendentes de troca: bench/pulldownWide/longJump e demais da fila; publicada com o dono a postos; Fiscal no hash final)
 *
 * - App shell versionado (apexfit-shell-v14-64): troca a cada versão.
 * - Mídia (apexfit-media-v5): vídeos/imagens dos exercícios e SDK do
 *   Firebase. v14.47 adicionou 28 vídeos/posters e trocou o farmer (mesmo nome
 *   de arquivo): cache de mídia novo pra não servir o farmer sintético antigo;
 *   baixa sob demanda por exercício.
 * - Navegação: rede primeiro COM timeout curto (3s). Portal cativo /
 *   rede pendurada cai pro cache em vez de travar a abertura.
 * - Mídia: cache-first + revalida em segundo plano (stale-while-
 *   revalidate), com teto de itens (limpeza dos mais antigos).
 */
const SHELL_CACHE = "apexfit-shell-v14-88";
const MEDIA_CACHE = "apexfit-media-v5"; /* rodada2: tbarRow reeditado (trim tela vermelha), mesmo nome de arquivo */
const MEDIA_MAX_ITEMS = 220;
const NAV_TIMEOUT_MS = 3000;
const APP_SHELL = [
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(APP_SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      /* FISCAL: se o precache falhou (rede caiu no install), o shell novo
         pode estar sem index.html — apagar o antigo deixaria o app sem
         abertura offline. Só limpa quando o novo está completo. */
      const shell = await caches.open(SHELL_CACHE);
      const novoCompleto = !!(await shell.match("./index.html"));
      const keys = await caches.keys();
      if (novoCompleto) {
        await Promise.all(
          keys
            /* Apaga shells antigos e mídia de versão anterior (v14.45
               trocou vídeos com o mesmo nome de arquivo). */
            .filter((key) => (key.startsWith("apexfit-shell-") && key !== SHELL_CACHE) ||
                             (key.startsWith("apexfit-media-") && key !== MEDIA_CACHE))
            .map((key) => caches.delete(key))
            /* Caches do esquema antigo: migra a mídia antes de apagar. */
            .concat(keys
              .filter((key) => key.startsWith("apexfit-pwa-"))
              .map((key) => migrateLegacyCache(key)))
        );
      }
      await self.clients.claim();
    })()
  );
});

async function migrateLegacyCache(legacyName) {
  try {
    const legacy = await caches.open(legacyName);
    const media = await caches.open(MEDIA_CACHE);
    const requests = await legacy.keys();
    for (const req of requests) {
      const url = new URL(req.url);
      if (isMediaUrl(url) || isFirebaseSdk(url)) {
        const res = await legacy.match(req);
        if (res) await media.put(req, res);
      }
    }
  } catch (e) { /* migração é best-effort; nunca trava a ativação */ }
  return caches.delete(legacyName);
}

function isFirebaseSdk(url) {
  return url.origin === "https://www.gstatic.com" && url.pathname.startsWith("/firebasejs/");
}
function isMediaUrl(url) {
  return /\/(exercicios-imagens\.js|exercicios-videos\/[^/]+\.js|exercicios\/[^/]+|exercicios-b\/[^/]+|icons\/[^/]+)$/.test(url.pathname) ||
         /\.(webp|png|jpg|jpeg|gif|mp4|webm)$/i.test(url.pathname);
}

/* Rede com prazo: se não responder em `ms`, rejeita e quem chamou usa cache. */
function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    fetch(request).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

/* Teto do cache de mídia: remove os itens mais antigos (ordem de inserção). */
async function trimMediaCache(cache) {
  try {
    const keys = await cache.keys();
    const excess = keys.length - MEDIA_MAX_ITEMS;
    for (let i = 0; i < excess; i++) await cache.delete(keys[i]);
  } catch (e) { /* sem travar a resposta por causa da limpeza */ }
}

async function mediaCacheFirst(request) {
  const cache = await caches.open(MEDIA_CACHE);
  const cached = await cache.match(request);
  /* RODADA3-C: economia de dados ligada e midia ja em cache = nao
     revalida na rede (nada de re-baixar imagem/video/SDK a cada uso). */
  const saveData = !!(self.navigator && self.navigator.connection &&
                      self.navigator.connection.saveData);
  if (cached && saveData) return cached;
  const network = fetch(request).then(async (response) => {
    if (response.status === 200) {
      await cache.put(request, response.clone());
      trimMediaCache(cache);
    }
    return response;
  }).catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  /* SDK do Firebase (URLs versionadas): mídia persistente, cache-first. */
  if (isFirebaseSdk(url)) {
    event.respondWith(mediaCacheFirst(request));
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* Páginas: rede primeiro com timeout curto; pendurou, abre do cache. */
  if (request.mode === "navigate") {
    /* FISCAL: rede lenta (>3s) abre do cache, mas a resposta tardia
       AINDA atualiza o cache em segundo plano — senão quem tem rede
       lenta fica na versão velha pra sempre. */
    const network = fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
      }
      return response;
    });
    network.catch(() => {}); /* erro tratado no race abaixo */
    event.waitUntil(network.catch(() => {}));
    event.respondWith(
      Promise.race([
        network,
        new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), NAV_TIMEOUT_MS))
      ])
        .catch(() => caches.match("./index.html", { cacheName: SHELL_CACHE })
          .then((cached) => cached || caches.match("./index.html"))
          .then((cached) => cached || new Response(
            "<!doctype html><html lang=\"pt-BR\"><meta charset=\"utf-8\"><title>ApexFit offline</title><body style=\"font-family:sans-serif;background:#0b0f14;color:#fff;padding:24px\"><h1>ApexFit</h1><p>Sem conexão e sem cache ainda. Conecte-se uma vez para usar offline.</p></body></html>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          )))
    );
    return;
  }

  if (url.pathname.endsWith("/manifest.json")) {
    event.respondWith(
      fetchWithTimeout(request, NAV_TIMEOUT_MS)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
        .then((cached) => cached || new Response("{}", {
          headers: { "Content-Type": "application/json" }
        }))
    );
    return;
  }

  /* Mídia dos exercícios: cache persistente, nunca apagado no update. */
  if (isMediaUrl(url)) {
    event.respondWith(mediaCacheFirst(request));
    return;
  }

  /* Demais arquivos locais do shell: cache primeiro, rede como reserva. */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(request).then((response) => {
      if (response.status === 200) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(() => new Response("", { status: 503 })))
  );
});
