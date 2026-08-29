import type { Metadata } from "next";

import { getSiteContent } from "@/content";
import type { SeoContent } from "@/content/types";

export interface PageMetadataOptions {
  path: string;
  seo: SeoContent;
  /** Set when the SEO title already contains the site name. */
  titleIsComplete?: boolean;
}

export async function buildPageMetadata({
  path,
  seo,
  titleIsComplete = false,
}: PageMetadataOptions): Promise<Metadata> {
  const site = await getSiteContent();
  const completeTitle = titleIsComplete
    ? seo.title
    : `${seo.title} — ${site.seo.siteName}`;

  return {
    title: titleIsComplete ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      description: seo.description,
      locale: site.seo.locale,
      siteName: site.seo.siteName,
      title: { absolute: completeTitle },
      type: "website",
      url: path,
    },
  };
}
