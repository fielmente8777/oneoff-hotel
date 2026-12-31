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
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";

// Defined once: a new object every render made Swiper rebuild its pagination.
const pagination = {
  el: ".experience-pagination",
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
        <div className="relative">
          <SwiperCarousel
            key={selectedLocation || "all"}
            className="w-full"
            data={filteredCards}
            slidesPerView={1}
            spaceBetween={20}
            loop
            effect="fade"
            fadeEffect={{ crossFade: true }}
            modules={[Navigation, Pagination, EffectFade, Autoplay]}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={800}
            navigation={{
              nextEl: ".button-next",
              prevEl: ".button-prev",
            }}
            pagination={pagination}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            renderSlide={(card) => (
              <div
                id={makeId(card.title)}
                className="grid md:grid-cols-2 grid-cols-1 gap-8 md:gap-14 items-stretch"
              >
                <div className="flex flex-col gap-6 md:pb-24 md:h-full">
                  <h2 className="md:text-5xl/tight text-2xl font-anton tracking-wider uppercase">
                    {card.title}
                  </h2>
                  {card.src && (
                    <div className="relative w-full md:hidden aspect-[4/3.5] overflow-hidden group">
                      <Image
                        src={card.src}
                        alt={card.title}
                        fill
                        sizes="100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
                      />
                    </div>
                  )}
                  {card.description && <p>{card.description}</p>}

                  {card?.descriptionlist?.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}

                  <div className="flex flex-wrap items-center gap-6 md:mt-auto md:pt-6">
                    <LinkButton
                      href={`https://wa.me/917753042847?text=${encodeURIComponent(`I'd like to book the ${card.title} on [date]`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      label="Enquire on WhatsApp"
                      variant="primary"
                      className="!w-[17rem] !h-12 !grid-cols-[1fr_3rem] book_now_compact"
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
                  <div className="relative md:block hidden w-full aspect-[4/3.5] md:self-end overflow-hidden group">
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
                    />
                  </div>
                )}
              </div>
            )}
          />

          <div className="flex items-center justify-between gap-4 md:absolute md:bottom-0 md:left-0 md:w-[calc(50%-1.75rem)] max-md:justify-end max-md:mt-6 z-10">
            <div className="experience-pagination swiper-pagination" />
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                aria-label="Previous experience"
                className="button-prev w-10 h-10 rounded-full bg-white text-secondary hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300 flex items-center justify-center"
              >
                <BtnPrevIcon />
              </button>

              <button
                type="button"
                aria-label="Next experience"
                className="button-next w-10 h-10 rounded-full bg-white text-secondary hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300 flex items-center justify-center"
              >
                <BtnNextIcon />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default BoatTours;
