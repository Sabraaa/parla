import CalPopupButton from "@/components/CalPopupButton";

type BookingCTAProps = {
  children?: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  variant?: "primary" | "light";
};

export default function BookingCTA({
  children = "Kostenlosen Besichtigungstermin buchen",
  className = "",
  fullWidth = false,
  variant = "primary",
}: BookingCTAProps) {
  const baseClass =
    "inline-flex items-center justify-center";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <CalPopupButton
      variant={variant === "light" ? "light" : "default"}
      className={`${baseClass} ${widthClass} ${className}`}
    >
      {children}
    </CalPopupButton>
  );
}
