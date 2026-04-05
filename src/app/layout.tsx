import type { Metadata } from "next";
import { ReactNode } from "react";

import { Providers } from "@/components/providers";

import "./globals.css";

export const metadata: Metadata = {
  title: "SmartStudy",
  description: "SmartStudy helps students practice SAT-, ACT-, and AP-style questions solo or in competitive duels.",
  icons: {
    icon: "/smartstudy-logo.svg",
    shortcut: "/smartstudy-logo.svg",
    apple: "/smartstudy-logo.svg"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children ? <Providers>{children}</Providers> : null}</body>
    </html>
  );
}
