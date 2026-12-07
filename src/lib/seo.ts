import type { Metadata } from "next";

export const siteUrl = "https://www.parla-gruppe.de";

const openGraphDefaults = {
  title: "PARLA GRUPPE",
  description:
    "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",
  siteName: "PARLA GRUPPE",
  locale: "de_DE",
  type: "website" as const,
  images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "PARLA GRUPPE",
    },
  ],
};

export function createOpenGraphMetadata(
  pathname: string,
): NonNullable<Metadata["openGraph"]> {
  return {
    ...openGraphDefaults,
    url: new URL(pathname, siteUrl).toString(),
  };
}
