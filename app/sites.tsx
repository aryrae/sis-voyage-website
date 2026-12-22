import Link from "next/link";
import type { Lang } from "./content";
import { path } from "./routes";

/** One clip per site, on its owner's own page: a YouTube id, or a full TikTok address. We link to it, we never copy it. */
const TT = "https://www.tiktok.com/@";
type Site = { clip: string; by: string; time: string; en: [name: string, text: string]; fr: [name: string, text: string] };

const CITY: Site[] = [
  { clip: TT + "gr4ce_6/video/7692180664090840340", by: "gr4ce_6", time: "0:19", en: ["Ouaga, in 19 seconds", "Concerts, festival crowds, pools and food, by someone who loves this city."], fr: ["Ouaga, en 19 secondes", "Concerts, fêtes, piscines et bons plats, par quelqu'un qui aime cette ville."] },
  { clip: "3sdovZGJkTc", by: "RTB", time: "3:53", en: ["Thomas Sankara mausoleum", "A guided visit, with the memorial around it."], fr: ["Mausolée Thomas Sankara", "Une visite guidée, avec le mémorial autour."] },
  { clip: "JBq2gHbBFxw", by: "Azanea", time: "7:44", en: ["National Museum", "Masks, village houses and objects from across the country."], fr: ["Musée national", "Masques, maisons de village et objets de tout le pays."] },
  { clip: "bOQOSl-4PK0", by: "SIAO", time: "2:13", en: ["Village artisanal", "Bronze, weaving, leather and wood, made on site."], fr: ["Village artisanal", "Bronze, tissage, cuir et bois, faits sur place."] },
  { clip: "SPekvMzCmF8", by: "EfyaKimora", time: "24:05", en: ["Rood Woko", "The central market, from the inside."], fr: ["Rood Woko", "Le grand marché, vu de l'intérieur."] },
  { clip: "X1_palPE8H4", by: "Tourist Waka", time: "19:27", en: ["Ouagadougou Cathedral", "The oldest cathedral in the country, inside and out."], fr: ["Cathédrale de Ouagadougou", "La plus ancienne cathédrale du pays, dedans et dehors."] },
  { clip: "daoXv1dpQEA", by: "BF1", time: "2:43", en: ["Palace of the Moro-Naba", "The Mossi king's palace, during a traditional ceremony."], fr: ["Palais du Moro-Naba", "Le palais du roi des Mossi, pendant une cérémonie traditionnelle."] },
  { clip: "MaJiZc2-s58", by: "Azanea", time: "3:00", en: ["Bangr-Weoogo park", "The city's forest. Renovation work started in August 2026."], fr: ["Parc Bangr-Weoogo", "La forêt de la ville. Des travaux ont commencé en août 2026."] },
  { clip: "fb-grYuEMoY", by: "Abdul The Stallion", time: "8:04", en: ["Ouaga 2000", "Wide avenues and big roundabouts, seen from the air."], fr: ["Ouaga 2000", "Grandes avenues et ronds-points, vus du ciel."] },
  { clip: TT + "lifeasyaci/video/7537455545565842701", by: "lifewithyaci", time: "0:59", en: ["Ouaga Mall", "Shops, cafés and burgers under one roof."], fr: ["Ouaga Mall", "Boutiques, cafés et burgers sous un même toit."] },
];

const HOTELS: Site[] = [
  { clip: TT + "everbestonthego/video/7594161498449104150", by: "Everbest OnTheGo", time: "0:54", en: ["Azalaï Hôtel Ouagadougou", "Red walls, tall arches, a garden and a pool."], fr: ["Azalaï Hôtel Ouagadougou", "Des murs rouges, de hautes arches, un jardin et une piscine."] },
  { clip: TT + "riim.palace.gampela/video/7713514453353975041", by: "RiiM Palace", time: "0:20", en: ["RiiM Palace, Gampéla", "Pool, garden, restaurant and a resident tortoise."], fr: ["RiiM Palace, Gampéla", "Piscine, jardin, restaurant et une tortue à demeure."] },
];

const NEAR: Site[] = [
  { clip: "p5yR6UkLoFI", by: "Azanea", time: "10:12", en: ["Loumbila", "A day by the lake: pools, food and boat rides."], fr: ["Loumbila", "Une journée au bord du lac : piscines, repas et balades en bateau."] },
  { clip: "VgvmV_025hQ", by: "Africa 24", time: "3:16", en: ["Laongo", "Granite boulders carved in the open air."], fr: ["Laongo", "Des blocs de granit sculptés en plein air."] },
  { clip: "DzhTMA2YThk", by: "Brut", time: "1:46", en: ["Bazoulé", "The village that lives beside its sacred crocodiles."], fr: ["Bazoulé", "Le village qui vit avec ses crocodiles sacrés."] },
  { clip: "CwPMOUsCnao", by: "Africa 24", time: "2:24", en: ["Manéga", "A museum of masks and Mossi history."], fr: ["Manéga", "Un musée de masques et d'histoire mossi."] },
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
    title: "Every place, with a clip", lead: "Tap a name to watch it. The videos belong to the people who filmed them.",
    city: "In Ouagadougou", near: "Close to the city", hotels: "Hotels with a pool", far: "Further out",
    note: "Many governments advise against travel to these areas. We only plan them when the road and the area allow it on your dates. Sometimes the answer is no.",
    safety: "Read about visa and safety", video: "video by",
  },
  fr: {
    title: "Tous les lieux, en vidéo", lead: "Touchez un nom pour voir la vidéo. Les vidéos appartiennent à ceux qui les ont filmées.",
    city: "À Ouagadougou", near: "Près de la ville", hotels: "Hôtels avec piscine", far: "Plus loin",
    note: "Beaucoup de gouvernements déconseillent de voyager dans ces régions. Nous ne les programmons que si la route et la zone le permettent à vos dates. Parfois, la réponse est non.",
    safety: "Lire la page visa et sécurité", video: "vidéo de",
  },
};

export function Sites({ lang }: { lang: Lang }) {
  const t = T[lang];
  const list = (sites: Site[]) => (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mt-5">
      {sites.map((s) => (
        <li key={s.clip}>
          <a className="inline-block py-1 font-bold text-lg underline underline-offset-4" href={s.clip.startsWith(TT) ? s.clip : `https://www.youtube.com/watch?v=${s.clip}`} target="_blank" rel="noopener noreferrer" aria-label={`${s[lang][0]}, ${t.video} ${s.by}`}>{s[lang][0]}</a>
          <p>{s[lang][1]}</p>
          <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{s.by} ({s.clip.startsWith(TT) ? "TikTok" : "YouTube"}, {s.time})</p>
        </li>
      ))}
    </ul>
  );
  const head = "text-2xl mt-12 pb-3";
  const rule = { borderBottom: "2px solid var(--black)" };
  return (
    <section id="places" className="wrap sec" style={{ paddingTop: 0 }}>
      <h2>{t.title}</h2>
      <p className="lead text-lg mt-3">{t.lead}</p>
      <h3 className={head} style={rule}>{t.city}</h3>
      {list(CITY)}
      <h3 className={head} style={rule}>{t.near}</h3>
      {list(NEAR)}
      <h3 className={head} style={rule}>{t.hotels}</h3>
      {list(HOTELS)}
      <h3 className={head} style={rule}>{t.far}</h3>
      <p className="mt-4 font-bold max-w-[70ch]" style={{ color: "var(--laterite)" }}>{t.note} <Link className="underline underline-offset-4" href={path(lang, "visa")}>{t.safety}</Link></p>
      {list(FAR)}
    </section>
  );
}
