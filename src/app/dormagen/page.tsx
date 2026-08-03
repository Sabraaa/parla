import CityLandingPage from "@/components/CityLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Gebäudeservice in Dormagen | PARLA GRUPPE",
  },
  description:
    "PARLA GRUPPE ist Ihr Ansprechpartner für Gebäudereinigung, Hausmeisterservice, Entrümpelung und Umzugsservice in Dormagen.",
  alternates: {
    canonical: "/dormagen",
  },
};

export default function DormagenPage() {
  return (
    <CityLandingPage
      city="Dormagen"
      title="Gebäudeservice in Dormagen"
    />
  );
}
