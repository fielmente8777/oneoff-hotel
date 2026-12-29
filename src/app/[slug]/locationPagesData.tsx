 import { contacts } from "@/utils/constant";
import {
  ArtisanalToiletriesIcon,
  CoffeIcon,
  CommunalSpaceIcon,
  CoworkingAreaIcon,
  FamilyRoomIcon,
  LaundaryIcon,
  PetFriendly,
  PrivateIcon,
  RoomServiceIcon,
  SecurityIcon,
  TvIcon,
  WifiIcon,
} from "@/utils/Icons";
import { IoLocationSharp } from "react-icons/io5";
const varanasiFaqs = [
  {
    question: "What are check-in and check-out times?",
    answer:
      "Check-in is at 1:00 PM and check-out is at 11:00 AM. Please contact our team for early check-in or late check-out requests.",
  },
  {
    question: "How far is the hotel from Varanasi airport and the railway stations?",
    answer:
      "Please message our Varanasi team on WhatsApp for exact driving times and directions from Lal Bahadur Shastri Airport, Varanasi Junction (Cantt), or Banaras station.",
  },
  {
    question: "How far are the nearest ghat and Kashi Vishwanath Temple on foot?",
    answer:
      "Distances vary by property — message our team for exact walking routes to the nearest ghat and Kashi Vishwanath Temple.",
  },
  {
    question: "Is there parking, or how close can a car come?",
    answer:
      "Access varies across old-city Varanasi lanes. Please reach out before arrival so our team can guide your driver to the nearest drop-off point or parking option.",
  },
  {
    question: "Are pets allowed?",
    answer:
      "Yes, we welcome pets. Please inform our team in advance when booking so we can prepare your room comfortably.",
  },
  {
    question: "Do you arrange boat rides, tours and airport pick-ups?",
    answer:
      "Yes — explore our curated boat rides, walking tours, and spiritual yatras on ONEOFF XPERIENCES, or contact us to arrange airport transfers.",
  },
  {
    question: "Is there a kitchen or food on site?",
    answer:
      "Dining options vary by property (ONEOFF X apartments include a fully equipped kitchen). Please ask our team for current dining options during your stay.",
  },
];

export const locationPageData = [
  {
    slug: "one-off-dashashwamedh",
    metaData: {
      title: "ONEOFF DASHASHWAMEDH | Near Kashi Vishwanath, Varanasi",
      description:
        "Five calm rooms, 2 minutes from Kashi Vishwanath Temple and 5 minutes from the ghats.",
      ogImage: "/vns/img1.jpg",
    },
    hotelSchema: {
      "@context": "https://schema.org",
      "@type": "Hotel",
      name: "ONEOFF DASHASHWAMEDH",
      description:
        "Five calm rooms, 2 minutes from Kashi Vishwanath Temple and 5 minutes from the ghats.",
      url: "https://oneoffhotels.com/one-off-dashashwamedh/",
      image: "https://oneoffhotels.com/vns/img1.jpg",
      telephone: contacts.contactCta.dashashwamedh,
      checkinTime: "13:00",
      checkoutTime: "11:00",
      petsAllowed: true,
      address: {
        "@type": "PostalAddress",
        streetAddress: contacts.locationsAddress.dashashwamedh.address,
        addressLocality: "Varanasi",
        addressRegion: "Uttar Pradesh",
        postalCode: "221001",
        addressCountry: "IN",
      },
      hasMap: contacts.locationsAddress.dashashwamedh.link,
    },

    bannerData: {
      images: [
        // "https://media.eazotel.com/one-off-hotels/home/img-1.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-4.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-9.png",
        "/vns/img1.jpg",
        "/vns/img2.jpg",
        "/vns/img3.jpg",
        "/vns/Rectangle-4077.png",
        "/vns/img4.jpg",
        "/vns/img5.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-5.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-10.png",
      ],
    },

    aboutLocation: {
      title: "ONEOFF DASHASHWAMEDH",
      description: [
        "Stay in the heart of Varanasi at our thoughtfully designed 5-room hotel, just steps from the Kashi Vishwanath Temple and Ganga ghats. Each room is a cozy, 300 sqft retreat with minimalist interiors, modern comforts, and hotel-style luxury. Enjoy the charm of the old city with everything within walking distance—temples, aartis, boat rides, and more. The perfect blend of aesthetic design, comfort, and location.",
      ],
      link: {
        label: "VARANASI",
        href: contacts.locationsAddress.dashashwamedh.link,
        icon: <IoLocationSharp />,
      },
    },

    rooms: {
      title: "ONEOFF DASHASHWAMEDH",
      description: [
        "Welcome to our hotel in the spiritual heart of Varanasi—just 2 minutes from Kashi Vishwanath Temple and 5 minutes from the Ganga ghats. Each 300 sqft room offers minimalist design, warm lighting, and handcrafted details for a serene stay amidst the city’s vibrant energy.",
      ],
      links: [
        {
          label: "ADDRESS: " + contacts.locationsAddress.dashashwamedh.address,
          href: contacts.locationsAddress.dashashwamedh.link,
        },
        {
          label: "CONTACT: " + contacts.contactCta.dashashwamedh,
          href: "tel:" + contacts.contactCta.dashashwamedh,
        },
        {
          label: "BOOK NOW",
          href: contacts.bookingCta.oneOffDashashwamedh,
        },
      ],
      amenities: [""],
      images: [
        // "https://media.eazotel.com/one-off-hotels/vns/img-7.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-1.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-2.jpg",
        // "https://media.eazotel.com/one-off-hotels/home/img-4.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-3.jpg",
        // "https://media.eazotel.com/one-off-hotels/vns/img-6.jpg",
        "/vns/das1.jpg",
        "/vns/das2.jpg",
        "/vns/das3.jpg",
        "/vns/das4.jpg",
        "/vns/das5.jpg",
        "/vns/das6.jpg",
      ],
    },
    petFriendly: {
      image: "/pets/dashashwamedh.png",
      title: "PET FRIENDLY HOTEL ROOMS",
      description:
        "Every guest deserves an exceptional stay, including the four-legged ones. Enjoy stylish spaces, thoughtful comforts, and a boutique experience you'll both love.",
    },

    amenties: [
      {
        label: "FREE WIFI",
        icon: <WifiIcon />,
      },
      {
        label: "FAMILY ROOMS",
        icon: <FamilyRoomIcon />,
      },
      {
        label: "ROOM SERVICE",
        icon: <RoomServiceIcon />,
      },
      {
        label: "PET FRIENDLY",
        icon: <PetFriendly />,
      },
      {
        label: "SECURITY",
        icon: <SecurityIcon />,
      },
      {
        label: "TEA/COFFEE MAKER",
        icon: <CoffeIcon />,
      },
      {
        label: "SMART TV",
        icon: <TvIcon />,
      },
      {
        label: "LAUNDRY (ADD-ON)",
        icon: <LaundaryIcon />,
      },
    ],

    gallery: {
      title: "EXPLORE",
      subTitle: "OUR GALLERY",
      images: [
        "/gallery1.png",
        "/about2.png",
        "/gallery4.jpg",
        "/gallery5.jpg",
        "/gallery6.jpg",
        "/gallery7.jpg",
        "/gallery8.jpg",
        "/gallery9.jpg",
        "/gallery10.jpg",
        "/gallery11.jpg",
        "/gallery2.png",
        "/gallery12.jpg",
      ],
      button: "VIEW MORE",
    },
    faqs: varanasiFaqs,
  },
  {
    slug: "one-off-x",
    metaData: {
      title: "ONEOFF X | Apartments near Assi Ghat, Varanasi",
      description:
        "Two-bedroom apartments with kitchens in a restored 80-year-old bungalow in Ravindrapuri, minutes from Assi Ghat.",
      ogImage: "/vns/assi1.jpg",
    },
    hotelSchema: {
      "@context": "https://schema.org",
      "@type": "Hotel",
      name: "ONEOFF X",
      description:
        "Two-bedroom apartments with kitchens in a restored 80-year-old bungalow in Ravindrapuri, minutes from Assi Ghat.",
      url: "https://oneoffhotels.com/one-off-x/",
      image: "https://oneoffhotels.com/vns/assi1.jpg",
      telephone: contacts.contactCta.xAssi,
      checkinTime: "13:00",
      checkoutTime: "11:00",
      petsAllowed: true,
      address: {
        "@type": "PostalAddress",
        streetAddress: contacts.locationsAddress.assiGhat.address,
        addressLocality: "Varanasi",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      hasMap: contacts.locationsAddress.assiGhat.link,
    },

    bannerData: {
      // images: [
      //   "/Rectangle1.png",
      //   "/bnr-slide3.webp",
      //   "/Img/Rectangle 4079.png",
      //   "/Img/Rectangle 4080.png",
      // ],
      // videoSrc:
      //   "https://media.eazotel.com/one-off-hotels/ONE+OFF+MAIN+FILM/master.m3u8",
      videoSrc: "/video/ONE-OFF-X-ASSI.mp4",
      thumbNail: "/video/ONE-OFF-X-ASSI.webp",
    },
    petFriendly: {
      image: "/pets/Rectangle-4122.png",
      title: "PET FRIENDLY HOTEL ROOMS",
      description:
        "Every guest deserves an exceptional stay, including the four-legged ones. Enjoy stylish spaces, thoughtful comforts, and a design-led experience you'll both love.",
    },
    aboutLocation: {
      title: "ONEOFF X",
      description: [
        "ONEOFF X is a thoughtfully restored 80-year-old ancestral bungalow offering spacious, design-led apartments in Ravindrapuri—Varanasi’s most prestigious and serene residential neighborhood. Rooted in Wabi-Sabi philosophy, the property blends heritage character, handcrafted interiors, and modern comforts, just minutes from Assi Ghat. Ravindrapuri’s wide, tree-lined streets, cultural spaces, yoga centres, bookstores, and celebrated cafés create a calm yet connected setting, allowing guests to experience the spiritual rhythm of Kashi while returning to a quiet, refined sanctuary.",
      ],
      link: {
        label: "VARANASI",
        href: contacts.locationsAddress.assiGhat.link,
        icon: <IoLocationSharp />,
      },
    },
    rooms: {
      title: "ONEOFF X",
      description: [
        "Each apartment is a spacious private residence featuring two large bedrooms with premium linens, a sunlit living area with deep seating and handcrafted jute, rattan, and linen details, and en-suite bathrooms fitted with high-quality fixtures and organic, artisanal toiletries. A fully equipped kitchen and dedicated dining space complete the experience, offering the comfort of home elevated by thoughtful design.",
      ],
      links: [
        {
          label: "ADDRESS: " + contacts.locationsAddress.assiGhat.address,
          href: contacts.locationsAddress.assiGhat.link,
        },
        {
          label: "CONTACT: " + contacts.contactCta.xAssi,
          href: "tel:" + contacts.contactCta.xAssi,
        },
        {
          label: "BOOK NOW",
          href: contacts.bookingCta.oneOffXAssi,
        },
      ],
      amenities: [""],
      images: [
        // "https://media.eazotel.com/one-off-hotels/x/img-1.jpg",
        // "https://media.eazotel.com/one-off-hotels/x/img-6.jpg",
        // "https://media.eazotel.com/one-off-hotels/x/img-4.jpg",
        // "https://media.eazotel.com/one-off-hotels/x/img-3.jpg",
        // "https://media.eazotel.com/one-off-hotels/x/img-5.jpg",
        // "https://media.eazotel.com/one-off-hotels/x/img-2.jpg",
        "/vns/assi1.jpg",
        "/vns/assi2.jpg",
        "/vns/assi3.jpg",
        "/vns/assi4.jpg",
        "/vns/assi5.jpg",
        "/vns/assi6.jpg",
      ],
    },

    amenties: [
      {
        label: "FREE WIFI",
        icon: <WifiIcon />,
      },
      {
        label: "FAMILY ROOMS",
        icon: <FamilyRoomIcon />,
      },
      {
        label: "ROOM SERVICE",
        icon: <RoomServiceIcon />,
      },
      {
        label: "PET FRIENDLY",
        icon: <PetFriendly />,
      },
      {
        label: "SECURITY",
        icon: <SecurityIcon />,
      },
      {
        label: "TEA/COFFEE MAKER",
        icon: <CoffeIcon />,
      },
      {
        label: "SMART TV",
        icon: <TvIcon />,
      },
      {
        label: "LAUNDRY (ADD-ON)",
        icon: <LaundaryIcon />,
      },
    ],

    gallery: {
      title: "EXPLORE",
      subTitle: "OUR GALLERY",
      images: [
        "/one-x-gallery1.jpg",
        "/one-x-gallery2.jpg",
        "/one-x-gallery3.jpg",
        "/one-x-gallery4.jpg",
        "/one-x-gallery5.jpg",
        "/one-x-gallery6.jpg",
        "/one-x-gallery7.jpg",
        "/one-x-gallery8.jpg",
        "/one-x-gallery9.jpg",
        "/one-x-gallery10.jpg",
        "/one-x-gallery11.jpg",
        "/one-x-gallery12.jpg",
      ],
      button: "VIEW MORE",
    },
    faqs: varanasiFaqs,
  },
  {
    slug: "the-south-delhi-edition",
    metaData: {
      title: "ONEOFF : THE SOUTH DELHI EDITION | GK II, New Delhi",
      description:
        "A 13-room design hotel in Greater Kailash II with a private theatre, co-working space and pet-friendly rooms.",
      ogImage: "/the-south-delhi-edition/banner/Rectangle-4079.png",
    },
    hotelSchema: {
      "@context": "https://schema.org",
      "@type": "Hotel",
      name: "ONEOFF : THE SOUTH DELHI EDITION",
      description:
        "A 13-room design hotel in Greater Kailash II with a private theatre, co-working space and pet-friendly rooms.",
      url: "https://oneoffhotels.com/the-south-delhi-edition/",
      image: "https://oneoffhotels.com/the-south-delhi-edition/banner/Rectangle-4079.png",
      telephone: contacts.contactCta.delhi,
      checkinTime: "12:00",
      checkoutTime: "11:00",
      petsAllowed: true,
      numberOfRooms: 13,
      address: {
        "@type": "PostalAddress",
        streetAddress: contacts.locationsAddress.delhi.address,
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110048",
        addressCountry: "IN",
      },
      hasMap: contacts.locationsAddress.delhi.link,
    },
    bannerData: {
      images: [
        // "/the-south-delhi-edition/banner/Rectangle-4076.png",
        "/the-south-delhi-edition/banner/Rectangle-4079.png",
        "/the-south-delhi-edition/banner/Rectangle-4082.png",
        "/the-south-delhi-edition/quada-x-1/DSC02375.webp",
        "/the-south-delhi-edition/studio-room-x-2/DSC02738.webp",
        "/the-south-delhi-edition/studio-room-x-2/DSC02846.webp",
        // "/the-south-delhi-edition/banner/Rectangle-4080.png",
        // "/develop-with-us/develop/Rectangle-4031.png",
        // "/the-south-delhi-edition/banner/Rectangle-4081.png",
      ],
    },

    aboutLocation: {
      title: "ONEOFF : THE SOUTH DELHI EDITION",
      tagLine:
        "Design hotel in the heart of South Delhi's most coveted address.",
      description: [
        "Rooted in the soul of Greater Kailash II, ONEOFF : The South Delhi Edition is designed for those who know that how you stay shapes how you see a city. Set in a thoughtfully curated space where every room is a considered gesture and every corner carries character, this is not just a hotel - it is an extension of the neighbourhood itself. With individually designed rooms, the property embodies the ONEOFF ethos of singular spaces and intentional design. From handpicked textiles to locally sourced art, every element reflects the layered, confident personality of South Delhi - cosmopolitan yet rooted, refined yet real.",
      ],
      link: {
        label: "DELHI",
        href: contacts.locationsAddress.delhi.link,
        icon: <IoLocationSharp />,
      },
    },

    newRooms: {
      title: "DESIGN AS AN EXPERIENCE",
      subTitle: "SLEEP WITH US",
      description: [
        "The modern traveller deserves more than a place to sleep. ONEOFF : THE SOUTH DELHI EDITION is a space to think, unwind, host, and feel genuinely at home in one of India's most dynamic cities.",
      ],
      links: [
        {
          label: "ADDRESS: E-574, Greater Kailash II, New Delhi - 110048",
          href: contacts.locationsAddress.delhi.link,
        },
        {
          label: "CONTACT: " + contacts.contactCta.delhi,
          href: "tel:" + contacts.contactCta.delhi,
        },
        {
          label: "BOOK NOW",
          href: contacts.bookingCta.oneOffDelhi,
        },
      ],
      rooms: [
        // DESIGNER STUDIO
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02477-HDR.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC03212.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02874.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02738.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02568.webp",
          alt: "DESIGNER STUDIO",
        },

        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02589.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02627.webp",
          alt: "DESIGNER STUDIO",
        },

        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC03271.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC03267.webp",
          alt: "DESIGNER STUDIO",
        },
        {
          src: "/the-south-delhi-edition/studio-room-x-2/DSC02776.webp",
          alt: "DESIGNER STUDIO",
        },

        // SUPERIOR SUITE WITH BALCONY

        {
          src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02202-HDR.webp",
          alt: "SUPERIOR SUITE WITH BALCONY ",
        },
        {
          src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02401.webp",
          alt: "SUPERIOR SUITE WITH BALCONY ",
        },
        {
          src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02184-HDR.webp",
          alt: "SUPERIOR SUITE WITH BALCONY ",
        },

        {
          src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02214-HDR.webp",
          alt: "SUPERIOR SUITE WITH BALCONY ",
        },
        // {
        //   src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02168-HDR.webp",
        //   alt: "SUPERIOR SUITE WITH BALCONY ",
        // },
        // {
        //   src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02394.webp",
        //   alt: "SUPERIOR SUITE WITH BALCONY ",
        // },

        // DESIGNER ROOM 1
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-7.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-58.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/DSC03590-HDR.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-6.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-1.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-2.webp",
          alt: "DESIGNER ROOM 1",
        },
        {
          src: "/the-south-delhi-edition/designer-room-1/Image-3.webp",
          alt: "DESIGNER ROOM 1",
        },

        // DESIGNER ROOM 2

        {
          src: "/the-south-delhi-edition/designer-room-2/Image-13.webp",
          alt: "DESIGNER ROOM 2",
        },
        {
          src: "/the-south-delhi-edition/designer-room-2/Image-41.webp",
          alt: "DESIGNER ROOM 2",
        },
        {
          src: "/the-south-delhi-edition/designer-room-2/Image-14.webp",
          alt: "DESIGNER ROOM 2",
        },
        {
          src: "/the-south-delhi-edition/designer-room-2/Image-15.webp",
          alt: "DESIGNER ROOM 2",
        },

        // DESIGNER ROOM 3

        {
          src: "/the-south-delhi-edition/designer-room-3/Image-23.webp",
          alt: "DESIGNER ROOM 3",
        },
        {
          src: "/the-south-delhi-edition/designer-room-3/Image-50.webp",
          alt: "DESIGNER ROOM 3",
        },
        {
          src: "/the-south-delhi-edition/designer-room-3/Image-17.webp",
          alt: "DESIGNER ROOM 3",
        },

        {
          src: "/the-south-delhi-edition/designer-room-3/Image-20.webp",
          alt: "DESIGNER ROOM 3",
        },

        {
          src: "/the-south-delhi-edition/designer-room-3/Image-22.webp",
          alt: "DESIGNER ROOM 3",
        },

        // FRIENDLY QUADRUPLE

        {
          src: "/the-south-delhi-edition/quada-x-1/DSC02250-HDR.webp",
          alt: "FRIENDLY QUADRUPLE ",
        },
        {
          src: "/the-south-delhi-edition/quada-x-1/DSC02317.webp",
          alt: "FRIENDLY QUADRUPLE ",
        },
        {
          src: "/the-south-delhi-edition/quada-x-1/DSC02274-HDR.webp",
          alt: "FRIENDLY QUADRUPLE ",
        },
        {
          src: "/the-south-delhi-edition/quada-x-1/DSC02348.webp",
          alt: "FRIENDLY QUADRUPLE ",
        },

        // SUITE
        {
          src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02116-HDR.webp",
          alt: "SUITE",
        },

        {
          src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02155-HDR.webp",
          alt: "SUITE",
        },
        {
          src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02456-HDR.webp",
          alt: "SUITE",
        },
        {
          src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02425-HDR.webp",
          alt: "SUITE",
        },
      ],
    },

    amenties: [
      {
        label: "FREE WIFI",
        icon: <WifiIcon />,
      },
      {
        label: "FAMILY ROOMS",
        icon: <FamilyRoomIcon />,
      },
      {
        label: "PRIVATE THEATER",
        icon: <PrivateIcon />,
      },

      {
        label: "PET FRIENDLY",
        icon: <PetFriendly />,
      },

      {
        label: "SECURITY",
        icon: <SecurityIcon />,
      },
      {
        label: "COMMUNAL SPACE",
        icon: <CommunalSpaceIcon />,
      },
      {
        label: "TEA/COFFEE MAKER",
        icon: <CoffeIcon />,
      },
      {
        label: "SMART TV",
        icon: <TvIcon />,
      },
      {
        label: "ROOM SERVICE",
        icon: <RoomServiceIcon />,
      },
      {
        label: "ARTISANAL TOILETRIES",
        icon: <ArtisanalToiletriesIcon />,
      },
      {
        label: "COWORKING AREA",
        icon: <CoworkingAreaIcon />,
      },
      {
        label: "LAUNDRY (ADD-ON)",
        icon: <LaundaryIcon />,
      },
    ],
    petFriendly: {
      image: "/pets/delhi.jpg",
      title: "PET FRIENDLY HOTEL ROOMS",
      description:
        "Every guest deserves an exceptional stay, including the four-legged ones. Enjoy stylish spaces, thoughtful comforts, and a boutique experience you'll both love.",
    },
    slidingGallery: [
      "/the-south-delhi-edition/studio-room-x-2/DSC02767.webp",
      "/the-south-delhi-edition/living-room/DSC03012.webp",
      "/the-south-delhi-edition/living-room/Rectangle-4118.png",
      "/the-south-delhi-edition/living-room/DSC02992.webp",
      "/the-south-delhi-edition/Rectangle-412.png",
      "/the-south-delhi-edition/living-room/Image-41.jpg",
      "/the-south-delhi-edition/living-room/Image-42.jpg",
      "/the-south-delhi-edition/Rectangle-4125.png",
      "/the-south-delhi-edition/living-room/Image-34jpg.webp",
      "/the-south-delhi-edition/living-room/Rectangle-4127.png",
      "/the-south-delhi-edition/quada-x-1/DSC02317.webp",
    ],
    experience: {
      title: "A RARE EXPERIENCE",
      subTitle: "THE PRIVATE THEATER",
      description: [
        "A curated private theatre for guests who want to watch differently films, sport, or a late-night screening for two. An intimate, high-quality cinematic experience that most hotels would never think to offer.",
      ],
      images: [
        "/the-south-delhi-edition/theatre-room/Image-52.webp",
        "/the-south-delhi-edition/theatre-room/Image-56.webp",
        "/the-south-delhi-edition/theatre-room/Image-53.webp",
        "/the-south-delhi-edition/theatre-room/Image-51.webp",
        "/the-south-delhi-edition/theatre-room/Image-54.webp",
        "/the-south-delhi-edition/theatre-room/Image-55.webp",
        "/the-south-delhi-edition/theatre-room/Image-59.webp",
        "/the-south-delhi-edition/theatre-room/Image-60.webp",
      ],
    },

    gallery: {
      title: "EXPLORE",
      subTitle: "OUR GALLERY",
      images: [
        "/the-south-delhi-edition/gallery/im-13.png",
        "/the-south-delhi-edition/gallery/im-15.png",
        "/the-south-delhi-edition/gallery/im-14.png",
        "/the-south-delhi-edition/gallery/im-7.png",
        "/the-south-delhi-edition/gallery/im-2.png",
        "/the-south-delhi-edition/gallery/im-3.png",
        "/the-south-delhi-edition/gallery/im-8.png",
        "/the-south-delhi-edition/gallery/im-9.png",
        "/the-south-delhi-edition/gallery/im-1.png",
        "/the-south-delhi-edition/gallery/im-10.png",
        "/the-south-delhi-edition/gallery/im-11.png",
        "/the-south-delhi-edition/gallery/im-12.png",
      ],
      button: "VIEW MORE",
    },
    howtoReach: {
      image: "/the-south-delhi-edition/Asset-11.png",
      wayToReach: [
        {
          question: "1. How far is the hotel from the airport?",
          answer:
            "Ideally situated just a 30-minute drive from Indira Gandhi International Airport, ensuring a smooth arrival and departure.",
        },
        {
          question: "2. How Well Connected Are We?",
          answer:
            "A short 2-minute stroll brings you to Greater Kailash Metro Station, connecting you to the best of Delhi.",
        },
        {
          question: "3. What Makes Our Location So Special?",
          answer:
            "Just a 5-minute walk to M Block Market, South Delhi's iconic destination for designer boutiques, celebrated cafés, vibrant bars, and upscale dining.",
        },
      ],
    },
    knowMore: {
      cards: [
        {
          title: "CELEBRATE IN STYLE!",
          description: "Planning an intimate gathering or a special celebration? From birthdays and anniversaries to private dinners, our thoughtfully designed spaces provide the perfect setting, complemented by personalized hospitality and curated experiences.",
          image: "/the-south-delhi-edition/Rectangle-4123.png",
        },
        {
          title: "NEED A MEETING SPACE?",
          description: "Whether you're hosting a client meeting, team workshop, or creative session, our versatile spaces offer a comfortable, design-led environment with modern amenities and attentive service to ensure every gathering is a success.",
          image: "/the-south-delhi-edition/Rectangle-43.png",
        },
      ],
    },
  },
  {
    slug: "one-off-downtown",
    metaData: {
      title: "ONEOFF DOWNTOWN | New Hotel in Varanasi",
      description: "ONEOFF's newest Varanasi address. Book direct with ONEOFF.",
      ogImage: "/home/upcoming-1.jpeg",
    },
    hotelSchema: {
      "@context": "https://schema.org",
      "@type": "Hotel",
      name: "ONEOFF DOWNTOWN",
      description: "ONEOFF's newest Varanasi address. Book direct with ONEOFF.",
      url: "https://oneoffhotels.com/one-off-downtown/",
      image: "https://oneoffhotels.com/home/upcoming-1.jpeg",
      telephone: contacts.contactCta.downtown,
      address: {
        "@type": "PostalAddress",
        streetAddress: "B-37/120, Jagannathpuri Colony, Mahmoorganj Road",
        addressLocality: "Varanasi",
        addressRegion: "Uttar Pradesh",
        postalCode: "221010",
        addressCountry: "IN",
      },
      hasMap: contacts.locationsAddress.downtown.link,
    },
    upComingData: {
      location: "VARANASI",
      title: "ONEOFF DOWNTOWN",
      description:
        "ONEOFF's newest Varanasi address — B-37/120, Jagannathpuri Colony, Mahmoorganj Road, Varanasi, Uttar Pradesh 221010. Book direct or reach out to our team for details.",
      booking: {
        label: "BOOK NOW",
        href: contacts.bookingCta.downtownBooking,
      },
      link: {
        label: "ENQUIRE: " + contacts.contactCta.downtown,
        href: "tel:" + contacts.contactCta.downtown,
      },
      images: ["/home/upcoming-1.jpeg", "/home/upcoming-2.jpeg"],
    },
  },
  {
    slug: "jaipur",
    metaData: {
      title: "ONEOFF Jaipur | Coming Soon",
      description: "A new ONEOFF hotel is coming to Jaipur.",
      ogImage: "/upcoming1.png",
    },
    upComingData: {
      location: "JAIPUR",
      title: "ONEOFF JAIPUR COMING SOON",
      description:
        "A new ONEOFF design-led stay is coming to Jaipur. Register your interest below to be the first to know when bookings open.",
      booking: {
        label: "GET NOTIFIED",
        href: contacts.bookingCta.jaipurEnquiry,
      },
      link: {
        label: "ENQUIRE: " + contacts.contactCta.reservations,
        href: "tel:" + contacts.contactCta.reservations,
      },
      images: ["/upcoming1.png", "/upcoming2.png"],
    },
  },
  {
    slug: "indore",
    metaData: {
      title: "ONEOFF Indore | Coming Soon",
      description: "A new ONEOFF hotel is coming to Indore.",
      ogImage: "/upcoming1.png",
    },
    upComingData: {
      location: "INDORE",
      title: "ONEOFF INDORE COMING SOON",
      description:
        "A new ONEOFF design-led stay is coming to Indore. Register your interest below to be the first to know when bookings open.",
      booking: {
        label: "GET NOTIFIED",
        href: contacts.bookingCta.indoreEnquiry,
      },
      link: {
        label: "ENQUIRE: " + contacts.contactCta.reservations,
        href: "tel:" + contacts.contactCta.reservations,
      },
      // TODO: Replace with Indore photos once shared by team
      images: ["/upcoming1.png", "/upcoming2.png"],
    },
  },
];
