import CityLandingPage from "@/components/CityLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Gebäudeservice in Düsseldorf | PARLA GRUPPE",
  },
  description:
    "PARLA GRUPPE bietet Gebäudereinigung, Hausmeisterservice, Entrümpelung und Umzugsservice in Düsseldorf.",
  alternates: {
    canonical: "/duesseldorf",
  },
};

export default function DuesseldorfPage() {
  return (
    <CityLandingPage
      city="Düsseldorf"
      title="Gebäudeservice in Düsseldorf"
    />
  );
}
