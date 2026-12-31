import { SectionWithContainer } from "@/components/sectionComponents";
import ImageSlider from "@/components/sliders/ImageSlider";
import Image from "next/image";

interface ContactBannerProps {
  title: string;
  subTitle: string;
  description: string;
  svgImg: string;
  images: string[];
}

const Banner: React.FC<ContactBannerProps> = ({
  title,
  subTitle,
  description,
  svgImg,
  images,
}) => {
  return (
    <SectionWithContainer sectionClassName="border-b border-secondary">
      <div className="w-full grid lg:grid-cols-3 grid-cols-1 gap-6">
        <div className="lg:col-span-2">
          <ImageSlider
            images={images}
            imagePositions={{
              "/downtown/35_11zon.webp": "object-bottom",
            }}
          />
        </div>
        <div className="lg:col-span-1 col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="relative w-[34px] h-[31px] md:w-[42px] md:h-[38.35px] shrink-0">
              <Image
                src="/downtown/stacked logo.png"
                alt=""
                aria-hidden="true"
                fill
                sizes="42px"
                className="object-contain object-left"
              />
            </span>
            <p className="text-secondary">{title}</p>
          </div>
          <h1 className="md:text-6xl text-3xl text-primary font-anton tracking-wider">
            {subTitle}
          </h1>
          <div className=" w-full relative aspect-[4/2.2] lg:block hidden">
            <Image
              src={svgImg}
              alt="ONEOFF Hotels contact illustration"
              className="object-cover"
              data-no-zoom
              fill
              sizes="(max-width: 400px) 100vw, 400px"
            />
          </div>
          <p className="lg:text-lg">{description}</p>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default Banner;
