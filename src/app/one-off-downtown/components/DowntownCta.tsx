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
      <div className="group relative w-full overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          width={1440}
          height={600}
          sizes="100vw"
          className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
        />

        <div className="absolute inset-0 z-10 h-full w-full flex flex-col items-center justify-between px-4 sm:px-6 py-4 sm:py-8 md:py-12 lg:py-16">
          <h2 className="font-anton uppercase text-white text-[1.75rem] sm:text-[2.75rem] md:text-[4rem] lg:text-[5rem] leading-[0.96] tracking-[0.02em] text-center">
            {title}
          </h2>

          <LinkButton
            href={buttonHref}
            label={buttonLabel}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
            className="max-lg:h-10! sm:max-lg:h-12! max-sm:!w-[12rem]"
          />
        </div>
      </div>
    </Section>
  );
};

export default DowntownCta;
