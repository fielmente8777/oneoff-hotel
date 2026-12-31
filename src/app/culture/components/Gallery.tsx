"use client";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { LazyLoadedVideo } from "@/components/Video2";
import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";

interface GalleryProps {
  images: {
    src?: string;
    videoSrc?: string;
  }[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const hasImages = images.length < 4 ? [...images, ...images] : images;

  return (
    <Section defaultPadding={false} className="relative">
      <SwiperCarousel
        data={hasImages}
        className="w-full"
        slidesPerView={1}
        spaceBetween={0}
        loop={true}
        modules={[Navigation, Autoplay]}
        // pagination={{
        //   clickable: true,
        //   el: ".gallery-pagination",
        //   type: "fraction",
        // }}
        navigation={{
          nextEl: ".button-next",
          prevEl: ".button-prev",
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        speed={800}
        swiperSlideClassName="relative w-full aspect-[4/7]"
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        renderSlide={(image, index = 0) => (
          <div className="relative w-full h-full">
            {image.videoSrc && (
              <LazyLoadedVideo
                src={image.videoSrc}
                autoPlay
                loop
                muted
                controls={false}
              />
            )}
            {image.src && (
              <Image
                src={image.src}
                alt={`ONEOFF Hotels culture gallery image ${index + 1}`}
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        )}
      />
      <div className="flex justify-between items-center mt-4 gap-4 mx-auto absolute top-1/2 -translate-y-1/2 inset-x-4 z-10">
        {/* button prev */}
        <button
          type="button"
          aria-label="Previous gallery slide"
          className="button-prev w-14 h-14 flex items-center justify-center bg-white/70 text-secondary hover:bg-secondary hover:text-white transition-colors duration-300 rounded-2xl backdrop-blur-md"
        >
          <BtnPrivIcon />
        </button>
        {/* pagination */}
        {/* <div className="gallery-pagination !w-fit text-[1.375rem] font-medium">
          <span className="gallery-current"></span>
          <span className="gallery-total"></span>
        </div> */}
        {/* button next */}
        <button
          type="button"
          aria-label="Next gallery slide"
          className="button-next w-14 h-14 flex items-center justify-center bg-white/50 text-secondary hover:bg-secondary hover:text-white transition-colors duration-300 rounded-2xl backdrop-blur-md"
        >
          <BtnNextIcon />
        </button>
      </div>
    </Section>
  );
};

export default Gallery;

export const BtnPrivIcon = () => (
  <svg
    width={41}
    height={40}
    viewBox="0 0 41 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.2083 30.2083L17.0417 29.4166L8.16667 20.5416H35V19.3749H8.125L17 10.4999L16.2083 9.70825L5.95833 19.9583L16.2083 30.2083Z"
      fill="currentColor"
    />
  </svg>
);

export const BtnNextIcon = () => (
  <svg
    width={41}
    height={40}
    viewBox="0 0 41 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24.7917 30.2083L23.9583 29.4166L32.8333 20.5416H6V19.3749H32.875L24 10.4999L24.7917 9.70825L35.0417 19.9583L24.7917 30.2083Z"
      fill="currentColor"
    />
  </svg>
);
