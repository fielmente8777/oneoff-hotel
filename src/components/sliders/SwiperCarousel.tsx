"use client";

import { ReactNode } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperProps, SwiperSlide } from "swiper/react";

// @import swiperr css
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface SwiperCaroselProps<T> extends SwiperProps {
  data: T[];
  className?: string;
  swiperSlideClassName?: string;
  renderSlide: (item: T, index?: number) => ReactNode;
}

/**
 * Find `selector` in the closest ancestor of the slider that contains it.
 * Class selectors such as ".button-next" are reused by several sliders on the
 * same page; resolving them globally made one arrow drive every slider.
 */
const findScoped = (from: HTMLElement, selector: string) => {
  let node: HTMLElement | null = from.parentElement;
  while (node) {
    const match = node.querySelector<HTMLElement>(selector);
    if (match) return match;
    node = node.parentElement;
  }
  return null;
};

const scopeNavigation = (swiper: SwiperType) => {
  const nav = swiper.params.navigation;
  if (!nav || typeof nav !== "object") return;
  (["nextEl", "prevEl"] as const).forEach((key) => {
    const value = nav[key];
    if (typeof value === "string") {
      const el = findScoped(swiper.el, value);
      if (el) nav[key] = el;
    }
  });
};

const SwiperCarousel = <T,>({
  data,
  className,
  swiperSlideClassName,
  renderSlide,
  onBeforeInit,
  autoplay,
  ...props
}: SwiperCaroselProps<T>) => {
  const normalizedAutoplay =
    autoplay && typeof autoplay === "object"
      ? { disableOnInteraction: false, ...autoplay }
      : autoplay;

  return (
    <Swiper
      className={className}
      autoplay={normalizedAutoplay}
      {...props}
      onBeforeInit={(swiper) => {
        scopeNavigation(swiper);
        onBeforeInit?.(swiper);
      }}
    >
      {data?.map((item, index) => (
        <SwiperSlide className={swiperSlideClassName} key={index}>
          {renderSlide(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperCarousel;
