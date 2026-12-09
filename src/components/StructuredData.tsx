import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import {
  APP_ICON_PATH,
  APPLE_APP_STORE_URL,
  HOME_DESCRIPTION_EN,
  HOME_DESCRIPTION_PL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILE_URLS,
} from "@/lib/site";

interface StructuredDataProps {
  locale: Locale;
}

// JSON-LD for the home pages: MobileApplication + Organization + FAQPage.
// Intentionally no aggregateRating/review until there are real App Store ratings to show.
export function StructuredData({ locale }: Readonly<StructuredDataProps>) {
  const dictionary = getDictionary(locale);
  const pageUrl = locale === "pl" ? `${SITE_URL}/pl/` : `${SITE_URL}/`;
  const iconUrl = `${SITE_URL}${APP_ICON_PATH}`;

  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: iconUrl,
        width: 512,
        height: 512,
      },
      sameAs: [APPLE_APP_STORE_URL, ...SOCIAL_PROFILE_URLS],
    },
    {
      "@type": "MobileApplication",
      "@id": `${pageUrl}#app`,
      name: SITE_NAME,
      applicationCategory: "MedicalApplication",
      operatingSystem: "iOS",
      url: pageUrl,
      inLanguage: locale,
      description: locale === "pl" ? HOME_DESCRIPTION_PL : HOME_DESCRIPTION_EN,
      image: iconUrl,
      screenshot: `${SITE_URL}/images/heroDeviceView_${locale}.png`,
      downloadUrl: APPLE_APP_STORE_URL,
      installUrl: APPLE_APP_STORE_URL,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: {
        "@type": "Person",
        name: "Paweł Kraszewski",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: locale,
      mainEntity: dictionary.landing.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
