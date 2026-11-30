import type { MetadataRoute } from "next";
import { localizePath, i18n } from "@/config/i18n";
import { siteConfig } from "@/config/site";
import { getAllPublishedSlugsForSitemap } from "@/services/blog.service";

// Always revalidate sitemap dynamically so newly published articles appear automatically!
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteConfig.allowIndex) {
    return [];
  }

  const host = siteConfig.url;
  const staticPaths = ["/", "/blog", "/reviews", "/consultation", "/privacy", "/terms"];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap((path) => {
    const languages: Record<string, string> = {
      "x-default": `${host}${localizePath("uk", path)}`,
    };
    for (const loc of i18n.locales) {
      languages[loc] = `${host}${localizePath(loc, path)}`;
    }

    return i18n.locales.map((loc) => ({
      url: `${host}${localizePath(loc, path)}`,
      lastModified: new Date(),
      changeFrequency: path === "/" || path === "/blog" ? "weekly" : "monthly",
      priority: path === "/" ? 1.0 : path === "/blog" || path === "/reviews" ? 0.85 : 0.6,
      alternates: { languages },
    }));
  });

  const posts = await getAllPublishedSlugsForSitemap();
  const blogEntries: MetadataRoute.Sitemap = posts.flatMap((post) => {
    const path = `/blog/${post.slug}`;
    const languages: Record<string, string> = {};
    const defaultLoc = post.availableLocales.includes("uk")
      ? "uk"
      : post.availableLocales[0];
    languages["x-default"] = `${host}${localizePath(defaultLoc, path)}`;

    for (const loc of post.availableLocales) {
      languages[loc] = `${host}${localizePath(loc, path)}`;
    }

    return post.availableLocales.map((loc) => ({
      url: `${host}${localizePath(loc, path)}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.75,
      alternates: { languages },
    }));
  });

  return [...staticEntries, ...blogEntries];
}
