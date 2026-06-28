"use client";

import { useId, useState } from "react";

type InfoTooltipProps = {
  text: string;
  className?: string;
};

export default function InfoTooltip({ text, className = "" }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="Information"
        aria-describedby={tooltipId}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#D6EEF4] bg-[#F5FBFD] text-xs font-black text-[#087EA4] transition hover:border-[#087EA4] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EA4] ${className}`}
      >
        i
      </button>

      <span
        id={tooltipId}
        role="tooltip"
        className={`absolute right-0 top-full z-30 mt-2 w-[min(18rem,calc(100vw-3rem))] rounded-2xl border border-[#D6EEF4] bg-white p-4 text-sm font-semibold leading-6 text-[#052B48]/75 shadow-[0_16px_40px_rgba(5,43,72,0.12)] transition sm:w-72 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {text}
      </span>
    </span>
  );
}
