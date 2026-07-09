import ServiceRequestPage from "@/components/ServiceRequestPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Umzugsservice Düsseldorf, Köln, Dormagen & Umgebung | PARLA GRUPPE",
  },
  description:
    "Der Umzugsservice der PARLA GRUPPE ist aktuell nicht verfügbar.",
  alternates: {
    canonical: "/leistungen/umzugsservice",
  },
};

export default function UmzugsservicePage() {
  return (
    <ServiceRequestPage
      badge="Umzugsservice"
      serviceName="Umzugsservice"
      isUnavailable
      unavailableText="Der Umzugsservice ist aktuell nicht verfügbar."
      title="Ihr Umzug in besten Händen."
      description="Diese Leistung bleibt zur Übersicht sichtbar, ist aktuell aber nicht buchbar."
      servicesTitle="Umzugsleistungen im Überblick"
      features={[
        {
          title: "Sicher",
          description: "Sorgfältiger Umgang mit Ihrem Hab und Gut.",
        },
        {
          title: "Erfahren",
          description: "Erfahrenes Team für einen reibungslosen Ablauf.",
        },
        {
          title: "Pünktlich",
          description: "Termingerechte Durchführung nach Plan.",
        },
      ]}
      services={[
        {
          title: "Privatumzüge",
          description: "Umzüge für Singles, Familien und Senioren.",
        },
        {
          title: "Gewerbliche Umzüge",
          description: "Umzüge für Büros, Praxen und Einrichtungen.",
        },
        {
          title: "Transportservice",
          description: "Sicherer Transport Ihrer Möbel und Gegenstände.",
        },
        {
          title: "Planung & Organisation",
          description: "Individuelle Planung für einen stressfreien Umzug.",
        },
        {
          title: "Tragehilfe",
          description: "Professionelle Hilfe beim Tragen und Verladen.",
        },
        {
          title: "Montage & Demontage",
          description:
            "Auf- und Abbau von Möbeln und Einrichtungsgegenständen.",
        },
      ]}
    />
  );
}
