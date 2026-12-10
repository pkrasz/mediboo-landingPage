import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Shared building blocks for the EN-only /guides/ pages (SEO Wave 1, copy: mediboo-growth/seo/guides-wave1/copy-wave1.md).

export const GUIDE_BYLINE = "By the MediBoo team";

export interface GuideMeta {
  path: string; // e.g. "/guides/kids-fever-log/"
  title: string; // <title>
  headline: string; // H1
  description: string;
  datePublished: string; // YYYY-MM-DD
  dateModified: string; // YYYY-MM-DD
}

export function guideUrl(meta: GuideMeta) {
  return `${SITE_URL}${meta.path}`;
}

function formatDate(isoDate: string) {
  return new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function GuideArticle({ meta, children }: Readonly<{ meta: GuideMeta; children: ReactNode }>) {
  return (
    <Container className="py-10 md:py-14">
      <article className="mx-auto max-w-3xl rounded-md bg-white p-6 shadow-card md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Free printable</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-primary md:text-4xl">{meta.headline}</h1>
        <div className="mt-6 space-y-6">{children}</div>
      </article>
      <GuideStructuredData meta={meta} />
    </Container>
  );
}

export function GuideH2({ children }: Readonly<{ children: ReactNode }>) {
  return <h2 className="pt-4 text-2xl font-semibold tracking-tight text-primary">{children}</h2>;
}

export function GuideH3({ children }: Readonly<{ children: ReactNode }>) {
  return <h3 className="text-lg font-semibold text-primary">{children}</h3>;
}

export function GuideP({ children, small = false }: Readonly<{ children: ReactNode; small?: boolean }>) {
  return (
    <p className={small ? "text-sm leading-7 text-muted-text" : "text-base leading-8 text-muted-text"}>{children}</p>
  );
}

export function GuideA({ href, children }: Readonly<{ href: string; children: ReactNode }>) {
  const className = "text-accent underline decoration-accent/40 underline-offset-4";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export function GuideList({ ordered = false, children }: Readonly<{ ordered?: boolean; children: ReactNode }>) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`space-y-3 pl-6 text-base leading-8 text-muted-text ${ordered ? "list-decimal" : "list-disc"}`}>
      {children}
    </Tag>
  );
}

export function GuideTable({ head, rows }: Readonly<{ head: [string, string]; rows: [ReactNode, ReactNode][] }>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-base leading-7 text-muted-text">
        <thead>
          <tr className="border-b-2 border-border">
            <th className="py-2 pr-4 font-semibold text-primary">{head[0]}</th>
            <th className="py-2 font-semibold text-primary">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], index) => (
            <tr key={index} className="border-b border-border align-top">
              <td className="py-3 pr-4 font-semibold text-primary">{a}</td>
              <td className="py-3">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GuideFaq({ items }: Readonly<{ items: { question: string; answer: ReactNode }[] }>) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div key={item.question}>
          <h3 className="text-lg font-semibold text-primary">{item.question}</h3>
          <p className="mt-1 text-base leading-8 text-muted-text">{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

export function GuideFooter({ meta, safetyNote, sources }: Readonly<{ meta: GuideMeta; safetyNote: ReactNode; sources: ReactNode }>) {
  return (
    <div className="mt-4 space-y-4 border-t border-border pt-6">
      <p className="rounded-md bg-secondary/50 p-4 text-sm leading-7 text-primary">{safetyNote}</p>
      <p className="text-sm leading-7 text-muted-text">
        <strong>Sources:</strong> {sources}
      </p>
      <p className="text-sm italic text-muted-text">
        {GUIDE_BYLINE} · Last updated: <time dateTime={meta.dateModified}>{formatDate(meta.dateModified)}</time>
      </p>
    </div>
  );
}

// JSON-LD: Article + BreadcrumbList. Intentionally no MedicalWebPage and no ratings.
function GuideStructuredData({ meta }: Readonly<{ meta: GuideMeta }>) {
  const url = guideUrl(meta);
  const graph = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: meta.headline,
      description: meta.description,
      inLanguage: "en",
      url,
      mainEntityOfPage: url,
      image: `${SITE_URL}/og-image-en.png`,
      datePublished: meta.datePublished,
      dateModified: meta.dateModified,
      author: { "@type": "Organization", name: "MediBoo team", url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: meta.headline, item: url },
      ],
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
