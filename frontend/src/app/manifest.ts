// US-011.3 (AC-020): the web app manifest that makes the app installable and
// launchable as a standalone PWA shell. Next.js' `manifest.ts` file
// convention (app/) builds this into a static `/manifest.webmanifest` file
// at export time -- the generated screens need not reference it, the
// framework links it into every page's `<head>` on its own.
import type { MetadataRoute } from "next";

// Required for `output: "export"` (see next.config.ts): without it, `next
// build` cannot tell this metadata route is static and refuses to export it.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "notes nextjs fastapi",
    short_name: "Notes",
    description:
      "An offline-capable notes app: once opened, it can still be used with no network connection.",
    start_url: "/notes/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
  };
}
