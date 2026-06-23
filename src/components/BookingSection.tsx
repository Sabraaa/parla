import { BOOKING_URL } from "@/lib/booking";

type BookingSectionProps = {
  className?: string;
};

export default function BookingSection({ className = "" }: BookingSectionProps) {
  return (
    <section
      className={`rounded-[28px] border border-[#D6EEF4] bg-white p-5 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-7 ${className}`}
    >
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
        Terminbuchung
      </p>

      <h2 className="mt-3 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
        Besichtigungstermin innerhalb von 24 Stunden buchen
      </h2>

      <p className="mt-3 text-sm leading-7 text-[#052B48]/70">
        Wählen Sie direkt einen passenden Termin für die Besichtigung. Die finale
        Kalenderverknüpfung wird aktuell vorbereitet.
      </p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD]">
        <iframe
          src={BOOKING_URL}
          title="Besichtigungstermin buchen"
          className="h-[520px] w-full border-0"
          loading="lazy"
        />
      </div>
    </section>
  );
}
