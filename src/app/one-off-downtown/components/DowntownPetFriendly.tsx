import { DowntownPawIcon } from "@/utils/Icons";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({
  subsets: ["latin"],
  weight: "500",
});

interface DowntownPetFriendlyProps {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
}

const DowntownPetFriendly: React.FC<DowntownPetFriendlyProps> = ({
  eyebrow,
  title,
  image,
  imageAlt,
}) => {
  return (
    <section className="group relative w-full overflow-hidden bg-primary">
      <Image
        src={image}
        alt={imageAlt}
        width={1440}
        height={725}
        sizes="100vw"
        className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-start text-center px-6 pt-[40px]">
        {/* Top Block — exact 40px below top edge */}
        <div className="flex flex-col items-center gap-1.5 md:gap-2">
          <div
            className={`${inter.className} inline-flex items-center gap-2 text-sm sm:text-base md:text-[18px] font-medium uppercase tracking-[0.12em] text-background`}
          >
            <DowntownPawIcon />
            <span>{eyebrow}</span>
          </div>
          <h2 className="font-anton font-normal uppercase text-background text-[2rem] sm:text-5xl md:text-[64px] lg:text-[72px] leading-none tracking-wide">
            {title}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default DowntownPetFriendly;
