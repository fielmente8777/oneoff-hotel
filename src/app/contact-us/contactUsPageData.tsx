import { contacts } from "@/utils/constant";

export const contactUsPageData = {
  bannerData: {
    title: "CONTACT",
    subTitle: "ONEOFF HOTELS",
    description:
      "Whether you're planning your next stay or have a question, our team is always here to help. Reach out to us, and we'll ensure every step of your journey is seamless and memorable.",
    svgImg: "/contact-us/bnr/Vector.png",
    images: [
      "/contact-us/bnr/Rectangle-19.png",
      "/downtown/44.webp",
      "/contact-us/bnr/Rectangle-4033.png",
      "/contact-us/bnr/DSC03306-1.png",
      "/downtown/40.webp",
      "/contact-us/bnr/Rectangle-18.png",
      "/contact-us/bnr/Rectangle-17.png",
      "/downtown/35_11zon.webp",
      "/contact-us/bnr/Rectangle-20.png",
    ],
  },
  contactUsData: {
    title: "CONTACT US TODAY!",
    subTitle: "WE’D LOVE TO HEAR FROM YOU",
    email: contacts.emails[1],
    reservationsPhone: contacts.contactCta.reservations,
    whatsappHref: contacts.whatsAppCta.reservations,
    phones: contacts.labelledPhones,
    addresses: [
      contacts.locationsAddress.downtown,
      contacts.locationsAddress.delhi,
      contacts.locationsAddress.assiGhat,
      contacts.locationsAddress.dashashwamedh,
    ],
    hotels: [
      {
        city: "VARANASI",
        name: contacts.locationsAddress.downtown.name,
        address: contacts.locationsAddress.downtown.address,
        phone: contacts.contactCta.downtown,
        email: contacts.emails[1],
        directionsHref: contacts.locationsAddress.downtown.link,
        hotelHref: "/one-off-downtown/",
      },
      {
        city: "NEW DELHI",
        name: contacts.locationsAddress.delhi.name,
        address: contacts.locationsAddress.delhi.address,
        phone: contacts.contactCta.delhi,
        email: contacts.emails[1],
        directionsHref: contacts.locationsAddress.delhi.link,
        hotelHref: "/the-south-delhi-edition/",
      },
      {
        city: "VARANASI",
        name: contacts.locationsAddress.assiGhat.name,
        address: contacts.locationsAddress.assiGhat.address,
        phone: contacts.contactCta.xAssi,
        email: contacts.emails[1],
        directionsHref: contacts.locationsAddress.assiGhat.link,
        hotelHref: "/one-off-x/",
      },
      {
        city: "VARANASI",
        name: contacts.locationsAddress.dashashwamedh.name,
        address: contacts.locationsAddress.dashashwamedh.address,
        phone: contacts.contactCta.dashashwamedh,
        email: contacts.emails[1],
        directionsHref: contacts.locationsAddress.dashashwamedh.link,
        hotelHref: "/one-off-dashashwamedh/",
      },
    ],
  },
};
