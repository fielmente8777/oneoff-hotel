import type { Metadata } from "next";
import { DevelopBanner } from "./components/DevelopBanner";
import DevelopWithUsComponent from "./components/DevelopWithUs";
import LifestyleSection from "./components/LifestyleSection";
import WhyDevelopWithUs from "./components/WhyDevelopWithUs";
import { DevelopWithUsPageData } from "./developWithUsData";

export const metadata: Metadata = {
  title:
    "Develop With ONEOFF Hotels | Design Hotel Development & Partnerships",
  description:
    "Partner with ONEOFF Hotels to create design-led hotels focused on individuality, culture, and operational excellence.",

  keywords: [
    "design hotel development india",
    "hotel brand partnerships",
    "hospitality development partners",
    "experiential hotel brand",
  ],

  alternates: {
    canonical: "https://oneoffhotels.com/develop-with-us/",
  },

  openGraph: {
    type: "website",
    title:
      "Develop With ONEOFF Hotels | Design Hotel Development & Partnerships",
    description:
      "Collaborate with ONEOFF Hotels to build culturally rooted design-led hotels.",
    url: "https://oneoffhotels.com/develop-with-us/",
    siteName: "ONEOFF Hotels",
    images: [
      {
        url: "https://oneoffhotels.com/develop/Group-89.webp",
        width: 1200,
        height: 630,
        alt: "Develop With ONEOFF Hotels",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Develop With ONEOFF Hotels | Design Hotel Development & Partnerships",
    description:
      "Partner with ONEOFF Hotels for design-led hospitality development.",
    images: ["https://oneoffhotels.com/develop/Group-89.webp"],
  },
};

export default function DevelopWithUs() {
  return (
    <main>
      {/* <Banner images={DevelopWithUsPageData?.bannerData2?.images} /> */}
      <DevelopBanner {...DevelopWithUsPageData.bannerData} />
      {/* <Section className="pt-0!">
        <SwiperCarousel
          autoplay={{
            delay: 5000,
          }}
          modules={[Autoplay]}
          slidesPerView={1}
          data={DevelopWithUsPageData.bannerData2?.images}
          renderSlide={(src) => (
            <div className="w-full aspect-[4/2.3] relative">
              <Image src={src} alt="Image" className="object-cover" fill />
            </div>
          )}
        />

        <div className="max-w-2xl mx-auto md:mt-12 mt-6">
          <p className="text-center text-xl">
            {DevelopWithUsPageData?.bannerData2?.description}
          </p>
        </div>
      </Section> */}

      <WhyDevelopWithUs {...DevelopWithUsPageData?.whyDevelopWithUs} />
      <LifestyleSection {...DevelopWithUsPageData.lifestyleData} />
      <DevelopWithUsComponent {...DevelopWithUsPageData.whyChooseUs} />
    </main>
  );
}
