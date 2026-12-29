import Link from "next/link";
import { Container, Section } from "@/components/sectionComponents";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found | ONEOFF Hotels",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section className="min-h-[70vh] flex items-center justify-center bg-background">
      <Container>
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <p className="text-secondary tracking-widest uppercase text-sm font-semibold">
            404 — Page Not Found
          </p>
          <h1 className="font-anton text-primary text-4xl md:text-6xl tracking-wider uppercase">
            We couldn&apos;t find that page
          </h1>
          <p className="text-foreground md:text-lg">
            The page you&apos;re looking for may have moved or doesn&apos;t
            exist. Explore our hotels or reach out to our team below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Link
              href="/"
              className="px-6 py-3 bg-primary text-white text-sm tracking-widest uppercase hover:bg-secondary transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/the-south-delhi-edition/"
              className="px-6 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-white transition-colors"
            >
              South Delhi
            </Link>
            <Link
              href="/one-off-x/"
              className="px-6 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-white transition-colors"
            >
              ONEOFF X
            </Link>
            <Link
              href="/one-off-dashashwamedh/"
              className="px-6 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-white transition-colors"
            >
              Dashashwamedh
            </Link>
            <Link
              href="/contact-us/"
              className="px-6 py-3 bg-secondary text-white text-sm tracking-widest uppercase hover:bg-primary transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
