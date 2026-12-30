import ScrollReveal from "@/components/ScrollReveal";
import { Metadata } from "next";
import { Suspense } from "react";
import GalleryBanner from "./components/GalleryBanner";
import GalleryCta from "./components/GalleryCta";
import GalleryGrid from "./components/GalleryGrid";
import { galleryPageData } from "./galleryPageData";

const canonicalUrl = "https://oneoffhotels.com/gallery/";
const ogImageUrl = `https://oneoffhotels.com${galleryPageData.metaData.ogImage}`;

export const metadata: Metadata = {
  title: galleryPageData.metaData.title,
  description: galleryPageData.metaData.description,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: galleryPageData.metaData.title,
    description: galleryPageData.metaData.description,
    url: canonicalUrl,
    siteName: "ONEOFF Hotels",
    type: "website",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: galleryPageData.metaData.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: galleryPageData.metaData.title,
    description: galleryPageData.metaData.description,
    images: [ogImageUrl],
  },
};

export default function GalleryPage() {
  return (
    <main>
      <GalleryBanner {...galleryPageData.banner} />
      <ScrollReveal>
        <Suspense fallback={null}>
          <GalleryGrid
            {...galleryPageData.intro}
            categories={galleryPageData.categories}
            photos={galleryPageData.photos}
            initialCount={galleryPageData.initialCount}
          />
        </Suspense>
      </ScrollReveal>
      <ScrollReveal>
        <GalleryCta {...galleryPageData.cta} />
      </ScrollReveal>
    </main>
  );
}
