import { SectionWithContainer } from "@/components/sectionComponents";
import Image from "next/image";

interface KnowMoreProps {
  cards: {
    title: string;
    description: string;
    image: string;
  }[];
  zoomOnHover?: boolean;
}

const KnowMore: React.FC<KnowMoreProps> = ({ cards, zoomOnHover = false }) => {
  return (
    <SectionWithContainer sectionClassName="relative border-y border-secondary">
      <div className="absolute max-lg:hidden left-1/2 -translate-x-1/2 h-full w-px bg-secondary top-0" />
      <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-16  gap-8">
        {cards.map((card, index) => (
          <Card key={index} {...card} zoomOnHover={zoomOnHover} />
        ))}
      </div>
    </SectionWithContainer>
  );
};

export default KnowMore;

export const Card: React.FC<
  KnowMoreProps["cards"][0] & { zoomOnHover?: boolean }
> = ({ image, title, description, zoomOnHover = false }) => {
  return (
    <div className="flex flex-col gap-4">
      <div
        className={`relative w-full aspect-[4/3] ${zoomOnHover ? "group overflow-hidden" : ""}`}
      >
        <Image
          src={image}
          alt="image"
          className={`object-cover ${zoomOnHover ? "transition-transform duration-700 ease-out group-hover:scale-[1.05]" : ""}`}
          fill
          sizes="(max-width: 400px) 100vw, 400px"
        />
      </div>
      <h2 className="text-2xl font-anton tracking-widest">{title}</h2>
      <p>{description}</p>
    </div>
  );
};
