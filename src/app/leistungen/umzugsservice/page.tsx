import ServiceRequestPage from "@/components/ServiceRequestPage";
import type { Metadata } from "next";
import { createOpenGraphMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Umzugsservice Düsseldorf, Köln, Dormagen & Umgebung | PARLA GRUPPE",
  },
  description:
    "Zuverlässiger Umzugsservice für private und gewerbliche Umzüge in Düsseldorf, Köln, Dormagen und Umgebung.",
  openGraph: createOpenGraphMetadata("/leistungen/umzugsservice"),
  alternates: {
    canonical: "/leistungen/umzugsservice",
  },
};

export default function UmzugsservicePage() {
  return (
    <ServiceRequestPage
      badge="Umzugsservice"
      serviceName="Umzugsservice"
      title="Umzugsservice"
      description="PARLA GRUPPE unterstützt Sie zuverlässig bei privaten und gewerblichen Umzügen. Wir helfen bei der Planung, Organisation und Durchführung Ihres Umzugs und sorgen für einen reibungslosen Ablauf."
      servicesTitle="Unsere Umzugsleistungen"
      features={[
        {
          title: "Sorgfältig geplant",
          description:
            "Wir stimmen den Ablauf passend zu Objekt, Umfang und Termin ab.",
        },
        {
          title: "Zuverlässig umgesetzt",
          description:
            "Unser Team unterstützt beim Tragen, Transport und bei vereinbarten Zusatzarbeiten.",
        },
        {
          title: "Individuell angeboten",
          description:
            "Nach der Besichtigung erhalten Sie ein passendes Angebot für Ihren Umzug.",
        },
      ]}
      services={[
        {
          title: "Privatumzüge",
          description:
            "Unterstützung bei Wohnungs- und Hausumzügen für Privatkunden.",
        },
        {
          title: "Firmenumzüge",
          description:
            "Organisation und Durchführung gewerblicher Umzüge nach Absprache.",
        },
        {
          title: "Transport und Tragearbeiten",
          description:
            "Sicherer Transport sowie zuverlässige Tragehilfe beim Ein- und Auszug.",
        },
        {
          title: "Ein- und Auspacken",
          description:
            "Unterstützung beim Ein- und Auspacken nach vorheriger Absprache.",
        },
        {
          title: "Demontage und Montage",
          description:
            "Demontage und Montage einfacher Möbel nach vorheriger Absprache.",
        },
        {
          title: "Entsorgung nach Absprache",
          description:
            "Entsorgung nicht mehr benötigter Gegenstände im Rahmen des Umzugs.",
        },
        {
          title: "Besichtigung und individuelles Angebot",
          description:
            "Kostenlose Besichtigung und ein Angebot passend zu Aufwand und Umfang.",
        },
      ]}
    />
  );
}
