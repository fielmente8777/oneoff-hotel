"use client";

import { ArrowUpRight } from "@/components/navbars/NavBar";
import { contacts } from "@/utils/constant";
import axios from "axios";
import React, { useState } from "react";

const properties = [
  "ONEOFF DOWNTOWN",
  "ONEOFF : THE SOUTH DELHI EDITION",
  "ONEOFF X",
  "ONEOFF DASHASHWAMEDH",
  "ONEOFF Jaipur (Coming soon)",
  "ONEOFF Indore (Coming soon)",
];

export default function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [property, setProperty] = useState(properties[0]);
  const [dates, setDates] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!name.trim() || phone.replace(/\D/g, "").length < 8) {
      setStatus("error");
      setFeedback("Please enter your name and a valid phone number.");
      return;
    }

    setStatus("loading");
    try {
      const { data } = await axios.post(
        "https://gn.eazotel.com/api/v1/public/leads",
        {
          domain: contacts.formDomain,
          email: contacts.emails[1],
          name: name.trim(),
          phone: phone.trim(),
          message: `Property: ${property}\nDates: ${dates || "Flexible"}\nMessage: ${message.trim()}`,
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
        setProperty(properties[0]);
        setDates("");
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        <input
          type="text"
          name="name"
          aria-label="Full Name"
          placeholder="Your Name*"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-3 border-b border-secondary bg-transparent outline-none focus:border-primary"
        />
        <input
          type="tel"
          name="phone"
          aria-label="Phone Number"
          placeholder="Phone Number*"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full px-3 py-3 border-b border-secondary bg-transparent outline-none focus:border-primary"
        />
      </div>

      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        <select
          name="property"
          aria-label="Select Property"
          value={property}
          onChange={(e) => setProperty(e.target.value)}
          className="w-full px-3 py-3 border-b border-secondary bg-background outline-none focus:border-primary"
        >
          {properties.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="dates"
          aria-label="Preferred Dates"
          placeholder="Preferred Dates (e.g. 12–15 Jan)"
          value={dates}
          onChange={(e) => setDates(e.target.value)}
          className="w-full px-3 py-3 border-b border-secondary bg-transparent outline-none focus:border-primary"
        />
      </div>

      <textarea
        name="message"
        aria-label="Message"
        rows={3}
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full px-3 py-3 border-b border-secondary bg-transparent outline-none focus:border-primary resize-none"
      />

      <button
        type="submit"
        disabled={status === "loading"}
        aria-label={status === "loading" ? "Sending..." : "Send Enquiry"}
        data-label={status === "loading" ? "Sending..." : "Send Enquiry"}
        className="book_now grid grid-cols-[2.5fr_.85fr] items-center justify-center !w-[14rem] !h-12 disabled:opacity-60"
      >
        <span className="text-primary span1"></span>
        <span className="span2">
          <ArrowUpRight />
        </span>
      </button>

      {feedback && (
        <p
          role="status"
          className={`text-sm ${status === "success" ? "text-green-800" : "text-red-700"}`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
