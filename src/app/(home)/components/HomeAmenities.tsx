import {
  AnytimeBreakfastIcon,
  DesignLedStaysIcon,
  DiningIcon,
  EventsIcon,
  ExperiencesIcon,
  PetFriendlyHeartIcon,
} from "@/utils/Icons";
import React from "react";

const items = [
  {
    label: "Design Led\nStays",
    icon: <DesignLedStaysIcon />,
  },
  {
    label: "Anytime\nBreakfast",
    icon: <AnytimeBreakfastIcon />,
  },
  {
    label: "Experiences",
    icon: <ExperiencesIcon />,
  },
  {
    label: "Dining",
    icon: <DiningIcon />,
  },
  {
    label: "Events",
    icon: <EventsIcon />,
  },
  {
    label: "Pet\nFriendly",
    icon: <PetFriendlyHeartIcon />,
  },
];

const HomeAmenities: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto w-full pt-10 md:pt-14">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-6 items-start justify-items-center">
        {items.map((item) => (
          <div
            key={item.label}
            className="group flex flex-col items-center gap-3.5 text-primary hover:text-secondary active:text-secondary transition-colors duration-200 cursor-default"
          >
            <div className="flex items-center justify-center text-secondary">{item.icon}</div>
            <span className="text-xs md:text-[13px] font-medium tracking-[0.14em] uppercase text-center whitespace-pre-line leading-relaxed">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeAmenities;
