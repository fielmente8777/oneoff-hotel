import Image from "next/image";
import Link from "next/link";
import { UpcomingHotelsProps } from "../../@types/type";
import { IoLocationSharp } from "react-icons/io5";
import ScrollReveal from "../ScrollReveal";
import { SwiperCarousel } from "../sliders";
import { Autoplay } from "swiper/modules";
const UpcomingHotelsCard: React.FC<UpcomingHotelsProps["cards"][0]> = ({
  title,
  subTitle,
  description,
  href,
  images,
}) => {
  return (
    <div className="grid w-full md:grid-cols-2 grid-cols-1 gap-4 md:gap-14 items-stretch">
      <div className="flex flex-col gap-8 md:gap-14">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-1">
            <span className="text-secondary text-lg">
              <IoLocationSharp />
            </span>
            <h2 className="text-lg text-primary">{title}</h2>
          </div>
          <h3 className="md:text-[4rem] text-[2rem] text-primary font-anton">
            {subTitle}
          </h3>
          <ScrollReveal delayMs={150} className="md:hidden">
            <SwiperCarousel
              data={images ?? []}
              slidesPerView={1}
              spaceBetween={20}
              modules={[Autoplay]}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              speed={1000}
              loop={true}
              swiperSlideClassName="relative w-full aspect-[4/3.5]"
              renderSlide={(image, index = 0) => (
                <Image
                  src={image}
                  alt={`${subTitle}, ${title} preview ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            />
          </ScrollReveal>
          <p className="md:text-lg">{description}</p>
          {href && (
            <Link
              href={href}
              className="w-fit text-sm uppercase tracking-widest text-secondary underline hover:text-primary transition-colors"
            >
              Explore {subTitle}
            </Link>
          )}
        </div>
        <ScrollReveal
          delayMs={150}
          className="relative w-full aspect-[4/2.62] mt-auto max-md:hidden overflow-hidden group"
        >
          <Image
            src={(images ?? [])[0] || ""}
            alt={`${subTitle}, ${title} exterior preview`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
          />
        </ScrollReveal>
      </div>
      <ScrollReveal
        delayMs={250}
        className="w-full relative md:aspect-[4/4.17] aspect-[4/4] md:self-end max-md:hidden overflow-hidden group"
      >
        <Image
          src={(images ?? [])[1] || ""}
          alt={`${subTitle}, ${title} interior preview`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
        />
      </ScrollReveal>
    </div>
  );
};

export default UpcomingHotelsCard;
