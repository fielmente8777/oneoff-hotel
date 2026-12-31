import ContactForm from "@/components/forms/ContactForm";
import { Container, Section } from "@/components/sectionComponents";
import Image from "next/image";

interface DevelopBannerProps {
  title: string;
  subTitle: string;
  description: string[];
  src: string;
  link: {
    label: string;
    href: string;
  };
}

const DevelopWithUsComponent = ({
  src,
  title,
  subTitle,
  description,
  link,
}: DevelopBannerProps) => {
  return (
    <Section>
      <Container >
        <div className="grid md:grid-cols-2 gap-4 items-start h-full">
          <div className="h-full">
            {/* <div className="space-y-2">
              <h2 className="text-lg text-center">{title}</h2>
              <h3 className="font-anton text-primary md:text-5xl text-center text-4xl tracking-wider">
                {subTitle}
              </h3>
            </div> */}

            <div className="relative w-full md:aspect-[4/4.2] flex items-center justify-center custom-shadow">
              <div className="relative w-fit max-w-full md:h-full">
                <div className="group relative z-10 overflow-hidden w-full h-auto md:w-auto md:h-full max-w-full">
                  <Image
                    src={src}
                    alt="Develop with ONEOFF Hotels"
                    width={2624}
                    height={3936}
                    className="w-full h-auto md:w-auto md:h-full max-w-full block object-contain transition-transform duration-700 ease-out group-hover:scale-[1.07] group-active:scale-[1.07]"
                  />
                </div>
                <div className="absolute -right-4 top-12 -bottom-4 left-6 bg-secondary z-0 hidden md:block" />
              </div>
            </div>
            {/* {description && (
              <p className="md:text-lg text-center">{description[0]}</p>
            )}
            {link && (
              <Link
                href={link.href}
                className="text-lg text-primary text-center w-fit mx-auto flex items-center"
              >
                {link.label}
              </Link>
            )} */}
          </div>

          <div className="md:p-16 py-6">
            <div className="space-y-6">
              <p>
                Join us for a one-on-one chat with the ONEOFF Hotels team to
                explore your ideas and opportunities.
              </p>

              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default DevelopWithUsComponent;
