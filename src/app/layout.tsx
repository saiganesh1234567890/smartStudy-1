import type { Metadata } from "next";
import { ReactNode } from "react";

import { AuroraBackground } from "@/components/aurora-background";
import { Dock } from "@/components/dock";
import { OwlIntro } from "@/components/owl/owl-intro";
import { OwlChat } from "@/components/owl/owl-chat";
import { Providers } from "@/components/providers";

import "./globals.css";
import "./polish.css";
import "./owl.css";
import "./theme-glass.css";

export const metadata: Metadata = {
  title: "SmartStudy",
  description: "SmartStudy helps students practice SAT-, ACT-, and AP-style questions solo or in competitive duels.",
  icons: {
    icon: "/smartstudy-logo.png",
    shortcut: "/smartstudy-logo.png",
    apple: "/smartstudy-logo.png"
  }
};

// Runs before first paint: applies the saved theme and decides whether to play the owl intro (home page, once per session).
const BOOT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("smartstudy-theme");if(t==="light"||t==="dark")d.dataset.theme=t;var q=location.search.indexOf("intro=1")>-1;var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(location.pathname==="/"&&!reduce)d.dataset.intro="1";}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        {children ? (
          <Providers>
            <AuroraBackground />
            <OwlIntro />
            {children}
            <Dock />
            <OwlChat />
          </Providers>
        ) : null}
      </body>
    </html>
  );
}
