import CityLandingPage from "@/components/CityLandingPage";
import type { Metadata } from "next";
import { createOpenGraphMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Gebäudeservice in Köln | PARLA GRUPPE",
  },
  description:
    "Professionelle Gebäudeservices in Köln: Gebäudereinigung, Hausmeisterservice, Entrümpelung und Umzugsservice.",
  openGraph: createOpenGraphMetadata("/koeln"),
  alternates: {
    canonical: "/koeln",
  },
};

export default function KoelnPage() {
  return (
    <CityLandingPage
      city="Köln"
      title="Gebäudeservice in Köln"
    />
  );
}
