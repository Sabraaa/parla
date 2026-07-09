const areas = [
  "Düsseldorf",
  "Köln",
  "Dormagen",
  "Neuss",
  "Leverkusen",
  "Mönchengladbach",
  "Krefeld",
  "Ratingen",
  "Meerbusch",
  "Monheim am Rhein",
];

type ServiceAreasProps = {
  className?: string;
};

export default function ServiceAreas({ className = "" }: ServiceAreasProps) {
  return (
    <section className={`bg-[#F5FBFD] px-4 py-14 sm:px-6 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 max-w-3xl">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
            Regional im Einsatz
          </p>

          <h2 className="mt-2 text-2xl font-black leading-tight text-[#052B48] sm:text-4xl">
            Unsere Einsatzgebiete
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#052B48]/65 sm:text-base">
            PARLA GRUPPE betreut private und gewerbliche Kunden zuverlässig im
            Rheinland und in der Umgebung.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {areas.map((area) => (
            <div
              key={area}
              className="flex min-h-12 items-center justify-center rounded-2xl border border-[#D6EEF4] bg-white px-3 py-3 text-center text-xs font-black text-[#052B48] shadow-[0_10px_24px_rgba(5,43,72,0.04)] sm:text-sm"
            >
              {area}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
