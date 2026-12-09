import "../globals.css";

import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteLayout } from "@/components/SiteLayout";
import { getDictionary } from "@/i18n";
import { createRootMetadata } from "@/lib/metadata";

// Root layout for the German home page ("/de/"). German subpages fall back to /en/*.
export const metadata = createRootMetadata("de");

export default function GermanRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>
        <GoogleAnalytics />
        <SiteLayout locale="de" dictionary={getDictionary("de")}>
          {children}
        </SiteLayout>
      </body>
    </html>
  );
}
