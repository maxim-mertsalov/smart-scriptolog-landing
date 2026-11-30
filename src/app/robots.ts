import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Automatically block all crawlers on dev / staging / preview deployments
  if (!siteConfig.allowIndex) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/preview-access",
        "/thanks",
        "/ru/thanks",
        "/en/thanks",
        "/reviews/leave",
        "/ru/reviews/leave",
        "/en/reviews/leave",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
