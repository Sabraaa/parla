import Link from "next/link";
import BookingCTA from "@/components/BookingCTA";
import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="bg-white px-4 pt-20 pb-10 sm:px-6 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="mx-auto mb-4 max-w-fit rounded-full border border-[#D6EEF4] bg-[#F5FBFD] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#087EA4] sm:mx-0 sm:text-xs sm:tracking-[0.2em]">
              Gebäudeservice in Düsseldorf, Köln, Dormagen & Umgebung
            </p>

            <h1 className="text-[30px] font-black leading-[1.1] text-[#052B48] sm:text-5xl lg:text-6xl">
              Professioneller Service für Gebäude und Entrümpelung
            </h1>

            <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-[#052B48]/72 sm:text-lg lg:mx-0">
              Die Parla Gruppe ist Ihr zuverlässiger Partner für
              Gebäudereinigung, Hausmeisterservice und Entrümpelung.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <BookingCTA>Jetzt Termin buchen</BookingCTA>

              <Link
                href="/leistungen"
                className="rounded-full border border-[#087EA4] bg-white px-5 py-3.5 text-center text-sm font-bold text-[#052B48] transition hover:bg-[#F5FBFD]"
              >
                Unsere Leistungen
              </Link>
            </div>
          </div>

          <HeroSlider />
        </div>
      </div>
    </section>
  );
}
