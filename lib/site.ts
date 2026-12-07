const FALLBACK_SITE_URL = "https://parhamforati.com";

/**
 * Canonical origin for metadata, sitemap and robots. Override per environment
 * with NEXT_PUBLIC_SITE_URL (e.g. a preview deployment), no trailing slash.
 */
export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL;
  return url.replace(/\/+$/, "");
}
