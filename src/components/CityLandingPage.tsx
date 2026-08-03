import Link from "next/link";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

type CityLandingPageProps = {
  city: "Düsseldorf" | "Köln" | "Dormagen";
  title: string;
};

type Area = {
  label: string;
  href?: string;
};

const services = [
  {
    title: "Gebäudereinigung",
    href: "/leistungen/gebaeudereinigung",
    icon: "01",
    description:
      "Professionelle Reinigung für gepflegte Wohn- und Gewerbeobjekte.",
  },
  {
    title: "Hausmeisterservice",
    href: "/leistungen/hausmeisterservice",
    icon: "02",
    description:
      "Zuverlässige Objektbetreuung für Immobilien und Außenbereiche.",
  },
  {
    title: "Entrümpelung",
    href: "/leistungen/entruempelung",
    icon: "03",
    description:
      "Diskrete Räumungen und fachgerechte Entsorgung nach Absprache.",
  },
  {
    title: "Umzugsservice",
    href: "/leistungen/umzugsservice",
    icon: "04",
    description:
      "Planbare Unterstützung bei privaten und gewerblichen Umzügen.",
  },
];

const areas: Area[] = [
  { label: "Düsseldorf", href: "/duesseldorf" },
  { label: "Köln", href: "/koeln" },
  { label: "Dormagen", href: "/dormagen" },
  { label: "Neuss" },
  { label: "Leverkusen" },
  { label: "Mönchengladbach" },
];

export default function CityLandingPage({ city, title }: CityLandingPageProps) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5FBFD] text-[#052B48]">
      <Navbar />

      <section className="px-4 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16">
        <div className="mx-auto max-w-5xl rounded-[28px] border border-[#D6EEF4] bg-white p-5 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-8 lg:p-10">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
            PARLA GRUPPE vor Ort
          </p>

          <h1 className="mt-4 max-w-3xl text-[32px] font-black leading-[1.1] tracking-tight text-[#052B48] sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-[#052B48]/70 sm:text-base sm:leading-8">
            PARLA GRUPPE bietet zuverlässige Gebäudereinigung,
            Hausmeisterservice, Entrümpelung und Umzugsservice in {city} und
            Umgebung.
          </p>

          <div className="mt-7">
            <BookingCTA>Kostenlosen Besichtigungstermin buchen</BookingCTA>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-black leading-tight text-[#052B48] sm:text-4xl">
            Unsere Leistungen in {city}
          </h2>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex min-h-[230px] flex-col rounded-[24px] border border-[#D6EEF4] bg-[#F5FBFD] p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xs font-black text-[#087EA4]">
                  {service.icon}
                </div>

                <h3 className="mt-5 text-lg font-black text-[#052B48]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#052B48]/68">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-auto pt-5 text-sm font-black text-[#087EA4] transition hover:text-[#052B48]"
                >
                  Mehr erfahren
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl rounded-[26px] border border-[#D6EEF4] bg-white p-5 sm:p-7">
          <h2 className="text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
            Zuverlässiger Service vor Ort
          </h2>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#052B48]/70 sm:text-base sm:leading-8">
            Wir betreuen private, gewerbliche und verwaltete Objekte flexibel
            und zuverlässig. Nach einer kostenlosen Besichtigung erstellen wir
            ein passendes Angebot für Ihr Objekt.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
            Einsatzgebiete
          </p>

          <h2 className="mt-3 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
            In der Region für Sie da
          </h2>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {areas.map((area) =>
              area.href ? (
                <Link
                  key={area.label}
                  href={area.href}
                  aria-current={area.label === city ? "page" : undefined}
                  className="rounded-full border border-[#D6EEF4] bg-[#F5FBFD] px-4 py-2.5 text-xs font-black text-[#052B48] transition hover:border-[#087EA4]/45 hover:text-[#087EA4] aria-[current=page]:border-[#087EA4] aria-[current=page]:bg-[#EAF8FB] aria-[current=page]:text-[#087EA4]"
                >
                  {area.label}
                </Link>
              ) : (
                <span
                  key={area.label}
                  className="rounded-full border border-[#D6EEF4] bg-white px-4 py-2.5 text-xs font-black text-[#052B48]/45"
                >
                  {area.label}
                </span>
              ),
            )}
          </div>

          <p className="mt-4 text-sm font-bold text-[#052B48]/62">
            Weitere Einsatzgebiete folgen.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-5xl rounded-[28px] bg-[#052B48] p-6 text-white shadow-[0_18px_45px_rgba(5,43,72,0.18)] sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-black leading-tight sm:text-4xl">
              Kostenlose Besichtigung vereinbaren
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/72 sm:text-base">
              Wir prüfen Ihr Objekt vor Ort und besprechen anschließend ein
              unverbindliches Angebot.
            </p>
          </div>

          <div className="mt-6 lg:mt-0 lg:shrink-0">
            <BookingCTA variant="light" fullWidth>
              Termin buchen
            </BookingCTA>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
