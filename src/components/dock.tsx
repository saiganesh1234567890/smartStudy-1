"use client";

import { Bookmark, FlaskConical, Home, NotebookPen, Settings, Swords } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: Home, match: (p: string) => p === "/" },
  { href: "/testing", label: "Testing", icon: FlaskConical, match: (p: string) => p.startsWith("/testing") || p.startsWith("/practice") },
  { href: "/notes", label: "Notes", icon: NotebookPen, match: (p: string) => p.startsWith("/notes") },
  { href: "/join", label: "Duel", icon: Swords, match: (p: string) => p.startsWith("/join") || p.startsWith("/create") },
  { href: "/saved", label: "Saved", icon: Bookmark, match: (p: string) => p.startsWith("/saved") },
  { href: "/settings", label: "Settings", icon: Settings, match: (p: string) => p.startsWith("/settings") }
];

/** Floating, magnifying glass dock — the app's primary navigation (replaces the old top links + sidebars). */
export function Dock() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/duel/") || pathname.startsWith("/practice")) return null;

  return (
    <nav className="dock" aria-label="Primary">
      <ul className="dock__list">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <li key={href} className={active ? "dock__item dock__item--active" : "dock__item"}>
              <Link href={href} className="dock__link" aria-label={label} aria-current={active ? "page" : undefined}>
                <span className="dock__icon">
                  <Icon size={22} strokeWidth={active ? 2.3 : 1.9} />
                </span>
                <span className="dock__label">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
