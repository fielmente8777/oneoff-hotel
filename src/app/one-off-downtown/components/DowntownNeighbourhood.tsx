import LinkButton from "@/components/buttons/LinkButton";
import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

interface DowntownNeighbourhoodProps {
  eyebrow: string;
  title: string;
  description: string;
  name: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  directionsLabel: string;
  directionsHref: string;
  image: string;
  imageAlt: string;
}

const DowntownNeighbourhood: React.FC<DowntownNeighbourhoodProps> = ({
  eyebrow,
  title,
  description,
  name,
  addressLine1,
  addressLine2,
  phone,
  directionsLabel,
  directionsHref,
  image,
  imageAlt,
}) => {
  return (
    <section className="w-full grid lg:grid-cols-2">
      <div className="group relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[540px] overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-active:scale-[1.05]"
        />
      </div>

      <div className="bg-secondary text-white px-6 py-12 sm:px-10 md:px-14 lg:px-16 xl:px-20 flex flex-col justify-center space-y-6">
        <div className="flex items-center gap-3">
          <span className="relative w-[42px] h-[38.35px] shrink-0">
            <Image
              src="/downtown/stacked logo.png"
              alt="ONEOFF"
              fill
              sizes="42px"
              className="object-contain object-left brightness-0 invert"
            />
          </span>
          <span className="text-lg uppercase text-white">
            {eyebrow}
          </span>
        </div>

        <h2 className="font-anton uppercase text-white text-[2rem] md:text-[4rem] leading-[1.05]">
          {title}
        </h2>

        <p className="text-white md:text-lg leading-relaxed max-w-lg">
          {description}
        </p>

        <div className="space-y-4 text-[18px] text-white/95 pt-1">
          <Link
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3.5 w-fit"
          >
            <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
              <FiMapPin className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
            </span>
            <div className="leading-relaxed">
              <p className="font-medium">{name}</p>
              <p className="text-white/90">{addressLine1}</p>
              <p className="text-white/90">{addressLine2}</p>
            </div>
          </Link>

          <Link
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="group flex items-center gap-3.5 w-fit"
          >
            <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
              <FiPhone className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
            </span>
            <span className="text-white/90 group-hover:text-white group-active:text-white underline-offset-4 group-hover:underline group-active:underline transition-colors">
              {phone}
            </span>
          </Link>
        </div>

        <div className="pt-2">
          <LinkButton
            href={directionsHref}
            label={directionsLabel}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            className="!w-[15rem] !h-12 max-sm:!w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default DowntownNeighbourhood;
