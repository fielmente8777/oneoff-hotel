"use client";

import { ArrowUpRight } from "@/components/navbars/NavBar";
import { SectionWithContainer } from "@/components/sectionComponents";
import { SectionHeading } from "@/components/typography";
import { useWebContext } from "@/contextApi/WebContext";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  GalleryCategory,
  GalleryCategoryId,
  GalleryPhoto,
} from "../galleryPageData";

interface GalleryGridProps {
  eyebrow: string;
  title: string;
  description: string;
  categories: GalleryCategory[];
  photos: GalleryPhoto[];
  initialCount: number;
}

const GalleryGrid: React.FC<GalleryGridProps> = ({
  eyebrow,
  title,
  description,
  categories,
  photos,
  initialCount,
}) => {
  const { openGallery } = useWebContext();
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategoryId>("all");
  const [visibleCount, setVisibleCount] = useState(initialCount);

  useEffect(() => {
    const param = searchParams.get("category") as GalleryCategoryId | null;
    if (param && categories.some((c) => c.id === param)) {
      setActiveCategory(param);
      setVisibleCount(initialCount);
      document
        .getElementById("gallery-grid")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [searchParams, categories, initialCount]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory, photos]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const filteredUrls = useMemo(
    () => filteredPhotos.map((p) => p.src),
    [filteredPhotos]
  );
  const hasMore = visibleCount < filteredPhotos.length;
  const canToggle = filteredPhotos.length > initialCount;

  const handleSelectCategory = (id: GalleryCategoryId) => {
    setActiveCategory(id);
    setVisibleCount(initialCount);
  };

  const handleTogglePhotos = () => {
    if (hasMore) {
      setVisibleCount(filteredPhotos.length);
    } else {
      setVisibleCount(initialCount);
      document
        .getElementById("gallery-grid")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <SectionWithContainer
      sectionId="gallery-grid"
      sectionClassName="bg-background scroll-mt-20"
    >
      <div className="flex flex-col items-center gap-8 md:gap-10">
        {/* Clean Intro matching Homepage SectionHeading & HomeAbout */}
        <div className="w-full space-y-6 md:space-y-8">
          <SectionHeading
            title={eyebrow}
            subTitle={title}
            titleColor="secondary"
            textCenter
          />
          <p className="md:text-lg text-center max-w-4xl mx-auto">
            {description}
          </p>
        </div>

        {/* Property Filter Buttons matching site's xperiences button style */}
        <div className="w-full overflow-x-auto hide-scroll">
          <ul
            role="tablist"
            aria-label="Filter gallery by property"
            className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-2.5 md:gap-3 w-max md:w-full"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <li key={cat.id} role="presentation" className="shrink-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`border border-secondary text-nowrap px-4 py-2 text-xs md:text-sm uppercase tracking-wider active:scale-95 flex items-center justify-center transition-all duration-300 ease-in-out ${
                      isActive
                        ? "bg-secondary text-white"
                        : "bg-transparent text-secondary hover:bg-secondary hover:text-white"
                    }`}
                  >
                    {cat.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Pure 3-Column Photography Grid (No text overlays) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedPhotos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() =>
                openGallery({ images: filteredUrls, index })
              }
              aria-label={`View ${photo.alt}`}
              className="group relative w-full aspect-[4/3] overflow-hidden bg-primary/5 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
              />
            </button>
          ))}
        </div>

        {/* Load More / Show Less Toggle Button */}
        {canToggle && (
          <button
            type="button"
            onClick={handleTogglePhotos}
            aria-label={hasMore ? "Load More" : "Show Less"}
            data-label={hasMore ? "LOAD MORE" : "SHOW LESS"}
            className="book_now grid grid-cols-[2.5fr_.85fr] items-center justify-center mt-2 max-lg:!w-[90%] max-lg:!h-12"
          >
            <span className="text-primary span1"></span>
            <span className="span2">
              <ArrowUpRight />
            </span>
          </button>
        )}
      </div>
    </SectionWithContainer>
  );
};

export default GalleryGrid;
