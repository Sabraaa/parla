"use client";

import { useState } from "react";

type SubmitStatus = "idle" | "success" | "error";

type ContactFormProps = {
  className?: string;
  variant?: "card" | "plain";
};

export default function ContactForm({
  className = "",
  variant = "card",
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const formClassName =
    variant === "card"
      ? `box-border w-full min-w-0 max-w-[calc(100vw-2rem)] rounded-[24px] border border-[#D6EEF4] bg-white p-4 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-6 ${className}`
      : `w-full min-w-0 ${className}`;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(form);

    const payload = {
      service: "Kontaktformular",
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
    <form
      onSubmit={handleSubmit}
      className={formClassName}
      style={variant === "card" ? { maxWidth: "calc(100vw - 2rem)" } : undefined}
    >
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label>
          <span className="mb-1.5 block text-xs font-black text-[#052B48]">
            Name
          </span>
          <input
            name="Name"
            placeholder="Ihr Name"
            required
            className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#78909C] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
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
            className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#78909C] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-xs font-black text-[#052B48]">
            E-Mail
          </span>
          <input
            name="E-Mail"
            type="email"
            placeholder="name@email.de"
            required
            className="w-full rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#78909C] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
          />
        </label>

        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-xs font-black text-[#052B48]">
            Nachricht
          </span>
          <textarea
            name="Nachricht"
            rows={3}
            placeholder="Worum geht es?"
            required
            className="min-h-[128px] w-full resize-none rounded-xl border border-[#D6EEF4] bg-[#FAFEFF] px-3.5 py-3 text-sm text-[#052B48] outline-none placeholder:text-[#78909C] focus:border-[#087EA4] focus:ring-2 focus:ring-[#087EA4]/10"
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
          Leider konnte die Anfrage nicht gesendet werden. Bitte versuchen Sie es erneut.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 w-full rounded-full bg-[#087EA4] py-3.5 text-sm font-black text-white shadow-[0_12px_28px_rgba(8,126,164,0.22)] transition hover:bg-[#066B8C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EA4] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Wird gesendet..." : "Anfrage absenden"}
      </button>
    </form>
  );
}
