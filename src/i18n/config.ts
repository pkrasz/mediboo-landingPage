export const locales = ["pl", "en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Locales that only have a home page. Their subpages (support, privacy, terms,
// delete-data) fall back to the English pages.
const homeOnlyLocales: readonly Locale[] = ["de"];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function hasSubpages(locale: Locale) {
  return !homeOnlyLocales.includes(locale);
}

// Home URL per locale: English lives at "/" (canonical), other locales at "/<locale>/".
export function localeHomePath(locale: Locale) {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function withLocalePrefix(locale: Locale, path = "/") {
  if (path === "/") {
    return localeHomePath(locale);
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // Home-page anchors, e.g. "/#faq" -> "/#faq" (en), "/pl/#faq" (pl), "/de/#faq" (de).
  if (normalizedPath.startsWith("/#")) {
    return `${localeHomePath(locale)}${normalizedPath.slice(1)}`;
  }

  return `/${hasSubpages(locale) ? locale : defaultLocale}${normalizedPath}`;
}

function isHomePath(pathname: string) {
  const trimmed = pathname.replace(/\/+$/, "");

  return trimmed === "" || (isLocale(trimmed.slice(1)) && trimmed.lastIndexOf("/") === 0);
}

export function switchLocalePath(pathname: string, locale: Locale) {
  // Home pages, and any page when the target locale has no subpages, switch to that locale's home.
  if (isHomePath(pathname) || !hasSubpages(locale)) {
    return localeHomePath(locale);
  }

  const segments = pathname.split("/");

  if (segments[1] && isLocale(segments[1])) {
    segments[1] = locale;

    return segments.join("/");
  }

  // Unprefixed pages (EN-only, e.g. /guides/*) have no translations: stay on the page for EN,
  // go to the locale's home otherwise.
  return locale === defaultLocale ? pathname : localeHomePath(locale);
}
