import Link from "next/link";
import type { Lang } from "./content";
import { path } from "./routes";

type Copy = {
  honestTitle: string; honest: string[]; safety: string;
};


const T: Record<Lang, Copy> = {
  en: {
    honestTitle: "What we tell you straight",
    honest: [
      "We are a travel team, not a political one. You meet people and form your own opinion.",
      "We cannot offer a meeting with the President.",
      "Filming for a channel? Tell us before you travel. We check what is allowed, and some places cannot be filmed.",
    ],
    safety: "Ouagadougou is not the whole country, and parts of it are dangerous. Read about visa and safety",
  },
  fr: {
    honestTitle: "Ce que nous vous disons franchement",
    honest: [
      "Nous sommes une équipe de voyage, pas une équipe politique. Vous rencontrez les gens et vous vous faites votre avis.",
      "Nous ne pouvons pas proposer de rencontre avec le Président.",
      "Vous filmez pour une chaîne ? Dites-le-nous avant de partir. Nous vérifions ce qui est autorisé, et certains lieux ne se filment pas.",
    ],
    safety: "Ouagadougou n'est pas tout le pays, et certaines régions sont dangereuses. Lire la page visa et sécurité",
  },
};

export function StraightTalk({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="wrap sec">
      <h2>{t.honestTitle}</h2>
      <ul className="list-disc pl-5 mt-5 space-y-3 text-lg max-w-[62ch]">{t.honest.map((x) => <li key={x}>{x}</li>)}</ul>
      <Link href={path(lang, "visa")} className="inline-block mt-6 py-2 font-bold underline underline-offset-4">{t.safety}</Link>
    </section>
  );
}
