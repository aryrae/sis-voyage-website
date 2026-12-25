import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Lang } from "./content";
import { NAME, PAGES, PRIVATE, SITE, bySlug, pages, path } from "./routes";
import Site from "./site";

type Params = { params: Promise<{ slug?: string[] }> };

export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}<Analytics /></body>
    </html>
  );
}

export const staticParams = (lang: Lang) => PAGES.map((p) => ({ slug: pages[lang][p].slug ? [pages[lang][p].slug] : [] }));

export async function metadataFor(lang: Lang, { params }: Params): Promise<Metadata> {
  const id = bySlug(lang, (await params).slug);
  if (!id) return {};
  const { title, description } = pages[lang][id];
  return {
    metadataBase: new URL(SITE), title, description, ...(PRIVATE.includes(id) && { robots: { index: false, follow: false } }),
    alternates: { canonical: path(lang, id), languages: { en: path("en", id), fr: path("fr", id), "x-default": path("en", id) } },
    openGraph: { title, description, url: path(lang, id), type: "website", siteName: NAME, locale: lang === "fr" ? "fr_FR" : "en_GB", images: [{ url: "/burkina/cathedrale.jpg", width: 2000, height: 1125 }] },
  };
}

export async function View({ lang, params }: Params & { lang: Lang }) {
  const id = bySlug(lang, (await params).slug);
  if (!id) notFound();
  return <Site key={id} lang={lang} page={id} />;
}
