"use client";

import Link from "next/link";
import { Bookmark, LogOut, Settings } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { LogoMark } from "@/components/logo-mark";
import { formatPoints } from "@/lib/utils";

interface NavbarProps {
  totalPoints?: number;
}

export function Navbar({ totalPoints = 0 }: NavbarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);
  const [greetingLabel, setGreetingLabel] = useState<string | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const showTestingChrome = useMemo(() => pathname.startsWith("/testing"), [pathname]);
  const userName = session?.user?.name?.trim();
  const firstName = userName?.split(" ")[0];
  const avatarUrl = useMemo(() => {
    const image = session?.user?.image?.trim();
    if (!image) {
      return null;
    }

    if (image.includes("googleusercontent.com")) {
      if (image.includes("?sz=")) {
        return image.replace(/\?sz=\d+/, "?sz=128");
      }

      if (image.includes("=s")) {
        return image.replace(/=s\d+(-c)?/, "=s128-c");
      }

      return `${image}${image.includes("?") ? "&" : "?"}sz=128`;
    }

    return image;
  }, [session?.user?.image]);

  useEffect(() => {
    if (!firstName) {
      setGreetingLabel(null);
      return;
    }

    const identityKey = session?.user?.email || userName || firstName;
    const storageKey = `smartstudy-greeted-${identityKey}`;
    const hasVisited = window.localStorage.getItem(storageKey);

    if (hasVisited) {
      setGreetingLabel(`Hi, ${firstName}!`);
      return;
    }

    window.localStorage.setItem(storageKey, "true");
    setGreetingLabel(`Welcome, ${firstName}!`);
  }, [firstName, session?.user?.email, userName]);

  useEffect(() => {
    setAvatarFailed(false);
  }, [avatarUrl]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };

    window.addEventListener("mousedown", handlePointerDown);
    return () => window.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar__group topbar__group--brand">
        <LogoMark compact />
        <nav className="nav-links" aria-label="Primary">
          <Link href="/testing" className={pathname.startsWith("/testing") ? "nav-pill nav-pill--accent nav-pill--active" : "nav-pill nav-pill--accent"}>
            Testing
          </Link>
          <Link href="/notes" className={pathname.startsWith("/notes") ? "nav-pill nav-pill--active" : "nav-pill"}>
            Notes
          </Link>

          {showTestingChrome ? (
            <Link href="/saved" className={pathname === "/saved" ? "nav-pill nav-pill--active" : "nav-pill"}>
              <Bookmark size={16} />
              Saved
            </Link>
          ) : null}
        </nav>
      </div>
      <div className="topbar__group">
        <div className="topbar__account-stack">
          {firstName && greetingLabel ? (
            <div className="profile-menu" ref={profileRef}>
              <button type="button" className={profileOpen ? "user-pill user-pill--button user-pill--open" : "user-pill user-pill--button"} title={userName} onClick={() => setProfileOpen((current) => !current)}>
                {avatarUrl && !avatarFailed ? (
                  <span className="user-pill__avatar">
                    <img
                      src={avatarUrl}
                      alt={userName || "Profile picture"}
                      className="user-pill__avatar-image"
                      width={32}
                      height={32}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                    />
                  </span>
                ) : firstName ? (
                  <span className="user-pill__avatar user-pill__avatar--fallback" aria-hidden="true">
                    {firstName.slice(0, 1).toUpperCase()}
                  </span>
                ) : null}
                <span className="user-pill__name">{greetingLabel}</span>
              </button>
              {profileOpen ? (
                <div className="profile-dropdown">
                  <Link href="/settings" className="profile-dropdown__item" onClick={() => setProfileOpen(false)}>
                    <Settings size={16} /> Settings
                  </Link>
                  <button
                    type="button"
                    className="profile-dropdown__item"
                    onClick={async () => {
                      setProfileOpen(false);
                      await signOut({ callbackUrl: "/" });
                    }}
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              ) : null}
            </div>
          ) : !session?.user ? (
            <Link
              href="/settings"
              className={pathname === "/settings" ? "icon-button icon-button--active settings-button" : "icon-button settings-button"}
              aria-label="Open settings"
            >
              <Settings size={18} className="gear-icon" />
            </Link>
          ) : null}

          {showTestingChrome ? <div className="points-badge">Total Points: {formatPoints(totalPoints)}</div> : null}
        </div>
      </div>
    </header>
  );
}
