import ScrollReveal from "@/components/ScrollReveal";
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
      <ScrollReveal>
        <DowntownAbout {...downtownPageData.about} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownRooms {...downtownPageData.roomsSection} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownAmenities {...downtownPageData.amenitiesSection} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownPetFriendly {...downtownPageData.petFriendly} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownOffRoast {...downtownPageData.offRoast} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownRetail cards={downtownPageData.retailCards} />
      </ScrollReveal>
      <DowntownGallery images={downtownPageData.gallery.images} />
      <ScrollReveal>
        <DowntownNeighbourhood {...downtownPageData.neighbourhood} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownFaq {...downtownPageData.faq} />
      </ScrollReveal>
      <ScrollReveal>
        <DowntownCta {...downtownPageData.cta} />
      </ScrollReveal>
    </main>
  );
}
