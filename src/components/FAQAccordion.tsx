"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [showAll, setShowAll] = useState(false);
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set());

  return (
    <>
      <div id="faq-list" className="divide-y divide-white/12">
        {items.map((item, index) => {
          const isInitiallyHidden = index >= 3 && !showAll;
          const isOpen = openItems.has(index);

          return (
            <details
              key={item.question}
              open={isOpen}
              onToggle={(event) => {
                const detailsIsOpen = event.currentTarget.open;

                setOpenItems((current) => {
                  const next = new Set(current);

                  if (detailsIsOpen) {
                    next.add(index);
                  } else {
                    next.delete(index);
                  }

                  return next;
                });
              }}
              className={`group ${isInitiallyHidden ? "hidden" : ""}`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-black leading-6 text-white marker:hidden sm:py-6 sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[#67D4EE] transition duration-200 ${
                    isOpen
                      ? "rotate-180 border-[#087EA4]/60 bg-[#087EA4]/20"
                      : "border-white/15 bg-white/5"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.4"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>

              <div className="pb-5 pr-12 sm:pb-6">
                <p className="max-w-3xl text-sm leading-7 text-white/72">
                  {item.answer}
                </p>
              </div>
            </details>
          );
        })}
      </div>

      <button
        type="button"
        aria-controls="faq-list"
        aria-expanded={showAll}
        onClick={() => setShowAll((current) => !current)}
        className="mt-6 inline-flex rounded-full border border-[#087EA4]/50 bg-[#087EA4]/16 px-5 py-3 text-sm font-black text-white transition hover:border-[#67D4EE]/70 hover:bg-[#087EA4]/28 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67D4EE]"
      >
        {showAll ? "Weniger anzeigen" : "Weitere Fragen anzeigen"}
      </button>
    </>
  );
}
