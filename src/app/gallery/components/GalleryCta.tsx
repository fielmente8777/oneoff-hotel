import LinkButton from "@/components/buttons/LinkButton";
import { Container, Section } from "@/components/sectionComponents";
import Image from "next/image";

interface GalleryCtaProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
  imageAlt: string;
}

const GalleryCta: React.FC<GalleryCtaProps> = ({
  title,
  subtitle,
  buttonLabel,
  buttonHref,
  image,
  imageAlt,
}) => {
  return (
    <Section defaultPadding={false}>
      <div className="relative w-full lg:aspect-[4/1.8] aspect-square">
        <Image
          src={image}
          alt={imageAlt}
          className="object-cover"
          fill
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/35"
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <Container>
            <div className="flex flex-col items-center gap-6 text-center">
              <h2 className="font-anton uppercase text-white text-5xl sm:text-6xl md:text-[5rem] leading-[0.96] tracking-[0.02em]">
                {title}
              </h2>
              <p className="text-lg text-white">{subtitle}</p>
              <LinkButton
                href={buttonHref}
                label={buttonLabel}
                variant="secondary"
                className="mt-16 max-lg:w-[90%]! max-lg:h-12!"
              />
            </div>
          </Container>
        </div>
      </div>
    </Section>
  );
};

export default GalleryCta;
