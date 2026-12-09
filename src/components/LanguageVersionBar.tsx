"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const LOCALE_STORAGE_KEY = "mb_locale";

const VERSIONS = {
  pl: {
    href: "/pl/",
    flag: "🇵🇱",
    label: "Polska wersja →",
    regionLabel: "Polska wersja strony",
    closeLabel: "Zamknij",
  },
  de: {
    href: "/de/",
    flag: "🇩🇪",
    label: "Deutsche Version →",
    regionLabel: "Deutsche Version der Seite",
    closeLabel: "Schließen",
  },
} as const;

type VersionLocale = keyof typeof VERSIONS;

function preferredVersion(): VersionLocale | null {
  const language = (navigator.languages?.[0] ?? navigator.language ?? "").toLowerCase();

  return (Object.keys(VERSIONS) as VersionLocale[]).find((locale) => language.startsWith(locale)) ?? null;
}

// Replaces the old client-side redirect on "/". Shown only to browsers whose first language
// is Polish or German and that have not picked English (via the language switcher or by
// closing this bar). Fixed to the bottom of the viewport so it does not shift page content (no CLS).
export function LanguageVersionBar() {
  const [version, setVersion] = useState<VersionLocale | null>(null);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);

    setVersion(savedLocale === "en" ? null : preferredVersion());
  }, []);

  if (!version) {
    return null;
  }

  const { href, flag, label, regionLabel, closeLabel } = VERSIONS[version];

  const dismiss = () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    setVersion(null);
  };

  return (
    <div
      lang={version}
      role="region"
      aria-label={regionLabel}
      className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
    >
      <div className="flex items-center gap-2 rounded-md border border-border/80 bg-white py-2 pl-4 pr-2 text-sm shadow-card">
        <span aria-hidden="true">{flag}</span>
        <Link
          href={href}
          hrefLang={version}
          onClick={() => window.localStorage.setItem(LOCALE_STORAGE_KEY, version)}
          className="font-medium text-primary hover:underline"
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label={closeLabel}
          className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-sm text-muted-text hover:bg-background hover:text-primary"
        >
          ×
        </button>
      </div>
    </div>
  );
}
