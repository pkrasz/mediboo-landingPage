import { LandingPage } from "@/components/LandingPage";
import { PolishVersionBar } from "@/components/PolishVersionBar";
import { StructuredData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import { createHomeMetadata } from "@/lib/metadata";

const locale = "en";
const dictionary = getDictionary(locale);

export const metadata = createHomeMetadata(locale);

// "/" serves the full English landing as static HTML (no client-side redirect).
// Polish-language browsers get a dismissible link to /pl/ instead.
export default function Home() {
  return (
    <>
      <StructuredData locale={locale} />
      <LandingPage locale={locale} dictionary={dictionary} />
      <PolishVersionBar />
    </>
  );
}
