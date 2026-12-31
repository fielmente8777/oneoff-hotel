import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export interface DowntownRetailCard {
  title: string;
  description: string;
  image: string;
  eyebrow?: string;
  highlight?: string;
}

interface DowntownRetailProps {
  cards: DowntownRetailCard[];
}

const DowntownRetail: React.FC<DowntownRetailProps> = ({ cards }) => {
  return (
    <section className="w-full bg-background border-y border-secondary/30 py-16 md:py-24 px-6 md:px-12 overflow-hidden">
      <div className="mx-auto max-w-[1360px]">
        {/* Editorial Meta Strip */}
        <div
          className={`${inter.className} flex items-center justify-between gap-4 pb-5 mb-12 md:mb-16 border-b border-secondary/25 text-[11px] md:text-xs font-medium uppercase tracking-[0.22em] text-secondary`}
        >
          <span>Shop the Hotel</span>
          <span className="hidden sm:inline text-primary/40">•</span>
          <span>
            {String(cards.length).padStart(2, "0")} Curated Spaces
          </span>
        </div>

        {/* Staggered Alternating Editorial Spreads */}
        <div className="flex flex-col">
          {cards.map((card, index) => {
            const isReversed = index % 2 === 1;
            const numeral = String(index + 1).padStart(2, "0");

            return (
              <div key={card.title}>
                <article
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  {/* Photograph with Offset Architectural Backing */}
                  <div
                    className={`lg:col-span-7 relative ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Offset decorative backing layer — alternates style per spread */}
                    <div
                      aria-hidden="true"
                      className={`hidden sm:block absolute bg-secondary transition-transform duration-700 ease-out ${
                        isReversed
                          ? "-bottom-4 -right-4 top-6 left-6 group-hover:translate-x-1 group-hover:translate-y-1"
                          : "-bottom-4 -left-4 top-6 right-6 group-hover:-translate-x-1 group-hover:translate-y-1"
                      }`}
                    />

                    {/* Uncropped 3:2 photo (zero overlay) — zoom only on image hover */}
                    <div className="group/img relative z-10 w-full aspect-[3/2] overflow-hidden bg-primary/5">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 ease-out will-change-transform group-hover/img:scale-[1.05] group-active/img:scale-[1.05]"
                      />
                    </div>
                  </div>

                  {/* Editorial Copy Column */}
                  <div
                    className={`lg:col-span-5 flex flex-col ${
                      isReversed
                        ? "lg:order-1 lg:pr-6"
                        : "lg:order-2 lg:pl-6"
                    }`}
                  >
                    {/* Oversized Outlined Index Numeral */}
                    <div className="flex items-end gap-4 mb-3 md:mb-4">
                      <span
                        className="font-anton text-[4.5rem] sm:text-[5.5rem] lg:text-[7rem] leading-[0.82] select-none transition-colors duration-500 text-transparent group-hover:text-secondary/15"
                        style={{
                          WebkitTextStroke: "1.5px #9C533E",
                        }}
                        aria-hidden="true"
                      >
                        {numeral}
                      </span>

                      {card.eyebrow && (
                        <span
                          className={`${inter.className} pb-2 text-xs font-medium uppercase tracking-[0.18em] text-secondary`}
                        >
                          {card.eyebrow}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="font-anton uppercase text-primary text-[2.25rem] sm:text-[2.75rem] lg:text-[3.5rem] leading-[1.02] tracking-[0.02em]">
                      {card.title}
                    </h2>

                    {/* Expanding Accent Hairline */}
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-14 bg-secondary my-5 md:my-6 transition-all duration-500 ease-out group-hover:w-28 group-active:w-28"
                    />

                    {/* Description */}
                    <p className="text-primary md:text-lg leading-[1.7] max-w-md">
                      {card.description}
                    </p>

                    {/* Grounded Bottom Metadata Line */}
                    {card.highlight && (
                      <div
                        className={`${inter.className} mt-7 pt-4 border-t border-secondary/20 flex items-center gap-3 text-[11px] md:text-xs font-semibold uppercase tracking-[0.18em] text-primary/80`}
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 rotate-45 bg-secondary shrink-0"
                        />
                        <span>{card.highlight}</span>
                      </div>
                    )}
                  </div>
                </article>

                {/* Diamond Hairline Divider Between Spreads */}
                {index < cards.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="my-16 md:my-24 flex items-center gap-5"
                  >
                    <div className="h-px flex-1 bg-secondary/25" />
                    <div className="w-2.5 h-2.5 rotate-45 border border-secondary bg-background" />
                    <div className="h-px flex-1 bg-secondary/25" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DowntownRetail;
