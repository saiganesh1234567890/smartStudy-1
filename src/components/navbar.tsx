"use client";

import Link from "next/link";
import { Bookmark, ChevronDown, FileText, Layers3, NotebookPen, PlayCircle, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";

import { LogoMark } from "@/components/logo-mark";
import { formatPoints } from "@/lib/utils";

interface NavbarProps {
  totalPoints?: number;
}

const testingLinks = [
  { href: "/testing/sat", label: "SAT Prep" },
  { href: "/testing/act", label: "ACT Prep" },
  { href: "/testing/ap", label: "AP Prep" },
  { href: "/testing/custom", label: "Custom Practice" }
];

const noteLinks = [
  { href: "/notes", label: "Generate Notes", icon: NotebookPen },
  { href: "/notes/flashcards", label: "Flashcards", icon: Layers3 },
  { href: "/notes/video-notes", label: "Video Notes", icon: PlayCircle },
  { href: "/notes/practice-from-notes", label: "Practice from Notes", icon: FileText }
];

export function Navbar({ totalPoints = 0 }: NavbarProps) {
  const pathname = usePathname();
  const [testingOpen, setTestingOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);

  const showTestingChrome = useMemo(() => pathname.startsWith("/testing"), [pathname]);

  return (
    <header className="topbar">
      <div className="topbar__group topbar__group--brand">
        <LogoMark compact />
        <nav className="nav-links" aria-label="Primary">
          <div
            className="nav-dropdown nav-dropdown--split"
            onMouseEnter={() => setTestingOpen(true)}
            onMouseLeave={() => setTestingOpen(false)}
          >
            <div className="nav-split-button">
              <Link
                href="/testing"
                className={pathname.startsWith("/testing") ? "nav-pill nav-pill--accent nav-pill--active nav-pill--split-main" : "nav-pill nav-pill--accent nav-pill--split-main"}
              >
                Testing
              </Link>
              <button
                type="button"
                className={pathname.startsWith("/testing") ? "nav-pill nav-pill--accent nav-pill--active nav-pill--split-toggle" : "nav-pill nav-pill--accent nav-pill--split-toggle"}
                aria-label="Open testing options"
                aria-expanded={testingOpen}
                onClick={() => setTestingOpen((current) => !current)}
              >
                <ChevronDown size={16} className={testingOpen ? "chevron-open" : ""} />
              </button>
            </div>
            {testingOpen ? (
              <div className="dropdown-panel">
                {testingLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="dropdown-link" onClick={() => setTestingOpen(false)}>
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <div
            className="nav-dropdown nav-dropdown--split"
            onMouseEnter={() => setNotesOpen(true)}
            onMouseLeave={() => setNotesOpen(false)}
          >
            <div className="nav-split-button">
              <Link href="/notes" className={pathname.startsWith("/notes") ? "nav-pill nav-pill--active nav-pill--split-main" : "nav-pill nav-pill--split-main"}>
                Notes
              </Link>
              <button
                type="button"
                className={pathname.startsWith("/notes") ? "nav-pill nav-pill--active nav-pill--split-toggle" : "nav-pill nav-pill--split-toggle"}
                onClick={() => setNotesOpen((current) => !current)}
                aria-label="Open notes options"
                aria-expanded={notesOpen}
              >
                <ChevronDown size={16} className={notesOpen ? "chevron-open" : ""} />
              </button>
            </div>
            {notesOpen ? (
              <div className="dropdown-panel">
                {noteLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href} className="dropdown-link" onClick={() => setNotesOpen(false)}>
                      <Icon size={16} /> {item.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          {showTestingChrome ? (
            <Link href="/saved" className={pathname === "/saved" ? "nav-pill nav-pill--active" : "nav-pill"}>
              <Bookmark size={16} />
              Saved
            </Link>
          ) : null}
        </nav>
      </div>
      <div className="topbar__group">
        {showTestingChrome ? <div className="points-badge">Total Points: {formatPoints(totalPoints)}</div> : null}
        <Link
          href="/settings"
          className={pathname === "/settings" ? "icon-button icon-button--active settings-button" : "icon-button settings-button"}
          aria-label="Open settings"
        >
          <Settings size={18} className="gear-icon" />
        </Link>
      </div>
    </header>
  );
}
