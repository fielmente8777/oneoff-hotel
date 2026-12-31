import { NewRoomsProps } from "@/@types/type";
import LinkButton from "@/components/buttons/LinkButton";
import {
    Container,
    Section
} from "@/components/sectionComponents";
import { SectionHeading } from "@/components/typography";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";
import FilteredRooms from "./room-setion-compnents/FilteredRooms";

const NewRooms: React.FC<NewRoomsProps> = ({
  title,
  subTitle,
  description,
  links,
  rooms,
}) => {
  return (
    <Section className="relative after:absolute after:inset-0 after:bg-secondary after:-z-10 md:space-y-10 space-y-8">
      <Container>
        <SectionHeading
          title={title}
          subTitle={subTitle}
          textCenter
          titleColor="white"
          subTitleColor="white"
        />
      </Container>
      <FilteredRooms rooms={rooms} />
      <Container className="flex flex-col items-center gap-4 text-center text-white">
        <p className="md:text-lg tracking-wider text-center">{description}</p>
        <Link
          href={links[0].href}
          className="group inline-flex items-center gap-3 w-fit tracking-wider text-left"
        >
          <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
            <FiMapPin className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
          </span>
          <span className="transition-opacity duration-300 group-hover:opacity-85 group-active:opacity-85">
            {links[0].label}
          </span>
        </Link>
        <Link
          href={links[1].href}
          className="group inline-flex items-center gap-3 w-fit tracking-wider"
        >
          <span className="w-10 h-10 rounded-full border border-white flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-white group-active:bg-white">
            <FiPhone className="w-4 h-4 text-white transition-colors duration-300 group-hover:text-secondary group-active:text-secondary" />
          </span>
          <span className="transition-opacity duration-300 group-hover:opacity-85 group-active:opacity-85">
            {links[1].label}
          </span>
        </Link>
        <LinkButton
          href={links[2].href}
          label={links[2].label}
          variant="secondary"
          target="_blank"
          rel="noopener noreferrer"
          className="lg:!w-[10rem] !w-full max-lg:!h-12 md:mt-8"
        />
      </Container>
    </Section>
  );
};

export default NewRooms;
