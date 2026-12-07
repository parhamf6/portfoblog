import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";
import { projects } from "@/lib/data/projects/projects-list";
import { BlogPosts } from "@/lib/data/blogs/blogs-list";

/**
 * Locale-agnostic routes. Every entry is emitted once per locale with
 * en/fa/x-default hreflang alternates. /well-done is an easter egg and is
 * intentionally omitted.
 */
const staticPaths = ["", "/projects", "/blogs"];

const projectPaths = projects.map((project) => `/projects/${project.slug}`);

const postDates = new Map(
  BlogPosts.map((post) => [
    `/blogs/${post.slug}`,
    new Date(post.meta.publishedDate),
  ]),
);

const postPaths = BlogPosts.map((post) => `/blogs/${post.slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();
  const paths = [...staticPaths, ...projectPaths, ...postPaths];

  return paths.flatMap((path) => {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
      languages[locale] = `${siteUrl}/${locale}${path}`;
    }
    languages["x-default"] = `${siteUrl}/${routing.defaultLocale}${path}`;

    const lastModified = postDates.get(path) ?? now;
    const priority =
      path === "" ? 1 : path === "/projects" || path === "/blogs" ? 0.8 : 0.6;

    return routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority,
      alternates: { languages },
    }));
  });
}
