"use client";
import LinkButton from "@/components/buttons/LinkButton";
import { Section, SectionWithContainer } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import { BtnNextIcon, BtnPrevIcon } from "@/utils/Icons";
import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

interface RoomsProps {
  title: string;
  description: string[];
  links: {
    label: string;
    href: string;
  }[];
  amenities: string[];
  images: string[];
}
const Rooms: React.FC<RoomsProps> = ({
  title,
  description,
  links,
  amenities,
  images,
}) => {
  return (
    <Section
      className="relative after:absolute after:inset-0 after:bg-secondary after:-z-10"
      defaultPadding={false}
    >
      <div className="w-full grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        <div className="md:col-span-3">
          <div className="lg:hidden flex flex-col gap-2 p-4 text-white">
            <h2 className="text-3xl md:text-3xl uppercase font-anton">
              {title}
            </h2>
          </div>

          <div className="w-full relative">
            <SwiperCarousel
              data={images}
              autoplay={{
                delay: 3000,
              }}
              speed={800}
              slidesPerView={1}
              spaceBetween={0}
              loop={true}
              modules={[Navigation, Pagination, Autoplay]}
              navigation={{
                nextEl: ".button-next",
                prevEl: ".button-prev",
              }}
              swiperSlideClassName="relative w-full aspect-[4/2.62]"
              renderSlide={(image) => (
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  className="object-cover"
                />
              )}
            />
            <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform flex items-center justify-between w-[95%] gap-4">
              <button className="button-prev w-10 box-shadow aspect-square bg-white text-secondary hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300 rounded-full flex items-center justify-center">
                <BtnPrevIcon />
              </button>
              <button className="button-next w-10 box-shadow aspect-square bg-white text-secondary hover:bg-secondary hover:text-white active:bg-secondary active:text-white transition-colors duration-300 rounded-full flex items-center justify-center">
                <BtnNextIcon />
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 text-white md:p-0 p-4">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl md:text-3xl uppercase font-anton lg:block hidden">
              {title}
            </h2>
            {/* {amenities && (
              <button className="w-fit underline underline-offset-4">
                VIEW AMENITIES
              </button>
            )} */}
            <p className="md:text-lg tracking-wider">{description}</p>
            <Link
              href={links[0].href}
              className="group inline-flex items-start gap-3 w-fit tracking-wider"
            >
              <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
                <FiMapPin className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
              </span>
              <span className="pt-1.5 transition-opacity duration-300 group-hover:opacity-85 group-active:opacity-85">
                {links[0].label}
              </span>
            </Link>
            <Link
              href={links[1].href}
              className="group inline-flex items-center gap-3 w-fit tracking-wider"
            >
              <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
                <FiPhone className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
              </span>
              <span className="transition-opacity duration-300 group-hover:opacity-85 group-active:opacity-85">
                {links[1].label}
              </span>
            </Link>
            <LinkButton
              href={links[2].href}
              label={links[2].label}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              className="lg:!w-[10rem] !w-full max-lg:!h-12 md:mt-8"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Rooms;
