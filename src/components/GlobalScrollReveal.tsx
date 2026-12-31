"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Exact Jaipur (UpcomingHotels) stagger cadence: 0ms -> 150ms -> 250ms
const STAGGER_DELAYS = [0, 150, 250, 320, 380, 440, 500, 560];
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "LINK", "META"]);
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const REVEAL_DURATION = "900ms";

const isOverlaySection = (el: HTMLElement): boolean => {
  const children = Array.from(el.children) as HTMLElement[];
  const hasDirectMedia = children.some(
    (c) => c.tagName === "IMG" || c.tagName === "VIDEO"
  );
  const hasAbsoluteOverlay = children.some(
    (c) => window.getComputedStyle(c).position === "absolute"
  );
  if (hasDirectMedia && hasAbsoluteOverlay) return true;

  // Single-child wrapper (e.g. DowntownCta: section > div.relative > img + absolute overlay)
  if (children.length === 1 && children[0].tagName === "DIV") {
    const inner = Array.from(children[0].children) as HTMLElement[];
    const innerMedia = inner.some(
      (c) => c.tagName === "IMG" || c.tagName === "VIDEO"
    );
    const innerOverlay = inner.some(
      (c) => window.getComputedStyle(c).position === "absolute"
    );
    if (innerMedia && innerOverlay) return true;
  }

  return false;
};

const getStaggerItems = (section: HTMLElement): HTMLElement[] => {
  if (section.tagName === "FOOTER") return [section];
  if (isOverlaySection(section)) return [section];

  let container: HTMLElement = section;
  for (let depth = 0; depth < 3; depth++) {
    const flowChildren = (Array.from(container.children) as HTMLElement[]).filter(
      (el) => {
        if (SKIP_TAGS.has(el.tagName)) return false;
        if (el.getAttribute("aria-hidden") === "true") return false;
        const pos = window.getComputedStyle(el).position;
        if (pos === "fixed" || pos === "absolute" || pos === "sticky") return false;
        return true;
      }
    );

    if (flowChildren.length === 1) {
      const only = flowChildren[0];
      if (
        only.tagName === "IMG" ||
        only.tagName === "VIDEO" ||
        only.classList.contains("swiper")
      ) {
        return [section];
      }
      container = only;
      continue;
    }

    if (flowChildren.length >= 2 && flowChildren.length <= 8) {
      if (container.classList.contains("swiper")) return [section];
      return flowChildren;
    }

    break;
  }

  return [section];
};

const applyReveal = (items: HTMLElement[]) => {
  items.forEach((item, index) => {
    const delay =
      items.length === 1
        ? 0
        : STAGGER_DELAYS[Math.min(index, STAGGER_DELAYS.length - 1)];
    item.style.willChange = "opacity, transform";
    item.style.transition = `opacity ${REVEAL_DURATION} ${REVEAL_EASING}, transform ${REVEAL_DURATION} ${REVEAL_EASING}`;
    item.style.transitionDelay = `${delay}ms`;
    item.style.opacity = "1";
    item.style.transform = "translate3d(0, 0, 0)";
  });
};

const applyHide = (items: HTMLElement[], fromTop: boolean) => {
  const offset = fromTop ? "-36px" : "48px";
  items.forEach((item) => {
    item.style.willChange = "opacity, transform";
    item.style.transition = "none";
    item.style.transitionDelay = "0ms";
    item.style.opacity = "0";
    item.style.transform = `translate3d(0, ${offset}, 0)`;
  });
};

const GlobalScrollReveal = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observed = new Set<HTMLElement>();
    const itemsMap = new Map<HTMLElement, HTMLElement[]>();

    // Reveal only after section enters meaningfully past empty top padding
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const section = entry.target as HTMLElement;
          const items = itemsMap.get(section) || [section];
          applyReveal(items);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );

    // Reset only when 100% off-screen (prevents blanking tall sections like GalleryGrid)
    const resetObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) return;
          const section = entry.target as HTMLElement;
          const items = itemsMap.get(section) || [section];
          applyHide(items, entry.boundingClientRect.bottom <= 0);
        });
      },
      { threshold: 0, rootMargin: "0px" }
    );

    const scanAndObserve = () => {
      const mainSections = Array.from(
        document.querySelectorAll<HTMLElement>("main > section")
      );
      const policyFallback =
        mainSections.length === 0
          ? Array.from(
              document.querySelectorAll<HTMLElement>(
                "body > div.min-h-screen > div"
              )
            )
          : [];
      const footer = document.querySelector<HTMLElement>("footer");

      // Keep the first hero/banner section always immediately visible
      const candidates = [
        ...(mainSections.length > 1 ? mainSections.slice(1) : []),
        ...policyFallback,
        ...(footer ? [footer] : []),
      ];

      const vh = window.innerHeight || 800;

      candidates.forEach((section) => {
        if (observed.has(section)) return;
        if (section.closest("[data-scroll-reveal]")) return;
        if (section.querySelector("[data-scroll-reveal]")) return;

        const items = getStaggerItems(section);
        observed.add(section);
        itemsMap.set(section, items);

        const rect = section.getBoundingClientRect();
        const isOnScreen = rect.top < vh * 0.88 && rect.bottom > 0;
        if (isOnScreen) {
          applyReveal(items);
        } else {
          applyHide(items, rect.bottom <= 0);
        }

        revealObserver.observe(section);
        resetObserver.observe(section);
      });
    };

    scanAndObserve();
    // Re-scan once after route transition / Suspense hydration
    const timer = setTimeout(scanAndObserve, 120);

    return () => {
      clearTimeout(timer);
      revealObserver.disconnect();
      resetObserver.disconnect();
      // Reset inline styles cleanly on route teardown
      itemsMap.forEach((items) => {
        items.forEach((item) => {
          item.style.opacity = "";
          item.style.transform = "";
          item.style.transition = "";
          item.style.transitionDelay = "";
          item.style.willChange = "";
        });
      });
    };
  }, [pathname]);

  return null;
};

export default GlobalScrollReveal;
