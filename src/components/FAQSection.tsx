import FAQAccordion from "@/components/FAQAccordion";

const faqItems = [
  {
    question: "Welche Dienstleistungen bietet PARLA GRUPPE an?",
    answer:
      "PARLA GRUPPE bietet professionelle Gebäudereinigung, Hausmeisterservice, Entrümpelung und Umzugsservice für private, gewerbliche und verwaltete Objekte an.",
  },
  {
    question: "In welchen Städten ist PARLA GRUPPE tätig?",
    answer:
      "Wir sind vor allem in Düsseldorf, Köln, Dormagen und Umgebung tätig. Je nach Objekt und Anfrage betreuen wir auch Kunden in weiteren umliegenden Städten.",
  },
  {
    question: "Ist die Besichtigung kostenlos?",
    answer:
      "Ja, die Besichtigung ist kostenlos und unverbindlich. Vor Ort prüfen wir den Aufwand und besprechen anschließend ein passendes Angebot.",
  },
  {
    question: "Wie schnell bekomme ich einen Termin?",
    answer:
      "In der Regel können Sie innerhalb kurzer Zeit einen passenden Besichtigungstermin auswählen. Die Terminbuchung erfolgt bequem online.",
  },
  {
    question: "Bietet PARLA GRUPPE regelmäßige Gebäudereinigung an?",
    answer:
      "Ja, wir bieten regelmäßige Reinigungsleistungen für Treppenhäuser, Büroflächen, Gemeinschaftsbereiche und weitere Objektbereiche an.",
  },
  {
    question: "Was umfasst der Hausmeisterservice?",
    answer:
      "Der Hausmeisterservice umfasst unter anderem regelmäßige Objektkontrollen, kleinere Tätigkeiten nach Absprache, die Meldung von Mängeln und die Betreuung von Gemeinschaftsbereichen.",
  },
  {
    question: "Bietet PARLA GRUPPE auch Entrümpelungen an?",
    answer:
      "Ja, wir unterstützen bei Entrümpelungen von Wohnungen, Kellern, Garagen, Lagerräumen und weiteren Bereichen nach vorheriger Besichtigung.",
  },
  {
    question: "Wie kann ich PARLA GRUPPE kontaktieren?",
    answer:
      "Sie können uns über das Kontaktformular, telefonisch, per E-Mail oder direkt über WhatsApp kontaktieren.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-white px-4 py-14 sm:px-6 sm:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      <div className="mx-auto max-w-6xl">
        <div className="rounded-[32px] bg-[#052B48] px-5 py-8 shadow-[0_24px_70px_rgba(5,43,72,0.18)] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#087EA4]" />
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#67D4EE]">
              PARLA GRUPPE
            </p>
          </div>

          <div className="mb-6 max-w-3xl sm:mb-8">
            <h2
              id="faq-heading"
              className="text-3xl font-black leading-tight text-white sm:text-5xl"
            >
              Häufige Fragen
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/68 sm:text-base">
              Klare Antworten zu Leistungen, Einsatzgebieten und der
              kostenlosen Besichtigung.
            </p>
          </div>

          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
