import "../globals.css";

import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteLayout } from "@/components/SiteLayout";
import { getDictionary } from "@/i18n";
import { createRootMetadata } from "@/lib/metadata";

// Root layout for Polish routes ("/pl/*").
export const metadata = createRootMetadata("pl");

export default function PolishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>
        <GoogleAnalytics />
        <SiteLayout locale="pl" dictionary={getDictionary("pl")}>
          {children}
        </SiteLayout>
      </body>
    </html>
  );
}
