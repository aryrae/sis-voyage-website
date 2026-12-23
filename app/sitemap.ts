import type { MetadataRoute } from "next";
import { PAGES, PRIVATE, SITE, path } from "./routes";
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.filter((p) => !PRIVATE.includes(p)).flatMap((p) => (["en", "fr"] as const).map((l) => ({
    url: SITE + path(l, p),
    alternates: { languages: { en: SITE + path("en", p), fr: SITE + path("fr", p) } },
  })));
}
