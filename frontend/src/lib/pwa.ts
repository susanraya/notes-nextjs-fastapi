// US-011.3 (AC-020): registers the service worker that precaches the app
// shell (frontend/src/app/sw.js/route.ts, served statically at `/sw.js`), so
// the Notes and Note screens can still be opened, used and searched with no
// network connection once the app has been opened at least once. Guarded
// for a server render and for a browser without the service worker API,
// where there is nothing to register.
export const SERVICE_WORKER_URL = "/sw.js";

export function canRegisterServiceWorker(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    "serviceWorker" in navigator
  );
}

export function registerServiceWorker(): void {
  if (!canRegisterServiceWorker()) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(SERVICE_WORKER_URL).catch(() => {
      // A failed registration leaves the app working online; it simply
      // does not gain offline support for this visit.
    });
  });
}
