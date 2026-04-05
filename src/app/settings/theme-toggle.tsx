"use client";

import { Moon, SunMedium } from "lucide-react";

import { useTheme } from "@/components/providers";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-switcher">
      <button
        type="button"
        className={theme === "light" ? "theme-option theme-option--active" : "theme-option"}
        onClick={() => setTheme("light")}
      >
        <SunMedium size={16} /> Light
      </button>
      <button
        type="button"
        className={theme === "dark" ? "theme-option theme-option--active" : "theme-option"}
        onClick={() => setTheme("dark")}
      >
        <Moon size={16} /> Dark
      </button>
    </div>
  );
}
