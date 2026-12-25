import type { Lang } from "./content";

export const NAME = "Burkina Faso Trips";
export const SITE = "https://burkinafasotrips.com";
export const PAGES = ["home", "ouaga", "map", "trips", "fespaco", "invest", "visa", "choose"] as const;
/** Sent by the team to people who are interested: no menu link, not in the sitemap, not for search engines. */
export const PRIVATE: readonly string[] = ["choose"];
export type PageId = (typeof PAGES)[number];

type Info = { slug: string; h1: string; title: string; description: string };
export const pages: Record<Lang, Record<PageId, Info>> = {
  en: {
    home: { slug: "", h1: "", title: `${NAME}: your whole trip to Burkina Faso`, description: "See Burkina Faso for yourself: Sankara memorial, a country being built, roots, culture and festivals. Visa help, hotel, driver and guide from one team in Ouagadougou." },
    ouaga: { slug: "things-to-do-in-ouagadougou", h1: "Things to do in Ouagadougou", title: "Things to do in Ouagadougou: sights, food, music, markets", description: "What to see and do in Ouagadougou: the Sankara memorial, the Moro-Naba ceremony, markets, food, live music and yearly festivals." },
    map: { slug: "map-of-ouagadougou", h1: "Map of Ouagadougou", title: "Map of Ouagadougou: sights, markets, food and music", description: "A map of Ouagadougou for visitors: the Sankara memorial, the National Museum, the central market, the craft village, hotels, restaurants and live music." },
    trips: { slug: "burkina-faso-itineraries", h1: "Burkina Faso itineraries and places to visit", title: "Burkina Faso itineraries and places to visit", description: "Sample stays of 3, 5 and 6 days in Burkina Faso, day trips from Ouagadougou and hands-on activities, with a driver and guide." },
    fespaco: { slug: "fespaco-2027", h1: "FESPACO 2027: plan your trip", title: "FESPACO 2027 travel: dates, hotel, visa, guide", description: "FESPACO 2027 runs from 20 to 27 March in Ouagadougou. Help with the visa, hotel, airport welcome, driver and guide." },
    invest: { slug: "invest-in-burkina-faso", h1: "Invest in Burkina Faso: come and see first", title: "Invest in Burkina Faso: organise a business visit", description: "Meetings, site visits, interpreter and local contacts for a business visit to Burkina Faso, plus what to know about land and company registration." },
    visa: { slug: "burkina-faso-visa-and-safety", h1: "Burkina Faso visa and safety", title: "Burkina Faso visa and safety: what to check first", description: "Burkina Faso e-Visa, US and African passports, travel advice, insurance and yellow fever: what to check before you book." },
    choose: { slug: "my-trip", h1: "Choose what you want to do", title: "Choose what you want to do", description: "Pick the places you like and send us your list." },
  },
  fr: {
    home: { slug: "", h1: "", title: `${NAME} : votre voyage au Burkina Faso, organisé de A à Z`, description: "Voir le Burkina Faso par vous-même : mémorial Sankara, pays en chantier, racines, culture et festivals. Visa, hôtel, chauffeur et guide avec une équipe à Ouagadougou." },
    ouaga: { slug: "que-faire-a-ouagadougou", h1: "Que faire à Ouagadougou ?", title: "Que faire à Ouagadougou : visites, cuisine, musique, marchés", description: "Que voir et que faire à Ouagadougou : mémorial Sankara, cérémonie du Moro-Naba, marchés, cuisine, concerts et festivals de l'année." },
    map: { slug: "carte-de-ouagadougou", h1: "Carte de Ouagadougou", title: "Carte de Ouagadougou : visites, marchés, restaurants, musique", description: "La carte de Ouagadougou pour les visiteurs : mémorial Sankara, Musée national, grand marché, village artisanal, hôtel, restaurants et musique live." },
    trips: { slug: "circuits-burkina-faso", h1: "Circuits et lieux à visiter au Burkina Faso", title: "Circuits au Burkina Faso et lieux à visiter", description: "Exemples de séjours de 3, 5 et 6 jours au Burkina Faso, excursions depuis Ouagadougou et ateliers, avec chauffeur et guide." },
    fespaco: { slug: "fespaco-2027", h1: "FESPACO 2027 : préparez votre voyage", title: "Voyage FESPACO 2027 : dates, hôtel, visa, guide", description: "Le FESPACO 2027 a lieu du 20 au 27 mars à Ouagadougou. Aide au visa, hôtel, accueil à l'aéroport, chauffeur et guide." },
    invest: { slug: "investir-au-burkina-faso", h1: "Investir au Burkina Faso : venez d'abord voir", title: "Investir au Burkina Faso : organiser une visite d'affaires", description: "Rendez-vous, visites de terrain, interprète et contacts locaux pour une visite d'affaires au Burkina Faso, avec l'essentiel sur le foncier et le CEFORE." },
    visa: { slug: "visa-burkina-faso-securite", h1: "Visa et sécurité au Burkina Faso", title: "Visa Burkina Faso et sécurité : à vérifier avant de partir", description: "e-Visa du Burkina Faso, passeports africains et américains, conseils aux voyageurs, assurance et fièvre jaune : à vérifier avant de réserver." },
    choose: { slug: "mon-voyage", h1: "Choisissez ce que vous voulez faire", title: "Choisissez ce que vous voulez faire", description: "Choisissez les lieux qui vous plaisent et envoyez-nous votre liste." },
  },
};

export const path = (lang: Lang, id: PageId) => {
  const s = pages[lang][id].slug;
  return lang === "fr" ? (s ? `/fr/${s}` : "/fr") : `/${s}`;
};
export const bySlug = (lang: Lang, slug?: string[]) => PAGES.find((p) => pages[lang][p].slug === (slug ?? []).join("/"));
