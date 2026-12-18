"use client";

import { useEffect, useState } from "react";

/**
 * true once the page is scrolled past `threshold` px.
 * - passive listener + one update per animation frame (no scroll jank)
 * - checks the position on mount, so a page restored mid-scroll
 *   (refresh, back button, anchor link) starts in the right state
 */
export function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return scrolled;
}
