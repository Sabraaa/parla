import type { Metadata } from "next";
import Script from "next/script";
import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://parla-gruppe.de"),

  title: {
    default: "PARLA GRUPPE",
    template: "%s | PARLA GRUPPE",
  },

  description:
    "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/logo-navbar.png",
    shortcut: "/logo-navbar.png",
    apple: "/logo-navbar.png",
  },

  openGraph: {
    title: "PARLA GRUPPE",
    description:
      "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",
    url: "https://parla-gruppe.de",
    siteName: "PARLA GRUPPE",
    locale: "de_DE",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PARLA GRUPPE",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PARLA GRUPPE",
    description:
      "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",
    images: ["/og-image.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "PARLA GRUPPE",
  url: "https://parla-gruppe.de",
  telephone: "+491715176165",
  email: "info@parla-gruppe.de",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Am Rath 16",
    postalCode: "41540",
    addressLocality: "Dormagen",
    addressCountry: "DE",
  },
  areaServed: [
    "Düsseldorf",
    "Köln",
    "Dormagen",
    "Neuss",
    "Leverkusen",
    "Mönchengladbach",
  ],
  description:
    "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Gebäudereinigung",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Hausmeisterservice",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Entrümpelung",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Umzugsservice",
      },
    },
  ],
  founder: {
    "@type": "Person",
    name: "Morteza Hassanpour",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <Script id="google-tag-manager" strategy="beforeInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PG2PN57Z');`}
      </Script>
      <body className="min-h-full flex flex-col bg-white text-[#052B48]">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PG2PN57Z"
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
