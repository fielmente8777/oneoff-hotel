"use client";

import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponents";
import { useWebContext } from "@/contextApi/WebContext";
import { Inter } from "next/font/google";
import Image from "next/image";
import { useState } from "react";
import { GrNext, GrPrevious } from "react-icons/gr";
import { DowntownRoomItem } from "../downtownPageData";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

interface DowntownRoomsProps {
  eyebrow: string;
  title: string;
  description: string;
  items: DowntownRoomItem[];
}

const DowntownRooms: React.FC<DowntownRoomsProps> = ({
  eyebrow,
  title,
  description,
  items,
}) => {
  const { openGallery } = useWebContext();
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const activeRoom = items[activeRoomIndex] || items[0];
  const totalImages = activeRoom.images.length;

  const handleSelectRoom = (index: number) => {
    setActiveRoomIndex(index);
    setActiveImageIndex(0);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  return (
    <SectionWithContainer sectionClassName="bg-secondary text-white">
      <div>
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-6 lg:gap-12 items-end">
          <div className="space-y-2 shrink-0">
            <p className="text-lg uppercase text-white">
              {eyebrow}
            </p>
            <h2 className="font-anton uppercase text-white text-[2rem] md:text-[4rem] leading-[1.05] whitespace-nowrap">
              {title}
            </h2>
          </div>
          <div className="w-full lg:max-w-[44rem] lg:ml-auto">
            <p className="text-white md:text-lg leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {/* Category Tabs — flush left (The Nook) to flush right (The Master) */}
        <div className="mt-[39px] border-b border-white/25 overflow-x-auto hide-scroll">
          <ul
            className="flex items-center justify-between w-full min-w-max sm:min-w-0 gap-8 sm:gap-4"
            role="tablist"
            aria-label="Room categories"
          >
            {items.map((room, index) => {
              const isActive = index === activeRoomIndex;
              return (
                <li key={room.id} role="presentation" className="shrink-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectRoom(index)}
                    className={`relative pb-3.5 text-lg md:text-[22px] tracking-wide whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-white font-medium"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {room.tabLabel}
                    <span
                      className={`absolute bottom-0 inset-x-0 h-[2px] bg-white transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Active Room Content */}
        <div className="mt-8 md:mt-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="group relative w-full aspect-[4/3] overflow-hidden bg-primary/10">
              <button
                type="button"
                onClick={() =>
                  openGallery({
                    images: activeRoom.images,
                    index: activeImageIndex,
                  })
                }
                aria-label={`Open ${activeRoom.title} photo gallery`}
                className="relative block w-full h-full cursor-zoom-in overflow-hidden"
              >
                <div className="relative w-full h-full transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.05]">
                  <Image
                    key={`${activeRoom.id}-${activeImageIndex}`}
                    src={activeRoom.images[activeImageIndex]}
                    alt={`${activeRoom.title} room photo ${activeImageIndex + 1}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </button>

              {totalImages > 1 && (
                <div
                  className={`${inter.className} absolute bottom-4 right-4 z-10 w-[138px] h-[46px] flex items-center justify-between px-4 bg-background text-secondary shadow-sm`}
                >
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous room photo"
                    className="p-1.5 rounded-full text-secondary hover:bg-secondary hover:text-background transition-colors duration-300"
                  >
                    <GrPrevious className="text-[14px]" />
                  </button>
                  <span className="text-[16px] font-medium tracking-wider tabular-nums text-secondary">
                    {activeImageIndex + 1} / {totalImages}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next room photo"
                    className="p-1.5 rounded-full text-secondary hover:bg-secondary hover:text-background transition-colors duration-300"
                  >
                    <GrNext className="text-[14px]" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:pl-6">
            <h3 className="font-anton uppercase text-white text-[2rem] md:text-[3.5rem] leading-[1.05]">
              {activeRoom.title}
            </h3>

            <p className="text-white md:text-lg leading-relaxed max-w-md">
              {activeRoom.description}
            </p>

            <div className="flex items-center gap-4 text-[18px] text-white/95">
              <span>{activeRoom.guests}</span>
              <span className="h-4 w-px bg-white/45" aria-hidden="true" />
              <span>{activeRoom.bed}</span>
            </div>

            <div className="pt-3">
              <LinkButton
                href={activeRoom.ctaHref}
                label={activeRoom.ctaLabel}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                className="max-sm:!w-full max-sm:!h-12"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DowntownRooms;
