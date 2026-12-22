"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./Icons";

type Theme = "light" | "dark";

const STORAGE_KEY = "mfh-theme";

interface ThemeToggleProps {
  overDarkTop?: boolean;
}

export function ThemeToggle({ overDarkTop = false }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const doc = document.documentElement;
    const current: Theme = doc.dataset.theme === "dark" ? "dark" : "light";
    const raf = window.requestAnimationFrame(() => {
      setTheme(current);
      doc.classList.add("theme-ready");
    });

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleOsChange = (event: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(STORAGE_KEY);
      } catch {
        stored = null;
      }
      if (stored !== "light" && stored !== "dark") {
        const next: Theme = event.matches ? "dark" : "light";
        doc.dataset.theme = next;
        doc.style.colorScheme = next;
        setTheme(next);
      }
    };

    media.addEventListener("change", handleOsChange);
    return () => {
      window.cancelAnimationFrame(raf);
      media.removeEventListener("change", handleOsChange);
    };
  }, []);

  const toggleTheme = () => {
    const doc = document.documentElement;
    const current: Theme = doc.dataset.theme === "dark" ? "dark" : "light";
    const next: Theme = current === "dark" ? "light" : "dark";
    doc.dataset.theme = next;
    doc.style.colorScheme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors in restricted browsing contexts
    }
    setTheme(next);
  };

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={`btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border sm:h-11 sm:w-11 ${
        overDarkTop
          ? "border-white/20 bg-white/10 text-[#f4f1e8] hover:bg-white/20"
          : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-soft)]"
      }`}
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <SunIcon
          className={`h-[18px] w-[18px] transition-all duration-300 ${
            theme === null
              ? "opacity-0 scale-75"
              : isDark
              ? "opacity-100 scale-100 rotate-0"
              : "absolute opacity-0 scale-75 -rotate-45"
          }`}
        />
        <MoonIcon
          className={`h-[18px] w-[18px] transition-all duration-300 ${
            theme === null
              ? "opacity-0 scale-75"
              : !isDark
              ? "opacity-100 scale-100 rotate-0"
              : "absolute opacity-0 scale-75 rotate-45"
          }`}
        />
      </span>
    </button>
  );
}
