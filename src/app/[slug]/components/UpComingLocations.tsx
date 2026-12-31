import LinkButton from "@/components/buttons/LinkButton";
import { SectionWithContainer } from "@/components/sectionComponents";
import Image from "next/image";
import Link from "next/link";
import { IoLocationSharp } from "react-icons/io5";

interface UpComingLocationsProps {
  location: string;
  title: string;
  description?: string;
  link: {
    label: string;
    href: string;
  };
  booking?: {
    label: string;
    href: string;
  };
  images: string[];
}
const UpComingLocations: React.FC<UpComingLocationsProps> = ({
  location,
  title,
  description,
  link,
  images,
  booking,
}) => {
  return (
    <SectionWithContainer sectionClassName="upcoming-class">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="group relative max-w-[360px] aspect-[4/5] w-full overflow-hidden">
          <Image
            src={images[0]}
            alt={`${title}, ${location} preview 1`}
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
            fill
            sizes="(max-width: 400px) 100vw, 400px"
          />
        </div>
        <div className="max-w-lg mx-auto flex flex-col gap-4 items-center justify-center w-full">
          <p className="text-lg font-semibold flex items-center justify-center gap-1">
            <span className="text-secondary text-lg">
              <IoLocationSharp />
            </span>
            {location}
          </p>
          <h1 className="md:text-[4rem] text-[2rem] text-center text-primary font-anton">
            {title}
          </h1>
          {description && (
            <p className="text-center md:text-lg text-foreground">
              {description}
            </p>
          )}

          {booking && (
            <LinkButton
              href={booking.href}
              target={booking.href.startsWith("http") ? "_blank" : undefined}
              rel={booking.href.startsWith("http") ? "noopener noreferrer" : undefined}
              label={booking.label}
              variant="primary"
              className="mt-4"
            />
          )}
          <Link
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="font-anton mt-6 md:text-2xl text-lg"
          >
            {link.label}
          </Link>
        </div>
        <div className="group relative max-w-[360px] aspect-[4/5] w-full overflow-hidden">
          <Image
            src={images[1]}
            alt={`${title}, ${location} preview 2`}
            className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
            fill
            sizes="(max-width: 400px) 100vw, 400px"
          />
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default UpComingLocations;
