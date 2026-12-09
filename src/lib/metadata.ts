import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import {
  APPLE_APP_STORE_ID,
  HOME_DESCRIPTION_EN,
  HOME_DESCRIPTION_PL,
  HOME_TITLE_EN,
  HOME_TITLE_PL,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

type LocalizedUrls = {
  en: string;
  pl: string;
};

interface PageMetadataOptions {
  title: string;
  description: string;
  canonical: string;
  locale: Locale;
  localizedUrls: LocalizedUrls;
  openGraph?: boolean;
  includeAppleSmartBanner?: boolean;
}

function toAbsoluteUrl(path: string) {
  if (!path || path === "/") {
    return SITE_URL;
  }

  return `${SITE_URL}${path}`;
}

function toOpenGraphLocale(locale: Locale) {
  return locale === "pl" ? "pl_PL" : "en_US";
}

export function buildLocalizedAlternates(urls: LocalizedUrls) {
  return {
    en: toAbsoluteUrl(urls.en),
    "en-US": toAbsoluteUrl(urls.en),
    pl: toAbsoluteUrl(urls.pl),
    "pl-PL": toAbsoluteUrl(urls.pl),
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
  includeAppleSmartBanner = true,
}: PageMetadataOptions): Metadata {
  const imageUrl = toAbsoluteUrl(OG_IMAGE_PATH);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: buildLocalizedAlternates(localizedUrls),
    },
    openGraph: openGraph
      ? {
          title,
          description,
          url: canonical,
          type: "website",
          siteName: SITE_NAME,
          locale: toOpenGraphLocale(locale),
          images: [
            {
              url: imageUrl,
              width: OG_IMAGE_WIDTH,
              height: OG_IMAGE_HEIGHT,
              alt: `${SITE_NAME} social sharing image`,
            },
          ],
        }
      : undefined,
    twitter: openGraph
      ? {
          card: "summary_large_image",
          title,
          description,
          images: [imageUrl],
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

export function createHomeMetadata(locale: Locale): Metadata {
  if (locale === "pl") {
    return createPageMetadata({
      title: HOME_TITLE_PL,
      description: HOME_DESCRIPTION_PL,
      canonical: toAbsoluteUrl("/pl/"),
      locale,
      localizedUrls: {
        en: "/",
        pl: "/pl/",
      },
      openGraph: true,
    });
  }

  return createPageMetadata({
    title: HOME_TITLE_EN,
    description: HOME_DESCRIPTION_EN,
    canonical: SITE_URL,
    locale,
    localizedUrls: {
      en: "/",
      pl: "/pl/",
    },
    openGraph: true,
  });
}

const ICONS_VERSION = "20260316";

// Shared by both root layouts ((en) and (pl) route groups). Pages override title, description and alternates.
export function createRootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: locale === "pl" ? HOME_TITLE_PL : HOME_TITLE_EN,
    description: locale === "pl" ? HOME_DESCRIPTION_PL : HOME_DESCRIPTION_EN,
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
