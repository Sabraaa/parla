"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BookingCTA from "@/components/BookingCTA";
import BookingSection from "@/components/BookingSection";
import Link from "next/link";

type ServicePageProps = {
  title: string;
  description: string;
  subServices: string[];
};

export default function ServicePage({
  title,
  description,
  subServices,
}: ServicePageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(form);

    const payload = {
      service: title,
      name: String(formData.get("Name") || ""),
      phone: String(formData.get("Telefon") || ""),
      email: String(formData.get("E-Mail") || ""),
      message: String(formData.get("Nachricht") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      console.log("Contact API response", result);

      if (!response.ok || result.success !== true) {
        throw new Error("Request failed");
      }

      setSubmitStatus("success");
      form.reset();
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5FBFD] text-[#052B48]">
      <Navbar />

      <section className="px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#087EA4]">
              Leistung
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
              {title}
            </h1>

            <p className="mt-5 max-w-3xl leading-8 text-[#506878]">
              {description}
            </p>

            <BookingCTA className="mt-6" />
          </div>

          <div className="mt-6 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-black">Enthaltene Leistungen</h2>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {subServices.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl bg-[#F5FBFD] px-4 py-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF8FB] text-xs font-black text-[#087EA4]">
                    ✓
                  </span>
                  <span className="text-sm font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <section className="mt-10 px-0">
            <div className="grid min-w-0 gap-5 lg:grid-cols-2 lg:items-stretch lg:gap-8">
              <div
                className="box-border flex h-full w-full min-w-0 max-w-[calc(100vw-2rem)] flex-col rounded-[28px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6"
                style={{ maxWidth: "calc(100vw - 2rem)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#087EA4]">
                  Nachricht senden
                </p>

                <h2 className="mt-3 text-2xl font-black sm:text-3xl">
                  Kontakt aufnehmen
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#506878]">
                  Senden Sie uns Ihre Anfrage. Wir melden uns schnellstmöglich
                  bei Ihnen zurück.
                </p>

                <form onSubmit={handleSubmit} className="mt-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Name
                    </label>
                    <input
                      name="Name"
                      type="text"
                      placeholder="Ihr Name"
                      className="w-full rounded-xl border border-[#D6EEF4] px-4 py-3 text-sm outline-none placeholder:text-[#78909C] focus:border-[#087EA4]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Telefon
                    </label>
                    <input
                      name="Telefon"
                      type="tel"
                      placeholder="Telefonnummer"
                      className="w-full rounded-xl border border-[#D6EEF4] px-4 py-3 text-sm outline-none placeholder:text-[#78909C] focus:border-[#087EA4]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold">
                      E-Mail
                    </label>
                    <input
                      name="E-Mail"
                      type="email"
                      placeholder="name@email.de"
                      className="w-full rounded-xl border border-[#D6EEF4] px-4 py-3 text-sm outline-none placeholder:text-[#78909C] focus:border-[#087EA4]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold">
                      Gewünschte Leistung
                    </label>
                    <input
                      name="Leistung"
                      value={title}
                      readOnly
                      className="w-full rounded-xl border border-[#D6EEF4] bg-[#F5FBFD] px-4 py-3 text-sm font-semibold"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold">
                      Nachricht
                    </label>
                    <textarea
                      name="Nachricht"
                      rows={5}
                      placeholder="Beschreiben Sie kurz Ihr Anliegen..."
                      className="w-full resize-none rounded-xl border border-[#D6EEF4] px-4 py-3 text-sm outline-none placeholder:text-[#78909C] focus:border-[#087EA4]"
                    />
                  </div>
                </div>

                {submitStatus === "success" && (
                  <p className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
                    Vielen Dank! Ihre Anfrage wurde erfolgreich gesendet.
                  </p>
                )}

                {submitStatus === "error" && (
                  <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                    Leider konnte die Anfrage nicht gesendet werden. Bitte
                    versuchen Sie es erneut.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-5 w-full rounded-full bg-[#087EA4] py-3.5 text-sm font-black text-white shadow-[0_12px_28px_rgba(8,126,164,0.22)] transition hover:bg-[#066B8C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EA4] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
                </button>
              </form>

              </div>

              <BookingSection />
            </div>

            <div className="mt-6 text-center">
                <Link
                  href="/leistungen"
                  className="text-sm font-bold text-[#087EA4] hover:text-[#052B48]"
                >
                  ← Zurück zu allen Leistungen
                </Link>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
}
