"use client";

import { SectionWithContainer } from "@/components/sectionComponents";
import { useWebContext } from "@/contextApi/WebContext";
import { useInView } from "@/hooks/useInView";
import { ZoomIcon } from "@/utils/Icons";
import Image from "next/image";

interface DowntownGalleryItem {
  src: string;
  alt: string;
  positionClass?: string;
}

interface DowntownGalleryProps {
  images: DowntownGalleryItem[];
}

interface BentoTileProps {
  image: DowntownGalleryItem;
  index: number;
  sizes: string;
  className: string;
  delayMs: number;
  isInView: boolean;
  onOpen: (imageIndex: number) => void;
}

const BentoTile: React.FC<BentoTileProps> = ({
  image,
  index,
  sizes,
  className,
  delayMs,
  isInView,
  onOpen,
}) => {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open gallery image ${index + 1}: ${image.alt}`}
      style={{ transitionDelay: isInView ? `${delayMs}ms` : "0ms" }}
      className={`group/tile relative overflow-hidden cursor-zoom-in bg-primary/5 transition-[opacity,transform] duration-700 ease-out ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={`object-cover ${image.positionClass || "object-center"} transition-transform duration-700 ease-out group-hover/tile:scale-[1.06]`}
      />

      {/* Repo's exact ZoomIcon (matching FilteredRooms.tsx) — no dark overlay */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 z-10 scale-75 md:scale-90 opacity-0 group-hover/tile:opacity-100 transition-opacity duration-300"
      >
        <ZoomIcon />
      </span>
    </button>
  );
};

const DowntownGallery: React.FC<DowntownGalleryProps> = ({ images }) => {
  const { openGallery } = useWebContext();
  const { ref, isInView } = useInView<HTMLDivElement>();

  const imageUrls = images.map((img) => img.src);

  const openAt = (index: number) => {
    openGallery({ images: imageUrls, index });
  };

  if (images.length < 7) return null;

  return (
    <SectionWithContainer sectionClassName="bg-background">
      <div ref={ref}>
        {/* Desktop Asymmetric 7-Photo Bento Layout — exact Figma match */}
        <div className="hidden lg:grid grid-cols-12 gap-3 h-[820px]">
          {/* Left 9 cols: top large + narrow tall, bottom 3 equal */}
          <div className="col-span-9 flex flex-col gap-3 h-full min-h-0">
            <div className="grid grid-cols-[2.15fr_0.85fr] gap-3 flex-[1.95] min-h-0">
              <BentoTile
                image={images[0]}
                index={0}
                sizes="55vw"
                className="h-full"
                delayMs={0}
                isInView={isInView}
                onOpen={openAt}
              />
              <BentoTile
                image={images[1]}
                index={1}
                sizes="22vw"
                className="h-full"
                delayMs={80}
                isInView={isInView}
                onOpen={openAt}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
              <BentoTile
                image={images[3]}
                index={3}
                sizes="25vw"
                className="h-full"
                delayMs={150}
                isInView={isInView}
                onOpen={openAt}
              />
              <BentoTile
                image={images[4]}
                index={4}
                sizes="25vw"
                className="h-full"
                delayMs={220}
                isInView={isInView}
                onOpen={openAt}
              />
              <BentoTile
                image={images[5]}
                index={5}
                sizes="25vw"
                className="h-full"
                delayMs={290}
                isInView={isInView}
                onOpen={openAt}
              />
            </div>
          </div>

          {/* Right 3 cols: small top photo (32) + tall portrait spanning to bottom (36) */}
          <div className="col-span-3 flex flex-col gap-3 h-full min-h-0">
            <BentoTile
              image={images[2]}
              index={2}
              sizes="25vw"
              className="flex-[0.95] min-h-0"
              delayMs={120}
              isInView={isInView}
              onOpen={openAt}
            />
            <BentoTile
              image={images[6]}
              index={6}
              sizes="25vw"
              className="flex-[2] min-h-0"
              delayMs={200}
              isInView={isInView}
              onOpen={openAt}
            />
          </div>
        </div>

        {/* Tablet / Mobile Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:hidden">
          {images.map((img, index) => (
            <BentoTile
              key={img.src + index}
              image={img}
              index={index}
              sizes={index === 0 ? "100vw" : "50vw"}
              className={
                index === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
              }
              delayMs={Math.min(index * 60, 300)}
              isInView={isInView}
              onOpen={openAt}
            />
          ))}
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DowntownGallery;
