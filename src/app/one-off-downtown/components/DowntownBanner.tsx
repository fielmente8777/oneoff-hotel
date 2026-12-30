"use client";

import NavBar2 from "@/components/navbars/NavBar2";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoGridOutline } from "react-icons/io5";
import { MdClose, MdPlayArrow } from "react-icons/md";

const inter = Inter({
  subsets: ["latin"],
  weight: "600",
});

interface DowntownBannerProps {
  title: string;
  filmLabel: string;
  filmVideoSrc: string;
  filmPoster: string;
  galleryLabel: string;
  galleryHref?: string;
}

const DowntownBanner: React.FC<DowntownBannerProps> = ({
  title,
  filmLabel,
  filmVideoSrc,
  filmPoster,
  galleryLabel,
  galleryHref = "/gallery/?category=downtown",
}) => {
  const [filmOpen, setFilmOpen] = useState(false);

  useEffect(() => {
    if (!filmOpen) return;
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilmOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filmOpen]);

  return (
    <section className="relative w-full lg:h-dvh md:aspect-[4/3] aspect-square lg:aspect-auto overflow-hidden bg-primary">
      {/* Continuous Muted Background Video */}
      <video
        src={filmVideoSrc}
        poster={filmPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Transparent scroll-activated Navbar matching Homepage */}
      <div className="absolute top-0 left-0 w-full z-50">
        <NavBar2 />
      </div>

      {/* Centered Hero Title (exact screenshot match — no eyebrow) */}
      <div className="relative z-10 h-full flex items-center justify-center px-6 text-center">
        <h1 className="font-anton uppercase text-background text-[3.1rem] sm:text-[4.75rem] md:text-[6.25rem] lg:text-[134px] leading-[0.95] tracking-[0.02em] drop-shadow-sm">
          {title}
        </h1>
      </div>

      {/* Bottom Controls Bar (Watch Film left, View Gallery right — no arrow) */}
      <div
        className={`${inter.className} absolute bottom-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-10 lg:px-12 pb-[51px] text-background`}
      >
        <button
          type="button"
          onClick={() => setFilmOpen(true)}
          className="group inline-flex items-center gap-3 text-[14px] font-semibold tracking-[0.14em] uppercase hover:text-white transition-colors"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 rounded-full border border-background flex items-center justify-center group-hover:bg-background group-hover:text-primary transition-colors">
            <MdPlayArrow className="text-base md:text-lg ml-0.5" />
          </span>
          <span>{filmLabel}</span>
        </button>

        <Link
          href={galleryHref}
          className="group inline-flex items-center gap-3 text-[14px] font-semibold tracking-[0.14em] uppercase hover:text-white transition-colors"
        >
          <IoGridOutline className="text-base md:text-lg" />
          <span>{galleryLabel}</span>
        </Link>
      </div>

      {/* Film Modal (plays with sound on click) */}
      {filmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} film`}
          className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setFilmOpen(false)}
        >
          <button
            type="button"
            onClick={() => setFilmOpen(false)}
            aria-label="Close film"
            className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <MdClose className="text-2xl" />
          </button>
          <div
            className="relative w-full max-w-5xl aspect-video bg-black overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={filmVideoSrc}
              poster={filmPoster}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default DowntownBanner;
