"use client";

import { BoatToursProps } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import { ArrowUpRight } from "@/components/navbars/NavBar";
import { Container, Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { useWebContext } from "@/contextApi/WebContext";
import { BtnNextIcon, BtnPrevIcon } from "@/utils/Icons";
import Image from "next/image";
import React, { useEffect, useMemo, useRef } from "react";
import { Swiper as SwiperType } from "swiper";
import { EffectFade, Navigation, Pagination } from "swiper/modules";

// Defined once: a new object every render made Swiper rebuild its pagination.
const pagination = {
  clickable: true,
  renderBullet: function (index: number, className: string) {
    return '<span class="' + className + '">' + (index + 1) + "</span>";
  },
};

const BoatTours: React.FC<BoatToursProps> = ({ cards }) => {
  const swiperRef = useRef<SwiperType | null>(null);

  const {
    selectedLocation,
    setSelectedLocation,
    setIsXperiencePopUpOpen,
    setPopUpData,
  } = useWebContext();

  const makeId = (title: string) =>
    title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  /**
   * First find card from hash
   * and set location automatically
   */

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hash = window.location.hash.replace("#", "");

    if (!hash) return;

    const matchedCard = cards.find((card) => makeId(card.title) === hash);

    if (matchedCard) {
      setSelectedLocation(matchedCard.location);
    }
  }, [cards, setSelectedLocation]);

  /**
   * Filter cards using location
   */

  // Memoised: a new array every render re-ran the "move to hash card" effect
  // below on every render (e.g. opening the pop-up snapped the slider back).
  const filteredCards = useMemo(
    () =>
      selectedLocation
        ? cards.filter((card) => card.location === selectedLocation)
        : cards,
    [cards, selectedLocation]
  );

  /**
   * Move swiper to hash card
   */

  useEffect(() => {
    if (!swiperRef.current) return;

    const hash = window.location.hash.replace("#", "");

    if (!hash) return;

    const index = filteredCards.findIndex(
      (card) => makeId(card.title) === hash
    );

    if (index !== -1) {
      swiperRef.current.slideToLoop(index, 0);
    }
  }, [filteredCards]);

  const handleClick = (card: BoatToursProps["cards"][0]) => {
    setIsXperiencePopUpOpen(true);
    setPopUpData(card);
  };

  return (
    <Section className="experience relative">
      <div className="w-px bg-secondary xl:block hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full "/>
      <Container className="w-full relative">
        <SwiperCarousel
          key={selectedLocation || "all"}
          className="w-full"
          data={filteredCards}
          slidesPerView={1}
          spaceBetween={20}
          loop
          effect="fade"
          fadeEffect={{ crossFade: true }}
          modules={[Navigation, Pagination, EffectFade]}
          navigation={{
            nextEl: ".button-next",
            prevEl: ".button-prev",
          }}
          pagination={pagination}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          renderSlide={(card) => (
            <div
              id={makeId(card.title)}
              className="grid md:grid-cols-2 grid-cols-1 gap-8 md:gap-14"
            >
              <div className="flex flex-col gap-6">
                <h2 className="md:text-5xl/tight text-2xl font-anton tracking-wider uppercase">
                  {card.title}
                </h2>
                {card.src && (
                  <div className="relative w-full md:hidden aspect-[4/3.5]">
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>
                )}
                {card.description && <p>{card.description}</p>}

                {card?.descriptionlist?.map((item, index) => (
                  <p key={index}>{item}</p>
                ))}

                <div className="flex flex-wrap items-center gap-6 md:mt-12">
                  <LinkButton
                    href={`https://wa.me/917753042847?text=${encodeURIComponent(`I'd like to book the ${card.title} on [date]`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Enquire on WhatsApp"
                    variant="primary"
                    className="!w-[18.5rem] !h-12"
                  />
                  <button
                    type="button"
                    onClick={() => handleClick(card)}
                    className="text-secondary flex items-center gap-1 underline"
                  >
                    KNOW MORE
                    <ArrowUpRight />
                  </button>
                </div>
              </div>

              {card.src && (
                <div className="relative md:block hidden w-full aspect-[4/3.5]">
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          )}
        />

        <div className="absolute z-10 bottom-2 md:bottom-10 left-[40%] flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous experience"
            className="button-prev w-10 aspect-square rounded-full bg-white text-secondary hover:bg-secondary hover:text-white transition-colors duration-300 flex items-center justify-center"
          >
            <BtnPrevIcon />
          </button>

          <button
            type="button"
            aria-label="Next experience"
            className="button-next w-10 aspect-square rounded-full bg-white text-secondary hover:bg-secondary hover:text-white transition-colors duration-300 flex items-center justify-center"
          >
            <BtnNextIcon />
          </button>
        </div>
      </Container>
    </Section>
  );
};

export default BoatTours;
