import Whatsapp from "@/components/ContactButton/WhatsApp";
import FooterNew from "@/components/footer/FooterNew";
import GlobalScrollReveal from "@/components/GlobalScrollReveal";
import NavBar from "@/components/navbars/NavBar";
import ImagePopup from "@/components/pop-up/ImagePopup";
import XperiencesPopUp from "@/components/pop-up/XperiencesPopUp";
import { WebContextProvider } from "@/contextApi/WebContext";
import type { Metadata } from "next";
import { Anton } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "./style.scss";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

export const metadata: Metadata = {
  title: "ONEOFF Hotels | Design Hotels in Delhi & Varanasi",
  description:
    "Design-led hotels in South Delhi and Varanasi, each one of a kind. Book direct with ONEOFF.",

  keywords: [
    "ONEOFF Hotels",
    "ONEOFF hospitality",
    "design hotels india",
    "delhi design hotel",
    "varanasi design hotel",
  ],

  alternates: {
    canonical: "https://oneoffhotels.com/",
  },

  openGraph: {
    type: "website",
    title: "ONEOFF Hotels | Design Hotels in Delhi & Varanasi",
    description:
      "Design-led hotels in South Delhi and Varanasi, each one of a kind. Book direct with ONEOFF.",
    url: "https://oneoffhotels.com/",
    siteName: "ONEOFF Hotels",
    images: [
      {
        url: "https://oneoffhotels.com/video/ONE-OFF-GK-MAIN-VIDEO.png",
        width: 1200,
        height: 630,
        alt: "ONEOFF Hotels",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ONEOFF Hotels | Design Hotels in Delhi & Varanasi",
    description:
      "Design-led hotels in South Delhi and Varanasi, each one of a kind. Book direct with ONEOFF.",
    images: ["https://oneoffhotels.com/video/ONE-OFF-GK-MAIN-VIDEO.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  metadataBase: new URL("https://oneoffhotels.com/"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="p:domain_verify"
          content="143ac45682ac63ebaf178364749edffc"
        />
        <meta
          name="google-site-verification"
          content="1tbGiCs0plnO5lUBv0sskMUFSaHxUab6aN66pWD-R-4"
        />
        <link rel="preconnect" href="https://media.eazotel.com" />
        <link rel="dns-prefetch" href="https://media.eazotel.com" />
      </head>
      <body
        className={`${anton.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <WebContextProvider>
          <GlobalScrollReveal />
          <NavBar />
          {children}
          <FooterNew />
          <Whatsapp />
          <XperiencesPopUp />
          <ImagePopup />
        </WebContextProvider>

        {/* <!-- Eazbot Script (Next.js) --> */}
        <Script id="chatbot-config" strategy="afterInteractive">
          {`
            window.eazbotConfig = {
              ndid: "ecb52f46-ee8b-4b1a-a2b4-05cfaafa6c54",
              hid: "77433588",
            };
          `}
        </Script>
        <Script
          src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
          strategy="afterInteractive"
        />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn8a4qj2f");`}
        </Script>

        {/* <!-- Google Analytics 4 --> */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1XWQ5W2T84"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-1XWQ5W2T84');
          `}
        </Script>
      </body>
    </html>
  );
}
