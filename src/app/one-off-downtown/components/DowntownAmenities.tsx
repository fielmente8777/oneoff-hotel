import { Inter } from "next/font/google";
import Image from "next/image";
import { DowntownAmenityItem } from "../downtownPageData";

const inter = Inter({
  subsets: ["latin"],
  weight: "500",
});

interface DowntownAmenitiesProps {
  titleLines: string[];
  items: DowntownAmenityItem[];
}

const DowntownAmenities: React.FC<DowntownAmenitiesProps> = ({
  titleLines,
  items,
}) => {
  return (
    <section className="w-full bg-background pt-[64px] pb-[72px] md:pt-[88px] md:pb-[96px] px-6 md:px-[48px]">
      <div className="mx-auto max-w-[1440px] flex flex-col items-center gap-12 md:gap-[72px]">
        <h2 className="font-anton font-normal uppercase text-primary text-[2.5rem] sm:text-[3.25rem] md:text-[64px] leading-[1.125] md:leading-[72px] tracking-[2px] md:tracking-[3.36px] text-center w-full">
          {titleLines.map((line, index) => (
            <span key={index} className="block">
              {line}
            </span>
          ))}
        </h2>

        <ul className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-[24px] gap-y-10 md:gap-y-[44px]">
          {items.map((item) => (
            <li
              key={item.label}
              className="group flex flex-col items-center gap-[14px] text-center text-primary hover:text-secondary active:text-secondary transition-colors duration-200 cursor-default"
            >
              <Image
                src={item.iconSrc}
                alt=""
                width={40}
                height={40}
                unoptimized
                className="block shrink-0"
                aria-hidden="true"
              />
              <span
                className={`${inter.className} font-medium text-[13px] md:text-[15px] leading-[20.25px] tracking-[0.75px] uppercase`}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default DowntownAmenities;
