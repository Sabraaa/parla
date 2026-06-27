import Link from "next/link";
import { BOOKING_URL } from "@/lib/booking";

type BookingCTAProps = {
  className?: string;
  fullWidth?: boolean;
  variant?: "primary" | "light";
};

export default function BookingCTA({
  className = "",
  fullWidth = false,
  variant = "primary",
}: BookingCTAProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-full px-5 py-3.5 text-center text-sm font-black transition";
  const widthClass = fullWidth ? "w-full" : "";
  const variantClass =
    variant === "light"
      ? "bg-white text-[#052B48] shadow-[0_12px_28px_rgba(255,255,255,0.16)] hover:bg-[#F5FBFD]"
      : "bg-[#087EA4] text-white shadow-[0_12px_30px_rgba(8,126,164,0.22)] hover:bg-[#066B8C]";

  return (
    <Link
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} ${widthClass} ${variantClass} ${className}`}
    >
      Kostenlosen Besichtigungstermin buchen
    </Link>
  );
}
