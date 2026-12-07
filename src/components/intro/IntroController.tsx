"use client";

import { usePathname } from "next/navigation";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MosqueEntranceIntro } from "./MosqueEntranceIntro";

const SESSION_STORAGE_KEY = "alishlah_grand_entrance_seen_v1";

interface EntranceIntroContextValue {
  introActive: boolean;
  replayIntro: () => void;
}

const EntranceIntroContext = createContext<EntranceIntroContextValue>({
  introActive: false,
  replayIntro: () => {},
});

export function useEntranceIntro() {
  return useContext(EntranceIntroContext);
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // Never block on failed asset (#4)
    img.src = src;
  });
}

/**
 * IntroController: Manages first-visit-per-session Grand Entrance state via
 * `sessionStorage`, smart non-blocking critical asset preloading, temporary
 * scroll-lock cleanup, internal route navigation immunity, and on-demand replay.
 */
export function IntroController({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  const [introActive, setIntroActive] = useState(false);
  const [introRunId, setIntroRunId] = useState(0);
  const [criticalReady, setCriticalReady] = useState(false);

  // Check sessionStorage once on initial client mount (#5 Intro Tidak Boleh Muncul Berulang)
  useEffect(() => {
    delete document.documentElement.dataset.introPending;
    if (isAdminRoute) {
      setIntroActive(false);
      return;
    }
    try {
      const alreadySeen = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (!alreadySeen) {
        setIntroActive(true);
      }
    } catch {
      // Private browsing / restricted storage: play once in memory
      setIntroActive(true);
    } finally {
      delete document.documentElement.dataset.introPending;
    }
    // Intentionally evaluated only on initial mount so internal SPA navigations never re-trigger
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Smart non-blocking critical preload (#4 Loading System)
  useEffect(() => {
    if (!introActive) return;
    let cancelled = false;

    const warmCriticalAssets = async () => {
      const tasks: Promise<unknown>[] = [
        preloadImage("/images/logo-alishlah.jpg"),
        preloadImage("/images/masjid-eksterior.jpg"),
        import("@/components/three/FullscreenMasjidCanvas").catch(() => null),
      ];
      if (typeof document !== "undefined" && "fonts" in document) {
        tasks.push(document.fonts.ready.catch(() => null));
      }

      // Race against a 1.5s budget so slow secondary resources never trap the visitor
      await Promise.race([
        Promise.allSettled(tasks),
        new Promise((r) => window.setTimeout(r, 1500)),
      ]);

      if (!cancelled) {
        setCriticalReady(true);
      }
    };

    warmCriticalAssets();

    return () => {
      cancelled = true;
    };
  }, [introActive, introRunId]);

  // Guaranteed non-permanent scroll lock only while intro overlay is mounted (#9)
  useEffect(() => {
    const html = document.documentElement;
    if (introActive && !isAdminRoute) {
      const prevOverflow = html.style.overflow;
      html.style.overflow = "hidden";
      return () => {
        html.style.overflow = prevOverflow;
      };
    }
    html.style.overflow = "";
    return undefined;
  }, [introActive, isAdminRoute]);

  const handleComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    document.documentElement.style.overflow = "";
    setIntroActive(false);
  }, []);

  const replayIntro = useCallback(() => {
    if (isAdminRoute) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setIntroRunId((n) => n + 1);
    setIntroActive(true);
  }, [isAdminRoute]);

  const ctxVal = useMemo(
    () => ({ introActive, replayIntro }),
    [introActive, replayIntro]
  );

  return (
    <EntranceIntroContext.Provider value={ctxVal}>
      {introActive && !isAdminRoute && (
        <MosqueEntranceIntro
          key={introRunId}
          criticalReady={criticalReady}
          onComplete={handleComplete}
        />
      )}
      {children}
    </EntranceIntroContext.Provider>
  );
}
