import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyParla from "@/components/WhyParla";
import ServiceAreas from "@/components/ServiceAreas";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import { createOpenGraphMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "PARLA GRUPPE | Gebäudeservice in Düsseldorf, Köln, Dormagen & Umgebung",
  },
  description:
    "Professionelle Gebäudereinigung, Hausmeisterservice und Entrümpelung in Düsseldorf, Köln, Dormagen und Umgebung.",
  openGraph: createOpenGraphMetadata("/"),
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white">
      <Navbar />
      <Hero />
      <WhyParla />
      <ServiceAreas />
      <GoogleReviewsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
