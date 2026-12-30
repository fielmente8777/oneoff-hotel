"use client";

import { OurHotelsRouteIcon } from "@/utils/Icons";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useState } from "react";
import { FiMail, FiMinus, FiPhone, FiPlus } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export interface ContactHotelItem {
  city: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  directionsHref: string;
  hotelHref: string;
}

interface HotelAccordionProps {
  hotels: ContactHotelItem[];
}

const HotelAccordion: React.FC<HotelAccordionProps> = ({ hotels }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="our-hotels"
      className="w-full bg-secondary text-background pb-[71px] px-6 md:px-12 lg:px-[102px] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1236px] grid grid-cols-1 lg:grid-cols-[minmax(0,405px)_minmax(0,653px)] gap-12 lg:gap-12 lg:justify-between items-start">
        {/* Left column — 73px top spacing, 24px gap to 18px description */}
        <div className="pt-[56px] lg:pt-[73px]">
          <h2 className="font-anton uppercase text-background text-[2.5rem] md:text-[3.5rem] leading-none tracking-[0.02em]">
            OUR HOTELS
          </h2>
          <p
            className={`${inter.className} mt-[24px] text-background/90 text-[18px] leading-[1.5] max-w-none`}
          >
            <span className="lg:whitespace-nowrap">
              Need directions or a hand with your arrival?
            </span>{" "}
            <br className="hidden lg:block" />
            Call the front desk directly.
          </p>
          <div className="pt-8 hidden sm:block">
            <OurHotelsRouteIcon />
          </div>
        </div>

        {/* Right column — 75px top spacing to top hairline */}
        <div className="min-w-0 lg:pt-[75px]">
          <div className="border-y border-background/30 divide-y divide-background/30">
            {hotels.map((hotel, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={hotel.name}
                  className={`pt-[21px] ${isOpen ? "pb-[41px]" : "pb-[21px]"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex flex-col gap-[10px]">
                      <span
                        className={`${inter.className} block text-[14px] font-medium uppercase tracking-[0.18em] text-background/80 leading-none`}
                      >
                        {hotel.city}
                      </span>
                      <span className="font-anton uppercase text-background text-[26px] sm:text-[34px] leading-none tracking-[0.02em] block">
                        {hotel.name}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="shrink-0 w-8 h-8 flex items-center justify-center text-background transition-transform duration-300 group-hover:scale-110"
                    >
                      {isOpen ? (
                        <FiMinus className="w-5 h-5" />
                      ) : (
                        <FiPlus className="w-5 h-5" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`${inter.className} pt-[15px] text-background/90`}
                      >
                        <p className="text-[18px] leading-[1.45] max-w-2xl">
                          {hotel.address}
                        </p>

                        <div className="mt-[29px] grid grid-cols-1 sm:grid-cols-[auto_auto] justify-start gap-x-10 gap-y-3 text-[18px] font-medium">
                          <Link
                            href={`tel:${hotel.phone}`}
                            className="inline-flex items-center gap-2 text-background hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                          >
                            <FiPhone className="w-[18px] h-[18px] shrink-0" />
                            <span>{hotel.phone}</span>
                          </Link>

                          <Link
                            href={`mailto:${hotel.email}`}
                            className="inline-flex items-center gap-2 text-background hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                          >
                            <FiMail className="w-[18px] h-[18px] shrink-0" />
                            <span>{hotel.email}</span>
                          </Link>

                          <Link
                            href={hotel.directionsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-background hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                          >
                            <IoLocationOutline className="w-[18px] h-[18px] shrink-0" />
                            <span>Get directions</span>
                          </Link>

                          <Link
                            href={hotel.hotelHref}
                            className="text-background underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
                          >
                            View hotel
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HotelAccordion;
