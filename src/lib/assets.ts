import type { Locale } from "@/i18n/config";

const localizedAssets = {
  badges: {
    appStore: {
      pl: "/badges/downloadOnTheAppStore_PL.svg",
      en: "/badges/downloadOnTheAppStore_EN.svg",
      // Official Apple badge (DE, black), from toolbox.marketingtools.apple.com.
      de: "/badges/downloadOnTheAppStore_DE.svg",
    },
    googlePlay: {
      pl: "/badges/waitlistOnGooglePlay_PL.png",
      en: "/badges/waitlistOnGooglePlay_EN.png",
      // No German waitlist badge yet.
      de: "/badges/waitlistOnGooglePlay_EN.png",
    },
  },
  // Hero is 1758x1446 at source; served as WebP at 600w (phones) and 1060w (desktop @2x).
  hero: {
    pl: { small: "/images/heroDeviceView_pl-600.webp", large: "/images/heroDeviceView_pl-1060.webp" },
    en: { small: "/images/heroDeviceView_en-600.webp", large: "/images/heroDeviceView_en-1060.webp" },
    // No German app screenshot yet: the DE page shows the English one.
    de: { small: "/images/heroDeviceView_en-600.webp", large: "/images/heroDeviceView_en-1060.webp" },
  },
  // Full-size PNG of the hero, used as the JSON-LD screenshot.
  heroScreenshot: {
    pl: "/images/heroDeviceView_pl.png",
    en: "/images/heroDeviceView_en.png",
    de: "/images/heroDeviceView_en.png",
  },
  userIdInstruction: {
    pl: "/images/userIdInstruction_pl.png",
    en: "/images/userIdInstruction_en.png",
    de: "/images/userIdInstruction_en.png",
  },
} as const;

export function getLocaleAssets(locale: Locale) {
  return {
    appStoreBadge: localizedAssets.badges.appStore[locale],
    googlePlayBadge: localizedAssets.badges.googlePlay[locale],
    heroImage: {
      src: localizedAssets.hero[locale].large,
      srcSet: `${localizedAssets.hero[locale].small} 600w, ${localizedAssets.hero[locale].large} 1060w`,
      sizes: "(min-width: 1280px) 530px, (min-width: 1024px) 480px, (min-width: 640px) 340px, 300px",
      width: 1060,
      height: 872,
    },
    heroScreenshot: localizedAssets.heroScreenshot[locale],
    userIdInstructionImage: localizedAssets.userIdInstruction[locale],
  };
}
