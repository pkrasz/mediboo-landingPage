import Link from "next/link";
import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

// Styled 404 inside the English root layout. With several root layouts ((en), (pl), (de)) Next.js 14
// cannot render a custom global not-found, so scripts/copy-404.mjs copies this page to out/404.html
// after the build (GitHub Pages serves that file for unknown URLs).
export const metadata: Metadata = {
  title: `Page not found | ${SITE_NAME}`,
  robots: { index: false, follow: true },
};

export default function PageNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-6 text-center text-text">
      <p className="text-sm font-medium text-muted-text">404</p>
      <h1 className="text-3xl font-semibold text-primary">Page not found</h1>
      <p className="text-muted-text">
        <Link href="/" className="font-medium text-primary hover:underline">
          Go to the MediBoo home page
        </Link>
        {" · "}
        <Link
          href="/pl/"
          hrefLang="pl"
          lang="pl"
          className="font-medium text-primary hover:underline"
        >
          Strona główna po polsku
        </Link>
        {" · "}
        <Link
          href="/de/"
          hrefLang="de"
          lang="de"
          className="font-medium text-primary hover:underline"
        >
          Startseite auf Deutsch
        </Link>
      </p>
    </div>
  );
}
