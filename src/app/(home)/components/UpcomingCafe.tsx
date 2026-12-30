"use client";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { SectionHeading } from "@/components/typography";
import Image from "next/image";
import React from "react";
import { Autoplay } from "swiper/modules";

interface UpcomingCafeProps {
  title: string;
  subTitle: string;
  cards: {
    layout?: "center-tall" | "sides-tall";
    cafe: {
      src: string;
    }[];
  }[];
}

const UpcomingCafe = ({ title, subTitle, cards }: UpcomingCafeProps) => {
  // Deduplicate so mobile swipe shows each unique photo once
  const phoneViewCardsData = Array.from(
    new Map(
      cards.flatMap((item) => item.cafe).map((photo) => [photo.src, photo])
    ).values()
  );
  return (
    <Section className="pb-0!">
      <div>
        <div className="flex flex-col md:gap-14 gap-8">
          <SectionHeading title={title} subTitle={subTitle} textCenter />

          {/* GridView */}
          <div className="md:block hidden">
            <SwiperCarousel
              data={cards}
              autoplay={{
                delay: 3000,
              }}
              slidesPerView={1}
              loop={true}
              speed={2000}
              modules={[Autoplay]}
              renderSlide={(item) => <GridView {...item} />}
            />
          </div>
        </div>

        <div className="mt-6 md:hidden block">
          <SwiperCarousel
            data={phoneViewCardsData}
            loop={true}
            autoplay={{
              delay: 3000,
            }}
            modules={[Autoplay]}
            renderSlide={(item) => (
              <div className="relative w-full aspect-square">
                <Image
                  src={item.src}
                  alt="ONEOFF upcoming café interior preview"
                  fill
                  sizes="100vw"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          />
        </div>
      </div>
    </Section>
  );
};

export default UpcomingCafe;

export const GridView = ({
  cafe,
  layout = "center-tall",
}: {
  cafe: { src: string }[];
  layout?: "center-tall" | "sides-tall";
}) => {
  const gridPattern =
    layout === "sides-tall"
      ? ["row-span-4", "row-span-2", "row-span-4", "row-span-2"]
      : [
          "row-span-2",
          "row-span-4",
          "row-span-2",
          "row-span-2",
          "row-span-2",
        ];

  return (
    <div className="grid grid-cols-3 grid-flow-row auto-rows-[11rem] gap-px">
      {cafe.map((item, index) => (
        <div
          key={item.src + index}
          className={`relative w-full h-full overflow-hidden ${gridPattern[index] || "row-span-2"}`}
        >
          <Image
            src={item.src}
            alt={`OFF-ROAST Cafe gallery image ${index + 1}`}
            fill
            sizes="34vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
};
