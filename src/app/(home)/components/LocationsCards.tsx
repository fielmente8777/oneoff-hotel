"use client";

import LinkButton from "@/components/buttons/LinkButton";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import Image from "next/image";
import Link from "next/link";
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
            slidesPerView={1.1}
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
            renderSlide={(location) => {
              const defaultImg = location.images[1] || location.src;
              const hoverImg = location.images[0] || defaultImg;

              return (
                <div className="group relative w-full h-[540px] sm:h-[560px] lg:h-[580px] overflow-hidden bg-background">
                  {/* FRAME 1 (Default — inset by 1px on sides/bottom so zero sub-pixel bleed behind Frame 2) */}
                  <Link
                    href={location.link.href}
                    aria-label={`Explore ${location.subTitle}`}
                    className="hidden lg:block absolute inset-x-[1px] top-0 bottom-[1px] overflow-hidden"
                  >
                    <Image
                      src={defaultImg}
                      alt={`${location.subTitle} — ${location.location.trim()}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, 90vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none" />
                  </Link>

                  {/* FRAME 2 (Hover on desktop / Always visible on mobile): Smoothly dissolves in over Frame 1 */}
                  <div
                    style={{
                      transition: "opacity 700ms cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                    className="absolute inset-0 flex flex-col bg-background opacity-100 lg:opacity-0 lg:pointer-events-none lg:group-hover:opacity-100 lg:group-hover:pointer-events-auto"
                  >
                    <Link
                      href={location.link.href}
                      aria-label={`Explore ${location.subTitle}`}
                      className="relative w-full flex-1 min-h-0 block overflow-hidden"
                    >
                      <Image
                        src={hoverImg}
                        alt={`${location.subTitle} — ${location.location.trim()} view`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
                        style={{
                          transition: "transform 850ms cubic-bezier(0.25, 0.1, 0.25, 1)",
                        }}
                        className="object-cover lg:scale-[1.05] lg:group-hover:scale-100"
                      />
                      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none" />
                    </Link>

                    <div className="shrink-0 px-4 py-5 flex flex-col items-center justify-center gap-3.5 text-center bg-background">
                      <p className="text-foreground text-[12.5px] md:text-[13px] leading-relaxed">
                        {location.description}
                      </p>
                      <LinkButton
                        href={location.link.href}
                        label={location.link.label}
                        variant="primary"
                        className="!w-52 !h-11 max-sm:!w-48 max-sm:!h-10"
                      />
                    </div>
                  </div>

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
            className="our-hotels-prev flex absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-primary shadow-lg items-center justify-center hover:bg-secondary hover:text-white transition-colors duration-300"
          >
            <GoArrowLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next hotel"
            className="our-hotels-next flex absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-11 md:h-11 rounded-full bg-white text-primary shadow-lg items-center justify-center hover:bg-secondary hover:text-white transition-colors duration-300"
          >
            <GoArrowRight size={20} />
          </button>
        </div>
      </div>
    </Section>
  );
};

export default LocationsCards;
