import BookingCTA from "@/components/BookingCTA";

export default function ContactCTA() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-[32px] bg-[#087EA4] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
        <h2 className="text-3xl font-black leading-tight sm:text-5xl">
          Bereit für eine persönliche Besichtigung?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
          Buchen Sie direkt einen Termin. Wir besprechen Ihr Objekt und die
          passende Lösung persönlich.
        </p>

        <BookingCTA variant="light" className="mt-8 px-8 py-4" />
      </div>
    </section>
  );
}
