"use client";

import LinkButton from "@/components/buttons/LinkButton";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { Autoplay, Navigation } from "swiper/modules";

interface LocationsCardsProps {
  locations: {
    title: string;
    location: string;
    subTitle: string;
    description: string;
    src: string;
    images: string[];
    link: {
      label: string;
      href: string;
    };
  }[];
}

const LocationsCards: React.FC<LocationsCardsProps> = ({ locations }) => {
  const [revealedIndex, setRevealedIndex] = useState<number | null>(null);

  return (
    <Section className="bg-background py-14 md:py-20" defaultPadding={false}>
      <div className="w-full px-4 md:px-8 lg:px-10">
        {/* Section Heading */}
        <h2 className="font-anton text-primary text-3xl md:text-5xl tracking-wider uppercase text-center mb-8 md:mb-12">
          Our Hotels
        </h2>

        {/* 3-Card Minimalist Auto-Sliding Carousel */}
        <div className="relative w-full">
          <SwiperCarousel
            data={locations}
            slidesPerView={1}
            spaceBetween={16}
            loop={locations.length > 3}
            speed={750}
            modules={[Navigation, Autoplay]}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".our-hotels-prev",
              nextEl: ".our-hotels-next",
            }}
            onSlideChange={() => setRevealedIndex(null)}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="w-full"
            renderSlide={(location, index = 0) => {
              const defaultImg = location.images[1] || location.src;
              const hoverImg = location.images[0] || defaultImg;
              const isMobileRevealed = revealedIndex === index;

              return (
                <div
                  className="group relative w-full h-[540px] sm:h-[560px] lg:h-[580px] overflow-hidden bg-background"
                  onClick={() => {
                    if (
                      typeof window !== "undefined" &&
                      window.innerWidth < 1024
                    ) {
                      setRevealedIndex((prev) =>
                        prev === index ? null : index
                      );
                    }
                  }}
                >
                  {/* Bottom Content Layer (revealed cleanly as the image lifts up, fixed equal height on all 4 cards) */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`absolute inset-x-0 bottom-0 h-[210px] lg:h-[205px] px-5 py-5 flex flex-col items-center justify-between gap-3 text-center bg-background transition-opacity duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto ${
                      isMobileRevealed
                        ? "max-lg:opacity-100 max-lg:pointer-events-auto"
                        : ""
                    }`}
                  >
                    <div className="flex-1 flex items-center overflow-hidden">
                      <p className="text-foreground text-[12.5px] md:text-[13px] leading-relaxed line-clamp-5">
                        {location.description}
                      </p>
                    </div>
                    <LinkButton
                      href={location.link.href}
                      label={location.link.label}
                      variant="primary"
                      className="!w-52 !h-11 max-sm:!w-48 max-sm:!h-10 shrink-0"
                    />
                  </div>

                  {/* Image Container: smoothly rises from full height to calc(100%-205px) with pure cross-fade on desktop hover & mobile active/tap */}
                  <Link
                    href={location.link.href}
                    aria-label={`Explore ${location.subTitle}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth < 1024 &&
                        !isMobileRevealed
                      ) {
                        e.preventDefault();
                        setRevealedIndex(index);
                      }
                    }}
                    className={`block absolute inset-x-0 top-0 overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-full group-hover:h-[calc(100%-210px)] lg:group-hover:h-[calc(100%-205px)] will-change-[height] ${
                      isMobileRevealed
                        ? "max-lg:h-[calc(100%-210px)]"
                        : ""
                    }`}
                  >
                    <Image
                      src={defaultImg}
                      alt={`${location.subTitle}, ${location.location.trim()}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 90vw"
                      data-no-zoom
                      className="object-cover"
                    />
                    <Image
                      src={hoverImg}
                      alt={`${location.subTitle}, ${location.location.trim()} view`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                      data-no-zoom
                      className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] opacity-0 group-hover:opacity-100 ${
                        isMobileRevealed ? "max-lg:opacity-100" : ""
                      }`}
                    />
                    <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none" />
                  </Link>

                  {/* Fixed Top Title Overlay — strictly single line + city below */}
                  <div className="absolute top-6 inset-x-3 text-center pointer-events-none space-y-1.5 z-10">
                    <h3 className="text-white text-sm md:text-base xl:text-[1.08rem] font-semibold tracking-[0.06em] uppercase whitespace-nowrap drop-shadow-md">
                      {location.subTitle}
                    </h3>
                    {location.location && (
                      <p className="text-white/95 text-xs md:text-[13px] font-medium tracking-[0.22em] uppercase drop-shadow-sm">
                        {location.location.trim()}
                      </p>
                    )}
                  </div>
                </div>
              );
            }}
          />

          {/* Left / Right Circular Carousel Arrows */}
          <button
            type="button"
            aria-label="Previous hotel"
            className="our-hotels-prev flex absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-primary shadow-lg items-center justify-center hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300"
          >
            <GoArrowLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next hotel"
            className="our-hotels-next flex absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-primary shadow-lg items-center justify-center hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300"
          >
            <GoArrowRight size={20} />
          </button>
        </div>
      </div>
    </Section>
  );
};

export default LocationsCards;
