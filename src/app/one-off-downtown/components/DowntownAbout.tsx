import { SectionWithContainer } from "@/components/sectionComponents";
import Image from "next/image";

interface DowntownAboutProps {
  eyebrow: string;
  title: string;
  description: string[];
  image: string;
  imageAlt: string;
}

const DowntownAbout: React.FC<DowntownAboutProps> = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}) => {
  return (
    <SectionWithContainer
      sectionId="the-hotel"
      sectionClassName="bg-background"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,34rem)_1fr] gap-10 lg:gap-14 items-stretch">
        <div className="space-y-5 md:space-y-6">
          <div className="flex items-center gap-3">
            <span className="relative w-[42px] h-[38.35px] shrink-0">
              <Image
                src="/downtown/stacked logo.png"
                alt="ONEOFF"
                fill
                sizes="42px"
                className="object-contain object-left"
              />
            </span>
            <span className="text-lg uppercase text-secondary">
              {eyebrow}
            </span>
          </div>

          <h2 className="font-anton uppercase text-primary text-[2rem] md:text-[4rem] leading-[1.05]">
            {title}
          </h2>

          <div className="lg:hidden w-full">
            <div className="group relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-active:scale-[1.05]"
              />
            </div>
          </div>

          <div className="space-y-4 text-primary md:text-lg leading-relaxed w-full">
            {description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="hidden lg:block w-full h-full">
          <div className="group relative w-full h-full min-h-[420px] overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-active:scale-[1.05]"
            />
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DowntownAbout;
