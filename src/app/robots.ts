import type { MetadataRoute } from "next";
import { config } from "@/data/config";

export default function robots(): MetadataRoute.Robots {
  if (!config.site) return {rules: {userAgent: "*", disallow: "/"}};
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${config.site}/sitemap.xml`,
    host: config.site,
  };
}
