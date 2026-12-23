import Link from "next/link";
import type { Lang } from "./content";
import { VENUES, type Venue } from "./evening";
import { path } from "./routes";

/** One clip per site, on its owner's own page: a YouTube id, or a full TikTok address. We link to it, we never copy it. */
const TT = "https://www.tiktok.com/@";
type Site = { clip: string; by: string; time: string; en: [name: string, text: string]; fr: [name: string, text: string] };

const CULTURE: Site[] = [
  { clip: "3sdovZGJkTc", by: "RTB", time: "3:53", en: ["Thomas Sankara mausoleum", "A guided visit, with the memorial around it."], fr: ["Mausolée Thomas Sankara", "Une visite guidée, avec le mémorial autour."] },
  { clip: "JBq2gHbBFxw", by: "Azanea", time: "7:44", en: ["National Museum", "Masks, village houses and objects from across the country."], fr: ["Musée national", "Masques, maisons de village et objets de tout le pays."] },
  { clip: "X1_palPE8H4", by: "Tourist Waka", time: "19:27", en: ["Ouagadougou Cathedral", "The oldest cathedral in the country, inside and out."], fr: ["Cathédrale de Ouagadougou", "La plus ancienne cathédrale du pays, dedans et dehors."] },
  { clip: "daoXv1dpQEA", by: "BF1", time: "2:43", en: ["Palace of the Moro-Naba", "The Mossi king's palace, during a traditional ceremony."], fr: ["Palais du Moro-Naba", "Le palais du roi des Mossi, pendant une cérémonie traditionnelle."] },
];

const SHOPS: Site[] = [
  { clip: "bOQOSl-4PK0", by: "SIAO", time: "2:13", en: ["Village artisanal", "Bronze, weaving, leather and wood, made on site."], fr: ["Village artisanal", "Bronze, tissage, cuir et bois, faits sur place."] },
  { clip: "SPekvMzCmF8", by: "EfyaKimora", time: "24:05", en: ["Rood Woko", "The central market, from the inside."], fr: ["Rood Woko", "Le grand marché, vu de l'intérieur."] },
  { clip: TT + "lifeasyaci/video/7537455545565842701", by: "lifewithyaci", time: "0:59", en: ["Ouaga Mall", "Shops, cafés and burgers under one roof."], fr: ["Ouaga Mall", "Boutiques, cafés et burgers sous un même toit."] },
];

const CITY: Site[] = [
  { clip: TT + "gr4ce_6/video/7692180664090840340", by: "gr4ce_6", time: "0:19", en: ["Ouaga, in 19 seconds", "Concerts, festival crowds, pools and food, by someone who loves this city."], fr: ["Ouaga, en 19 secondes", "Concerts, fêtes, piscines et bons plats, par quelqu'un qui aime cette ville."] },
  { clip: "fb-grYuEMoY", by: "Abdul The Stallion", time: "8:04", en: ["Ouaga 2000", "Wide avenues and big roundabouts, seen from the air."], fr: ["Ouaga 2000", "Grandes avenues et ronds-points, vus du ciel."] },
  { clip: "MaJiZc2-s58", by: "Azanea", time: "3:00", en: ["Bangr-Weoogo park", "The city's forest. Renovation work started in August 2026."], fr: ["Parc Bangr-Weoogo", "La forêt de la ville. Des travaux ont commencé en août 2026."] },
];

const DAYS: Site[] = [
  { clip: "p5yR6UkLoFI", by: "Azanea", time: "10:12", en: ["Loumbila", "A day by the lake: pools, food and boat rides."], fr: ["Loumbila", "Une journée au bord du lac : piscines, repas et balades en bateau."] },
  { clip: "VgvmV_025hQ", by: "Africa 24", time: "3:16", en: ["Laongo", "Granite boulders carved in the open air."], fr: ["Laongo", "Des blocs de granit sculptés en plein air."] },
  { clip: "DzhTMA2YThk", by: "Brut", time: "1:46", en: ["Bazoulé", "The village that lives beside its sacred crocodiles."], fr: ["Bazoulé", "Le village qui vit avec ses crocodiles sacrés."] },
  { clip: "CwPMOUsCnao", by: "Africa 24", time: "2:24", en: ["Manéga", "A museum of masks and Mossi history."], fr: ["Manéga", "Un musée de masques et d'histoire mossi."] },
];

const HOTELS: Site[] = [
  { clip: TT + "everbestonthego/video/7594161498449104150", by: "Everbest OnTheGo", time: "0:54", en: ["Azalaï Hôtel Ouagadougou", "Red walls, tall arches, a garden and a pool."], fr: ["Azalaï Hôtel Ouagadougou", "Des murs rouges, de hautes arches, un jardin et une piscine."] },
  { clip: TT + "riim.palace.gampela/video/7713514453353975041", by: "RiiM Palace", time: "0:20", en: ["RiiM Palace, Gampéla", "Pool, garden, restaurant and a resident tortoise."], fr: ["RiiM Palace, Gampéla", "Piscine, jardin, restaurant et une tortue à demeure."] },
];

const FAR: Site[] = [
  { clip: "jSOtc-ENvqQ", by: "William Haun", time: "0:41", en: ["Karfiguéla waterfalls", "The falls near Banfora."], fr: ["Cascades de Karfiguéla", "Les chutes, près de Banfora."] },
  { clip: "p-tjrOhc2iQ", by: "Globetrottingchic", time: "1:46", en: ["Domes of Fabédougou", "Striped domes of rock beside the track."], fr: ["Dômes de Fabédougou", "Des dômes de roche striée au bord de la piste."] },
  { clip: "1cm7cuffgbw", by: "Pinuccio e Doni", time: "1:47", en: ["Peaks of Sindou", "Needles of rock, filmed by drone."], fr: ["Pics de Sindou", "Des aiguilles de pierre, filmées par drone."] },
  { clip: "yS1sGCxHb5s", by: "Hors Frontières", time: "13:02", en: ["Lake Tengrela", "By canoe, looking for hippos."], fr: ["Lac de Tengrela", "En pirogue, à la recherche des hippopotames."] },
  { clip: "nOYjGjIuXjE", by: "Hassane bm", time: "10:26", en: ["Old mosque of Bobo-Dioulasso", "Earthen walls with wooden beams, and their story."], fr: ["Vieille mosquée de Bobo-Dioulasso", "Des murs de terre, des poutres de bois, et leur histoire."] },
  { clip: "ZuXiIywWOfQ", by: "Faso TV", time: "3:24", en: ["Dafra", "The sacred catfish, near Bobo."], fr: ["Dafra", "Les silures sacrés, près de Bobo."] },
  { clip: "pGhsVaUb2UI", by: "SIG Burkina", time: "6:25", en: ["Koro", "A village built among the rocks."], fr: ["Koro", "Un village bâti au milieu des rochers."] },
  { clip: "5aQxWOLAX_I", by: "RTB", time: "3:23", en: ["La Guinguette", "A forest and its spring, near Bobo."], fr: ["La Guinguette", "Une forêt et sa source, près de Bobo."] },
  { clip: "lUQG3O3-34w", by: "Nouvelle Aube", time: "3:24", en: ["Royal Court of Tiébélé", "The painted houses of the Kasena."], fr: ["Cour royale de Tiébélé", "Les maisons peintes des Kasena."] },
  { clip: "XQxlV5I-mJY", by: "Patrimoine mondial du Burkina Faso", time: "5:21", en: ["Ruins of Loropéni", "Stone walls from the gold trade."], fr: ["Ruines de Loropéni", "Des murs de pierre du temps du commerce de l'or."] },
  { clip: "K4bA9nDCQvI", by: "BF1", time: "3:13", en: ["Gaoua", "Lobi country and its museum."], fr: ["Gaoua", "Le pays lobi et son musée."] },
];

const T = {
  en: {
    title: "Where to go", lead: "Each place links to a video or photos, on their owners' pages. Tell us what you like: we check it is open, keep you a table, and a driver takes you there and back.",
    culture: "History and culture", shops: "Markets and shopping", city: "Around the city", days: "Day trips", hotels: "Hotels with a pool", far: "Further out",
    warn: "Many governments advise against travel to these areas. We only plan them when the road and the area allow it on your dates. Sometimes the answer is no.",
    safety: "Read about visa and safety", video: "Video on", photos: "Photos on",
  },
  fr: {
    title: "Où aller", lead: "Chaque lieu a son lien vers une vidéo ou des photos, sur la page de leurs auteurs. Dites-nous ce qui vous plaît : nous vérifions que c'est ouvert, nous vous gardons une table, et un chauffeur vous emmène et vous ramène.",
    culture: "Histoire et culture", shops: "Marchés et boutiques", city: "Dans la ville", days: "Sorties d'une journée", hotels: "Hôtels avec piscine", far: "Plus loin",
    warn: "Beaucoup de gouvernements déconseillent de voyager dans ces régions. Nous ne les programmons que si la route et la zone le permettent à vos dates. Parfois, la réponse est non.",
    safety: "Lire la page visa et sécurité", video: "Vidéo sur", photos: "Photos sur",
  },
};

type Card = { name: string; area?: string; text: string; kind: "video" | "photos"; links: [label: string, url: string][]; credit?: string };
type Group = { name: string; cards: Card[] };

const GOLD = { color: "var(--millet)" };
const HEAD = { ...GOLD, borderBottom: "1px solid var(--millet)" };

/** Everything the home page names: categories side by side, each under its own heading and line. */
export function Sites({ lang }: { lang: Lang }) {
  const t = T[lang];
  const site = (s: Site): Card => {
    const tiktok = s.clip.startsWith(TT);
    return { name: s[lang][0], text: s[lang][1], kind: "video", credit: `${s.by}, ${s.time}`, links: [[tiktok ? "TikTok" : "YouTube", tiktok ? s.clip : `https://www.youtube.com/watch?v=${s.clip}`]] };
  };
  const venue = (v: Venue): Card => ({ name: v.name, area: v.area, text: v.text, kind: "photos", links: v.pages ?? [] });
  const [food, bars, music] = VENUES[lang].groups.map((g): Group => ({ name: g.name, cards: g.items.map(venue) }));
  const sights = (name: string, list: Site[]): Group => ({ name, cards: list.map(site) });
  // Two rows of three columns; short categories share a column so the rows stay even.
  const rows: Group[][][] = [
    [[sights(t.culture, CULTURE)], [sights(t.shops, SHOPS), sights(t.city, CITY)], [sights(t.days, DAYS), sights(t.hotels, HOTELS)]],
    [[food], [bars], [music]],
  ];
  const card = (c: Card) => (
    <li key={c.name}>
      <p className="font-bold text-lg">{c.name}</p>
      {c.area && <p className="text-sm" style={GOLD}>{c.area}</p>}
      <p>{c.text}</p>
      {c.links.length > 0 && <p>{t[c.kind]}{c.links.map(([label, url]) => <a key={url} className="inline-block py-2 ml-2 font-bold underline underline-offset-4" style={GOLD} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name}, ${label}`}>{label}</a>)}{c.credit && <span className="ml-2 text-sm" style={{ color: "#c9bfb5" }}>{c.credit}</span>}</p>}
    </li>
  );
  return (
    <section id="places" className="on-dark" style={{ background: "var(--black)", color: "#fff" }}>
      <div className="wrap sec">
        <h2>{t.title}</h2>
        <p className="lead text-lg mt-4">{t.lead}</p>
        {rows.map((row, i) => (
          <div key={i} className="grid md:grid-cols-3 gap-x-10 gap-y-12 mt-14">
            {row.map((column) => (
              <div key={column[0].name} className="space-y-12">
                {column.map((g) => (
                  <div key={g.name}>
                    <h3 className="pb-3" style={HEAD}>{g.name}</h3>
                    <ul className="mt-5 space-y-5">{g.cards.map(card)}</ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
        <p className="lead mt-10">{VENUES[lang].note}</p>
        <h3 className="pb-3 mt-14" style={HEAD}>{t.far}</h3>
        <p className="mt-5 font-bold max-w-[70ch]">{t.warn} <Link className="underline underline-offset-4" style={GOLD} href={path(lang, "visa")}>{t.safety}</Link></p>
        <ul className="grid md:grid-cols-3 gap-x-10 gap-y-6 mt-7">{FAR.map(site).map(card)}</ul>
      </div>
    </section>
  );
}
