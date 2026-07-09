import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    href: "https://www.instagram.com/parlagruppe",
    label: "PARLA GRUPPE auf Instagram",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
      >
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="12"
          r="3.8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="17.25" cy="6.75" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    href: "https://www.facebook.com/share/17PnC72hMN/?mibextid=wwXIfr",
    label: "PARLA GRUPPE auf Facebook",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
      >
        <path
          d="M14 8.4V10h3l-.45 3H14v7h-3.25v-7H8v-3h2.75V8.1c0-2.65 1.58-4.1 4-4.1 1.15 0 2.35.2 2.35.2v2.65h-1.32C14.47 6.85 14 7.66 14 8.4Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#D6EEF4] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logo-full.png"
              alt="PARLA GRUPPE Gebäudeservice"
              width={320}
              height={180}
              className="h-auto w-44 sm:w-56"
            />

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#052B48]/70">
              Professionelle Gebäudeservices für Unternehmen, Hausverwaltungen
              und Immobilienbesitzer in Köln und Umgebung.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-black text-[#052B48]">Leistungen</h3>
            <ul className="space-y-2.5 text-sm text-[#052B48]/70">
              <li>Gebäudereinigung</li>
              <li>Fensterreinigung</li>
              <li>Büroreinigung</li>
              <li>Hausmeisterservice</li>
              <li>Praxisreinigung</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-black text-[#052B48]">Unternehmen</h3>
            <ul className="space-y-2.5 text-sm text-[#052B48]/70">
              <li>
                <Link href="/unternehmen">Über uns</Link>
              </li>
              <li>
                <Link href="/leistungen">Leistungen</Link>
              </li>
              <li>
                <Link href="/kontakt">Kontakt</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-black text-[#052B48]">Kontakt</h3>
            <ul className="space-y-2.5 text-sm text-[#052B48]/70">
              <li>
                <a href="tel:+491715176165">0171 5176165</a>
              </li>
              <li>
                <a href="mailto:info@parla-gruppe.de">info@parla-gruppe.de</a>
              </li>
              <li>Düsseldorf, Köln, Dormagen & Umgebung</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#D6EEF4] pt-5 text-xs text-[#052B48]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PARLA GRUPPE Gebäudeservice. Alle Rechte vorbehalten.</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex gap-6">
              <Link href="/impressum">Impressum</Link>
              <Link href="/datenschutz">Datenschutz</Link>
            </div>
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6EEF4] text-[#052B48]/60 transition hover:border-[#087EA4]/35 hover:text-[#087EA4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#087EA4]"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
