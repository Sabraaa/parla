const googleReviewUrl = "https://g.page/r/CaVVDdtSZZuGEBI/review";

export default function GoogleReviewsSection() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="bg-white px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[28px] border border-[#D6EEF4] bg-[#F5FBFD] p-5 shadow-[0_16px_40px_rgba(5,43,72,0.06)] sm:p-7 lg:flex lg:items-center lg:justify-between lg:gap-8 lg:p-9">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAF8FB] text-sm font-black text-[#087EA4]">
                G
              </span>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#087EA4]">
                Google Bewertungen
              </p>
            </div>

            <h2
              id="google-reviews-heading"
              className="text-2xl font-black leading-tight text-[#052B48] sm:text-4xl"
            >
              Kundenbewertungen
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#052B48]/70 sm:text-base">
              Ihre Meinung hilft uns, unseren Service weiter zu verbessern.
              Bewerten Sie PARLA GRUPPE gerne auf Google.
            </p>
          </div>

          <div className="mt-6 flex lg:mt-0 lg:shrink-0">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PARLA GRUPPE auf Google bewerten"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#087EA4] px-6 py-3.5 text-sm font-black text-white shadow-[0_12px_28px_rgba(8,126,164,0.22)] transition hover:bg-[#066B8C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EA4] sm:w-auto"
            >
              Google-Bewertung abgeben
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
