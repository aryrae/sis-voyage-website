import type { Lang } from "./content";
import { Photo } from "./photo";

type Place = { name: string; area: string; text: string; href?: string };
type Copy = { title: string; lead: string; groups: { name: string; items: Place[] }[]; note: string };

const BAGUETTE = "https://www.facebook.com/labaguettedufaso/";
const SQUASH = "https://www.facebook.com/squashtimeburkina/";
const MASK = "https://www.facebook.com/themask2000/";
const ONEXL = "https://www.facebook.com/profile.php?id=100083270436083";
const ETOILE = "https://www.facebook.com/Belle.Etoile.BF";
const TERRA = "https://www.instagram.com/la_terra_cotta_ouaga";

/** Named places: each one was described as open by a 2026 source. The team confirms them before every trip. */
const T: Record<Lang, Copy> = {
  en: {
    title: "Restaurants, bars and live music",
    lead: "Tell us what you feel like: a quiet dinner, cocktails, or a band until late. We check who is playing, keep you a table, and a driver takes you there and back.",
    groups: [
      { name: "Restaurants", items: [
        { name: "La Terra Cotta", area: "Ouaga 2000", text: "Home cooking from across West Africa, in a large decorated room.", href: TERRA },
        { name: "La Baguette du Faso", area: "Ouaga 2000", text: "Bakery, pastries and restaurant. The Jazz à Ouaga festival chose it as its venue in November 2026.", href: BAGUETTE },
        { name: "L'Atelier by Diacfa", area: "ZAD", text: "International dishes, above the boulevard." },
        { name: "City Resto Bar", area: "", text: "Sushi and European plates, for a change of pace." },
        { name: "Le P'tit Paris", area: "Gounghin, Koulouba and ZAD", text: "Bakery, pastries, ice cream and full meals." },
      ] },
      { name: "Bars and nightclubs", items: [
        { name: "Squash Time", area: "Ouaga 2000", text: "Terrace, lounge and restaurant, with concerts and karaoke nights. And yes, you can play squash.", href: SQUASH },
        { name: "Bounce Ouaga", area: "Ouaga 2000", text: "Cocktails, low light and bands." },
        { name: "The Mask", area: "Ouaga 2000", text: "Nightclub, for dancing at the weekend.", href: MASK },
        { name: "The 1XL", area: "Ouaga 2000", text: "Nightclub with Afrobeats and current hits, on Friday and Saturday nights.", href: ONEXL },
        { name: "The neighbourhood maquis", area: "All over the city", text: "Cold drinks, grilled chicken and plastic chairs under the trees. Our team takes you to the ones they use." },
      ] },
      { name: "Live music", items: [
        { name: "La Belle Étoile", area: "Wemtenga", text: "Garden bar, restaurant and stage: kora nights, theatre, DJs and a crowd that dances.", href: ETOILE },
        { name: "CENASA", area: "City centre", text: "The national stage for concerts and shows by Burkinabè artists." },
        { name: "Cabaret gardens", area: "Several districts", text: "Dinner outside while a band plays the classics, old and new." },
        { name: "Festival nights", area: "On the right dates", text: "Jazz à Ouaga, FESPACO and album launches fill the city with concerts." },
      ] },
    ],
    note: "Places open, close and change programme. We confirm each one before your evening.",
  },
  fr: {
    title: "Restaurants, bars et musique live",
    lead: "Dites-nous votre envie : un dîner calme, des cocktails, ou un orchestre jusque tard. Nous vérifions qui joue, nous vous gardons une table, et un chauffeur vous emmène et vous ramène.",
    groups: [
      { name: "Restaurants", items: [
        { name: "La Terra Cotta", area: "Ouaga 2000", text: "La cuisine familiale de toute l'Afrique de l'Ouest, dans une grande salle décorée.", href: TERRA },
        { name: "La Baguette du Faso", area: "Ouaga 2000", text: "Boulangerie, pâtisserie et restaurant. Le festival Jazz à Ouaga l'a choisie comme lieu en novembre 2026.", href: BAGUETTE },
        { name: "L'Atelier by Diacfa", area: "ZAD", text: "Des plats du monde, au-dessus du boulevard." },
        { name: "City Resto Bar", area: "", text: "Des sushis et des plats européens, pour changer." },
        { name: "Le P'tit Paris", area: "Gounghin, Koulouba et ZAD", text: "Boulangerie, pâtisserie, glaces et vrais repas." },
      ] },
      { name: "Bars et boîtes de nuit", items: [
        { name: "Squash Time", area: "Ouaga 2000", text: "Terrasse, lounge et restaurant, avec concerts et soirées karaoké. Et oui, on peut y jouer au squash.", href: SQUASH },
        { name: "Bounce Ouaga", area: "Ouaga 2000", text: "Cocktails, lumière tamisée et groupes de musique." },
        { name: "The Mask", area: "Ouaga 2000", text: "Boîte de nuit, pour danser le week-end.", href: MASK },
        { name: "The 1XL", area: "Ouaga 2000", text: "Boîte de nuit, afrobeats et tubes du moment, les vendredis et samedis soir.", href: ONEXL },
        { name: "Les maquis de quartier", area: "Partout en ville", text: "Boissons fraîches, poulet braisé et chaises en plastique sous les arbres. Notre équipe vous emmène dans ceux qu'elle fréquente." },
      ] },
      { name: "Musique live", items: [
        { name: "La Belle Étoile", area: "Wemtenga", text: "Bar-restaurant et scène en plein air : soirées kora, théâtre, DJ et un public qui danse.", href: ETOILE },
        { name: "CENASA", area: "Centre-ville", text: "La scène nationale, pour les concerts et spectacles d'artistes burkinabè." },
        { name: "Les jardins cabarets", area: "Plusieurs quartiers", text: "On dîne dehors pendant qu'un orchestre joue les classiques, anciens et récents." },
        { name: "Les soirs de festival", area: "Aux bonnes dates", text: "Jazz à Ouaga, le FESPACO et les sorties d'albums remplissent la ville de concerts." },
      ] },
    ],
    note: "Des lieux ouvrent, ferment et changent de programme. Nous confirmons chacun d'eux avant votre soirée.",
  },
};

export function Evening({ lang, home }: { lang: Lang; /** The home page already shows the grill photo on day 1. */ home?: boolean }) {
  const t = T[lang];
  return (
    <section id="evening" style={{ background: "var(--black)", color: "#fff" }}>
      <div className="wrap sec">
        <div className={home ? "" : "grid lg:grid-cols-2 gap-x-12 gap-y-8 items-center"}>
          <div><h2>{t.title}</h2><p className="lead text-lg mt-4">{t.lead}</p></div>
          {!home && <Photo id="poulet" lang={lang} ratio="16 / 9" sizes="(min-width: 1024px) 530px, 100vw" dark />}
        </div>
        <div className="grid md:grid-cols-3 gap-x-10 gap-y-10 mt-10">
          {t.groups.map((g) => (
            <div key={g.name}>
              <h3 className="text-2xl pb-3" style={{ color: "var(--millet)", borderBottom: "2px solid var(--millet)" }}>{g.name}</h3>
              <dl className="mt-5 space-y-5">
                {g.items.map((p) => (
                  <div key={p.name}>
                    <dt className="font-bold text-lg">{p.href ? <a className="underline underline-offset-4" href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</dt>
                    <dd>{p.area && <span className="block text-sm" style={{ color: "var(--millet)" }}>{p.area}</span>}{p.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="lead mt-10">{t.note}</p>
      </div>
    </section>
  );
}
