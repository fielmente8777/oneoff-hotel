"use client";
import { contacts } from "@/utils/constant";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";

function Whatsapp() {
  const pathName = usePathname();

  const whatsAppLink =
    pathName === "/the-south-delhi-edition/"
      ? contacts.whatsAppCta.delhi
      : contacts.whatsAppCta.reservations;

  if (pathName === "/thank-you/") {
    return null;
  }
  return (
    <div className={`fixed bottom-18 left-3 z-20 cursor-pointer`}>
      <Link
        href={whatsAppLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with ONEOFF Hotels on WhatsApp"
        className="w-12 h-12 rounded-full flex items-center justify-center bg-green-600 hover:bg-green-700 transition-all hover:shadow-2xl"
      >
        <FaWhatsapp size={29} color="white" />
        <span className="sr-only">Chat on WhatsApp</span>
      </Link>
    </div>
  );
}

export default Whatsapp;
