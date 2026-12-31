"use client";

import { contacts } from "@/utils/constant";
import { useEffect, useMemo, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FillCalenderIcon,
  FillLocation,
  FillUserIcon,
} from "./BookingFormIcons";

const locations = contacts.bookableProperties;

export default function BookingForm() {
  const [location, setLocation] = useState<(typeof locations)[number] | null>(
    null
  );
  const [locationOpen, setLocationOpen] = useState(false);
  const [guestOpen, setGuestOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const today = new Date();

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const locationRef = useRef<HTMLDivElement>(null);
  const guestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (
        locationRef.current &&
        !locationRef.current.contains(e.target as Node)
      )
        setLocationOpen(false);
      if (guestRef.current && !guestRef.current.contains(e.target as Node))
        setGuestOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const filteredLocations = useMemo(
    () =>
      locations.filter((l) =>
        `${l.name} ${l.city}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );
  const formatDate = (date: Date | null) => {
    if (!date) return "";

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const guestLabel = `${adults} Adult${adults !== 1 ? "s" : ""}${children > 0 ? `, ${children} Child${children !== 1 ? "ren" : ""}` : ""}`;

  const handleSearch = () => {
    if (!location) {
      setLocationOpen(true);
      return;
    }

    const checkin = formatDate(startDate);
    const checkout = formatDate(endDate);

    if (location.bookingType === "engine") {
      const params = new URLSearchParams();
      if (checkin) params.set("checkin", checkin);
      if (checkout) params.set("checkout", checkout);
      params.set("adults", String(adults));
      params.set("children", String(children));
      window.open(`${location.bookingHref}?${params.toString()}`, "_blank");
      return;
    }

    const datePart =
      checkin || checkout
        ? ` from ${checkin || "TBD"} to ${checkout || "TBD"}`
        : "";
    const message = `Hi, I'd like to book a stay at ${location.name}${datePart} for ${guestLabel}.`;
    window.open(
      `https://wa.me/${location.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  // Shared field styles
  const fieldCls =
    "relative flex items-center gap-2.5 px-4 h-14 border-r-0 border-y-[0.5px] not-first:border-l-0 border-l  not-last:border-r  border-white/20 cursor-pointer hover:bg-white/5 transition-colors";
  const labelCls = "text-white text-sm font-normal tracking-normal whitespace-nowrap truncate";

  return (
    <div className="flex justify-center w-full">
      {/* Bar */}
      <div className="grid w-full lg:w-fit lg:max-w-full lg:grid-cols-[19.5rem_12.5rem_14.5rem_auto] md:grid-cols-2 grid-cols-1 items-center bg-white/10 backdrop-blur-[2px] ">
        {/* Location */}
        <div
          ref={locationRef}
          role="button"
          tabIndex={0}
          aria-expanded={locationOpen}
          aria-label="Select hotel location"
          className={fieldCls}
          onClick={() => setLocationOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setLocationOpen((o) => !o);
            }
          }}
        >
          <FillLocation />
          <span className={labelCls}>{location?.name || "Find Location"}</span>

          {locationOpen && (
            <div className="absolute left-0 top-full z-50 mt-0.5 w-80 rounded-b-md bg-background text-primary shadow-xl overflow-hidden border border-secondary/20">
              <input
                aria-label="Search locations"
                className="w-full bg-transparent px-4 py-2.5 text-sm outline-none border-b border-secondary/20"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
              {filteredLocations.map((item) => (
                <button
                  type="button"
                  key={item.slug}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation(item);
                    setLocationOpen(false);
                  }}
                  className="block w-full px-4 py-3 text-left text-sm hover:bg-secondary/10 transition-colors"
                >
                  <span className="block font-normal">{item.name}</span>
                  <span className="block text-xs text-foreground/80">
                    {item.city} · {item.ctaLabel}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Guests */}
        <div
          ref={guestRef}
          role="button"
          tabIndex={0}
          aria-expanded={guestOpen}
          aria-label="Select guests"
          className={fieldCls}
          onClick={() => setGuestOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setGuestOpen((o) => !o);
            }
          }}
        >
          <FillUserIcon />
          <span className={labelCls}>
            {adults || children ? guestLabel : "Select Guests"}
          </span>

          {guestOpen && (
            <div
              className="absolute left-0 top-full z-50 mt-0.5 w-64 rounded-b-md bg-background text-primary p-4 shadow-xl border border-secondary/20"
              onClick={(e) => e.stopPropagation()}
            >
              <GuestRow
                label="Adults"
                value={adults}
                min={1}
                onChange={setAdults}
              />
              <GuestRow
                label="Children"
                value={children}
                min={0}
                onChange={setChildren}
              />
            </div>
          )}
        </div>

        {/* Dates */}
        <div
          className={fieldCls}
          style={{ borderRight: "0.5px solid rgba(255,255,255,0.15)" }}
        >
          <span className="shrink-0">
            <FillCalenderIcon />
          </span>
          <DatePicker
            selected={startDate}
            onChange={(dates: [Date | null, Date | null]) => {
              setStartDate(dates[0]);
              setEndDate(dates[1]);
            }}
            startDate={startDate}
            endDate={endDate}
            selectsRange
            minDate={today}
            placeholderText="Select Dates"
            dateFormat="MMM d, yyyy"
            ariaLabelledBy="booking-dates"
            className="w-full bg-transparent placeholder:text-white text-white text-sm font-normal tracking-normal outline-none cursor-pointer"
            wrapperClassName="w-full min-w-0"
          />
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={handleSearch}
          className="h-14 px-5 bg-[#8b5a43] text-white text-[13px] font-normal tracking-normal uppercase hover:bg-[#734937] transition-colors whitespace-nowrap"
        >
          Find a Room
        </button>
      </div>
    </div>
  );
}

function GuestRow({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between mb-3 last:mb-0">
      <span className="text-sm ">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => value > min && onChange(value - 1)}
          className="w-7 h-7 rounded-full border border-secondary/40 hover:bg-secondary/10 transition flex items-center justify-center text-base leading-none"
        >
          −
        </button>
        <span className="w-4 text-center text-sm">{value}</span>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(value + 1)}
          className="w-7 h-7 rounded-full border border-secondary/40 hover:bg-secondary/10 transition flex items-center justify-center text-base leading-none"
        >
          +
        </button>
      </div>
    </div>
  );
}
