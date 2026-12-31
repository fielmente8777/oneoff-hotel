import { Container } from "@/components/sectionComponents";
import Image from "next/image";

interface CardSectionProps {
  cards: {
    image: string;
    title: string;
    description: string[];
    positionClass?: string;
  }[];
}

const CardSection: React.FC<CardSectionProps> = ({ cards }) => {
  return (
    <section
      data-scroll-reveal
      className="max_screen_width bg-background border-b border-secondary"
    >
      {/* Desktop: continuous rust band covering top 80% of both square images, cream below */}
      <div className="hidden lg:block">
        <div className="bg-secondary pt-4 pb-0">
          <Container>
            <div className="grid grid-cols-2 gap-8">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="relative z-10 w-full aspect-square -mb-[20%] overflow-hidden"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    className={`object-cover ${card.positionClass || "object-center"}`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              ))}
            </div>
          </Container>
        </div>

        <div className="bg-background pb-16">
          <Container>
            <div className="grid grid-cols-2 gap-8">
              {cards.map((card, index) => (
                <div key={index} className="flex flex-col gap-4">
                  {/* Exact 20% spacer matching the overlapping bottom 20% of the aspect-square image */}
                  <div className="w-full aspect-[5/1]" aria-hidden="true" />
                  <h2 className="text-2xl font-anton tracking-widest text-primary">
                    {card.title}
                  </h2>
                  <div className="space-y-3 max-w-xl w-full text-foreground">
                    {card.description.map((item, idx) => (
                      <p key={idx}>{item}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile / Tablet: stacked cards — top card sits on 80% rust / 20% cream, remaining cards on cream */}
      <div className="lg:hidden">
        {cards.map((card, index) => {
          const isFirst = index === 0;
          return (
            <div key={index} className={index === cards.length - 1 ? "pb-10" : "pb-8"}>
              <div className={isFirst ? "bg-secondary pt-2" : "bg-background pt-2"}>
                <Container>
                  <div className="relative z-10 w-full aspect-square -mb-[20%] overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      className={`object-cover ${card.positionClass || "object-center"}`}
                      fill
                      sizes="100vw"
                    />
                  </div>
                </Container>
              </div>
              <div className="bg-background">
                <Container>
                  <div className="flex flex-col gap-4">
                    <div className="w-full aspect-[5/1]" aria-hidden="true" />
                    <h2 className="text-2xl font-anton tracking-widest text-primary">
                      {card.title}
                    </h2>
                    <div className="space-y-3 max-w-xl w-full text-foreground">
                      {card.description.map((item, idx) => (
                        <p key={idx}>{item}</p>
                      ))}
                    </div>
                  </div>
                </Container>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CardSection;

export const Card: React.FC<CardSectionProps["cards"][0]> = ({
  image,
  title,
  description,
  positionClass = "object-center",
}) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-square overflow-hidden">
        <Image
          src={image}
          alt={title}
          className={`object-cover ${positionClass}`}
          fill
          sizes="(max-width: 400px) 100vw, 400px"
        />
      </div>
      <h2 className="text-2xl font-anton tracking-widest text-primary">{title}</h2>
      <div className="space-y-3 max-w-xl w-full text-foreground">
        {description.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
};
