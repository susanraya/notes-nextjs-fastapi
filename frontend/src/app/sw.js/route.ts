// US-011.3 (AC-020): serves the service worker that precaches the app
// shell at the one URL a service worker must come from to control the
// whole app, `/sw.js`. `force-static` plus the static export (see
// next.config.ts) writes this out as a plain file at build time -- there is
// no server to run this route at request time.
//
// The worker itself is plain, unbundled JavaScript (no imports, no
// TypeScript): it runs in the browser outside of Next.js' module graph, so
// it is kept in a template string here rather than compiled from a separate
// file.
export const dynamic = "force-static";

const SERVICE_WORKER_SOURCE = `
// Precaches the Notes and Note screens' app shell so the app can still be
// opened and used -- create, view, edit, delete and search notes -- with no
// network connection, once it has been opened at least once online
// (AC-020, NFR-004).
const CACHE_NAME = "notes-app-shell-v1";
const CORE_ASSETS = ["/", "/notes/", "/note/", "/about/", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

// Cache-first, falling back to the network, and caching whatever the
// network returns along the way: every page and asset seen once while
// online is available offline afterwards, with no fixed list to keep in
// sync with the build's hashed file names.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fromNetwork = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match("/notes/"));

      return cached || fromNetwork;
    }),
  );
});
`;

export function GET() {
  return new Response(SERVICE_WORKER_SOURCE, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
