"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  delayMs = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "bottom" | "top">("bottom");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );

    const resetObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setState(entry.boundingClientRect.bottom <= 0 ? "top" : "bottom");
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.top < vh * 0.88 && rect.bottom > 0) {
      setState("visible");
    } else {
      setState(rect.bottom <= 0 ? "top" : "bottom");
    }

    revealObserver.observe(el);
    resetObserver.observe(el);
    return () => {
      revealObserver.disconnect();
      resetObserver.disconnect();
    };
  }, []);

  const isVisible = state === "visible";

  return (
    <div
      ref={ref}
      data-scroll-reveal
      style={{
        transition: isVisible
          ? "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1), transform 900ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "none",
        transitionDelay: isVisible && delayMs ? `${delayMs}ms` : "0ms",
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? "translate3d(0, 0, 0)"
          : state === "top"
            ? "translate3d(0, -36px, 0)"
            : "translate3d(0, 48px, 0)",
        willChange: "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
