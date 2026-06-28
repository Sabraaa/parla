"use client";

import { useEffect, useState } from "react";

type CalApi = {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalApi>;
  q?: unknown[][];
};

declare global {
  interface Window {
    Cal?: CalApi;
    __parlaCalScriptReady?: boolean;
  }
}

const CAL_SCRIPT_SRC = "https://app.cal.eu/embed/embed.js";
const CAL_NAMESPACE = "kostenlose-besichtigung";
const CAL_LINK = "parla/kostenlose-besichtigung";
const CAL_CONFIG = {
  layout: "month_view",
  useSlotsViewOnSmallScreen: "true",
  theme: "light",
};

function queueCalCall(api: CalApi, args: IArguments | unknown[]) {
  api.q = api.q || [];
  api.q.push(Array.from(args));
}

function setupCal(setStatus: (status: "ready" | "error") => void) {
  if (typeof window === "undefined") {
    return;
  }

  window.Cal =
    window.Cal ||
    function calEmbedStub(...args: unknown[]) {
      const cal = window.Cal as CalApi;

      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];

        const script = document.createElement("script");
        script.src = CAL_SCRIPT_SRC;
        script.async = true;
        script.onload = () => {
          window.__parlaCalScriptReady = true;
          setStatus("ready");
        };
        script.onerror = () => setStatus("error");
        document.head.appendChild(script);

        cal.loaded = true;
      }

      if (args[0] === "init") {
        const api = function calNamespaceApi(...namespaceArgs: unknown[]) {
          queueCalCall(api, namespaceArgs);
        } as CalApi;
        const namespace = args[1];
        api.q = api.q || [];

        if (typeof namespace === "string") {
          cal.ns = cal.ns || {};
          cal.ns[namespace] = cal.ns[namespace] || api;
          queueCalCall(cal.ns[namespace], args);
          queueCalCall(cal, ["initNamespace", namespace]);
        } else {
          queueCalCall(cal, args);
        }

        return;
      }

      queueCalCall(cal, args);
    };

  window.Cal("init", CAL_NAMESPACE, { origin: "https://app.cal.eu" });
  window.Cal.ns?.[CAL_NAMESPACE]?.("ui", {
    theme: "light",
    cssVarsPerTheme: {
      light: { "cal-brand": "#087EA4" },
      dark: { "cal-brand": "#052B48" },
    },
    hideEventTypeDetails: true,
    layout: "month_view",
  });

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[src="${CAL_SCRIPT_SRC}"]`,
  );

  if (window.__parlaCalScriptReady) {
    setStatus("ready");
    return;
  }

  if (existingScript) {
    existingScript.addEventListener("load", () => setStatus("ready"), {
      once: true,
    });
    existingScript.addEventListener("error", () => setStatus("error"), {
      once: true,
    });
  }
}

type CalPopupButtonProps = {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "default" | "light" | "nav" | "mobileNav";
};

export default function CalPopupButton({
  children = "Termin im Kalender auswählen",
  className = "",
  onClick,
  variant = "default",
}: CalPopupButtonProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    setupCal(setStatus);
  }, []);

  if (status === "error") {
    return (
      <p className="rounded-xl border border-[#D6EEF4] bg-[#F5FBFD] px-4 py-3 text-sm font-bold text-[#052B48]/70">
        Die Online-Terminbuchung ist bald verfügbar.
      </p>
    );
  }

  const variantClassName = {
    default:
      "w-full rounded-full px-5 py-3.5 text-sm font-black sm:w-auto sm:px-6",
    light:
      "rounded-full bg-white px-5 py-3.5 text-sm font-black text-[#052B48] shadow-[0_12px_28px_rgba(255,255,255,0.16)] hover:bg-[#F5FBFD]",
    nav: "rounded-full px-5 py-2.5 text-sm font-bold",
    mobileNav: "w-full rounded-full px-5 py-3 text-sm font-bold",
  }[variant];
  const colorClassName =
    variant === "light"
      ? ""
      : "bg-[#087EA4] text-white shadow-[0_12px_28px_rgba(8,126,164,0.22)] hover:bg-[#066B8C]";

  return (
    <button
      type="button"
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_LINK}
      data-cal-config={JSON.stringify(CAL_CONFIG)}
      aria-busy={status === "loading"}
      onClick={onClick}
      className={`text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EA4] ${colorClassName} ${variantClassName} ${className}`}
    >
      {children}
    </button>
  );
}
