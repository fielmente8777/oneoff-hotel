import { contacts } from "@/utils/constant";

export const aboutPageData = {
  bannerData: {
    title: "ONE OF A KIND EVERY TIME",
    subTitle: "ONEOFF HOTELS",
    images: ["/about2.png"],
    description:
      "A Switch from the Ordinary. The Hotel You Didn't Expect, But Always Wanted. At ONEOFF Hotels, every stay is designed to surprise, inspire, and delight not just a stay, a ONEOFF experience.",
    videoSrc:
      "https://media.eazotel.com/one-off-hotels/MODEL+REEL+2.mp4",
    thumbNailSrc: "/about1.png",
  },
  aboutStayPage: {
    title: "WELCOME TO ONEOFF HOTELS",
    subTitle: "A WORLD BUILT FOR THE BOLD",
    description:
      "ONEOFF Hotels celebrates individuality, offering thoughtfully designed spaces that blend seamlessly with their surroundings and reflect a true sense of place. Rooted in sustainability and community, each property encourages guests to rest, connect, and truly be themselves. Inspired by the philosophy of Wabi Sabi, we embrace beauty in authenticity and imperfection creating stays that are not just luxurious, but meaningful and enriching.",
    link: {
      label: "EXPLORE OUR HOTELS",
      href: "/the-south-delhi-edition/",
    },
  },
  images: [
    { src: "/about-us/Rectangle-4072.png" },
    {
      videoSrc: "/video/ONE-OFF-GK-4.mp4",
    },
    {
      src: "/about-us/Rectangle-4071.png",
    },
    {
      src: "/about-us/Rectangle-4074.png",
    },
    {
      videoSrc:
        "https://media.eazotel.com/one-off-hotels/MODEL+REEL+2.mp4",
    },
    {
      src: "/about-us/Rectangle-4073.png",
    },
    {
      src: "/about-us/Rectangle-4075.png",
    },
    {
      videoSrc:
        "https://media.eazotel.com/one-off-hotels/PropertyReel.mp4",
    },
    {
      src: "/about-us/Rectangle-4098.png",
    },
    {
      src: "/about-us/Rectangle-4078.png",
    },
    {
      videoSrc:
        "https://media.eazotel.com/one-off-hotels/ModelReel1.mp4",
    },
    {
      src: "/about-us/Rectangle-4100.png",
    },
  ],
  destination: {
    cards: [
      {
        image: "/downtown/35_11zon.webp",
        positionClass: "object-bottom",
        title: "CURATED DESTINATIONS",
        description: [
          "Every destination has a story waiting to be discovered. We curate remarkable stays that immerse you in local culture, timeless landscapes, and authentic experiences, turning every journey into a meaningful memory.",
          "DESTINATIONS COMING SOON: Jaipur.",
        ],
      },
      {
        image: "/downtown/40.webp",
        positionClass: "object-[50%_70%]",
        title: "DESIGNED FOR MODERN TRAVELLERS",
        description: [
          "Every room and shared space is thoughtfully designed with contemporary interiors, premium amenities, high-speed connectivity, and personalized service creating the perfect balance between work, relaxation, and exploration.",
        ],
      },
    ],
  },
  stayAt: {
    title: "OUR FOUNDER",
    subTitle: "ADITYA",
    description: [
      `I’m Aditya, a lawyer turned entrepreneur who traded the courtroom for building brands and experiences that spark curiosity and connection. Guided by the mantra “Stay Foolish, Stay Hungry,” I build ventures that blend global influences with fresh, future focused thinking.`,

      "ONEOFF Hotels is my canvas for reinvention, a place where individuality is celebrated, stories are crafted through design and detail, and every stay feels like a one-of-a-kind experience.",
    ],
    src: "/new-founder.webp",
    // TODO: Replace demo URLs with Aditya's official profile links once shared
    socialLinks: [
      {
        label: "Instagram",
        href: "https://www.instagram.com/founder-handle-demo/",
        platform: "instagram" as const,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/founder-handle-demo/",
        platform: "linkedin" as const,
      },
      {
        label: "Facebook",
        href: "https://www.facebook.com/founder-handle-demo/",
        platform: "facebook" as const,
      },
      {
        label: "X",
        href: "https://x.com/founder-handle-demo",
        platform: "twitter" as const,
      },
    ],
    link: {
      label: "Develop with us",
      href: "/develop-with-us/",
    },
  },
  joinUsAt: {
    title: "JOIN US AT ONEOFF HOTELS",
    description:
      "Where we transform the ordinary into the extraordinary, offering stays that are as unique as you are.",
    link: {
      label: "CONTACT US",
      href: "/contact-us",
    },
    src: "/about-us/joinus.jpg",
  },
};
