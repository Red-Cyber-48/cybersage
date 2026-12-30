/*
 * Service worker: keeps a copy of the site for days without network,
 * and displays the notifications.
 */

const VERSION = new URL(self.location.href).searchParams.get("v") ?? "1";
const CACHE = `cyber-sage-${VERSION}`;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names.filter((name) => name.startsWith("cyber-sage-") && name !== CACHE).map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

/** Saves a page and the scripts, styles and fonts it uses. */
async function savePage(cache, page) {
  if (await cache.match(page)) return;
  const response = await fetch(page);
  if (!response.ok) return;
  const html = await response.clone().text();
  const files = new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) ?? []);
  for (const file of files) await saveFile(cache, file);
  await cache.put(page, response);
}

/** Style sheets point to the fonts, so they are read too. */
async function saveFile(cache, file) {
  if (await cache.match(file)) return;
  const response = await fetch(file);
  if (!response.ok) return;
  if (file.includes(".css")) {
    const css = await response.clone().text();
    for (const [, path] of css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) {
      await saveFile(cache, new URL(path, new URL(file, self.location.origin)).pathname);
    }
  }
  await cache.put(file, response);
}

self.addEventListener("message", (event) => {
  if (event.data?.type !== "save-pages") return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // One after the other: the visitor's own requests stay fast.
      for (const page of event.data.pages) {
        try {
          await savePage(cache, page);
        } catch {
          // The network stopped: the next visit continues.
          return;
        }
      }
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (url.pathname.startsWith("/_next/static/")) {
    // These files never change: their name changes instead.
    event.respondWith(
      caches.match(request, { ignoreVary: true }).then((saved) => saved ?? fetch(request)),
    );
  } else if (request.mode === "navigate") {
    event.respondWith(openPage(request, url));
  }
});

/** Network first. Without network, the saved copy, or a page that explains the problem. */
async function openPage(request, url) {
  try {
    return await fetch(request);
  } catch {
    const cache = await caches.open(CACHE);
    const lang = url.pathname.startsWith("/en") ? "en" : "fr";
    const page = url.pathname === "/" ? "/fr" : url.pathname;
    return (
      (await cache.match(page, { ignoreSearch: true, ignoreVary: true })) ??
      (await cache.match(`/${lang}/hors-ligne`, { ignoreVary: true })) ??
      Response.error()
    );
  }
}

self.addEventListener("push", (event) => {
  const { title, body, url } = event.data.json();
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      data: { url },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.notification.data.url));
});
