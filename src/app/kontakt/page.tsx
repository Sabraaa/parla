import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import BookingSection from "@/components/BookingSection";
import ServiceAreas from "@/components/ServiceAreas";
import { createOpenGraphMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Kontakt | PARLA GRUPPE Gebäudeservice",
  },
  description:
    "Kontaktieren Sie PARLA GRUPPE für ein Angebot zu Gebäudereinigung, Hausmeisterservice oder Entrümpelung.",
  openGraph: createOpenGraphMetadata("/kontakt"),
  alternates: {
    canonical: "/kontakt",
  },
};

export default function KontaktPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5FBFD] text-[#052B48]">
      <Navbar />

      <section className="px-4 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid min-w-0 gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-8">
            <section
              className="box-border flex h-full w-full min-w-0 max-w-[calc(100vw-2rem)] flex-col rounded-[24px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6"
              style={{ maxWidth: "calc(100vw - 2rem)" }}
            >
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
                Nachricht senden
              </p>

              <h1 className="mt-3 text-[29px] font-black leading-[1.12] tracking-tight text-[#052B48] sm:text-4xl">
                Kontakt aufnehmen
              </h1>

              <p className="mt-3 text-sm leading-7 text-[#052B48]/65">
                Schreiben Sie uns eine Nachricht. Wir melden uns schnellstmöglich
                bei Ihnen zurück.
              </p>

              <ContactForm variant="plain" className="mt-6" />
            </section>

            <BookingSection />
          </div>
        </div>
      </section>

      <ServiceAreas className="pt-0" />

      <Footer />
    </main>
  );
}
