export const locales = ["pl", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

// Home URL per locale: English lives at "/" (canonical), Polish at "/pl/".
export function localeHomePath(locale: Locale) {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function withLocalePrefix(locale: Locale, path = "/") {
  if (path === "/") {
    return localeHomePath(locale);
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // Home-page anchors, e.g. "/#faq" -> "/#faq" (en) or "/pl/#faq" (pl).
  if (normalizedPath.startsWith("/#")) {
    return `${localeHomePath(locale)}${normalizedPath.slice(1)}`;
  }

  return `/${locale}${normalizedPath}`;
}

function isHomePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "");

  return trimmed === "" || (isLocale(trimmed.slice(1)) && trimmed.lastIndexOf("/") === 0);
}

export function switchLocalePath(pathname: string, locale: Locale) {
  if (isHomePath(pathname)) {
    return localeHomePath(locale);
  }

  const segments = pathname.split("/");

  if (segments[1] && isLocale(segments[1])) {
    segments[1] = locale;

    return segments.join("/");
  }

  return withLocalePrefix(locale, pathname);
}
