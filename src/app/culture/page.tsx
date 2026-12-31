import type { Metadata } from "next";
import HomeAbout from "../(home)/components/HomeAbout";
import { aboutPageData } from "./aboutPageData";
import Gallery from "./components/Gallery";
import JoinsUsAt from "./components/JoinsUsAt";
import StayAt from "./components/StayAt";
import CardSection from "./components/CardSection";

export const metadata: Metadata = {
  title:
    "ONEOFF Hotels Culture | One-of-a-Kind Stays Inspired by Place & Purpose",
  description:
    "Discover the culture behind ONEOFF Hotels: design-led stays inspired by individuality, sustainability, and the Wabi-Sabi philosophy.",

  keywords: [
    "ONEOFF Hotels culture",
    "design hotel culture",
    "experiential hospitality india",
    "wabi sabi hotels",
    "sustainable design hotels",
  ],

  alternates: {
    canonical: "https://oneoffhotels.com/culture/",
  },

  openGraph: {
    type: "website",
    title:
      "ONEOFF Hotels Culture | One-of-a-Kind Stays Inspired by Place & Purpose",
    description:
      "Explore the philosophy and culture behind ONEOFF Hotels’ unique design-led hospitality.",
    url: "https://oneoffhotels.com/culture/",
    siteName: "ONEOFF Hotels",
    images: [
      {
        url: "https://oneoffhotels.com/about-us/curated-destinations.png",
        width: 1200,
        height: 630,
        alt: "ONEOFF Hotels Culture",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "ONEOFF Hotels Culture | One-of-a-Kind Stays Inspired by Place & Purpose",
    description:
      "Discover the culture, philosophy, and design principles behind ONEOFF Hotels.",
    images: ["https://oneoffhotels.com/about-us/curated-destinations.png"],
  },
};


export default function AboutUs() {
  return (
    <main>
      {/* <Banner {...aboutPageData.bannerData} /> */}
      <HomeAbout
        {...aboutPageData.aboutStayPage}
        wrapperClassName="max-w-4xl"
        asH1
        theme="secondary"
        showLogo={false}
      />
      <CardSection {...aboutPageData.destination} />
      <StayAt {...aboutPageData.stayAt} />
      <Gallery images={aboutPageData.images} />
      <JoinsUsAt {...aboutPageData.joinUsAt} />
    </main>
  );
}
