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
      "/contact-us/bnr/Rectangle-4033.png",
      "/contact-us/bnr/DSC03306-1.png",
      "/contact-us/bnr/Rectangle-18.png",
      "/contact-us/bnr/Rectangle-17.png",
      "/contact-us/bnr/Rectangle-20.png",
    ],
  },
  contactUsData: {
    title: "CONTACT US TODAY!",
    subTitle: "WE’D LOVE TO HEAR FROM YOU",
    email: contacts.emails[1],
    whatsappHref: contacts.whatsAppCta.reservations,
    phones: contacts.labelledPhones,
    addresses: [
      contacts.locationsAddress.downtown,
      contacts.locationsAddress.delhi,
      contacts.locationsAddress.assiGhat,
      contacts.locationsAddress.dashashwamedh,
    ],
  },
};
