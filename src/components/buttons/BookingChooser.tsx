"use client";

import { contacts } from "@/utils/constant";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "../navbars/NavBar";

interface BookingChooserProps {
  label?: string;
  variant?: "primary" | "secondary";
  className?: string;
  hide?: boolean;
  align?: "left" | "right";
  direction?: "down" | "up";
}

const BookingChooser: React.FC<BookingChooserProps> = ({
  label = "Find a Room",
  variant = "primary",
  className = "",
  hide = false,
  align = "right",
  direction = "down",
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const alignCls = align === "right" ? "right-0" : "left-0";
  const dirCls = direction === "up" ? "bottom-full mb-2" : "top-full mt-2";

  return (
    <div
      ref={wrapperRef}
      className={`relative ${hide ? "xl:inline-block hidden" : "inline-block"}`}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        data-label={label}
        className={`${variant === "primary" ? "book_now" : "book_now_2"} grid grid-cols-[2.5fr_.85fr] items-center justify-center ${className}`}
      >
        <span className="text-primary span1"></span>
        <span className="span2">
          <ArrowUpRight />
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute ${alignCls} ${dirCls} z-[60] w-72 bg-background text-primary border border-secondary/30 shadow-xl overflow-hidden`}
        >
          <p className="px-4 py-2.5 text-xs uppercase tracking-widest text-secondary border-b border-secondary/20 font-semibold">
            Choose a Property
          </p>
          <ul className="divide-y divide-secondary/15">
            {contacts.bookableProperties.map((property) => (
              <li key={property.slug} role="none">
                <Link
                  role="menuitem"
                  href={property.bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-secondary/10 transition-colors"
                >
                  <span className="flex flex-col text-left">
                    <span className="text-sm font-semibold tracking-wide">
                      {property.name}
                    </span>
                    <span className="text-xs text-foreground/80">
                      {property.city} · {property.ctaLabel}
                    </span>
                  </span>
                  <ArrowUpRight />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default BookingChooser;
