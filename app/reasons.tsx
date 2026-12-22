import Link from "next/link";
import type { Lang } from "./content";
import { Photo } from "./photo";
import { path } from "./routes";

type Copy = {
  weekTitle: string; weekLead: string; week: { name: string; text: string }[]; weekNote: string; weekCta: string;
  honestTitle: string; honest: string[]; safety: string;
};


/** Each photo sits under the day whose text it shows. */
const WEEK_PHOTOS = [{ id: "mausolee", day: 2 }, { id: "echangeur", day: 2 }, { id: "concert", day: 5 }, { id: "crocodile", day: 6 }] as const;

const T: Record<Lang, Copy> = {
  en: {
    weekTitle: "See it for yourself, in 7 days",
    weekLead: "A first week around Sankara, the country being built, its people and its culture. We change it to fit you.",
    week: [
      { name: "Day 1", text: "Airport welcome, hotel, first dinner outside." },
      { name: "Day 2", text: "The Sankara memorial and mausoleum, then a drive along the city's wide avenues and interchanges." },
      { name: "Day 3", text: "What is being built: a street site, then a workshop or factory that agrees to receive us." },
      { name: "Day 4", text: "Village artisanal, central market, and the tailor for your faso dan fani." },
      { name: "Day 5", text: "A day and a night in the city: shops and markets, a long lunch, then dinner, a live band, and dancing in Ouaga 2000." },
      { name: "Day 6", text: "Laongo or Bazoulé, outside the city, then an easy evening." },
      { name: "Day 7", text: "Last fitting, gifts, flight home." },
    ],
    weekNote: "If a Faso Mêbo day is open to visitors on your dates, you can lend a hand.",
    weekCta: "Plan this week",
    honestTitle: "What we tell you straight",
    honest: [
      "We are a travel team, not a political one. You meet people and form your own opinion.",
      "We cannot offer a meeting with the President.",
      "Filming for a channel? Tell us before you travel. We check what is allowed, and some places cannot be filmed.",
    ],
    safety: "Ouagadougou is not the whole country, and parts of it are dangerous. Read about visa and safety",
  },
  fr: {
    weekTitle: "Voir par vous-même, en 7 jours",
    weekLead: "Une première semaine autour de Sankara, du pays en chantier, de ses habitants et de sa culture. Nous l'adaptons à vous.",
    week: [
      { name: "Jour 1", text: "Accueil à l'aéroport, hôtel, premier dîner dehors." },
      { name: "Jour 2", text: "Le mémorial et le mausolée de Sankara, puis un tour en voiture par les grandes avenues et les échangeurs." },
      { name: "Jour 3", text: "Ce qui se construit : un chantier de rue, puis un atelier ou une usine qui accepte de nous recevoir." },
      { name: "Jour 4", text: "Village artisanal, grand marché, et le tailleur pour votre faso dan fani." },
      { name: "Jour 5", text: "Une journée et une nuit en ville : boutiques et marchés, un long déjeuner, puis dîner, musique live et piste de danse à Ouaga 2000." },
      { name: "Jour 6", text: "Laongo ou Bazoulé, hors de la ville, puis une soirée tranquille." },
      { name: "Jour 7", text: "Dernier essayage, cadeaux, vol retour." },
    ],
    weekNote: "Si une journée Faso Mêbo est ouverte aux visiteurs à vos dates, vous pouvez donner un coup de main.",
    weekCta: "Préparer cette semaine",
    honestTitle: "Ce que nous vous disons franchement",
    honest: [
      "Nous sommes une équipe de voyage, pas une équipe politique. Vous rencontrez les gens et vous vous faites votre avis.",
      "Nous ne pouvons pas proposer de rencontre avec le Président.",
      "Vous filmez pour une chaîne ? Dites-le-nous avant de partir. Nous vérifions ce qui est autorisé, et certains lieux ne se filment pas.",
    ],
    safety: "Ouagadougou n'est pas tout le pays, et certaines régions sont dangereuses. Lire la page visa et sécurité",
  },
};

export function Week({ lang }: { lang: Lang }) {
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
