"use client";

import { SectionWithContainer } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { useWebContext } from "@/contextApi/WebContext";
import { useEffect, useRef, useState } from "react";
import { ZoomIcon } from "@/utils/Icons";
import Image from "next/image";
import { Autoplay } from "swiper/modules";

interface DowntownGalleryItem {
  src: string;
  alt: string;
  positionClass?: string;
}

interface DowntownGalleryProps {
  images: DowntownGalleryItem[];
}

interface BentoTileProps {
  image: DowntownGalleryItem;
  index: number;
  sizes: string;
  className: string;
  delayMs: number;
  revealState: "visible" | "bottom" | "top";
  onOpen: (imageIndex: number) => void;
}

const BentoTile: React.FC<BentoTileProps> = ({
  image,
  index,
  sizes,
  className,
  delayMs,
  revealState,
  onOpen,
}) => {
  const isVisible = revealState === "visible";

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open gallery image ${index + 1}: ${image.alt}`}
      style={{
        transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transform: isVisible
          ? "translate3d(0, 0, 0)"
          : revealState === "top"
            ? "translate3d(0, -36px, 0)"
            : "translate3d(0, 40px, 0)",
      }}
      className={`group/tile relative overflow-hidden cursor-zoom-in bg-primary/5 will-change-[opacity,transform] ${
        isVisible
          ? "opacity-100 transition-[opacity,transform] duration-[900ms]"
          : "opacity-0 transition-none"
      } ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={`object-cover ${image.positionClass || "object-center"} transition-transform duration-700 ease-out group-hover/tile:scale-[1.06] group-active/tile:scale-[1.06]`}
      />

      {/* Repo's exact ZoomIcon (matching FilteredRooms.tsx) — no dark overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 z-10 scale-75 md:scale-90 opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300"
      >
        <ZoomIcon />
      </span>
    </button>
  );
};

const DowntownGallery: React.FC<DowntownGalleryProps> = ({ images }) => {
  const { openGallery } = useWebContext();
  const ref = useRef<HTMLDivElement>(null);
  const [revealState, setRevealState] = useState<"visible" | "bottom" | "top">(
    "bottom"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealState("visible");
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );

    const resetObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setRevealState(entry.boundingClientRect.bottom <= 0 ? "top" : "bottom");
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    if (rect.top < vh * 0.88 && rect.bottom > 0) {
      setRevealState("visible");
    } else {
      setRevealState(rect.bottom <= 0 ? "top" : "bottom");
    }

    revealObserver.observe(el);
    resetObserver.observe(el);
    return () => {
      revealObserver.disconnect();
      resetObserver.disconnect();
    };
  }, []);

  const imageUrls = images.map((img) => img.src);

  const openAt = (index: number) => {
    openGallery({ images: imageUrls, index });
  };

  if (images.length < 7) return null;

  return (
    <SectionWithContainer sectionClassName="bg-background">
      <div ref={ref} data-scroll-reveal>
        {/* Desktop Asymmetric 7-Photo Bento Layout — exact Figma match */}
        <div className="hidden lg:grid grid-cols-12 gap-3 h-[820px]">
          {/* Left 9 cols: top large + narrow tall, bottom 3 equal */}
          <div className="col-span-9 flex flex-col gap-3 h-full min-h-0">
            <div className="grid grid-cols-[2.15fr_0.85fr] gap-3 flex-[1.95] min-h-0">
              <BentoTile
                image={images[0]}
                index={0}
                sizes="55vw"
                className="h-full"
                delayMs={0}
                revealState={revealState}
                onOpen={openAt}
              />
              <BentoTile
                image={images[1]}
                index={1}
                sizes="22vw"
                className="h-full"
                delayMs={150}
                revealState={revealState}
                onOpen={openAt}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
              <BentoTile
                image={images[3]}
                index={3}
                sizes="25vw"
                className="h-full"
                delayMs={150}
                revealState={revealState}
                onOpen={openAt}
              />
              <BentoTile
                image={images[4]}
                index={4}
                sizes="25vw"
                className="h-full"
                delayMs={250}
                revealState={revealState}
                onOpen={openAt}
              />
              <BentoTile
                image={images[5]}
                index={5}
                sizes="25vw"
                className="h-full"
                delayMs={250}
                revealState={revealState}
                onOpen={openAt}
              />
            </div>
          </div>

          {/* Right 3 cols: small top photo (32) + tall portrait spanning to bottom (36) */}
          <div className="col-span-3 flex flex-col gap-3 h-full min-h-0">
            <BentoTile
              image={images[2]}
              index={2}
              sizes="25vw"
              className="flex-[0.95] min-h-0"
              delayMs={150}
              revealState={revealState}
              onOpen={openAt}
            />
            <BentoTile
              image={images[6]}
              index={6}
              sizes="25vw"
              className="flex-[2] min-h-0"
              delayMs={250}
              revealState={revealState}
              onOpen={openAt}
            />
          </div>
        </div>

        {/* Tablet / Mobile Single-Image Auto-Slider */}
        <div className="lg:hidden min-w-0 overflow-hidden">
          <SwiperCarousel
            data={images}
            slidesPerView={1}
            spaceBetween={12}
            loop
            speed={800}
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            renderSlide={(img, index = 0) => (
              <button
                type="button"
                onClick={() => openAt(index)}
                aria-label={`Open gallery image ${index + 1}: ${img.alt}`}
                className="group/tile relative block w-full aspect-[4/3] overflow-hidden cursor-zoom-in bg-primary/5"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="100vw"
                  className={`object-cover ${img.positionClass || "object-center"} transition-transform duration-700 ease-out group-hover/tile:scale-[1.07] group-active/tile:scale-[1.07]`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 z-10 scale-75 opacity-80"
                >
                  <ZoomIcon />
                </span>
              </button>
            )}
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DowntownGallery;
