import { afterEach, describe, expect, it, vi } from "vitest";

import { canRegisterServiceWorker, registerServiceWorker, SERVICE_WORKER_URL } from "./pwa";

describe("pwa", () => {
  afterEach(() => {
    // @ts-expect-error -- test-only cleanup of a property this suite defines
    delete navigator.serviceWorker;
  });

  it("[AC-020] reports no support when the browser has no service worker API", () => {
    expect(canRegisterServiceWorker()).toBe(false);
  });

  it("[AC-020] reports support when the browser exposes the service worker API", () => {
    Object.defineProperty(navigator, "serviceWorker", {
      value: { register: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });

    expect(canRegisterServiceWorker()).toBe(true);
  });

  it("[AC-020] registers the service worker that precaches the app shell once the page has loaded", () => {
    const register = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "serviceWorker", {
      value: { register },
      configurable: true,
    });

    registerServiceWorker();
    window.dispatchEvent(new Event("load"));

    expect(register).toHaveBeenCalledWith(SERVICE_WORKER_URL);
  });

  it("[AC-020] does nothing when the browser has no service worker support", () => {
    const addEventListenerSpy = vi.spyOn(window, "addEventListener");

    registerServiceWorker();

    expect(addEventListenerSpy).not.toHaveBeenCalledWith("load", expect.any(Function));
    addEventListenerSpy.mockRestore();
  });

  it("[AC-020] does not throw when registration itself rejects", async () => {
    const register = vi.fn().mockRejectedValue(new Error("offline"));
    Object.defineProperty(navigator, "serviceWorker", {
      value: { register },
      configurable: true,
    });

    registerServiceWorker();
    window.dispatchEvent(new Event("load"));

    // Give the rejected promise's `.catch` a turn before the test ends.
    await Promise.resolve();
    await Promise.resolve();

    expect(register).toHaveBeenCalled();
  });
});
