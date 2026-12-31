"use client";
import { UpcomingHotelsProps } from "@/@types/type";
import ScrollReveal from "@/components/ScrollReveal";
import { UpcomingHotelsCard } from "@/components/cards";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { Autoplay } from "swiper/modules";

const UpcomingHotels: React.FC<UpcomingHotelsProps> = ({ cards }) => {
  return (
    <Section>
      <div className="max-w-[90rem] mx-auto max-xl:px-4 w-full">
        {cards.length === 1 ? (
          <ScrollReveal>
            <UpcomingHotelsCard {...cards[0]} />
          </ScrollReveal>
        ) : (
          <SwiperCarousel
            data={cards}
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            modules={[Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500 }}
            speed={2000}
            renderSlide={(card) => <UpcomingHotelsCard {...card} />}
          />
        )}
      </div>
    </Section>
  );
};

export default UpcomingHotels;
