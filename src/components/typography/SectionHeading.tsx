import Image from "next/image";
import Headings from "./Headings";

interface SectionHeadingDescProps {
  title?: string;
  subTitle?: string;
  textCenter?: boolean;
  mdTextCenter?: boolean;
  smTextCenter?: boolean;
  titleColor?: string;
  subTitleColor?: string;
  wrapperClassName?: string;
  titleClassName?: string;
  subTitleClassName?: string;
  line?: boolean;
  asH1?: boolean;
  showLogo?: boolean;
}

const SectionHeading: React.FC<SectionHeadingDescProps> = ({
  title,
  subTitle,
  textCenter = false,
  titleColor,
  subTitleColor,
  smTextCenter = false,
  mdTextCenter = false,
  wrapperClassName = "",
  titleClassName = "",
  subTitleClassName = "",
  line = false,
  asH1 = false,
  showLogo = true,
}) => {
  const isLightTitle =
    titleColor === "white" ||
    titleColor === "background" ||
    titleClassName.includes("text-white") ||
    titleClassName.includes("text-background");

  return (
    <div className={`flex flex-col w-full ${wrapperClassName}`}>
      {title && (
        <div
          className={`flex items-center gap-2 sm:gap-3 ${textCenter ? "justify-center mx-auto" : ""} ${mdTextCenter ? "md:justify-center" : ""} ${smTextCenter ? "max-md:justify-center" : ""}`}
        >
          {showLogo && (
            <span className="relative w-[30px] h-[27px] sm:w-[36px] sm:h-[33px] md:w-[42px] md:h-[38.35px] shrink-0">
              <Image
                src="/downtown/stacked logo.png"
                alt=""
                aria-hidden="true"
                fill
                sizes="42px"
                className={`object-contain object-left ${isLightTitle ? "brightness-0 invert" : ""}`}
              />
            </span>
          )}
          <Headings
            level={asH1 ? 1 : 2}
            className={`${titleClassName} ${mdTextCenter ? "md:text-center" : ""} ${textCenter ? "text-left sm:text-center" : ""} ${smTextCenter ? "max-md:text-left" : ""} ${titleColor ? `text-${titleColor}` : titleClassName.includes("text-") ? "" : "text-secondary"} text-[13px] sm:text-base md:text-lg tracking-[0.02em] sm:tracking-[0.07em] leading-snug`}
            heading={title}
          />
        </div>
      )}
      {subTitle && (
        <div className={line ? "flex items-center justify-center gap-5 w-full overflow-clip" : ""}>
          {line && (
            <span className="rotate-180 block">
              <Line />
            </span>
          )}
          <Headings
            level={3}
            className={`${subTitleClassName} ${mdTextCenter ? "md:text-center" : ""} ${line ? "w-full text-nowrap" : ""} ${textCenter ? "text-center" : ""} ${smTextCenter ? "max-md:text-center" : ""} ${subTitleColor ? `text-${subTitleColor}` : "text-primary"} font-anton text-[2rem] md:text-[4rem] text-primary`}
            heading={subTitle}
          />
          {line && (
            <span>
              <Line />
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SectionHeading;

export const Line = () => (
  <svg
    width={524}
    height={26}
    viewBox="0 0 524 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line
      x1={3}
      y1="13.23"
      x2={524}
      y2="13.23"
      stroke="#9C533E"
      strokeWidth="0.5"
    />
    <path
      d="M11.9282 0.47998C11.5072 10.291 0 13 0 13C0 13 11.5072 15.709 11.9282 25.52C12.3553 15.709 23.8624 13 23.8624 13C23.8624 13 12.3553 10.291 11.9282 0.47998Z"
      fill="#9C533E"
    />
  </svg>
);
