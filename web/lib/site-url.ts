const fallbackSiteUrl = "http://localhost:3000";

/**
 * Absolute origin used for canonical URLs, Open Graph, robots, and sitemap.
 * The value is environment supplied, so it is validated before use instead of
 * being trusted directly by `new URL()` calls at build time.
 */
function resolveSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SITE_URL is required in production.");
    }

    return fallbackSiteUrl;
  }

  let url: URL;

  try {
    url = new URL(configured);
  } catch {
    throw new Error("SITE_URL must be a valid absolute URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("SITE_URL must use http or https.");
  }

  return url.origin;
}

export const siteUrl = resolveSiteUrl();
export const isSiteIndexable = process.env.ENABLE_INDEXING === "true";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}
