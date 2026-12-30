import { NavLinksProps } from "@/@types/type";

export const navBarData: NavLinksProps[] = [
  {
    label: "Our Hotels",
    href: "",
    subLinks: [
      {
        location: "Delhi",
        label: "ONEOFF : The South Delhi Edition",
        href: "/the-south-delhi-edition/",
        sub: "A 13-room design hotel in the vibrant heart of Greater Kailash II.",
      },
      {
        location: "Varanasi",
        label: "ONEOFF DOWNTOWN",
        href: "/one-off-downtown/",
        sub: "ONEOFF's newest Varanasi address.",
      },
      {
        label: "ONEOFF DASHASHWAMEDH",
        href: "/one-off-dashashwamedh/",
        sub: "A serene design-led retreat steps from Varanasi's iconic ghats.",
      },
      {
        label: "ONEOFF X",
        href: "/one-off-x/",
        sub: "A restored ancestral bungalow inspired by Wabi Sabi living.",
      },
      {
        location: "Upcoming",
        label: "ONEOFF Jaipur (Coming soon)",
        href: "/jaipur/",
        sub: "An upcoming minimalist stay inspired by the Pink City’s heritage.",
      },
      {
        label: "ONEOFF Indore (Coming soon)",
        href: "/indore/",
        sub: "A new ONEOFF design-led stay coming soon to Indore.",
      },
    ],
  },
  {
    label: "Culture",
    href: "/culture/",
  },
  {
    label: "XPERIENCES",
    href: "/xperiences/",
  },
  {
    label: "Develop With Us",
    href: "/develop-with-us/",
  },
  {
    label: "Gallery",
    href: "/gallery/",
  },
  {
    label: "Contact Us",
    href: "/contact-us/",
  },
];
