"use client";
import { Section } from "@/components/sectionComponents";
import { SwiperCarousel } from "@/components/sliders";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiPhone } from "react-icons/fi";
import { Autoplay, Navigation } from "swiper/modules";

interface WhyDevelopWithUsProps {
  title: string;
  subTitle: string;
  description: string;

  link: {
    label: string;
    href: string;
  };

  cards: string[];
}

const WhyDevelopWithUs = ({
  title,
  subTitle,
  description,
  link,
  cards,
}: WhyDevelopWithUsProps) => {
  return (
    <Section defaultPadding={false}>
      <div className="grid lg:grid-cols-12 grid-cols-1">
        <div className="lg:col-span-5 col-span-1 bg-secondary text-white p-8  flex flex-col gap-8 items-start justify-center relative">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="relative w-[34px] h-[31px] md:w-[42px] md:h-[38.35px] shrink-0">
                <Image
                  src="/downtown/stacked logo.png"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="42px"
                  className="object-contain object-left brightness-0 invert"
                />
              </span>
              <h2 className="uppercase tracking-widest">{title}</h2>
            </div>
            <h3 className="md:text-5xl text-white text-2xl font-anton tracking-wider">
              {subTitle}
            </h3>
          </div>

          <p className="text-base/[1.8rem] tracking-wider">{description}</p>

          <Link
            href={link.href}
            className="group inline-flex items-center gap-3.5 text-lg tracking-wider"
          >
            <span className="w-11 h-11 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
              <FiPhone className="w-5 h-5 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
            </span>
            <span className="transition-opacity duration-300 group-hover:opacity-85 group-active:opacity-85">
              {link.label}
            </span>
          </Link>

          <div className="absolute bottom-1 right-2">
            <div className="relative w-40 aspect-[4/3.38]">
              <Image
                src={"/dwu/Asset.png"}
                alt="ONEOFF Hotels decorative graphic"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 col-span-1 develop-card">
          <SwiperCarousel
            autoplay={{
              delay: 5000,
            }}
            navigation
            loop
            modules={[Autoplay, Navigation]}
            data={cards}
            renderSlide={(src, index = 0) => (
              <div className="relative w-full aspect-[4/2.5]">
                <Image
                  src={src}
                  alt={`ONEOFF Hotels development showcase ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            )}
          />
        </div>
      </div>
    </Section>
  );
};

export default WhyDevelopWithUs;
