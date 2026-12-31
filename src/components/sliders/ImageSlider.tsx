"use client";
import Image from "next/image";
import { Autoplay } from "swiper/modules";
import SwiperCarousel from "./SwiperCarousel";

const ImageSlider: React.FC<{
  images: string[];
  imagePositions?: Record<string, string>;
}> = ({ images, imagePositions }) => {
  return (
    <div className="w-full">
      <SwiperCarousel
        data={images}
        slidesPerView={1}
        spaceBetween={24}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
        }}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
        }}
        speed={1000}
        className="w-full"
        renderSlide={(src) => (
          <div className="w-full xl:aspect-[4/4.5] lg:aspect-[4/7] aspect-[4/4.5] relative">
            <Image
              src={src}
              alt="Image"
              className={`object-cover ${imagePositions?.[src] || "object-center"}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        )}
      />
    </div>
  );
};

export default ImageSlider;
