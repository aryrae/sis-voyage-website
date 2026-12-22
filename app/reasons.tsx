import Link from "next/link";
import type { Lang } from "./content";
import { CLIPS, Clip } from "./clips";
import { Photo } from "./photo";
import { path, type PageId } from "./routes";

type Reason = { name: string; text: string; link: string; to: PageId | "plan"; /** Shows exactly what the text says. Left out when we have no true picture of it. */ visual?: "memorial" | "mebo" | "masks"; src?: { label: string; href: string } };
type Copy = {
  title: string; lead: string; reasons: Reason[];
  weekTitle: string; weekLead: string; week: { name: string; text: string }[]; weekNote: string; weekCta: string; allTrips: string;
  honestTitle: string; honest: string[]; safety: string;
};

const MEMORIAL = "https://www.moussonews.com/memorial-thomas-sankara-plus-de-200-000-visiteurs-enregistres-et-environ-130-millions-de-fcfa-generes-du-19-mai-2025-au-30-septembre-2026/";
const RESIDENTS = "https://www.moussonews.com/burkina-20-afrodescendants-recoivent-leur-carte-de-resident-permanent-a-ouagadougou/";

/** Each photo sits under the day whose text it shows. */
const WEEK_PHOTOS = [{ id: "mausolee", day: 2 }, { id: "echangeur", day: 2 }, { id: "toecin", day: 5 }, { id: "crocodile", day: 6 }] as const;

const T: Record<Lang, Copy> = {
  en: {
    title: "Why people come now",
    lead: "Burkina Faso is on everyone's screen. Visitors want to stand there, ask their own questions and make up their own mind.",
    reasons: [
      { name: "Thomas Sankara", text: "His memorial and mausoleum in Ouagadougou. More than 200,000 people visited between May 2025 and September 2026.", link: "See Ouagadougou", to: "ouaga", visual: "memorial", src: { label: "Source: Mousso News", href: MEMORIAL } },
      { name: "A country being built", text: "New avenues, factories, and Faso Mêbo, the national effort where volunteers help pave the streets.", link: "See what is moving", to: "invest", visual: "mebo" },
      { name: "Roots and diaspora", text: "People of African descent come to reconnect. In April 2026, twenty received permanent resident cards.", link: "Tell us your story", to: "plan", src: { label: "Source: Mousso News", href: RESIDENTS } },
      { name: "Culture and festivals", text: "Masks, cinema, live bands, woven cotton, and villages where art is part of the walls.", link: "See places and trips", to: "trips", visual: "masks" },
    ],
    weekTitle: "See it for yourself, in 7 days",
    weekLead: "A first week around Sankara, the country being built, its people and its culture. We change it to fit you.",
    week: [
      { name: "Day 1", text: "Airport welcome, hotel, first dinner outside." },
      { name: "Day 2", text: "The Sankara memorial and mausoleum, then a drive along the city's wide avenues and interchanges." },
      { name: "Day 3", text: "What is being built: a street site, then a workshop or factory that agrees to receive us." },
      { name: "Day 4", text: "Village artisanal, central market, and the tailor for your faso dan fani." },
      { name: "Day 5", text: "A day with people: shop at a neighbourhood market, cook with a family, then talk with students or business owners." },
      { name: "Day 6", text: "Laongo or Bazoulé, outside the city, then a live band." },
      { name: "Day 7", text: "Last fitting, gifts, flight home." },
    ],
    weekNote: "If a Faso Mêbo day is open to visitors on your dates, you can lend a hand.",
    weekCta: "Plan this week",
    allTrips: "See all itineraries",
    honestTitle: "What we tell you straight",
    honest: [
      "We are a travel team, not a political one. You meet people and form your own opinion.",
      "We cannot offer a meeting with the President.",
      "Filming for a channel? Tell us before you travel. We check what is allowed, and some places cannot be filmed.",
    ],
    safety: "Ouagadougou is not the whole country, and parts of it are dangerous. Read about visa and safety",
  },
  fr: {
    title: "Pourquoi on vient maintenant",
    lead: "Le Burkina Faso est sur tous les écrans. Les visiteurs veulent être sur place, poser leurs propres questions et se faire leur propre idée.",
    reasons: [
      { name: "Thomas Sankara", text: "Son mémorial et son mausolée à Ouagadougou. Plus de 200 000 personnes les ont visités entre mai 2025 et septembre 2026.", link: "Voir Ouagadougou", to: "ouaga", visual: "memorial", src: { label: "Source : Mousso News", href: MEMORIAL } },
      { name: "Un pays en chantier", text: "De nouvelles avenues, des usines, et Faso Mêbo, l'élan national où des volontaires aident à paver les rues.", link: "Voir ce qui bouge", to: "invest", visual: "mebo" },
      { name: "Racines et diaspora", text: "Des Afro-descendants viennent renouer avec le continent. En avril 2026, vingt ont reçu une carte de résident permanent.", link: "Racontez-nous votre histoire", to: "plan", src: { label: "Source : Mousso News", href: RESIDENTS } },
      { name: "Culture et festivals", text: "Les masques, le cinéma, les orchestres, le coton tissé, et des villages où l'art est sur les murs.", link: "Voir les lieux et circuits", to: "trips", visual: "masks" },
    ],
    weekTitle: "Voir par vous-même, en 7 jours",
    weekLead: "Une première semaine autour de Sankara, du pays en chantier, de ses habitants et de sa culture. Nous l'adaptons à vous.",
    week: [
      { name: "Jour 1", text: "Accueil à l'aéroport, hôtel, premier dîner dehors." },
      { name: "Jour 2", text: "Le mémorial et le mausolée de Sankara, puis un tour en voiture par les grandes avenues et les échangeurs." },
      { name: "Jour 3", text: "Ce qui se construit : un chantier de rue, puis un atelier ou une usine qui accepte de nous recevoir." },
      { name: "Jour 4", text: "Village artisanal, grand marché, et le tailleur pour votre faso dan fani." },
      { name: "Jour 5", text: "Une journée avec les gens : courses au marché du quartier, cuisine en famille, puis échanges avec des étudiants ou des entrepreneurs." },
      { name: "Jour 6", text: "Laongo ou Bazoulé, hors de la ville, puis un orchestre." },
      { name: "Jour 7", text: "Dernier essayage, cadeaux, vol retour." },
    ],
    weekNote: "Si une journée Faso Mêbo est ouverte aux visiteurs à vos dates, vous pouvez donner un coup de main.",
    weekCta: "Préparer cette semaine",
    allTrips: "Voir tous les circuits",
    honestTitle: "Ce que nous vous disons franchement",
    honest: [
      "Nous sommes une équipe de voyage, pas une équipe politique. Vous rencontrez les gens et vous vous faites votre avis.",
      "Nous ne pouvons pas proposer de rencontre avec le Président.",
      "Vous filmez pour une chaîne ? Dites-le-nous avant de partir. Nous vérifions ce qui est autorisé, et certains lieux ne se filment pas.",
    ],
    safety: "Ouagadougou n'est pas tout le pays, et certaines régions sont dangereuses. Lire la page visa et sécurité",
  },
};

export function Reasons({ lang }: { lang: Lang }) {
  const t = T[lang];
  const link = "inline-block mt-2 py-2 font-bold underline underline-offset-4";
  return (
    <section id="why" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap sec">
        <h2>{t.title}</h2>
        <p className="lead text-lg mt-4">{t.lead}</p>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12 mt-10">
          {t.reasons.map((r) => (
            <div key={r.name} className={r.visual ? "" : "p-6 sm:p-8"} style={r.visual ? undefined : { background: "var(--laterite)", color: "#fff" }}>
              {r.visual === "masks" && <Clip clip={CLIPS[0]} lang={lang} wide />}
              {r.visual && r.visual !== "masks" && <Photo id={r.visual} lang={lang} ratio="4 / 3" sizes="(min-width: 640px) 530px, 100vw" />}
              <h3 className={r.visual ? "text-2xl mt-5" : "text-2xl"} style={{ color: r.visual ? "var(--laterite)" : "#fff" }}>{r.name}</h3>
              <p className="mt-2 text-lg">{r.text}</p>
              {r.src && <a className="block mt-1 py-1 text-sm underline underline-offset-4" style={{ color: r.visual ? "var(--muted)" : "#fff" }} href={r.src.href} target="_blank" rel="noopener noreferrer">{r.src.label}</a>}
              {r.to === "plan" ? <a href="#plan" className={link}>{r.link}</a> : <Link href={path(lang, r.to)} className={link}>{r.link}</Link>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Week({ lang, home }: { lang: Lang; home?: boolean }) {
  const t = T[lang];
  return (
    <section id="week" className="wrap sec">
      <h2>{t.weekTitle}</h2>
      <p className="lead text-lg mt-4">{t.weekLead}</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">
        {WEEK_PHOTOS.map((p) => (
          <div key={p.id}>
            <p className="font-bold mb-2" style={{ color: "var(--laterite)" }}>{t.week[p.day - 1].name}</p>
            <Photo id={p.id} lang={lang} ratio="1 / 1" sizes="(min-width: 1024px) 260px, 50vw" />
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-5 gap-x-14 gap-y-10 mt-10">
        <div className="lg:col-span-3">
          <ol>
            {t.week.map((d) => (
              <li key={d.name} className="flex gap-5 py-4" style={{ borderTop: "2px solid var(--black)" }}>
                <span className="font-bold text-lg shrink-0 w-16" style={{ color: "var(--laterite)" }}>{d.name}</span><span className="text-lg">{d.text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3" style={{ color: "var(--muted)" }}>{t.weekNote}</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="#plan" className="btn btn-dark">{t.weekCta}</a>
            {home && <Link href={path(lang, "trips")} className="btn btn-line">{t.allTrips}</Link>}
          </div>
        </div>
        <div className="lg:col-span-2 p-6 sm:p-8 self-start" style={{ background: "#fff", border: "1px solid var(--line)" }}>
          <h3 className="text-2xl">{t.honestTitle}</h3>
          <ul className="list-disc pl-5 mt-4 space-y-3">{t.honest.map((x) => <li key={x}>{x}</li>)}</ul>
          <Link href={path(lang, "visa")} className="block mt-5 font-bold underline underline-offset-4">{t.safety}</Link>
        </div>
      </div>
    </section>
  );
}
