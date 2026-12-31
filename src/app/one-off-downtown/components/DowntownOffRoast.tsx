import { Container } from "@/components/sectionComponents";
import { OffRoastCoffeeIcon } from "@/utils/Icons";
import Image from "next/image";

interface DowntownOffRoastProps {
  eyebrow: string;
  title: string;
  description: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  primaryImage: string;
  primaryImageAlt: string;
}

const DowntownOffRoast: React.FC<DowntownOffRoastProps> = ({
  eyebrow,
  title,
  description,
  secondaryImage,
  secondaryImageAlt,
  primaryImage,
  primaryImageAlt,
}) => {
  return (
    <section className="relative bg-secondary text-background overflow-hidden">
      {/* Repeating teal & cream scalloped awning edge — exact 64px height matching Figma */}
      <div
        aria-hidden="true"
        className="w-full h-[64px] leading-none bg-secondary"
      >
        <svg
          className="w-full h-[64px] block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="off-roast-awning"
              width="96"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <rect width="96" height="64" fill="#9C533E" />
              <path
                d="M0 0 H48 V40 A24 24 0 0 1 0 40 Z"
                fill="#184B56"
              />
              <path
                d="M48 0 H96 V40 A24 24 0 0 1 48 40 Z"
                fill="#FBF6E3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="64" fill="url(#off-roast-awning)" />
        </svg>
      </div>

      <div className="py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy + Smaller Horizontal Photo aligned to bottom */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-lg uppercase text-white">
                  <OffRoastCoffeeIcon />
                  <span>{eyebrow}</span>
                </div>

                <h2 className="font-anton uppercase text-white text-[2rem] md:text-[4rem] leading-[1.05]">
                  {title}
                </h2>

                <p className="text-white md:text-lg leading-relaxed pt-1">
                  {description}
                </p>
              </div>

              <div className="group relative w-full aspect-[16/7.5] overflow-hidden">
                <Image
                  src={secondaryImage}
                  alt={secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-active:scale-[1.05]"
                />
              </div>
            </div>

            {/* Right Featured Large Photo aligned top-to-bottom with left block */}
            <div className="lg:col-span-7">
              <div className="group relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] aspect-[4/3.6] lg:aspect-auto overflow-hidden">
                <Image
                  src={primaryImage}
                  alt={primaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-active:scale-[1.05]"
                />
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default DowntownOffRoast;
