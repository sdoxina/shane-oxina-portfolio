import type { MetadataRoute } from "next";
import { siteOrigin } from "./site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return [{ url: `${siteOrigin}/` }];
}
