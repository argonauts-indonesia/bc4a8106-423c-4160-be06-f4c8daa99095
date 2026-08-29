import type { MetadataRoute } from "next";

import { absoluteUrl, isSiteIndexable } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        ...(isSiteIndexable ? { allow: "/" } : { disallow: "/" }),
      },
    ],
    ...(isSiteIndexable ? { sitemap: absoluteUrl("/sitemap.xml") } : {}),
  };
}
