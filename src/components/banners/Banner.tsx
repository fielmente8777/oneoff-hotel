"use client";
import { BannerProps } from "@/@types/type";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { FC, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IoGridOutline } from "react-icons/io5";
import { MdClose, MdPlayArrow } from "react-icons/md";
import { Autoplay } from "swiper/modules";
import NavBar2 from "../navbars/NavBar2";
import SwiperCarousel from "../sliders/SwiperCarousel";
import { LazyLoadedVideo } from "../Video2";
import LazyLoadedVideoNew from "../Video2/LazyLoadedVideoNew";
import { Container } from "../sectionComponents";
import BookingForm from "../BookingForm";

const inter = Inter({
  subsets: ["latin"],
  weight: "600",
});

const Banner: FC<BannerProps> = ({
  images,
  videoSrc,
  thumbNail,
  title,
  subTitle,
  description,
  showBookingForm = false,
  showWatchFilm = false,
  filmLabel = "WATCH FILM",
  galleryHref,
  galleryLabel = "VIEW GALLERY",
}) => {
  const hasImages = images && images.length > 0;
  const hasSingleImage = images && images.length === 1;
  const [filmOpen, setFilmOpen] = useState(false);

  useEffect(() => {
    if (!filmOpen) return;
    lockScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilmOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filmOpen]);

  return (
    <section className="banner max_screen_width_2 ">
      {/* ✅ Case 1: Both Video + Images */}
      {videoSrc && hasImages ? (
        <div className="w-full max-w-[90rem] mx-auto grid grid-cols-1 md:grid-cols-5 gap-6 lg:py-12">
          <div className="w-full lg:h-dvh relative aspect-[4/3] md:col-span-3">
            <LazyLoadedVideo
              poster={thumbNail || ""}
              src={videoSrc}
              loop
              autoPlay
              muted
              controls={false}
            />
          </div>
          {/* <div className="lg:hidden block">
            <Swiper
              className="w-full h-dvh"
              spaceBetween={0}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 2000 }}
              modules={[Autoplay]}
            >
              <SwiperSlide>
                <YoutubePlayer
                  poster={thumbNail || ""}
                  url={videoSrc}
                  youtubeUrl={videoSrc}
                  title={title || ""}
                />
              </SwiperSlide>
              <SwiperSlide className="w-full relative aspect-[4/3]">
                <Image
                  src={images[0]}
                  alt="image"
                  fill
                  className="object-cover"
                />
              </SwiperSlide>
            </Swiper>
          </div> */}
          <div className="md:col-span-2 flex flex-col gap-6 max-lg:px-4">
            <div className="">
              {title && <h1 className="text-lg">{title}</h1>}
              {subTitle && (
                <h2 className="text-lg md:text-[4rem] font-anton">
                  {subTitle}
                </h2>
              )}
              {description && <p className="md:text-lg mt-10">{description}</p>}
            </div>
            {/* {hasSingleImage ? ( */}
            <div className="w-full  relative aspect-[4/3]">
              <Image
                src={images[0]}
                alt="image"
                fill
                className="object-cover"
              />
            </div>
            {/* ) : (
              <SwiperCarousel
                data={images}
                slidesPerView={1}
                spaceBetween={0}
                loop
                modules={[Autoplay, Pagination]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 2500 }}
                className="w-full"
                renderSlide={(image) => (
                  <div className="w-full relative aspect-[4/3]">
                    <Image
                      src={image}
                      alt="image"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              />
            )} */}
          </div>
        </div>
      ) : /* ✅ Case 2: Only Video */
      videoSrc ? (
        <div className="w-full xl:h-dvh max-xl:aspect-4/3 max-lg:aspect-[4/2] max-md:aspect-[4/7] relative overflow-hidden">
          {showWatchFilm && thumbNail ? (
            <>
              <Image
                src={thumbNail}
                alt={title || "ONEOFF Hotels banner"}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30 pointer-events-none"
              />
            </>
          ) : (
            <LazyLoadedVideoNew
              src={videoSrc}
              poster={thumbNail || ""}
            />
          )}
          <div className="absolute top-0 left-0 w-full z-50">
            <NavBar2 />
          </div>
         {showBookingForm && <div className="absolute top-1/2 -translate-y-1/2 inset-x-0 z-20">
            <Container className="xl:max-w-5xl! mx-auto">
              <BookingForm />
            </Container>
          </div>}

          {(showWatchFilm || galleryHref) && (
            <div
              className={`${inter.className} absolute bottom-0 inset-x-0 z-20 flex items-center gap-3 ${
                showWatchFilm && galleryHref
                  ? "justify-between"
                  : showWatchFilm
                    ? "justify-start"
                    : "justify-end"
              } px-4 sm:px-6 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-[51px] text-background pointer-events-none`}
            >
              {showWatchFilm && (
                <button
                  type="button"
                  onClick={() => setFilmOpen(true)}
                  className="pointer-events-auto group inline-flex items-center gap-2 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 shrink-0 rounded-full border border-background flex items-center justify-center group-hover:bg-background group-hover:text-primary transition-colors">
                    <MdPlayArrow className="text-sm sm:text-base md:text-lg ml-0.5" />
                  </span>
                  <span>{filmLabel}</span>
                </button>
              )}

              {galleryHref && (
                <Link
                  href={galleryHref}
                  className="pointer-events-auto group inline-flex items-center gap-1.5 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white transition-colors"
                >
                  <IoGridOutline className="text-sm sm:text-base md:text-lg shrink-0" />
                  <span>{galleryLabel}</span>
                </Link>
              )}
            </div>
          )}

          {filmOpen &&
            typeof document !== "undefined" &&
            createPortal(
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${title || "ONEOFF Hotels"} film`}
                className="fixed inset-0 z-[9999] w-full h-[100dvh] bg-black/95 flex items-center justify-center p-4 md:p-8 overscroll-contain"
                onClick={() => setFilmOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setFilmOpen(false)}
                  aria-label="Close film"
                  className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/25 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <MdClose className="text-2xl" />
                </button>
                <div
                  className="relative w-full max-w-5xl aspect-video bg-black overflow-hidden shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <video
                    src={videoSrc}
                    poster={thumbNail || ""}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain bg-black"
                  />
                </div>
              </div>,
              document.body
            )}
        </div>
      ) : /* ✅ Case 3: Only Single Image */
      hasSingleImage ? (
        <div className="w-full relative aspect-[4/2]">
          <Image
            src={images[0]}
            alt={title || "ONEOFF Hotels banner"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute top-0 left-0 w-full z-10">
            <NavBar2 />
          </div>

          {galleryHref && (
            <div
              className={`${inter.className} absolute bottom-0 inset-x-0 z-20 flex items-center justify-end px-4 sm:px-6 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-[51px] text-background pointer-events-none`}
            >
              <Link
                href={galleryHref}
                className="pointer-events-auto group inline-flex items-center gap-1.5 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white transition-colors"
              >
                <IoGridOutline className="text-sm sm:text-base md:text-lg shrink-0" />
                <span>{galleryLabel}</span>
              </Link>
            </div>
          )}
        </div>
      ) : /* ✅ Case 4: Multiple Images (Carousel) */
      hasImages ? (
        <div className="relative w-full">
          <SwiperCarousel
            data={images}
            slidesPerView={1}
            spaceBetween={0}
            loop
            modules={[Autoplay]}
            autoplay={{ delay: 3000 }}
            speed={2500}
            className="w-full"
            renderSlide={(image, index = 0) => (
              <div className="w-full lg:aspect-auto lg:h-dvh relative md:aspect-[4/3] aspect-square">
                <Image
                  src={image}
                  alt={title ? `${title} gallery ${index + 1}` : `ONEOFF Hotels property view ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 z-10 bg-black/20" />
              </div>
            )}
          />

          <div className="absolute top-0 left-0 w-full z-10">
            <NavBar2 />
          </div>

          {galleryHref && (
            <div
              className={`${inter.className} absolute bottom-0 inset-x-0 z-20 flex items-center justify-end px-4 sm:px-6 md:px-10 lg:px-12 pb-6 sm:pb-8 md:pb-[51px] text-background pointer-events-none`}
            >
              <Link
                href={galleryHref}
                className="pointer-events-auto group inline-flex items-center gap-1.5 sm:gap-3 text-[11px] sm:text-[13px] md:text-[14px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap hover:text-white transition-colors"
              >
                <IoGridOutline className="text-sm sm:text-base md:text-lg shrink-0" />
                <span>{galleryLabel}</span>
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
};

export default Banner;
