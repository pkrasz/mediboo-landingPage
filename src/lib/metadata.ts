import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { localeHomePath } from "@/i18n/config";
import { APPLE_APP_STORE_ID, HOME_DESCRIPTIONS, HOME_TITLES, OG_IMAGES, SITE_NAME, SITE_URL } from "@/lib/site";

// Language versions of a page. Subpages exist in en/pl only; home pages also have de.
type LocalizedUrls = {
  en: string;
  pl: string;
  de?: string;
};

interface PageMetadataOptions {
  title: string;
  description: string;
  canonical: string;
  locale: Locale;
  // Omit for single-language pages (e.g. the EN-only /guides/): no hreflang alternates are emitted.
  localizedUrls?: LocalizedUrls;
  openGraph?: boolean;
  ogType?: "website" | "article";
  includeAppleSmartBanner?: boolean;
}

function toAbsoluteUrl(path: string) {
  if (!path || path === "/") {
    return SITE_URL;
  }

  return `${SITE_URL}${path}`;
}

const OPEN_GRAPH_LOCALES: Record<Locale, string> = { en: "en_US", pl: "pl_PL", de: "de_DE" };

// hreflang uses bare language codes (en, pl, de) so every region (en-GB, de-AT, de-CH…) matches.
export function buildLocalizedAlternates(urls: LocalizedUrls) {
  return {
    en: toAbsoluteUrl(urls.en),
    pl: toAbsoluteUrl(urls.pl),
    ...(urls.de ? { de: toAbsoluteUrl(urls.de) } : {}),
    "x-default": toAbsoluteUrl(urls.en),
  };
}

export function createPageMetadata({
  title,
  description,
  canonical,
  locale,
  localizedUrls,
  openGraph = false,
  ogType = "website",
  includeAppleSmartBanner = true,
}: PageMetadataOptions): Metadata {
  const ogImage = OG_IMAGES[locale];
  const imageUrl = toAbsoluteUrl(ogImage.path);

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(localizedUrls ? { languages: buildLocalizedAlternates(localizedUrls) } : {}),
    },
    openGraph: openGraph
      ? {
          title,
          description,
          url: canonical,
          type: ogType,
          siteName: SITE_NAME,
          locale: OPEN_GRAPH_LOCALES[locale],
          images: [
            {
              url: imageUrl,
              width: ogImage.width,
              height: ogImage.height,
              alt: ogImage.alt,
            },
          ],
        }
      : undefined,
    twitter: openGraph
      ? {
          card: "summary_large_image",
          title,
          description,
          images: [{ url: imageUrl, alt: ogImage.alt }],
        }
      : undefined,
    other:
      includeAppleSmartBanner && APPLE_APP_STORE_ID
        ? {
            "apple-itunes-app": `app-id=${APPLE_APP_STORE_ID}`,
          }
        : undefined,
  };
}

const HOME_URLS: LocalizedUrls = { en: "/", pl: "/pl/", de: "/de/" };

export function createHomeMetadata(locale: Locale): Metadata {
  return createPageMetadata({
    title: HOME_TITLES[locale],
    description: HOME_DESCRIPTIONS[locale],
    canonical: toAbsoluteUrl(localeHomePath(locale)),
    locale,
    localizedUrls: HOME_URLS,
    openGraph: true,
  });
}

const ICONS_VERSION = "20260316";

// Shared by the root layouts of the (en), (pl) and (de) route groups. Pages override title, description and alternates.
export function createRootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: HOME_TITLES[locale],
    description: HOME_DESCRIPTIONS[locale],
    manifest: `/site.webmanifest?v=${ICONS_VERSION}`,
    icons: {
      icon: [
        { url: `/icons/mediboo-favicon.ico?v=${ICONS_VERSION}`, sizes: "any" },
        {
          url: `/icons/mediboo-favicon-16x16.png?v=${ICONS_VERSION}`,
          sizes: "16x16",
          type: "image/png",
        },
        {
          url: `/icons/mediboo-favicon-32x32.png?v=${ICONS_VERSION}`,
          sizes: "32x32",
          type: "image/png",
        },
        { url: `/icons/mediboo-icon-192.png?v=${ICONS_VERSION}`, sizes: "192x192", type: "image/png" },
        { url: `/icons/mediboo-icon-512.png?v=${ICONS_VERSION}`, sizes: "512x512", type: "image/png" },
      ],
      shortcut: [{ url: `/icons/mediboo-favicon.ico?v=${ICONS_VERSION}` }],
      apple: [
        {
          url: `/icons/mediboo-apple-touch-icon.png?v=${ICONS_VERSION}`,
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
  };
}

export { toAbsoluteUrl };
