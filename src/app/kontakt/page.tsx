import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import BookingSection from "@/components/BookingSection";
import ServiceAreas from "@/components/ServiceAreas";

export const metadata: Metadata = {
  title: {
    absolute: "Kontakt | PARLA GRUPPE Gebäudeservice",
  },
  description:
    "Kontaktieren Sie PARLA GRUPPE für ein Angebot zu Gebäudereinigung, Hausmeisterservice, Entrümpelung oder Umzugsservice.",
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
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
              Kontakt
            </p>

            <h1 className="mt-3 text-[29px] font-black leading-[1.12] tracking-tight text-[#052B48] sm:text-5xl">
              Kontakt aufnehmen
            </h1>

            <p className="mt-4 text-sm leading-7 text-[#052B48]/70 sm:text-base sm:leading-8">
              Schreiben Sie uns eine Nachricht. Wir melden uns schnellstmöglich
              bei Ihnen zurück.
            </p>

            <div className="mt-5 flex flex-col justify-center gap-2 text-sm leading-7 text-[#052B48]/72 sm:flex-row sm:gap-5">
              <p>
                <strong className="text-[#052B48]">Mobil:</strong> 0176
                57855797
              </p>
              <p>
                <strong className="text-[#052B48]">E-Mail:</strong>{" "}
                info@parla-gruppe.de
              </p>
            </div>
          </div>

          <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-start lg:gap-8">
            <ContactForm />
            <BookingSection />
          </div>
        </div>
      </section>

      <ServiceAreas className="pt-0" />

      <Footer />
    </main>
  );
}
