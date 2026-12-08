import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

/**
 * Canonical + hreflang alternates for a locale-agnostic path.
 *
 * Index pages live under app/[locale]/ and only receive `params`, so each one
 * exports a small `generateMetadata` that calls this. Detail pages (blog
 * posts) set their own metadata. Relative URLs are resolved against
 * `metadataBase` in app/[locale]/layout.tsx.
 */
export function localeAlternates(path: string, locale: string): Metadata {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = `/${l}${path}`;
  }
  languages["x-default"] = `/${routing.defaultLocale}${path}`;

  return {
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
  };
}
