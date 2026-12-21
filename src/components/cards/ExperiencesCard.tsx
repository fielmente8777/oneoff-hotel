import { ExploreExperienceDataProps } from "@/@types/type";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";

// Dynamically import YoutubePlayer with lazy loading (no SSR to prevent hydration mismatch)
const YoutubePlayer = dynamic(() => import("../Video/YoutubePlayer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-200">
      <span>Loading video...</span>
    </div>
  ),
});

const getExcerpt = (text?: string) => {
  if (!text) return "";
  const trimmed = text.trim();
  const firstSentenceEnd = trimmed.search(/[.!?]\s/);
  if (firstSentenceEnd !== -1 && firstSentenceEnd <= 160) {
    return trimmed.slice(0, firstSentenceEnd + 1);
  }
  if (trimmed.length <= 130) return trimmed;
  const sliced = trimmed.slice(0, 130);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced) + "...";
};

const ExperiencesCard: React.FC<ExploreExperienceDataProps["cards"][0]> = ({
  title,
  description,
  src,
  videoSrc,
  thumbNail,
}) => {
  const href =
    "/xperiences/#" +
    title
      ?.toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  // const slug = title
  //   ?.toLowerCase()
  //   .replace(/\s+/g, "-")
  //   .replace(/[^a-z0-9-]/g, "");

  // const href = `/xperiences?location=${location}#${slug}`;

  return (
    <>
      <div className="w-full cursor-pointer relative aspect-[4/3.5] group overflow-hidden">
        <div className="w-full h-full inset-0 bg-black/10 z-10 absolute pointer-events-none" />
        {src && (
          <Link
            href={href || ""}
            className="block w-full h-full pointer-events-auto"
          >
            <Image
              src={src}
              alt={title || "image"}
              fill
              sizes="(min-width: 1024px) 31vw, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />

            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="transition-transform duration-300 group-hover:-translate-y-20">
                <h3 className="text-xl text-white max-xl:text-center uppercase font-anton">{title}</h3>
              </div>

              <p className="absolute left-4 right-4 bottom-4 text-white opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                {getExcerpt(description)}{" "}
                <span className="font-semibold">Read More</span>
              </p>
            </div>
          </Link>
        )}
      </div>
      <p className="text-center xl:hidden block px-4 pt-4">
        {getExcerpt(description)}{" "}
        <span className="text-secondary">Read More</span>
      </p>
    </>
  );
};

export default ExperiencesCard;
