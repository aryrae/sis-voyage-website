import type { MetadataRoute } from "next";
import { PAGES, SITE, path } from "./routes";
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) => (["en", "fr"] as const).map((l) => ({
    url: SITE + path(l, p),
    alternates: { languages: { en: SITE + path("en", p), fr: SITE + path("fr", p) } },
  })));
}
