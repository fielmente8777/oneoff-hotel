import EnquiryForm from "@/components/forms/EnquiryForm";
import { AddressIcon, EmailIcon, PhoneIcon } from "@/utils/Icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import Banner from "./components/Banner";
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
      <Banner {...contactUsPageData.bannerData} />
      <div className="md:grid grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-secondary items-start">
        {/* left side */}
        <div className="space-y-4 p-6 md:p-10">
          <h2 className="text-lg uppercase tracking-wider">
            {contactUsData.title}
          </h2>

          <h3 className="md:text-5xl text-3xl text-primary font-anton tracking-wider">
            {contactUsData.subTitle}
          </h3>

          <div className="relative w-full aspect-[4/2]">
            <Image
              src="/Contact-Form-Image.png"
              alt="Contact ONEOFF Hotels"
              className="object-contain"
              fill
            />
          </div>

          <div className="pt-4">
            <h3 className="text-2xl font-anton uppercase tracking-wider text-primary mb-2">
              Send an Enquiry
            </h3>
            <p className="text-sm text-foreground mb-4">
              Enquiries go directly to our reservations team (
              <Link
                href={`mailto:${contactUsData.email}`}
                className="underline text-secondary"
              >
                {contactUsData.email}
              </Link>
              ).
            </p>
            <EnquiryForm />
          </div>
        </div>

        {/* right side */}
        <div className="p-6 md:p-10">
          <ul className="divide-y divide-secondary">
            <li className="flex flex-col gap-3 py-6">
              <span className="flex items-center gap-2 text-2xl font-anton uppercase tracking-wider">
                <EmailIcon />
                Email Address:
              </span>
              <Link
                href={`mailto:${contactUsData.email}`}
                className="text-lg text-primary hover:text-secondary transition-colors"
              >
                {contactUsData.email}
              </Link>
            </li>

            <li className="flex flex-col gap-3 py-6">
              <span className="flex items-center gap-2 text-2xl font-anton uppercase tracking-wider">
                <PhoneIcon />
                Phone Numbers:
              </span>
              <ul className="space-y-2">
                {contactUsData.phones.map((phone) => (
                  <li key={phone.label} className="text-lg text-primary">
                    <span className="font-semibold">{phone.label}: </span>
                    {/^[+\d]/.test(phone.number) ? (
                      <Link
                        href={`tel:${phone.number}`}
                        className="hover:text-secondary transition-colors"
                      >
                        {phone.number}
                      </Link>
                    ) : (
                      <span className="text-foreground">{phone.number}</span>
                    )}
                  </li>
                ))}
              </ul>
              <Link
                href={contactUsData.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-fit px-5 py-2.5 bg-green-600 text-white text-sm uppercase tracking-wider hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <FaWhatsapp size={18} />
                WhatsApp Reservations
              </Link>
            </li>

            <li className="flex flex-col gap-4 py-6">
              <span className="flex items-center gap-2 text-2xl font-anton uppercase tracking-wider">
                <AddressIcon />
                Our Addresses:
              </span>
              <div className="space-y-4">
                {contactUsData.addresses.map((loc) => (
                  <div key={loc.name} className="space-y-1">
                    <p className="font-semibold text-primary text-base">
                      {loc.name}
                    </p>
                    {loc.link ? (
                      <Link
                        href={loc.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base text-foreground hover:text-secondary underline-offset-4 hover:underline transition-colors"
                      >
                        {loc.address}
                      </Link>
                    ) : (
                      <p className="text-base text-foreground">{loc.address}</p>
                    )}
                  </div>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
