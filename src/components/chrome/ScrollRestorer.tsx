"use client";

import { useEffect } from "react";

export function ScrollRestorer() {
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("sm-scroll-y");
      if (saved !== null) {
        sessionStorage.removeItem("sm-scroll-y");
        const y = Number(saved);
        if (!Number.isNaN(y) && y > 0 && !window.location.hash) {
          requestAnimationFrame(() =>
            window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior }),
          );
        }
      }
    } catch {
      // ignore
    }
  }, []);
  return null;
}
