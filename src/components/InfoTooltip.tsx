"use client";

import { useState } from "react";

type InfoTooltipProps = {
  text: string;
};

export default function InfoTooltip({ text }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label="Information"
        onClick={() => setOpen((value) => !value)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#D6EEF4] bg-[#F5FBFD] text-xs font-black text-[#087EA4] transition hover:border-[#087EA4] hover:bg-white"
      >
        i
      </button>

      <span
        className={`absolute left-1/2 top-full z-30 mt-2 w-72 -translate-x-1/2 rounded-2xl border border-[#D6EEF4] bg-white p-4 text-sm font-semibold leading-6 text-[#052B48]/75 shadow-[0_16px_40px_rgba(5,43,72,0.12)] transition ${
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
