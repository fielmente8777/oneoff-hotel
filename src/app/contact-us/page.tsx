import EnquiryForm from "@/components/forms/EnquiryForm";
import SectionHeading from "@/components/typography/SectionHeading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banner from "./components/Banner";
import HotelAccordion from "./components/HotelAccordion";
import { contactUsPageData } from "./contactUsPageData";

export const metadata: Metadata = {
  title: "Contact ONEOFF Hotels | Reservations, Enquiries & Support",
  description:
    "Get in touch with ONEOFF Hotels for reservations, enquiries, partnerships, or support. We’re here to help.",

  keywords: [
    "contact ONEOFF Hotels",
    "ONEOFF Hotels reservations",
    "design hotel contact india",
  ],

  alternates: {
    canonical: "https://oneoffhotels.com/contact-us/",
  },

  openGraph: {
    type: "website",
    title: "Contact ONEOFF Hotels | Reservations, Enquiries & Support",
    description:
      "Contact ONEOFF Hotels for bookings, enquiries, or partnership opportunities.",
    url: "https://oneoffhotels.com/contact-us/",
    siteName: "ONEOFF Hotels",
    images: [
      {
        url: "https://oneoffhotels.com/contact-us/bnr/Rectangle-19.png",
        width: 1200,
        height: 630,
        alt: "Contact ONEOFF Hotels",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact ONEOFF Hotels | Reservations, Enquiries & Support",
    description: "Reach out to ONEOFF Hotels for reservations and support.",
    images: ["https://oneoffhotels.com/contact-us/bnr/Rectangle-19.png"],
  },
};

export default function ContactUs() {
  const { contactUsData } = contactUsPageData;

  return (
    <main>
      {/* Keep First Banner Component Unchanged */}
      <Banner {...contactUsPageData.bannerData} />

      {/* Centered Cream Intro Band with Bell Illustration */}
      <section className="w-full bg-background pt-[56px] pb-[55px] px-6">
        <div className="mx-auto max-w-4xl flex flex-col items-center text-center">
          <SectionHeading
            title={contactUsData.title}
            subTitle={contactUsData.subTitle}
            textCenter
            wrapperClassName="gap-[8px]"
            titleClassName="uppercase"
            subTitleClassName="uppercase leading-tight"
          />

          <div className="relative w-full max-w-[420px] md:max-w-[520px] aspect-[4/1.5] mt-[40px]">
            <Image
              src="/Contact-Form-Image.png"
              alt="Contact ONEOFF Hotels desk bell illustration"
              fill
              sizes="(max-width: 768px) 90vw, 520px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      {/* Terracotta OUR HOTELS Interactive Accordion */}
      <HotelAccordion hotels={contactUsData.hotels} />

      {/* Reservations & Enquiry — Exact Figma node 1542:1599 */}
      <section className="w-full bg-background py-14 lg:pt-[70px] lg:pb-[74px] px-6 md:px-12 lg:px-[102px]">
        <div className="mx-auto max-w-[1236px] grid grid-cols-1 lg:grid-cols-[minmax(0,405px)_1px_minmax(0,653px)] gap-y-12 lg:gap-x-[60px] xl:gap-x-[88px] items-start justify-between">
          {/* Left: Reservations */}
          <div>
            <h2 className="font-anton uppercase text-primary text-[2.25rem] md:text-[51px] leading-[1.2]">
              RESERVATIONS
            </h2>

            <ul className="mt-[39px] space-y-[35px]">
              <li className="flex items-center gap-[22px]">
                <span className="relative w-[56px] h-[56px] shrink-0 flex items-center justify-center">
                  <Image
                    src="/contact-us/icons/circle.svg"
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    aria-hidden="true"
                    className="absolute inset-0"
                  />
                  <Image
                    src="/contact-us/icons/phone.svg"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    aria-hidden="true"
                    className="relative"
                  />
                </span>
                <div>
                  <span className="block text-[14px] leading-[1.35] text-secondary uppercase">
                    CALL US
                  </span>
                  <Link
                    href={`tel:${contactUsData.reservationsPhone}`}
                    className="block text-[19px] sm:text-[21px] md:text-[23px] leading-[1.35] text-primary hover:text-secondary transition-colors whitespace-nowrap"
                  >
                    {contactUsData.reservationsPhone}
                  </Link>
                </div>
              </li>

              <li className="flex items-center gap-[22px]">
                <span className="relative w-[56px] h-[56px] shrink-0 flex items-center justify-center">
                  <Image
                    src="/contact-us/icons/circle.svg"
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    aria-hidden="true"
                    className="absolute inset-0"
                  />
                  <Image
                    src="/contact-us/icons/mail.svg"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    aria-hidden="true"
                    className="relative"
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[14px] leading-[1.35] text-secondary uppercase">
                    EMAIL US
                  </span>
                  <Link
                    href={`mailto:${contactUsData.email}`}
                    className="block text-[19px] sm:text-[21px] md:text-[23px] leading-[1.35] text-primary hover:text-secondary transition-colors break-all sm:break-normal"
                  >
                    {contactUsData.email}
                  </Link>
                </div>
              </li>

              <li className="flex items-center gap-[22px]">
                <span className="relative w-[56px] h-[56px] shrink-0 flex items-center justify-center">
                  <Image
                    src="/contact-us/icons/circle.svg"
                    alt=""
                    width={56}
                    height={56}
                    unoptimized
                    aria-hidden="true"
                    className="absolute inset-0"
                  />
                  <Image
                    src="/contact-us/icons/whatsapp.svg"
                    alt=""
                    width={26}
                    height={26}
                    unoptimized
                    aria-hidden="true"
                    className="relative"
                  />
                </span>
                <div>
                  <span className="block text-[14px] leading-[1.35] text-secondary uppercase">
                    WHATSAPP
                  </span>
                  <Link
                    href={contactUsData.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[19px] sm:text-[21px] md:text-[23px] leading-[1.35] text-primary hover:text-secondary transition-colors"
                  >
                    Chat with us
                  </Link>
                </div>
              </li>
            </ul>

            <div className="mt-[48px] lg:mt-[60px]">
              <Link
                href="#our-hotels"
                className="inline-flex items-center gap-[12px] text-[18px] leading-[1.35] text-primary underline underline-offset-4 hover:text-secondary transition-colors"
              >
                <Image
                  src="/contact-us/icons/pin.svg"
                  alt=""
                  width={21}
                  height={21}
                  unoptimized
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span>Contact a hotel directly</span>
              </Link>
            </div>
          </div>

          {/* Exact Figma Vertical Rule */}
          <div
            aria-hidden="true"
            className="hidden lg:block w-px h-[444px] bg-primary opacity-[0.27] mt-[2px]"
          />

          {/* Right: Send an Enquiry */}
          <div className="pt-10 border-t border-primary/20 lg:border-t-0 lg:pt-0">
            <div className="relative flex items-start justify-between gap-4">
              <h2 className="font-anton uppercase text-primary text-[2.25rem] md:text-[51px] leading-[1.2]">
                SEND AN ENQUIRY
              </h2>
              <Image
                src="/contact-us/icons/monogram-rust.png"
                alt=""
                width={121}
                height={83}
                unoptimized
                aria-hidden="true"
                className="hidden sm:block shrink-0 -mt-[18px] sm:-mr-[27px] lg:-mr-[34px] w-[121px] h-[83px] object-contain"
              />
            </div>

            <div className="mt-[36px] lg:mt-[49px]">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
