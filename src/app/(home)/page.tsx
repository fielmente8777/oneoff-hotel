import Banner from "@/components/banners/Banner";
import JsonLd from "@/components/seo/JsonLd";
import { contacts } from "@/utils/constant";
import Experiences from "./components/Experiences";
import FeaturesIn from "./components/FeaturesIn";
import HomeAbout from "./components/HomeAbout";
import HomeAmenities from "./components/HomeAmenities";
import LocationsCards from "./components/LocationsCards";
import UpcomingCafe from "./components/UpcomingCafe";
import UpcomingHotels from "./components/UpcomingHotels";
import { homePageData } from "./homePageData";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ONEOFF Hotels",
  url: "https://oneoffhotels.com/",
  logo: "https://oneoffhotels.com/logo1.png",
  email: contacts.emails[1],
  telephone: contacts.contactCta.reservations,
  sameAs: [
    contacts.socialMediaUrls.instagram,
    contacts.socialMediaUrls.linkedin,
    contacts.socialMediaUrls.facebook,
    contacts.socialMediaUrls.pinterest,
  ],
};

export default function Home() {
  return (
    <main>
      <JsonLd data={organizationSchema} />
      <Banner {...homePageData.bannerData} showBookingForm />
      <HomeAbout
        {...homePageData.aboutHomePage}
        wrapperClassName="max-w-[45rem]"
        asH1
        showLogo={false}
      >
        <HomeAmenities />
      </HomeAbout>
      <LocationsCards locations={homePageData.locations} />
      <Experiences {...homePageData.exploreExperienceData} />
      <UpcomingHotels cards={homePageData.upcomingHotels} />
      <UpcomingCafe {...homePageData?.upcomingCafe} />
      <FeaturesIn />
    </main>
  );
}
