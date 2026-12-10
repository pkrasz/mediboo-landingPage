"use client";

import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { getLocaleAssets } from "@/lib/assets";
import { appStoreCampaignUrl } from "@/lib/site";

interface GuideDownloadButtonProps {
  guideId: string;
  href: string;
  label: string;
}

// Printable download. Sends a GA4 `file_download` with link_text = guide id, so reports can count
// downloads per guide (an enhanced-measurement file_download, if enabled, carries the visible text instead).
export function GuideDownloadButton({ guideId, href, label }: Readonly<GuideDownloadButtonProps>) {
  const fileName = href.split("/").pop() ?? href;

  return (
    <a
      href={href}
      download
      onClick={() =>
        trackEvent("file_download", {
          file_name: fileName,
          file_extension: "pdf",
          link_text: guideId,
          link_url: href,
        })
      }
      className="inline-flex items-center rounded-md bg-primary px-5 py-3 text-base font-semibold text-white shadow-card transition hover:opacity-90 motion-reduce:transition-none"
    >
      {label}
    </a>
  );
}

interface GuideAppStoreButtonProps {
  guideId: string;
  campaign: string;
}

export function GuideAppStoreButton({ guideId, campaign }: Readonly<GuideAppStoreButtonProps>) {
  const assets = getLocaleAssets("en");

  return (
    <a
      href={appStoreCampaignUrl(campaign)}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEvent("app_store_click", { location: `guide_${guideId}`, locale: "en" })}
      className="inline-flex rounded-md shadow-card transition-opacity hover:opacity-90"
      aria-label="Download on the App Store"
    >
      <Image
        src={assets.appStoreBadge}
        alt="Download on the App Store"
        width={120}
        height={40}
        className="h-auto w-[160px] rounded-md sm:w-[172px]"
      />
    </a>
  );
}
