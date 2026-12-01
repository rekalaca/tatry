"use client";

import { useEffect } from "react";

const CURRENT_BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || "";
const CHECK_COOLDOWN_MS = 5000;
const RELOAD_GUARD_KEY = "tatra_last_reloaded_build";

export default function AutoRefreshOnUpdate() {
  useEffect(() => {
    if (!CURRENT_BUILD_ID) return;

    let lastCheck = 0;

    const checkForUpdate = async () => {
      const now = Date.now();
      if (now - lastCheck < CHECK_COOLDOWN_MS) return;
      lastCheck = now;

      if (typeof navigator !== "undefined" && !navigator.onLine) return;

      try {
        const res = await fetch(`/api/version?t=${now}`, {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
            Pragma: "no-cache",
          },
        });
        if (!res.ok) return;

        const data = (await res.json()) as { buildId?: string };
        if (!data.buildId || data.buildId === CURRENT_BUILD_ID) return;

        const lastReloaded = sessionStorage.getItem(RELOAD_GUARD_KEY);
        if (lastReloaded === data.buildId) return;
        sessionStorage.setItem(RELOAD_GUARD_KEY, data.buildId);

        window.location.reload();
      } catch {
        // Offline or transient network error — skip silently
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void checkForUpdate();
      }
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        void checkForUpdate();
      }
    };

    const handleFocus = () => {
      void checkForUpdate();
    };

    void checkForUpdate();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  return null;
}
