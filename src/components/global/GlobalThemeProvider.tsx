"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface ThemeContextValue {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: false,
  toggleTheme: () => {},
});

export function useGlobalTheme() {
  return useContext(ThemeContext);
}

/**
 * GlobalThemeProvider keeps light/dark state persistent across all route navigations,
 * synchronized with <meta name="color-scheme">, localStorage, OS changes, and 3D lighting.
 */
export function GlobalThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  const computeIsDark = useCallback(() => {
    if (typeof document === "undefined") return false;
    const meta = document.querySelector('meta[name="color-scheme"]');
    const content = meta?.getAttribute("content") || "light dark";
    if (content === "dark") return true;
    if (content === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }, []);

  useEffect(() => {
    const sync = () => setIsDark(computeIsDark());
    sync();

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme") {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", e.newValue ?? "light dark");
        sync();
        window.dispatchEvent(new Event("colorschemechange"));
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, [computeIsDark]);

  const toggleTheme = useCallback(() => {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const target = isDark ? "light" : "dark";
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if ((target === "dark" && systemDark) || (target === "light" && !systemDark)) {
        localStorage.removeItem("color-scheme");
        meta?.setAttribute("content", "light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        meta?.setAttribute("content", target);
      }
    } catch {
      meta?.setAttribute("content", target);
    }

    setIsDark(target === "dark");
    window.dispatchEvent(new Event("colorschemechange"));
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
