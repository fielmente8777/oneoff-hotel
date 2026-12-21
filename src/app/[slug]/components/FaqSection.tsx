import { SectionWithContainer } from "@/components/sectionComponents";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  items: FaqItem[];
}

const FaqSection: React.FC<FaqSectionProps> = ({
  title = "FREQUENTLY ASKED QUESTIONS",
  items,
}) => {
  return (
    <SectionWithContainer sectionClassName="bg-background text-primary border-t border-secondary/25">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        <h2 className="md:text-5xl text-3xl font-anton tracking-wider text-center uppercase text-primary">
          {title}
        </h2>
        <div className="divide-y divide-secondary/25 border-y border-secondary/25">
          {items.map((item, index) => (
            <details key={index} className="group py-5">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 md:text-xl text-lg font-medium text-primary hover:text-secondary transition-colors">
                <span>
                  {index + 1}. {item.question}
                </span>
                <span className="text-2xl leading-none text-secondary transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-foreground md:text-base leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default FaqSection;
