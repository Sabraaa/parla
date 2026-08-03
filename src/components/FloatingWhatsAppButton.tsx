export default function FloatingWhatsAppButton() {
  return (
    <a
      href="https://wa.me/491715176165"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="PARLA GRUPPE per WhatsApp kontaktieren"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] right-3 npm  z-[60] flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.34)] transition hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:right-5 sm:h-14 sm:w-14"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 sm:h-7 sm:w-7"
        fill="none"
      >
        <path
          d="M12 3.5a8.5 8.5 0 0 0-7.28 12.88L3.75 20.25l3.98-1.04A8.5 8.5 0 1 0 12 3.5Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.9"
        />
        <path
          d="M8.86 8.1c.18-.4.36-.41.53-.41h.45c.15 0 .38.05.58.46.2.42.68 1.63.74 1.75.06.12.1.27.02.43-.09.17-.13.27-.26.42l-.38.45c-.13.13-.26.28-.11.55.14.27.64 1.07 1.39 1.74.96.86 1.77 1.13 2.04 1.27.27.14.43.12.59-.07.16-.18.68-.8.86-1.07.18-.27.36-.23.61-.14.25.09 1.56.74 1.83.87.27.13.45.2.52.31.07.11.07.65-.16 1.28-.23.63-1.35 1.2-1.88 1.24-.5.04-1.15.06-1.86-.12-.43-.11-.98-.32-1.69-.62-2.96-1.28-4.89-4.25-5.04-4.45-.14-.2-1.2-1.59-1.2-3.04 0-1.44.76-2.15 1.03-2.44Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
