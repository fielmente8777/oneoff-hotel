import { FaqItem } from "@/app/[slug]/components/FaqSection";
import { SectionWithContainer } from "@/components/sectionComponents";
import { GoodToKnowBellIcon } from "@/utils/Icons";

interface DowntownFaqProps {
  title: string;
  items: FaqItem[];
}

const DowntownFaq: React.FC<DowntownFaqProps> = ({ title, items }) => {
  return (
    <SectionWithContainer
      defaultPadding={false}
      sectionClassName="bg-background text-primary pt-[94px] pb-[93px]"
    >
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col items-center text-center gap-6 lg:pt-1">
          <h2 className="font-anton uppercase text-primary text-[2rem] md:text-[4rem] leading-none whitespace-nowrap">
            {title}
          </h2>
          <GoodToKnowBellIcon />
        </div>

        <div className="lg:col-span-7 lg:pl-10 w-full">
          <div className="w-full divide-y divide-primary/20 border-y border-primary/20">
          {items.map((item, index) => (
            <details key={index} className="group py-[19px]">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base md:text-lg text-primary/90 hover:text-secondary transition-colors">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="text-2xl font-light leading-none text-secondary transition-transform duration-200 group-open:rotate-45 shrink-0"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-foreground text-sm md:text-base leading-relaxed max-w-2xl">
                {item.answer}
              </p>
            </details>
          ))}
          </div>
        </div>
      </div>
    </SectionWithContainer>
  );
};

export default DowntownFaq;
