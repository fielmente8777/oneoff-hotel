import { contacts } from "@/utils/constant";

export interface DowntownRoomItem {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  guests: string;
  bed: string;
  ctaLabel: string;
  ctaHref: string;
  images: string[];
}

export interface DowntownAmenityItem {
  label: string;
  iconSrc: string;
}

export const downtownPageData = {
  metaData: {
    title: "ONEOFF DOWNTOWN | Design Hotel on Mahmoorganj Road, Varanasi",
    description:
      "Our third hotel in Varanasi brings 14 rooms, OFF ROAST specialty coffee bar, and a curated design store to Mahmoorganj Road. Book direct with ONEOFF.",
    ogImage: "/home/upcoming-1.jpeg",
  },
  hotelSchema: {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: "ONEOFF DOWNTOWN",
    description:
      "Our third hotel in Varanasi brings 14 rooms, OFF ROAST specialty coffee bar, and a curated design store to Mahmoorganj Road. Book direct with ONEOFF.",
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
  banner: {
    title: "ONEOFF DOWNTOWN",
    filmLabel: "WATCH FILM",
    filmVideoSrc: "/downtown/downtown-banner-video.mp4",
    filmPoster: "/downtown/new-1.webp",
    galleryLabel: "VIEW GALLERY",
  },
  about: {
    eyebrow: "THE HOTEL",
    title: "A NEW SIDE OF VARANASI",
    description: [
      "Named after the idea of Downtown as a city’s evolving urban lifestyle centre, our third hotel in Varanasi introduces a cosmopolitan sensibility alongside the city’s rich cultural identity. Bringing 14 thoughtfully designed rooms, specialty coffee bar OFF ROAST, and our in-house design and merchandise store OFF SUPPLY under one roof, it is a hotel shaped to be much more than a place to check in and check out.",
      "Contemporary elements sit comfortably alongside antique pieces, creating an intimate, personal stay where old and new coexist without overpowering each other. Come downstairs for a morning coffee, discover something unusual in the store, then head out to explore the ghats.",
    ],
    image: "/downtown/25_11zon_11zon.webp",
    imageAlt: "ONEOFF DOWNTOWN seating corner and warm interior",
  },
  roomsSection: {
    eyebrow: "DESIGN AS AN EXPERIENCE",
    title: "SLEEP WITH US",
    description:
      "Five ways to stay, every room comes with crisp percale cotton sheets, handpicked bath amenities and a little peace and quiet.",
    // TODO: Replace placeholder room images & confirm exact room numbers/specs per category
    items: [
      {
        id: "the-nook",
        tabLabel: "The Nook",
        eyebrow: "ROOMS 1, 3, 4, 5 & 6",
        title: "THE NOOK",
        description:
          "A hideaway for two, with a king bed and a colourful print watching over it. Drop your bags, unpack the essentials and make the space your own.",
        guests: "2 guests",
        bed: "King bed",
        ctaLabel: "CHECK AVAILABILITY",
        ctaHref: contacts.bookingCta.downtownBooking,
        images: [
          "/downtown/18_11zon.webp",
          "/downtown/19_11zon.webp",
          "/downtown/20_11zon.webp",
          "/downtown/21_11zon.webp",
          "/downtown/22_11zon.webp",
          "/downtown/23_11zon.webp",
          "/downtown/24_11zon.webp",
          "/downtown/c.webp",
          "/downtown/d.webp",
        ],
      },
      {
        id: "the-snug",
        tabLabel: "The Snug",
        eyebrow: "COZY STAY",
        title: "THE SNUG",
        description:
          "An intimate, design-led room built for slow mornings and easy evenings. Expect warm lighting, crisp percale cotton bedding and thoughtful storage for a relaxed Varanasi stay.",
        guests: "2 guests",
        bed: "King bed",
        ctaLabel: "CHECK AVAILABILITY",
        ctaHref: contacts.bookingCta.downtownBooking,
        images: [
          "/downtown/8.webp",
          "/downtown/9.webp",
          "/downtown/10.webp",
          "/downtown/11.webp",
          "/downtown/12.webp",
          "/downtown/c.webp",
          "/downtown/d.webp",
        ],
      },
      {
        id: "quadruple",
        tabLabel: "Quadruple",
        eyebrow: "GROUP STAY",
        title: "QUADRUPLE",
        description:
          "Generous room for four, thoughtfully arranged for families or friends travelling together. Plunge back into quiet comfort after exploring the ghats and old lanes of Banaras.",
        guests: "4 guests",
        bed: "Two queen beds",
        ctaLabel: "CHECK AVAILABILITY",
        ctaHref: contacts.bookingCta.downtownBooking,
        images: [
          "/downtown/1.webp",
          "/downtown/2.webp",
          "/downtown/3.webp",
          "/downtown/a.webp",
          "/downtown/b.webp",
        ],
      },
      {
        id: "foursome",
        tabLabel: "Foursome",
        eyebrow: "FRIENDS & FAMILY",
        title: "FOURSOME",
        description:
          "Made for small groups who like staying under one roof without crowding. Featuring custom wooden L-shaped bunk beds, crisp striped linens, a dedicated work corner and calm acoustic comfort.",
        guests: "4 guests",
        bed: "4 bunk beds",
        ctaLabel: "CHECK AVAILABILITY",
        ctaHref: contacts.bookingCta.downtownBooking,
        images: [
          "/downtown/4.webp",
          "/downtown/5.webp",
          "/downtown/6.webp",
          "/downtown/7.webp",
          "/downtown/a.webp",
          "/downtown/b.webp",
        ],
      },
      {
        id: "the-master",
        tabLabel: "The Master",
        eyebrow: "500 SQ. FT. STUDIO",
        title: "THE MASTER",
        description:
          "Our largest 500 sq. ft. studio at ONEOFF DOWNTOWN. Built for lingering stays with extra lounge space, bold local accents, percale cotton sheets and quiet city views.",
        guests: "Up to 3 guests",
        bed: "King bed & lounge",
        ctaLabel: "CHECK AVAILABILITY",
        ctaHref: contacts.bookingCta.downtownBooking,
        images: [
          "/downtown/13.webp",
          "/downtown/14.webp",
          "/downtown/15.webp",
          "/downtown/16.webp",
          "/downtown/17.webp",
          "/downtown/c.webp",
          "/downtown/d.webp",
        ],
      },
    ] as DowntownRoomItem[],
  },
  amenitiesSection: {
    titleLines: ["DOWNTOWN OUTSIDE,", "QUIET INSIDE"],
    items: [
      { label: "Free WiFi", iconSrc: "/downtown/amenities/wifi.svg" },
      { label: "Free on-site parking", iconSrc: "/downtown/amenities/parking.svg" },
      { label: "Air conditioning", iconSrc: "/downtown/amenities/air-conditioning.svg" },
      { label: "24-hour front desk", iconSrc: "/downtown/amenities/front-desk.svg" },
      { label: "Tea and coffee maker", iconSrc: "/downtown/amenities/tea-coffee.svg" },
      { label: "Room service", iconSrc: "/downtown/amenities/room-service.svg" },
      { label: "Minibar and work desk", iconSrc: "/downtown/amenities/minibar-desk.svg" },
      { label: "Laundry service", iconSrc: "/downtown/amenities/laundry.svg" },
      { label: "Pets on request", iconSrc: "/downtown/amenities/pets.svg" },
      { label: "Airport transfer", iconSrc: "/downtown/amenities/airport-transfer.svg" },
    ] as DowntownAmenityItem[],
  },
  petFriendly: {
    eyebrow: "PET FRIENDLY",
    title: "BRING THE WHOLE PACK",
    image: "/downtown/new-2.webp",
    imageAlt: "Pet-friendly stay at ONEOFF DOWNTOWN",
  },
  offRoast: {
    eyebrow: "Specialty coffee bar",
    title: "OFF ROAST",
    description:
      "Tucked into our foyer, OFF ROAST brings true specialty coffee culture and a cosmopolitan cafe sensibility to Varanasi. Built for slow mornings, casual meetings, and long conversations, it is designed as an everyday social space welcoming both hotel guests and the city’s evolving local audience.",
    secondaryImage: "/downtown/26_11zon.webp",
    secondaryImageAlt: "OFF ROAST specialty coffee bar seating",
    primaryImage: "/downtown/27_11zon_11zon.webp",
    primaryImageAlt: "OFF ROAST specialty coffee bar interior",
  },
  retailCards: [
    {
      eyebrow: "In-House Boutique",
      title: "THE DESIGN STORE",
      description:
        "We noticed guests kept asking where we sourced our decor. So, we made the hotel shoppable. Featuring 50 to 60+ curated pieces, from sculptural vases to candle stands and signature accents, our in-house Design Store lets you take a piece of the ONEOFF aesthetic home with you.",
      highlight: "50 to 60+ Curated Pieces",
      image: "/downtown/28_11zon_11zon.webp",
    },
    {
      eyebrow: "Design & Merchandise Store",
      title: "OFF SUPPLY",
      description:
        "More than a conventional hotel retail outlet, OFF SUPPLY brings together thoughtfully curated merchandise and distinctive pieces, including one-of-a-kind antique finds that lend the space a sense of discovery. It is an invitation to take home a little piece of the ONEOFF universe.",
      highlight: "Curated Goods & Antique Finds",
      image: "/downtown/29_11zon_11zon.webp",
    },
  ],
  gallery: {
    images: [
      {
        src: "/downtown/30_11zon.webp",
        alt: "ONEOFF DOWNTOWN lounge and lobby corridor",
      },
      {
        src: "/downtown/31_11zon.webp",
        alt: "ONEOFF DOWNTOWN sunlit seating nook",
      },
      {
        src: "/downtown/32_11zon_11zon.webp",
        alt: "ONEOFF DOWNTOWN retail corner",
      },
      {
        src: "/downtown/33_11zon.webp",
        alt: "ONEOFF DOWNTOWN reading corner",
      },
      {
        src: "/downtown/34_11zon_11zon.webp",
        alt: "ONEOFF DOWNTOWN foyer entrance",
      },
      {
        src: "/downtown/35_11zon.webp",
        alt: "ONEOFF DOWNTOWN room life",
        positionClass: "object-[50%_80%]",
      },
      {
        src: "/downtown/36_11zon.webp",
        alt: "ONEOFF DOWNTOWN corridor view",
      },
    ],
  },
  neighbourhood: {
    eyebrow: "THE NEIGHBOURHOOD",
    title: "OUT IN BANARAS",
    description:
      "Start on Mahmoorganj Road and make your way towards the river. Spend the morning wandering the old lanes, or head to Dashashwamedh Ghat as the sun goes down for the evening Ganga Aarti.",
    name: "ONEOFF Downtown",
    addressLine1: "B-37/120, Jagannathpuri Colony, Mahmoorganj Road",
    addressLine2: "Varanasi, Uttar Pradesh 221010, India",
    phone: contacts.contactCta.downtown,
    directionsLabel: "GET DIRECTIONS",
    directionsHref: contacts.locationsAddress.downtown.link,
    image: "/downtown/37_11zon_11zon.webp",
    imageAlt: "ONEOFF DOWNTOWN facade and entrance in Varanasi",
  },
  faq: {
    title: "GOOD TO KNOW",
    items: [
      {
        question: "What time is check-in and check-out?",
        answer:
          `Please confirm your exact check-in, check-out, or early arrival request directly with our ONEOFF Downtown desk on ${contacts.contactCta.downtown} or via your booking confirmation.`,
      },
      {
        question: "Which rooms work for four people?",
        answer:
          "Both our Quadruple and Foursome categories are designed for groups of four guests travelling together.",
      },
      {
        question: "Can I visit the coffee bar without staying?",
        answer:
          "Yes, OFF ROAST in our foyer welcomes both hotel guests and Varanasi locals dropping in for specialty coffee.",
      },
      {
        question: "Is parking available?",
        answer:
          "Yes, free on-site parking is available for guests at ONEOFF Downtown on Mahmoorganj Road.",
      },
    ],
  },
  cta: {
    title: "COME GET YOUR KEY",
    buttonLabel: "FIND A ROOM",
    buttonHref: contacts.bookingCta.downtownBooking,
    image: "/downtown/new-3.webp",
    imageAlt: "Check in to ONEOFF DOWNTOWN in Varanasi",
  },
};
