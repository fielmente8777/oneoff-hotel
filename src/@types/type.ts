export interface NavLinksProps {
  href: string;
  label: string;
  sub?: string;
  location?: string;
  subLinks?: NavLinksProps[];
}

export interface BannerProps {
  videoSrc?: string;
  thumbNail?: string;
  images?: string[];
  title?: string;
  subTitle?: string;
  description?: string;
  showBookingForm?: boolean;
  showWatchFilm?: boolean;
  filmLabel?: string;
  galleryHref?: string;
  galleryLabel?: string;
}

export interface ExploreExperienceDataProps {
  title: string;
  subTitle: string;
  link: {
    label: string;
    href: string;
  };
  cards: {
    location?: string;
    title?: string;
    description?: string;
    src?: string;
    videoSrc?: string;
    thumbNail?: string;
  }[];
}

export interface UpcomingHotelsProps {
  cards: {
    title: string;
    subTitle: string;
    description: string;
    href?: string;
    images: string[];
  }[];
}

export interface BoatToursProps {
  cards: {
    location: string;
    title: string;
    subTitle?: string;
    description?: string;
     descriptionlist?: string[];
    images?: string[];
    src?: string;
    popUpData: {
      title: string;
      desc?: string;
      desclist?: string[];
    }[];
  }[];
}

export interface NewRoomsProps {
    title: string;
    subTitle: string;
    description: string[];
    links: {
        label: string;
        href: string;
    }[];
    rooms: {
        src: string;
        alt: string;
    }[];
}