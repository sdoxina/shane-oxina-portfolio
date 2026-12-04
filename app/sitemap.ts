import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteOrigin } from "./site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return [
    { url: `${siteOrigin}/` },
    ...projects
      .filter(({ caseStudy }) => caseStudy)
      .map(({ slug }) => ({ url: `${siteOrigin}/work/${slug}/` })),
  ];
}
