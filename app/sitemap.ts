import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

const PATHS = ["", "/about", "/organizers", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));
}
