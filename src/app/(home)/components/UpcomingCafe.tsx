"use client";

import { Section } from "@/components/sectionComponents";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface CafeImage {
  src: string;
  alt: string;
}

interface UpcomingCafeProps {
  title: string;
  subTitle: string;
  description: string;
  images: {
    left: CafeImage[];
    center: CafeImage[];
    right: CafeImage[];
  };
}

const SLIDE_INTERVAL_MS = 3500;

const CrossFadeSlot: React.FC<{
  items: CafeImage[];
  activeIndex: number;
  sizes: string;
  className: string;
}> = ({ items, activeIndex, sizes, className }) => (
  <div className={`group relative overflow-hidden ${className}`}>
    <div className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.07] group-active:scale-[1.07]">
      {items.map((img, idx) => {
        const isActive = idx === activeIndex % items.length;
        return (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            data-no-zoom
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              isActive
                ? "opacity-100 z-[1]"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        );
      })}
    </div>
  </div>
);

const UpcomingCafe: React.FC<UpcomingCafeProps> = ({
  title,
  subTitle,
  images,
}) => {
  const slideCount = Math.max(
    images.left.length,
    images.center.length,
    images.right.length
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, slideCount]);

  return (
    <Section className="bg-background border-b border-secondary" defaultPadding={false}>
      <div
        className="w-full px-4 md:px-8 lg:px-8 2xl:max-w-[100rem] 2xl:mx-auto py-12 md:py-16 lg:py-20"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[496fr_368fr_496fr] gap-4 lg:gap-2 items-stretch min-w-0">
          {/* Left column: Eyebrow + OFF ROAST heading at top, cafe 1/2/3 flush to bottom */}
          <div className="flex flex-col justify-between gap-6 lg:gap-0 min-w-0">
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <Image
                  src="/home/off-roast/coffee-icon.svg"
                  alt=""
                  width={23}
                  height={24}
                  unoptimized
                  aria-hidden="true"
                  className="shrink-0"
                />
                <p className="text-lg text-secondary uppercase">{title}</p>
              </div>

              <h2
                aria-label={subTitle}
                className="font-anton uppercase text-primary text-[3rem] sm:text-[4rem] lg:text-[4.75rem] xl:text-[6rem] leading-none tracking-[5px] flex items-start gap-2.5 xl:gap-4 mt-1"
              >
                <span>OFF</span>
                <span className="inline-flex items-start">
                  <span>R</span>
                  <span className="inline-block rotate-[15deg] translate-y-[0.14em] mx-[0.04em]">
                    O
                  </span>
                  <span>AST</span>
                </span>
              </h2>
            </div>

            <CrossFadeSlot
              items={images.left}
              activeIndex={activeIndex}
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="w-full aspect-[496/400]"
            />
          </div>

          {/* Center column: Full-height vertical portrait cafe 4/5/6 */}
          <CrossFadeSlot
            items={images.center}
            activeIndex={activeIndex}
            sizes="(min-width: 1024px) 27vw, 100vw"
            className="w-full min-w-0 aspect-[368/500] sm:aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[520px] xl:min-h-[600px]"
          />

          {/* Right column: cafe 7/8/9 flush to top, description right-aligned & vertically centered below */}
          <div className="flex flex-col justify-between gap-6 lg:gap-0 min-w-0">
            <CrossFadeSlot
              items={images.right}
              activeIndex={activeIndex}
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="w-full aspect-[496/400]"
            />

            <div className="flex-1 flex items-center lg:justify-end">
              <p className="md:text-lg text-primary lg:text-right max-w-[620px]">
                Good vibes, strong coffee and a table with your name
                <br className="hidden lg:block" />{" "}
                <span className="2xl:whitespace-nowrap">
                  on it. &ldquo;OFF ROAST&rdquo; is ONEOFF&apos;s own cafe, made
                  for slow
                </span>
                <br className="hidden lg:block" /> mornings and long
                conversations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default UpcomingCafe;
