import JsonLd from "@/components/seo/JsonLd";
import { Metadata } from "next";
import DowntownAbout from "./components/DowntownAbout";
import DowntownAmenities from "./components/DowntownAmenities";
import DowntownBanner from "./components/DowntownBanner";
import DowntownCta from "./components/DowntownCta";
import DowntownFaq from "./components/DowntownFaq";
import DowntownGallery from "./components/DowntownGallery";
import DowntownNeighbourhood from "./components/DowntownNeighbourhood";
import DowntownOffRoast from "./components/DowntownOffRoast";
import DowntownPetFriendly from "./components/DowntownPetFriendly";
import DowntownRetail from "./components/DowntownRetail";
import DowntownRooms from "./components/DowntownRooms";
import { downtownPageData } from "./downtownPageData";

const canonicalUrl = "https://oneoffhotels.com/one-off-downtown/";
const ogImageUrl = `https://oneoffhotels.com${downtownPageData.metaData.ogImage}`;

export const metadata: Metadata = {
  title: downtownPageData.metaData.title,
  description: downtownPageData.metaData.description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: downtownPageData.metaData.title,
    description: downtownPageData.metaData.description,
    url: canonicalUrl,
    siteName: "ONEOFF Hotels",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: downtownPageData.metaData.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: downtownPageData.metaData.title,
    description: downtownPageData.metaData.description,
    images: [ogImageUrl],
  },
};

export default function OneOffDowntownPage() {
  return (
    <main>
      <JsonLd data={downtownPageData.hotelSchema} />
      <DowntownBanner {...downtownPageData.banner} />
      <DowntownAbout {...downtownPageData.about} />
      <DowntownRooms {...downtownPageData.roomsSection} />
      <DowntownAmenities {...downtownPageData.amenitiesSection} />
      <DowntownPetFriendly {...downtownPageData.petFriendly} />
      <DowntownOffRoast {...downtownPageData.offRoast} />
      <DowntownRetail cards={downtownPageData.retailCards} />
      <DowntownGallery images={downtownPageData.gallery.images} />
      <DowntownNeighbourhood {...downtownPageData.neighbourhood} />
      <DowntownFaq {...downtownPageData.faq} />
      <DowntownCta {...downtownPageData.cta} />
    </main>
  );
}
