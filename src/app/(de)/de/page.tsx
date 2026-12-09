import { LandingPage } from "@/components/LandingPage";
import { StructuredData } from "@/components/StructuredData";
import { getDictionary } from "@/i18n";
import { createHomeMetadata } from "@/lib/metadata";

const locale = "de";
const dictionary = getDictionary(locale);

export const metadata = createHomeMetadata(locale);

export default function GermanHomePage() {
  return (
    <>
      <StructuredData locale={locale} />
      <LandingPage locale={locale} dictionary={dictionary} />
    </>
  );
}
