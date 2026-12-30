import LinkButton from "@/components/buttons/LinkButton";
import { Section } from "@/components/sectionComponents";
import Image from "next/image";

interface DowntownCtaProps {
  title: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
}

const DowntownCta: React.FC<DowntownCtaProps> = ({
  title,
  buttonLabel,
  buttonHref,
  image,
  imageAlt,
}) => {
  return (
    <Section defaultPadding={false}>
      <div className="group relative w-full lg:aspect-[4/1.8] aspect-square overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="relative z-10 h-full w-full flex flex-col items-center justify-between px-6 py-12 md:py-16">
          <h2 className="font-anton uppercase text-white text-[2.5rem] md:text-[4rem] lg:text-[5rem] leading-[0.96] tracking-[0.02em] text-center">
            {title}
          </h2>

          <LinkButton
            href={buttonHref}
            label={buttonLabel}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            className="max-lg:w-[90%]! max-lg:h-12!"
          />
        </div>
      </div>
    </Section>
  );
};

export default DowntownCta;
