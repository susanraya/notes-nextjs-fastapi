"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import "@/index.css";
import { registerServiceWorker } from "@/lib/pwa";

const LINKS = [
  { href: "/notes", label: "Notes" },
  { href: "/note", label: "Note" },
  { href: "/about", label: "About & storage" },
];

const linkClass = (isActive: boolean) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

// `trailingSlash` is on for the static export, so the browser is at `/orders/`
// while the link says `/orders`. Comparing them raw would leave every link
// inactive.
const samePath = (a: string, b: string) =>
  (a.replace(/\/+$/, "") || "/") === (b.replace(/\/+$/, "") || "/");

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // AC-020: precaches the app shell on first load, so the Notes and Note
  // screens still open and work with no network connection afterwards.
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <html lang="en">
      <body>
        <title>{"notes nextjs fastapi"}</title>
        <div className="flex min-h-screen">
          <aside
            className="w-56 shrink-0 border-r p-4"
            style={{
              backgroundColor: "var(--brand-surface)",
              borderColor: "var(--brand-border)",
            }}
          >
            <p
              className="mb-4 px-3 text-sm font-semibold"
              style={{ fontFamily: "var(--brand-font-heading)" }}
            >
              {"notes nextjs fastapi"}
            </p>
            <nav className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={linkClass(samePath(pathname, link.href))}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
