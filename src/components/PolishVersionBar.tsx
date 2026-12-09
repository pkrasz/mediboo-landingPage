"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LOCALE_STORAGE_KEY = "mb_locale";

// Replaces the old client-side redirect on "/". Shown only to browsers set to Polish
// that have not picked English (via the language switcher or by closing this bar).
// Fixed to the bottom of the viewport so it does not shift page content (no CLS).
export function PolishVersionBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    const prefersPolish = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase().startsWith("pl");

    setIsVisible(prefersPolish && savedLocale !== "en");
  }, []);

  if (!isVisible) {
    return null;
  }

  const dismiss = () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    setIsVisible(false);
  };

  return (
    <div
      lang="pl"
      role="region"
      aria-label="Polska wersja strony"
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
    >
      <div className="flex items-center gap-2 rounded-md border border-border/80 bg-white py-2 pl-4 pr-2 text-sm shadow-card">
        <span aria-hidden="true">🇵🇱</span>
        <Link
          href="/pl/"
          onClick={() => window.localStorage.setItem(LOCALE_STORAGE_KEY, "pl")}
          className="font-medium text-primary hover:underline"
        >
          Polska wersja →
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Zamknij"
          className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-text hover:bg-background hover:text-primary"
        >
          ×
        </button>
      </div>
    </div>
  );
}
