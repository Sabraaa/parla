import CalPopupButton from "@/components/CalPopupButton";

type BookingSectionProps = {
  className?: string;
};

export default function BookingSection({ className = "" }: BookingSectionProps) {
  return (
    <section
      className={`box-border flex h-full w-full min-w-0 max-w-[calc(100vw-2rem)] flex-col rounded-[28px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6 ${className}`}
      style={{ maxWidth: "calc(100vw - 2rem)" }}
    >
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
          Terminbuchung
        </p>

        <h2 className="mt-3 break-words text-[25px] font-black leading-tight text-[#052B48] sm:text-3xl">
          Kostenlosen Besichtigungstermin buchen
        </h2>

        <p className="mt-3 break-words text-sm leading-7 text-[#052B48]/70">
          Wählen Sie einen freien Termin für eine kostenlose Besichtigung
          innerhalb von 24 Stunden.
        </p>
      </div>

      <div className="mt-6 flex flex-1 flex-col gap-6 lg:justify-between">
        <div className="rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD] p-4">
          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#087EA4]">
            Kostenlos & unverbindlich
          </p>

          <p className="mt-2 text-sm font-semibold leading-6 text-[#052B48]/72">
            Direkt einen passenden Vor-Ort-Termin auswählen.
          </p>

          <div className="mt-4">
            <CalPopupButton className="w-full sm:w-full" />
          </div>
        </div>

        <div className="rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD] p-4">
          <h3 className="text-sm font-black text-[#052B48]">
            Nach der Besichtigung
          </h3>

          <p className="mt-2 text-sm leading-7 text-[#052B48]/68">
            Wir prüfen die Gegebenheiten vor Ort und besprechen anschließend mit
            Ihnen ein faires und unverbindliches Angebot.
          </p>
        </div>
      </div>
    </section>
  );
}
