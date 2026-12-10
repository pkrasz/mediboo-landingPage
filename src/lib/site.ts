import de from "@/i18n/de.json";
import type { Locale } from "@/i18n/config";

export const SITE_NAME = "MediBoo";
export const SITE_URL = "https://mediboo.app";
export const HOME_TITLE_EN = "MediBoo – Family Health Journal";
export const HOME_TITLE_PL = "MediBoo – Dziennik zdrowia rodziny";
// DE title/description: mediboo-growth/seo/landing-de.md §2.
export const HOME_TITLE_DE = "Fiebertagebuch-App für Kinder: Fieber & Medikamente | MediBoo";
export const HOME_DESCRIPTION_EN =
  "MediBoo helps you track symptoms, medications, doctor visits and health history for your whole family.";
export const HOME_DESCRIPTION_PL =
  "MediBoo pomaga śledzić objawy, leki, wizyty lekarskie i historię zdrowia całej rodziny.";
export const HOME_DESCRIPTION_DE = de.metadata.siteDescription;

export const HOME_TITLES: Record<Locale, string> = {
  en: HOME_TITLE_EN,
  pl: HOME_TITLE_PL,
  de: HOME_TITLE_DE,
};
export const HOME_DESCRIPTIONS: Record<Locale, string> = {
  en: HOME_DESCRIPTION_EN,
  pl: HOME_DESCRIPTION_PL,
  de: HOME_DESCRIPTION_DE,
};

// Open Graph / Twitter share images per locale.
// EN: 1200x630 brand card from Brand (source: mediboo-growth/seo/og-image-en-1200x630.source.py).
// DE: the same card with the German tagline (mediboo-growth/seo/og-image-de-1200x630.png).
// PL: portrait app screenshot (840x1612) until a PL card exists.
export const OG_IMAGES = {
  de: {
    path: "/og-image-de.png",
    width: 1200,
    height: 630,
    alt: "MediBoo – Gesundheitstagebuch für die ganze Familie",
  },
  en: {
    path: "/og-image-en.png",
    width: 1200,
    height: 630,
    alt: "MediBoo app mascot Boo with the MediBoo name",
  },
  pl: {
    path: "/og-image.png",
    width: 840,
    height: 1612,
    alt: "MediBoo social sharing image",
  },
} as const;
export const APP_ICON_PATH = "/icons/mediboo-icon-512.png";
export const SUPPORT_EMAIL = "mediboo.apps@gmail.com";

export const APPLE_APP_STORE_ID =
  process.env.NEXT_PUBLIC_APPLE_APP_ID?.trim() || "6759815272";
export const APPLE_APP_STORE_URL = `https://apps.apple.com/app/id${APPLE_APP_STORE_ID}`;

// Currency for the free-app Offer in JSON-LD: EUR for the German page, USD elsewhere.
export const OFFER_CURRENCY: Record<Locale, string> = { en: "USD", pl: "USD", de: "EUR" };

// Public brand profiles (source: mediboo-growth/rynek-usa/dane-social.md). Used for Organization.sameAs.
export const SOCIAL_PROFILE_URLS = [
  "https://www.youtube.com/channel/UCCWRDp6LGkaeE_VhY1rhCpw",
  "https://www.instagram.com/medibooapp/",
  "https://www.tiktok.com/@medibooapp",
  "https://www.facebook.com/people/MediBoo/61595290105065/",
];

// App Store Connect campaign tracking (provider token from ASC, mt=8 = iOS app).
// `ct` (max 40 chars) identifies the source, e.g. "landing_hero_pl".
export const APPLE_CAMPAIGN_PROVIDER_TOKEN = "128602784";
export const appStoreCampaignUrl = (campaign: string) =>
  `https://apps.apple.com/app/apple-store/id${APPLE_APP_STORE_ID}?pt=${APPLE_CAMPAIGN_PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign.slice(0, 40))}&mt=8`;
