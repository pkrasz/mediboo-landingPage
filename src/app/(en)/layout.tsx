import "../globals.css";

import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteLayout } from "@/components/SiteLayout";
import { getDictionary } from "@/i18n";
import { createRootMetadata } from "@/lib/metadata";

// Root layout for English routes ("/" and "/en/*"). Polish routes have their own
// root layout in (pl) so that <html lang> is correct in the static HTML.
export const metadata = createRootMetadata("en");

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics />
        <SiteLayout locale="en" dictionary={getDictionary("en")}>
          {children}
        </SiteLayout>
      </body>
    </html>
  );
}
