export const SITE_NAME = "MediBoo";
export const SITE_URL = "https://mediboo.app";
export const HOME_TITLE_EN = "MediBoo – Family Health Journal";
export const HOME_TITLE_PL = "MediBoo – Dziennik zdrowia rodziny";
export const HOME_DESCRIPTION_EN =
  "MediBoo helps you track symptoms, medications, doctor visits and health history for your whole family.";
export const HOME_DESCRIPTION_PL =
  "MediBoo pomaga śledzić objawy, leki, wizyty lekarskie i historię zdrowia całej rodziny.";
export const OG_IMAGE_PATH = "/og-image.png";
// Real pixel size of public/og-image.png (portrait app screenshot). A 1200x630 card is still to be designed.
export const OG_IMAGE_WIDTH = 840;
export const OG_IMAGE_HEIGHT = 1612;
export const APP_ICON_PATH = "/icons/mediboo-icon-512.png";
export const SUPPORT_EMAIL = "mediboo.apps@gmail.com";

export const APPLE_APP_STORE_ID =
  process.env.NEXT_PUBLIC_APPLE_APP_ID?.trim() || "6759815272";
export const APPLE_APP_STORE_URL = `https://apps.apple.com/app/id${APPLE_APP_STORE_ID}`;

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
