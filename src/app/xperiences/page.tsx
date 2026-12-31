import type { Metadata } from "next";
import BoatTours from "./components/BoatTours";
import Explore from "./components/Explore";
import { ExperiencePageData } from "./experiencePageData";
import Banner from "./components/Banner";

export const metadata: Metadata = {
  title:
    "Varanasi Experiences | Boat Tours, Spiritual Yatras & City Tours | ONEOFF Hotels",
  description:
    "Explore Varanasi with curated experiences by ONEOFF Hotels including boat tours, walking tours, spiritual yatras, and city explorations.",

  keywords: [
    "varanasi experiences",
    "boat tours varanasi",
    "spiritual yatra varanasi",
    "walking tours varanasi",
    "cultural experiences kashi",
  ],

  alternates: {
    canonical: "https://oneoffhotels.com/xperiences/",
  },

  openGraph: {
    type: "website",
    title:
      "Varanasi Experiences | Boat Tours, Spiritual Yatras & City Tours | ONEOFF Hotels",
    description:
      "Curated cultural and spiritual experiences in Varanasi by ONEOFF Hotels.",
    url: "https://oneoffhotels.com/xperiences/",
    siteName: "ONEOFF Hotels",
    images: [
      {
        url: "https://oneoffhotels.com/boat-tours.png",
        width: 1200,
        height: 630,
        alt: "ONEOFF Hotels XPERIENCES",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Varanasi Experiences | Boat Tours, Spiritual Yatras & City Tours | ONEOFF Hotels",
    description:
      "Discover immersive cultural and spiritual experiences in Varanasi.",
    images: ["https://oneoffhotels.com/boat-tours.png"],
  },
};


const page = () => {
  return (
    <main>
      <Banner {...ExperiencePageData.bannerData} />
      <Explore card={ExperiencePageData.experience} />
      <BoatTours cards={ExperiencePageData.tourData} />
    </main>
  );
};

export default page;
