import CalPopupButton from "@/components/CalPopupButton";
import InfoTooltip from "@/components/InfoTooltip";

type BookingSectionProps = {
  className?: string;
};

export default function BookingSection({ className = "" }: BookingSectionProps) {
  return (
    <section
      className={`box-border flex h-full w-full min-w-0 max-w-[calc(100vw-2rem)] flex-col rounded-[24px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6 ${className}`}
      style={{ maxWidth: "calc(100vw - 2rem)" }}
    >
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
          Terminbuchung
        </p>

        <div className="mt-3 inline-flex max-w-full items-start gap-2.5">
          <h2 className="w-fit max-w-[17.5rem] break-words text-[25px] font-black leading-tight text-[#052B48] sm:max-w-[27rem] sm:text-3xl">
            Kostenlosen Besichtigungstermin buchen
          </h2>
          <InfoTooltip text="Wählen Sie einen freien Termin für eine kostenlose Besichtigung innerhalb von 24 Stunden." />
        </div>
      </div>

      <div className="mt-6 flex flex-1 flex-col rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD] p-4 sm:p-5">
        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#087EA4]">
          Kostenlos & unverbindlich
        </p>

        <p className="mt-3 text-base font-black leading-6 text-[#052B48]">
          Direkt einen passenden Vor-Ort-Termin auswählen.
        </p>

        <p className="mt-3 text-sm leading-7 text-[#052B48]/70">
          Wir prüfen die Gegebenheiten vor Ort und besprechen anschließend mit
          Ihnen ein faires und unverbindliches Angebot.
        </p>

        <ul className="mt-5 grid gap-2.5 text-sm font-semibold text-[#052B48]/75">
          <li className="rounded-xl border border-[#D6EEF4] bg-white px-3.5 py-3">
            Freien Termin auswählen
          </li>
          <li className="rounded-xl border border-[#D6EEF4] bg-white px-3.5 py-3">
            Objekt vor Ort besprechen
          </li>
          <li className="rounded-xl border border-[#D6EEF4] bg-white px-3.5 py-3">
            Unverbindliches Angebot erhalten
          </li>
        </ul>

        <div className="mt-auto pt-6">
          <CalPopupButton className="w-full sm:w-full" />
        </div>
      </div>
    </section>
  );
}
