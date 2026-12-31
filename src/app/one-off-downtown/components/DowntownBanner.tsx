"use client";

import NavBar2 from "@/components/navbars/NavBar2";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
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
    <section className="group/banner relative w-full overflow-hidden bg-primary max-md:aspect-[4/4.6] max-sm:min-h-[420px]">
      {/* Mobile Banner Image (roomy hero height so navbar, title & controls fit cleanly) */}
      <Image
        src={filmPoster}
        alt={title}
        fill
        priority
        sizes="100vw"
        className="md:hidden object-cover transition-transform duration-700 ease-out group-hover/banner:scale-[1.07] group-active/banner:scale-[1.07]"
      />
      {/* Desktop Banner Image (exact natural ratio — zero crop; video loads only on Watch Film click) */}
      <Image
        src={filmPoster}
        alt={title}
        width={1440}
        height={620}
        priority
        sizes="100vw"
        className="hidden md:block w-full h-auto object-cover transition-transform duration-700 ease-out group-hover/banner:scale-[1.07] group-active/banner:scale-[1.07]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/40 pointer-events-none"
      />

      {/* Transparent scroll-activated Navbar matching Homepage */}
      <div className="absolute top-0 left-0 w-full z-50">
        <NavBar2 />
      </div>

      {/* Centered Hero Title */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center pointer-events-none">
        <h1 className="font-anton uppercase text-background text-[2.75rem] sm:text-[4rem] md:text-[5rem] lg:text-[104px] xl:text-[134px] leading-[0.95] tracking-[0.02em] drop-shadow-sm">
          {title}
        </h1>
      </div>

      {/* Bottom Controls Bar (Watch Film left, View Gallery right) */}
      <div
        className={`${inter.className} absolute bottom-0 inset-x-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-[40px] lg:pb-[51px] text-background`}
      >
        <button
          type="button"
          onClick={() => setFilmOpen(true)}
          className="group inline-flex items-center gap-2 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white active:text-white transition-colors"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 shrink-0 rounded-full border border-background flex items-center justify-center group-hover:bg-background group-hover:text-primary group-active:bg-background group-active:text-primary transition-colors">
            <MdPlayArrow className="text-sm sm:text-base md:text-lg ml-0.5" />
          </span>
          <span>{filmLabel}</span>
        </button>

        <Link
          href={galleryHref}
          className="group inline-flex items-center gap-1.5 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white transition-colors"
        >
          <IoGridOutline className="text-sm sm:text-base md:text-lg shrink-0" />
          <span>{galleryLabel}</span>
        </Link>
      </div>

      {/* Film Modal rendered via Portal at document.body so parent overflow/stacking never clips it */}
      {filmOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} film`}
            className="fixed inset-0 z-[9999] w-full h-[100dvh] bg-black/95 flex items-center justify-center p-4 md:p-8 overscroll-contain"
            onClick={() => setFilmOpen(false)}
          >
            <button
              type="button"
              onClick={() => setFilmOpen(false)}
              aria-label="Close film"
              className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/25 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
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
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default DowntownBanner;
