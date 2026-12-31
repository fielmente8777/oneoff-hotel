"use client";

import { ArrowUpRight } from "@/components/navbars/NavBar";
import useClickOutside from "@/hooks/useClickOutside";
import { contacts } from "@/utils/constant";
import axios from "axios";
import Image from "next/image";
import React, { useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface HotelOption {
  label: string;
  meta?: string;
}

const properties: HotelOption[] = [
  { label: "ONEOFF DOWNTOWN", meta: "Varanasi" },
  { label: "ONEOFF : THE SOUTH DELHI EDITION", meta: "New Delhi" },
  { label: "ONEOFF X", meta: "Varanasi" },
  { label: "ONEOFF DASHASHWAMEDH", meta: "Varanasi" },
  { label: "ONEOFF Jaipur", meta: "Coming soon" },
];

const formatDateLabel = (date: Date | null) => {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [property, setProperty] = useState<HotelOption | null>(null);
  const [hotelOpen, setHotelOpen] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const hotelRef = useRef<HTMLDivElement | null>(null);
  const datePickerRef = useRef<DatePicker | null>(null);
  const today = new Date();

  useClickOutside(hotelRef, () => {
    if (hotelOpen) setHotelOpen(false);
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!name.trim() || phone.replace(/\D/g, "").length < 8) {
      setStatus("error");
      setFeedback("Please enter your name and a valid phone number.");
      return;
    }

    const datesLabel = startDate
      ? endDate
        ? `${formatDateLabel(startDate)} – ${formatDateLabel(endDate)}`
        : formatDateLabel(startDate)
      : "Flexible";

    setStatus("loading");
    try {
      const selectedProperty = property ? property.label : "Not specified";
      const { data } = await axios.post(
        "https://gn.eazotel.com/api/v1/public/leads",
        {
          domain: contacts.formDomain,
          email: contacts.emails[1],
          name: name.trim(),
          phone: phone.trim(),
          message: `Property: ${selectedProperty}\nDates: ${datesLabel}\nMessage: ${message.trim()}`,
          source: "Contact Page Enquiry Form",
          sourceUrl: window.location.href,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (data?.success) {
        setStatus("success");
        setFeedback(
          "Thank you! Your enquiry has been received. Our reservations team will reach out shortly."
        );
        setName("");
        setPhone("");
        setProperty(null);
        setStartDate(null);
        setEndDate(null);
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(
          data?.message ||
            "Could not submit your enquiry right now. Please email bookings@oneoffhotels.com."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Could not submit your enquiry right now. Please email bookings@oneoffhotels.com or message us on WhatsApp."
      );
    }
  };

  const fieldTextCls = "text-[16px] tracking-normal leading-[26px]";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="grid md:grid-cols-2 grid-cols-1 gap-x-[37px] gap-y-[36px] md:gap-y-[44px]">
        {/* Full name * */}
        <div className="relative border-b border-primary/55 pb-[14px]">
          <input
            type="text"
            name="name"
            aria-label="Full name"
            placeholder="Full name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={`w-full bg-transparent text-primary placeholder:text-primary placeholder:text-[16px] outline-none ${fieldTextCls}`}
          />
        </div>

        {/* Phone number * */}
        <div className="relative border-b border-primary/55 pb-[14px]">
          <input
            type="tel"
            name="phone"
            aria-label="Phone number"
            placeholder="Phone number *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className={`w-full bg-transparent text-primary placeholder:text-primary placeholder:text-[16px] outline-none ${fieldTextCls}`}
          />
        </div>

        {/* Select hotel — Custom Boutique Dropdown matching sitewide forms */}
        <div
          ref={hotelRef}
          className={`relative border-b border-primary/55 pb-[14px] ${
            hotelOpen ? "z-50" : "z-20"
          }`}
        >
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={hotelOpen}
            onClick={() => setHotelOpen((prev) => !prev)}
            className={`w-full flex items-center justify-between gap-3 bg-transparent text-left text-primary outline-none ${fieldTextCls}`}
          >
            <span className="truncate">
              {property ? property.label : "Select hotel"}
            </span>
            <Image
              src="/contact-us/icons/chevron-down.svg"
              alt=""
              width={20}
              height={20}
              unoptimized
              aria-hidden="true"
              className={`shrink-0 transition-transform duration-300 ${
                hotelOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            role="listbox"
            aria-label="Select hotel"
            className={`absolute top-full left-0 right-0 mt-2 z-50 bg-background border border-secondary/35 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
              hotelOpen
                ? "max-h-72 opacity-100 pointer-events-auto overflow-y-auto"
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <ul className="divide-y divide-secondary/15">
              {properties.map((item) => {
                const isSelected = property?.label === item.label;
                return (
                  <li key={item.label} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => {
                        setProperty(item);
                        setHotelOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-200 ${
                        isSelected
                          ? "bg-secondary text-background"
                          : "text-primary hover:bg-secondary/10"
                      }`}
                    >
                      <span className="text-sm font-medium tracking-wide">
                        {item.label}
                      </span>
                      {item.meta && (
                        <span
                          className={`text-[11px] uppercase tracking-wider shrink-0 ${
                            isSelected ? "text-background/85" : "text-secondary"
                          }`}
                        >
                          {item.meta}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Preferred dates — Interactive React DatePicker */}
        <div className="relative z-30 border-b border-primary/55 pb-[14px]">
          <DatePicker
            ref={datePickerRef}
            selected={startDate}
            onChange={(dates: [Date | null, Date | null]) => {
              setStartDate(dates[0]);
              setEndDate(dates[1]);
            }}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            minDate={today}
            placeholderText="Preferred dates"
            dateFormat="MMM d, yyyy"
            ariaLabelledBy="enquiry-preferred-dates"
            className={`w-full bg-transparent pr-7 text-primary placeholder:text-primary placeholder:text-[16px] outline-none cursor-pointer ${fieldTextCls}`}
            wrapperClassName="w-full"
            popperClassName="!z-50"
          />
          <button
            type="button"
            onClick={() => datePickerRef.current?.setOpen(true)}
            aria-label="Open date picker"
            className="absolute right-0 top-[2px] cursor-pointer hover:opacity-75 transition-opacity"
          >
            <Image
              src="/contact-us/icons/calendar.svg"
              alt=""
              width={22}
              height={22}
              unoptimized
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Message */}
        <div className="md:col-span-2 relative z-0 border-b border-primary/55 pb-[12px]">
          <textarea
            name="message"
            aria-label="Message"
            rows={2}
            placeholder="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`w-full bg-transparent text-primary placeholder:text-primary placeholder:text-[16px] outline-none resize-none ${fieldTextCls}`}
          />
        </div>
      </div>

      {/* Signature .book_now sliding-arrow button matching sitewide CTAs */}
      <button
        type="submit"
        disabled={status === "loading"}
        aria-label={status === "loading" ? "Sending..." : "Send Enquiry"}
        data-label={status === "loading" ? "SENDING..." : "SEND ENQUIRY"}
        className="book_now mt-[28px] grid grid-cols-[2.5fr_.85fr] items-center justify-center !w-[14rem] !h-12 disabled:opacity-60"
      >
        <span className="text-primary span1"></span>
        <span className="span2">
          <ArrowUpRight />
        </span>
      </button>

      {feedback && (
        <p
          role="status"
          className={`mt-4 text-sm ${status === "success" ? "text-green-800" : "text-red-700"}`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
