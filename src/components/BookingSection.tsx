const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

type BookingSectionProps = {
  className?: string;
};

export default function BookingSection({ className = "" }: BookingSectionProps) {
  return (
    <section
      className={`rounded-[28px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6 ${className}`}
    >
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#087EA4]">
        Terminbuchung
      </p>

      <h2 className="mt-3 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
        Besichtigungstermin buchen
      </h2>

      <p className="mt-3 text-sm leading-7 text-[#052B48]/70">
        Wählen Sie einen freien Termin für eine kostenlose Besichtigung
        innerhalb von 24 Stunden.
      </p>

      {bookingUrl ? (
        <div className="mt-5 overflow-hidden rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD]">
          <iframe
            src={bookingUrl}
            title="Besichtigungstermin buchen"
            className="h-[560px] w-full border-0"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD] p-4">
          <div className="rounded-xl bg-white p-4 shadow-[0_10px_24px_rgba(5,43,72,0.05)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#087EA4]">
                  Nächste Termine
                </p>
                <p className="mt-1 text-sm font-black text-[#052B48]">
                  Diese Woche
                </p>
              </div>
              <span className="rounded-full bg-[#EAF8FB] px-3 py-1 text-xs font-black text-[#087EA4]">
                Platzhalter
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-black text-[#052B48]">
              {["Mo", "Di", "Mi"].map((day) => (
                <div
                  key={day}
                  className="rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-2 py-3"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {["09:00", "11:30", "14:00", "16:30"].map((time) => (
                <button
                  key={time}
                  type="button"
                  className="rounded-xl border border-[#087EA4]/30 bg-white px-4 py-3 text-sm font-black text-[#087EA4]"
                >
                  {time} Uhr
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs leading-6 text-[#052B48]/60">
              Kalender-Link wird über NEXT_PUBLIC_BOOKING_URL eingebunden,
              sobald der Anbieter final feststeht.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
