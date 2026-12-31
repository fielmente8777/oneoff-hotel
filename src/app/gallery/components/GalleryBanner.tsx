import NavBar2 from "@/components/navbars/NavBar2";
import Image from "next/image";

interface GalleryBannerProps {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
}

const GalleryBanner: React.FC<GalleryBannerProps> = ({
  eyebrow,
  title,
  image,
  imageAlt,
}) => {
  return (
    <section className="group relative w-full lg:h-dvh md:aspect-[4/3] aspect-square lg:aspect-auto overflow-hidden bg-primary flex items-center justify-center">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/45"
      />

      <div className="absolute top-0 left-0 w-full z-50">
        <NavBar2 />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 gap-3 md:gap-4">
        <p className="text-sm md:text-lg tracking-[0.2em] uppercase text-white">
          {eyebrow}
        </p>
        <h1 className="font-anton uppercase text-white text-[2.5rem] md:text-[4rem] lg:text-[5.5rem] leading-none tracking-wider">
          {title}
        </h1>
      </div>
    </section>
  );
};

export default GalleryBanner;
