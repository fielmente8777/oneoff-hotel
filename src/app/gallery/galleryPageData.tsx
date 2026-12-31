export type GalleryCategoryId =
  | "all"
  | "downtown"
  | "south-delhi"
  | "dashashwamedh"
  | "oneoff-x";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: Exclude<GalleryCategoryId, "all">;
}

export const galleryPageData = {
  metaData: {
    title: "Gallery | ONEOFF Hotels",
    description:
      "Browse real moments from ONEOFF Hotels across New Delhi and Varanasi: rooms, sunlit lounges, quiet corners, and design-led stays.",
    ogImage: "/home/upcoming-1.jpeg",
  },
  banner: {
    eyebrow: "ONEOFF HOTELS",
    title: "GALLERY",
    image: "/downtown/30_11zon.webp",
    imageAlt: "ONEOFF Hotels interior gallery banner",
  },
  intro: {
    eyebrow: "A GLIMPSE INSIDE",
    title: "SPACES, ROOMS & QUIET CORNERS",
    description:
      "Browse real moments from our stays across New Delhi and Varanasi. Click any photograph to view it full screen.",
  },
  categories: [
    { id: "all", label: "ALL" },
    { id: "downtown", label: "ONEOFF DOWNTOWN" },
    { id: "south-delhi", label: "ONEOFF : THE SOUTH DELHI EDITION" },
    { id: "dashashwamedh", label: "ONEOFF DASHASHWAMEDH" },
    { id: "oneoff-x", label: "ONEOFF X" },
  ] as GalleryCategory[],
  initialCount: 12,
  // Strictly property-isolated verified image sets:
  // - ONEOFF DOWNTOWN: 44 photos (25-38 + 43 & 41 first, 1-24 shuffled, a-d at the end)
  // - ONEOFF : THE SOUTH DELHI EDITION: 74 photos
  // - ONEOFF DASHASHWAMEDH: 24 photos
  // - ONEOFF X: 18 photos
  photos: [
    {
      src: "/downtown/25_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 1",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/Rectangle-43.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 1",
      category: "south-delhi",
    },
    {
      src: "/vns/img1.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 1",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi1.jpg",
      alt: "ONEOFF X photo 1",
      category: "oneoff-x",
    },
    {
      src: "/downtown/26_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 2",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/Rectangle-4123.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 2",
      category: "south-delhi",
    },
    {
      src: "/vns/img2.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 2",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi2.jpg",
      alt: "ONEOFF X photo 2",
      category: "oneoff-x",
    },
    {
      src: "/downtown/27_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 3",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/Rectangle-4125.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 3",
      category: "south-delhi",
    },
    {
      src: "/vns/img3.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 3",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi3.jpg",
      alt: "ONEOFF X photo 3",
      category: "oneoff-x",
    },
    {
      src: "/downtown/28_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 4",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/Rectangle-412.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 4",
      category: "south-delhi",
    },
    {
      src: "/vns/Rectangle-4077.png",
      alt: "ONEOFF DASHASHWAMEDH photo 4",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi4.jpg",
      alt: "ONEOFF X photo 4",
      category: "oneoff-x",
    },
    {
      src: "/downtown/43.webp",
      alt: "ONEOFF DOWNTOWN photo 5",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/banner/Rectangle-4079.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 5",
      category: "south-delhi",
    },
    {
      src: "/vns/img4.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 5",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi5.jpg",
      alt: "ONEOFF X photo 5",
      category: "oneoff-x",
    },
    {
      src: "/downtown/29_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 6",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/banner/Rectangle-4082.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 6",
      category: "south-delhi",
    },
    {
      src: "/vns/img5.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 6",
      category: "dashashwamedh",
    },
    {
      src: "/vns/assi6.jpg",
      alt: "ONEOFF X photo 6",
      category: "oneoff-x",
    },
    {
      src: "/downtown/30_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 7",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/quada-x-1/DSC02375.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 7",
      category: "south-delhi",
    },
    {
      src: "/vns/das1.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 7",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery1.jpg",
      alt: "ONEOFF X photo 7",
      category: "oneoff-x",
    },
    {
      src: "/downtown/31_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 8",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02738.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 8",
      category: "south-delhi",
    },
    {
      src: "/vns/das2.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 8",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery2.jpg",
      alt: "ONEOFF X photo 8",
      category: "oneoff-x",
    },
    {
      src: "/downtown/32_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 9",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02846.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 9",
      category: "south-delhi",
    },
    {
      src: "/vns/das3.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 9",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery3.jpg",
      alt: "ONEOFF X photo 9",
      category: "oneoff-x",
    },
    {
      src: "/downtown/33_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 10",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02477-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 10",
      category: "south-delhi",
    },
    {
      src: "/vns/das4.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 10",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery4.jpg",
      alt: "ONEOFF X photo 10",
      category: "oneoff-x",
    },
    {
      src: "/downtown/41.webp",
      alt: "ONEOFF DOWNTOWN photo 11",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC03212.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 11",
      category: "south-delhi",
    },
    {
      src: "/vns/das5.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 11",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery5.jpg",
      alt: "ONEOFF X photo 11",
      category: "oneoff-x",
    },
    {
      src: "/downtown/34_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 12",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02874.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 12",
      category: "south-delhi",
    },
    {
      src: "/vns/das6.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 12",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery6.jpg",
      alt: "ONEOFF X photo 12",
      category: "oneoff-x",
    },
    {
      src: "/downtown/35_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 13",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02568.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 13",
      category: "south-delhi",
    },
    {
      src: "/gallery1.png",
      alt: "ONEOFF DASHASHWAMEDH photo 13",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery7.jpg",
      alt: "ONEOFF X photo 13",
      category: "oneoff-x",
    },
    {
      src: "/downtown/36_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 14",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02589.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 14",
      category: "south-delhi",
    },
    {
      src: "/about2.png",
      alt: "ONEOFF DASHASHWAMEDH photo 14",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery8.jpg",
      alt: "ONEOFF X photo 14",
      category: "oneoff-x",
    },
    {
      src: "/downtown/37_11zon_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 15",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02627.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 15",
      category: "south-delhi",
    },
    {
      src: "/gallery4.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 15",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery9.jpg",
      alt: "ONEOFF X photo 15",
      category: "oneoff-x",
    },
    {
      src: "/downtown/38_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 16",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC03271.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 16",
      category: "south-delhi",
    },
    {
      src: "/gallery5.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 16",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery10.jpg",
      alt: "ONEOFF X photo 16",
      category: "oneoff-x",
    },
    {
      src: "/downtown/2.webp",
      alt: "ONEOFF DOWNTOWN photo 17",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC03267.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 17",
      category: "south-delhi",
    },
    {
      src: "/gallery6.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 17",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery11.jpg",
      alt: "ONEOFF X photo 17",
      category: "oneoff-x",
    },
    {
      src: "/downtown/7.webp",
      alt: "ONEOFF DOWNTOWN photo 18",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02776.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 18",
      category: "south-delhi",
    },
    {
      src: "/gallery7.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 18",
      category: "dashashwamedh",
    },
    {
      src: "/one-x-gallery12.jpg",
      alt: "ONEOFF X photo 18",
      category: "oneoff-x",
    },
    {
      src: "/downtown/24_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 19",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02202-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 19",
      category: "south-delhi",
    },
    {
      src: "/gallery8.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 19",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/18_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 20",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02401.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 20",
      category: "south-delhi",
    },
    {
      src: "/gallery9.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 20",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/6.webp",
      alt: "ONEOFF DOWNTOWN photo 21",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02184-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 21",
      category: "south-delhi",
    },
    {
      src: "/gallery10.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 21",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/5.webp",
      alt: "ONEOFF DOWNTOWN photo 22",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-balcony-x-3/DSC02214-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 22",
      category: "south-delhi",
    },
    {
      src: "/gallery11.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 22",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/23_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 23",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-7.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 23",
      category: "south-delhi",
    },
    {
      src: "/gallery2.png",
      alt: "ONEOFF DASHASHWAMEDH photo 23",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/12.webp",
      alt: "ONEOFF DOWNTOWN photo 24",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-58.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 24",
      category: "south-delhi",
    },
    {
      src: "/gallery12.jpg",
      alt: "ONEOFF DASHASHWAMEDH photo 24",
      category: "dashashwamedh",
    },
    {
      src: "/downtown/1.webp",
      alt: "ONEOFF DOWNTOWN photo 25",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/DSC03590-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 25",
      category: "south-delhi",
    },
    {
      src: "/downtown/4.webp",
      alt: "ONEOFF DOWNTOWN photo 26",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-6.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 26",
      category: "south-delhi",
    },
    {
      src: "/downtown/16.webp",
      alt: "ONEOFF DOWNTOWN photo 27",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-1.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 27",
      category: "south-delhi",
    },
    {
      src: "/downtown/10.webp",
      alt: "ONEOFF DOWNTOWN photo 28",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-2.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 28",
      category: "south-delhi",
    },
    {
      src: "/downtown/21_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 29",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-1/Image-3.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 29",
      category: "south-delhi",
    },
    {
      src: "/downtown/8.webp",
      alt: "ONEOFF DOWNTOWN photo 30",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-2/Image-13.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 30",
      category: "south-delhi",
    },
    {
      src: "/downtown/20_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 31",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-2/Image-41.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 31",
      category: "south-delhi",
    },
    {
      src: "/downtown/22_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 32",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-2/Image-14.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 32",
      category: "south-delhi",
    },
    {
      src: "/downtown/19_11zon.webp",
      alt: "ONEOFF DOWNTOWN photo 33",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-2/Image-15.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 33",
      category: "south-delhi",
    },
    {
      src: "/downtown/15.webp",
      alt: "ONEOFF DOWNTOWN photo 34",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-3/Image-23.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 34",
      category: "south-delhi",
    },
    {
      src: "/downtown/9.webp",
      alt: "ONEOFF DOWNTOWN photo 35",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-3/Image-50.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 35",
      category: "south-delhi",
    },
    {
      src: "/downtown/11.webp",
      alt: "ONEOFF DOWNTOWN photo 36",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-3/Image-17.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 36",
      category: "south-delhi",
    },
    {
      src: "/downtown/17.webp",
      alt: "ONEOFF DOWNTOWN photo 37",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-3/Image-20.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 37",
      category: "south-delhi",
    },
    {
      src: "/downtown/14.webp",
      alt: "ONEOFF DOWNTOWN photo 38",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/designer-room-3/Image-22.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 38",
      category: "south-delhi",
    },
    {
      src: "/downtown/3.webp",
      alt: "ONEOFF DOWNTOWN photo 39",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/quada-x-1/DSC02250-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 39",
      category: "south-delhi",
    },
    {
      src: "/downtown/13.webp",
      alt: "ONEOFF DOWNTOWN photo 40",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/quada-x-1/DSC02317.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 40",
      category: "south-delhi",
    },
    {
      src: "/downtown/a.webp",
      alt: "ONEOFF DOWNTOWN photo 41",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/quada-x-1/DSC02274-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 41",
      category: "south-delhi",
    },
    {
      src: "/downtown/b.webp",
      alt: "ONEOFF DOWNTOWN photo 42",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/quada-x-1/DSC02348.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 42",
      category: "south-delhi",
    },
    {
      src: "/downtown/c.webp",
      alt: "ONEOFF DOWNTOWN photo 43",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02116-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 43",
      category: "south-delhi",
    },
    {
      src: "/downtown/d.webp",
      alt: "ONEOFF DOWNTOWN photo 44",
      category: "downtown",
    },
    {
      src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02155-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 44",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02456-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 45",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/suite-with-non-balcony-x-4/DSC02425-HDR.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 46",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/studio-room-x-2/DSC02767.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 47",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/DSC03012.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 48",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/Rectangle-4118.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 49",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/DSC02992.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 50",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/Image-41.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 51",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/Image-42.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 52",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/Image-34jpg.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 53",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/living-room/Rectangle-4127.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 54",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-52.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 55",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-56.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 56",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-53.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 57",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-51.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 58",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-54.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 59",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-55.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 60",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-59.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 61",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/theatre-room/Image-60.webp",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 62",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-13.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 63",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-15.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 64",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-14.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 65",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-7.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 66",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-2.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 67",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-3.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 68",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-8.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 69",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-9.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 70",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-1.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 71",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-10.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 72",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-11.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 73",
      category: "south-delhi",
    },
    {
      src: "/the-south-delhi-edition/gallery/im-12.png",
      alt: "ONEOFF : THE SOUTH DELHI EDITION photo 74",
      category: "south-delhi",
    },
  ] as GalleryPhoto[],
  cta: {
    title: "STAY IN THE FRAME",
    subtitle:
      "Every photograph begins with a room waiting for you in Delhi or Varanasi.",
    buttonLabel: "CONTACT US",
    buttonHref: "/contact-us/",
    image: "/vns/assi1.jpg",
    imageAlt: "Contact ONEOFF Hotels",
  },
};
