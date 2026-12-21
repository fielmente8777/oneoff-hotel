import Banner from "@/components/banners/Banner";
import JsonLd from "@/components/seo/JsonLd";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutLocation from "./components/AboutLocation";
import Amenties from "./components/Amenties";
import FaqSection from "./components/FaqSection";
import Gallery from "./components/Gallery";
import HowtoReach from "./components/HowtoReach";
import KnowMore from "./components/KnowMore";
import NewRooms from "./components/NewRooms";
import PetFriendly from "./components/PetFriendly";
import RareExperience from "./components/RareExperience";
import Rooms from "./components/Rooms";
import SlidingGallery from "./components/SlidingGallery";
import UpComingLocations from "./components/UpComingLocations";
import { locationPageData } from "./locationPagesData";

interface Params {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return locationPageData.map((data) => ({ slug: data.slug }));
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { slug } = await props.params;

  const pageData = locationPageData.find((item) => item.slug === slug);

  if (!pageData || !pageData.metaData) {
    return {
      title: "Page Not Found | ONEOFF Hotels",
      description: "The requested ONEOFF Hotels page could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const { title, description, ogImage } = pageData.metaData;
  const canonicalUrl = `https://oneoffhotels.com/${slug}/`;
  const imageUrl = ogImage
    ? `https://oneoffhotels.com${ogImage}`
    : "https://oneoffhotels.com/video/ONE-OFF-GK-MAIN-VIDEO.png";

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "ONEOFF Hotels",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function Page({ params }: Params) {
  const resolvedParams = await params;
  const pageData = locationPageData.find(
    (data) => data.slug === resolvedParams.slug
  );
  if (!pageData) {
    notFound();
  }
  return (
    <main>
      {pageData.hotelSchema && <JsonLd data={pageData.hotelSchema} />}
      {pageData.bannerData && <Banner {...pageData.bannerData} />}
      {pageData.aboutLocation && <AboutLocation {...pageData.aboutLocation} />}
      {pageData.rooms && <Rooms {...pageData.rooms} />}
      {pageData.newRooms && <NewRooms {...pageData.newRooms} />}
      {pageData.amenties && <Amenties amenties={pageData.amenties} />}
      {pageData.petFriendly && <PetFriendly {...pageData.petFriendly} />}
      {pageData.slidingGallery && (
        <SlidingGallery images={pageData.slidingGallery} />
      )}
      {pageData.experience && <RareExperience {...pageData.experience} />}
      {pageData.gallery && <Gallery {...pageData.gallery} />}
      {pageData.howtoReach && <HowtoReach {...pageData.howtoReach} />}
      {pageData.faqs && <FaqSection items={pageData.faqs} />}
      {pageData.knowMore && <KnowMore {...pageData.knowMore} />}

      {pageData.upComingData && (
        <UpComingLocations {...pageData.upComingData} />
      )}
    </main>
  );
}
