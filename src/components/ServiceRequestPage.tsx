"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BookingCTA from "@/components/BookingCTA";
import ServiceAreas from "@/components/ServiceAreas";

type Feature = {
  title: string;
  description: string;
};

type Service = {
  title: string;
  description: string;
};

type ServiceRequestPageProps = {
  badge: string;
  title: string;
  description: string;
  serviceName: string;
  features: Feature[];
  servicesTitle: string;
  services: Service[];
  isUnavailable?: boolean;
  unavailableText?: string;
};

export default function ServiceRequestPage({
  badge,
  title,
  description,
  serviceName,
  features,
  servicesTitle,
  services,
  isUnavailable = false,
  unavailableText = "Der Umzugsservice ist aktuell nicht verfügbar.",
}: ServiceRequestPageProps) {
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
      service: serviceName,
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

  if (isUnavailable) {
    return (
      <main className="min-h-screen overflow-x-hidden bg-[#F5FBFD] text-[#052B48]">
        <Navbar />

        <section className="px-4 pt-24 pb-14 sm:px-6 sm:pt-32 sm:pb-20">
          <div className="mx-auto max-w-3xl rounded-[28px] border border-[#D6EEF4] bg-white p-5 text-center shadow-[0_14px_35px_rgba(5,43,72,0.05)] sm:p-8">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
              Bald verfügbar
            </p>

            <h1 className="mt-3 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
              {unavailableText}
            </h1>
          </div>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5FBFD] text-[#052B48]">
      <Navbar />

      <section className="px-4 pt-24 pb-14 sm:px-6 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[28px] border border-[#D6EEF4] bg-white p-5 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-8 lg:p-10">
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full border border-[#D6EEF4] bg-[#F5FBFD] px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
                {badge}
              </span>

              <h1 className="mt-4 text-[30px] font-black leading-[1.12] tracking-tight text-[#052B48] sm:text-5xl">
                {title}
              </h1>

              <p className="mt-4 text-[15px] leading-7 text-[#052B48]/70 sm:text-base sm:leading-8">
                {description}
              </p>

              {isUnavailable ? (
                <p className="mt-6 w-fit rounded-full border border-[#D6EEF4] bg-[#F5FBFD] px-4 py-3 text-sm font-black text-[#087EA4]">
                  {unavailableText}
                </p>
              ) : (
                <div className="mt-6">
                  <BookingCTA />
                </div>
              )}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#D6EEF4] bg-[#FAFEFF] p-4"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF8FB] text-[#087EA4]">
                    ✓
                  </div>

                  <h3 className="text-sm font-black text-[#052B48]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#052B48]/65">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <section className="mt-10 sm:mt-12">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
                  Leistungen
                </p>
                <h2 className="mt-2 text-2xl font-black text-[#052B48] sm:text-3xl">
                  {servicesTitle}
                </h2>
              </div>

              <p className="max-w-md text-sm leading-7 text-[#052B48]/65">
                {isUnavailable
                  ? "Die Leistung bleibt zur Übersicht sichtbar, ist aktuell aber nicht buchbar."
                  : "Wählen Sie die passende Leistung aus und buchen Sie direkt einen Besichtigungstermin."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-[24px] border border-[#D6EEF4] bg-white p-5 shadow-[0_12px_30px_rgba(5,43,72,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(5,43,72,0.08)]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5FBFD] text-lg font-black text-[#087EA4]">
                    ✦
                  </div>

                  <h3 className="text-base font-black text-[#052B48]">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#052B48]/65">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {isUnavailable ? (
            <section className="mt-10 rounded-[28px] border border-[#D6EEF4] bg-white p-5 text-center shadow-[0_14px_35px_rgba(5,43,72,0.05)] sm:mt-12 sm:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
                Bald verfügbar
              </p>

              <h2 className="mt-3 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
                {unavailableText}
              </h2>
            </section>
          ) : (
            <section className="mt-10 sm:mt-12">
              <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                <div className="rounded-[28px] border border-[#D6EEF4] bg-white p-5 shadow-[0_14px_35px_rgba(5,43,72,0.05)] sm:p-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
                    Anfrage
                  </p>

                  <h2 className="mt-2 text-2xl font-black leading-tight text-[#052B48] sm:text-3xl">
                    Besichtigungstermin für {serviceName} buchen
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-[#052B48]/65">
                    Beschreiben Sie kurz Ihr Anliegen. Die PARLA GRUPPE meldet
                    sich schnellstmöglich bei Ihnen zurück.
                  </p>

                  <BookingCTA fullWidth className="mt-5" />

                  <div className="mt-5 rounded-2xl border border-[#D6EEF4] bg-[#F5FBFD] p-4 text-sm leading-7 text-[#052B48]/70">
                    <p>
                      <strong className="text-[#052B48]">Mobil:</strong> 0176
                      57855797
                    </p>
                    <p>
                      <strong className="text-[#052B48]">E-Mail:</strong>{" "}
                      info@parla-gruppe.de
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="rounded-[28px] border border-[#D6EEF4] bg-white p-4 shadow-[0_14px_35px_rgba(5,43,72,0.06)] sm:p-6"
                >
                <div className="grid gap-3.5">
                  <label>
                    <span className="mb-1.5 block text-xs font-black text-[#052B48]">
                      Gewünschte Leistung
                    </span>
                    <input
                      name="Leistung"
                      value={serviceName}
                      readOnly
                      className="w-full rounded-xl border border-[#D6EEF4] bg-[#F5FBFD] px-3.5 py-3 text-sm font-semibold text-[#052B48] outline-none"
                    />
                  </label>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <label>
                      <span className="mb-1.5 block text-xs font-black text-[#052B48]">
                        Name
                      </span>
                      <input
                        name="Name"
                        placeholder="Ihr Name"
                        required
                        className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#8CA0AD] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
                      />
                    </label>

                    <label>
                      <span className="mb-1.5 block text-xs font-black text-[#052B48]">
                        Telefon
                      </span>
                      <input
                        name="Telefon"
                        type="tel"
                        placeholder="Telefonnummer"
                        className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#8CA0AD] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
                      />
                    </label>
                  </div>

                  <label>
                    <span className="mb-1.5 block text-xs font-black text-[#052B48]">
                      E-Mail-Adresse
                    </span>
                    <input
                      name="E-Mail"
                      type="email"
                      placeholder="name@email.de"
                      required
                      className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#8CA0AD] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
                    />
                  </label>

                  <label>
                    <span className="mb-1.5 block text-xs font-black text-[#052B48]">
                      Nachricht
                    </span>
                    <textarea
                      name="Nachricht"
                      rows={4}
                      placeholder="Beschreiben Sie kurz Ihr Anliegen..."
                      required
                      className="w-full resize-none rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#8CA0AD] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
                    />
                  </label>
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
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#087EA4] px-6 py-3.5 text-sm font-black text-white shadow-[0_12px_28px_rgba(8,126,164,0.22)] transition hover:bg-[#066B8C] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
                </button>
                </form>
              </div>
            </section>
          )}
        </div>
      </section>

      <ServiceAreas className="pt-0" />

      <Footer />
    </main>
  );
}
