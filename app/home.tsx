import Image from "next/image";
import Link from "next/link";
import { copy, type Lang } from "./content";
import { Evening } from "./evening";
import { Sites } from "./sites";
import { PHOTOS } from "./photo";
import { path, type PageId } from "./routes";

type PhotoId = keyof typeof PHOTOS;
type Pick = { id: PhotoId; title: string; text: string; note?: string };
type Copy = {
  cut: string; seePicks: string;
  picksTitle: string; picksLead: string; picks: Pick[]; picksCta: string; picksMore: string;
  careTitle: string; rates: string; care: { when: string; text: string }[]; careMore: string;
  beforeTitle: string; before: string; beforeLink: string;
  alsoTitle: string; also: { title: string; text: string; link: string }[]; source: string;
  credits: string;
};

const RESIDENTS = "https://www.moussonews.com/burkina-20-afrodescendants-recoivent-leur-carte-de-resident-permanent-a-ouagadougou/";
/** Wide and narrow tiles alternate, two per row. */
const span = (i: number) => (i % 4 === 0 || i % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5");
/** Keeps faces and food in frame when a tile crops the picture. */
const FRAME: Partial<Record<PhotoId, React.CSSProperties>> = {
  poulet: { transform: "scale(1.45)", transformOrigin: "50% 100%" },
  concert: { objectPosition: "50% 12%" },
};

const T: Record<Lang, Copy> = {
  en: {
    cut: "cropped", seePicks: "See what you can do",
    picksTitle: "What do you want to see?", picksLead: "Pick what speaks to you, and tell us how long you have. We build the trip around it.",
    picks: [
      { id: "mausolee", title: "Sankara's Burkina", text: "His memorial and mausoleum in the heart of Ouagadougou, then the roads and building sites changing the city." },
      { id: "concert", title: "Ouaga at night", text: "Dinner, a live band, then dancing in Ouaga 2000.", note: "Photo: Zêdess in concert, 2026" },
      { id: "poulet", title: "The food", text: "Chicken straight off the grill, riz gras, and cold bissap." },
      { id: "crocodile", title: "Out of the city", text: "Sacred crocodiles at Bazoulé, or the carved granite of Laongo." },
    ],
    picksCta: "Tell us what you want", picksMore: "Examples of stays",
    careTitle: "You come. We handle the rest.",
    rates: "We have reduced rates at some hotels and furnished residences in Ouagadougou. Tell us your budget, and we book with you.",
    care: [
      { when: "Before you fly", text: "Visa form, flights, health and insurance questions." },
      { when: "When you land", text: "Airport welcome, hotel, SIM card and cash." },
      { when: "During your stay", text: "Car, driver, guide and interpreter." },
      { when: "If something changes", text: "One WhatsApp number, and a plan B." },
    ],
    careMore: "See everything we take care of",
    beforeTitle: "Read this before you book",
    before: "Many governments advise against travel to Burkina Faso because of terrorism and kidnapping, and visas for US passports are suspended. We tell you what is possible for your passport and your dates.",
    beforeLink: "Visa and safety, in detail",
    alsoTitle: "Coming for something else?",
    also: [
      { title: "Your roots", text: "People of African descent come to reconnect. In April 2026, twenty received permanent resident cards.", link: "Tell us your story" },
      { title: "A business to look at", text: "Meetings, site visits and an interpreter, arranged around your project.", link: "Plan an investor visit" },
      { title: "A festival", text: "Cinema, crafts, jazz, theatre. The next big one is FESPACO, 20–27 March 2027.", link: "See FESPACO 2027" },
    ],
    source: "Source: Mousso News", credits: "Photo and video credits",
  },
  fr: {
    cut: "recadrée", seePicks: "Voir ce qu'on peut faire",
    picksTitle: "Que voulez-vous voir ?", picksLead: "Choisissez ce qui vous parle, et dites-nous combien de temps vous avez. Nous construisons le voyage autour.",
    picks: [
      { id: "mausolee", title: "Le Burkina de Sankara", text: "Son mémorial et son mausolée au cœur de Ouagadougou, puis les routes et les chantiers qui changent la ville." },
      { id: "concert", title: "Ouaga la nuit", text: "Un dîner, un orchestre, puis on danse à Ouaga 2000.", note: "Photo : Zêdess en concert, 2026" },
      { id: "poulet", title: "La table", text: "Le poulet tout droit de la braise, le riz gras, et un bissap bien frais." },
      { id: "crocodile", title: "Hors de la ville", text: "Les crocodiles sacrés de Bazoulé, ou les granits sculptés de Laongo." },
    ],
    picksCta: "Dites-nous vos envies", picksMore: "Exemples de séjours",
    careTitle: "Vous venez. Nous faisons le reste.",
    rates: "Nous avons des tarifs réduits dans certains hôtels et résidences meublées de Ouagadougou. Donnez-nous votre budget, et nous réservons avec vous.",
    care: [
      { when: "Avant le départ", text: "Formulaire de visa, vols, questions de santé et d'assurance." },
      { when: "À l'arrivée", text: "Accueil à l'aéroport, hôtel, carte SIM et argent." },
      { when: "Pendant le séjour", text: "Voiture, chauffeur, guide et interprète." },
      { when: "En cas d'imprévu", text: "Un seul numéro WhatsApp, et un plan B." },
    ],
    careMore: "Voir tout ce dont nous nous occupons",
    beforeTitle: "À lire avant de réserver",
    before: "De nombreux gouvernements déconseillent le voyage au Burkina Faso à cause du terrorisme et des enlèvements, et les visas pour les passeports américains sont suspendus. Nous vous disons ce qui est possible avec votre passeport et à vos dates.",
    beforeLink: "Visa et sécurité, en détail",
    alsoTitle: "Vous venez pour autre chose ?",
    also: [
      { title: "Vos racines", text: "Des Afro-descendants viennent renouer avec le continent. En avril 2026, vingt ont reçu une carte de résident permanent.", link: "Racontez-nous votre histoire" },
      { title: "Un projet à étudier", text: "Rendez-vous, visites de terrain et interprète, organisés autour de votre projet.", link: "Préparer une visite d'investisseur" },
      { title: "Un festival", text: "Cinéma, artisanat, jazz, théâtre. Le prochain grand rendez-vous : le FESPACO, du 20 au 27 mars 2027.", link: "Voir le FESPACO 2027" },
    ],
    source: "Source : Mousso News", credits: "Crédits photos et vidéos",
  },
};

const file = (p: string) => `https://commons.wikimedia.org/wiki/File:${p}`;

export function Home({ lang, band }: { lang: Lang; band: React.ReactNode }) {
  const t = T[lang];
  const c = copy[lang];
  const to = (id: PageId) => path(lang, id);
  const memorial = PHOTOS.memorial;
  const under = "inline-block py-2 font-bold underline underline-offset-4";
  const photos: PhotoId[] = [...t.picks.map((p) => p.id), "usine", "fespaco"];

  return (
    <>
      <section className="hero">
        <picture><source media="(max-width: 640px)" srcSet="/burkina/hero-phone.jpg" /><img src="/burkina/hero-wide.jpg" alt={memorial[lang]} className="hero-media" fetchPriority="high" /></picture>
        <div className="hero-shade" />
        <div className="wrap hero-text">
          <h1 style={{ maxWidth: "13ch" }}>{c.hero.title}</h1>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="#plan" className="btn btn-millet">{c.hero.cta}</a>
            <a href="#see" className="btn btn-line">{t.seePicks}</a>
          </div>
          <p className="mt-7 text-sm">{memorial[lang]}. Photo{lang === "fr" ? "\u00a0: " : ": "}<a className="underline" href={file(memorial.page)} target="_blank" rel="noreferrer">{memorial.author}</a>, <a className="underline" href={memorial.url} target="_blank" rel="noreferrer">{memorial.license}</a>, {t.cut}</p>
        </div>
      </section>
      {band}

      <section id="see" className="sec">
        <div className="wrap">
          <h2>{t.picksTitle}</h2>
          <p className="lead text-lg mt-3">{t.picksLead}</p>
        </div>
        <ul className="grid lg:grid-cols-12 gap-2 sm:gap-3 mt-9 px-2 sm:px-3">
          {t.picks.map((p, i) => (
            <li key={p.id} className={`pick ${span(i)}`}>
              <Image src={`/burkina/${p.id}.jpg`} alt={PHOTOS[p.id][lang]} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" style={FRAME[p.id]} />
              <div className="pick-text">
                <h3>{p.title}</h3>
                <p className="mt-2 text-lg max-w-[42ch]">{p.text}</p>
                {p.note && <p className="mt-1 text-sm">{p.note}</p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="wrap flex flex-wrap gap-3 mt-8">
          <a href="#plan" className="btn btn-dark">{t.picksCta}</a>
          <Link href={to("trips")} className="btn btn-line">{t.picksMore}</Link>
        </div>
      </section>

      <Sites lang={lang} />

      <section style={{ background: "var(--laterite)", color: "#fff" }}>
        <div className="wrap sec">
          <h2>{t.careTitle}</h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7 mt-9">
            {t.care.map((s) => <div key={s.when}><dt className="font-bold text-lg" style={{ color: "var(--millet)" }}>{s.when}</dt><dd className="mt-1 text-lg">{s.text}</dd></div>)}
          </dl>
          <p className="mt-9 text-xl sm:text-2xl font-bold max-w-[44ch]">{t.rates}</p>
          <details className="mt-6">
            <summary className="cursor-pointer py-2 font-bold underline underline-offset-4">{t.careMore}</summary>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 mt-5">
              {c.care.stages.flatMap((s) => s.items).map((p) => <div key={p.name}><dt className="font-bold">{p.name}</dt><dd className="mt-1">{p.text}</dd></div>)}
            </dl>
          </details>
        </div>
      </section>

      <section style={{ background: "var(--millet)" }}>
        <div className="wrap py-10 grid lg:grid-cols-3 gap-x-12 gap-y-3">
          <h2 className="text-2xl sm:text-3xl">{t.beforeTitle}</h2>
          <div className="lg:col-span-2"><p className="text-lg">{t.before}</p><Link href={to("visa")} className={`${under} mt-2`}>{t.beforeLink}</Link></div>
        </div>
      </section>

      <Evening lang={lang} home />

      <section className="wrap sec">
        <h2>{t.alsoTitle}</h2>
        <div className="grid md:grid-cols-3 gap-x-8 gap-y-12 mt-9">
          {t.also.map((a, i) => (
            <div key={a.title}>
              {i === 0
                ? <div className="p-6 flex items-end" style={{ aspectRatio: "4 / 3", background: "var(--laterite)", color: "#fff" }}><h3 className="big-h3">{a.title}</h3></div>
                : <><div className="relative" style={{ aspectRatio: "4 / 3" }}><Image src={`/burkina/${i === 1 ? "usine" : "fespaco"}.jpg`} alt={PHOTOS[i === 1 ? "usine" : "fespaco"][lang]} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" /></div><h3 className="big-h3 mt-4">{a.title}</h3></>}
              <p className={i === 0 ? "mt-4" : "mt-2"}>{a.text}</p>
              {i === 0 && <a className="block mt-1 py-1 text-sm underline underline-offset-4" style={{ color: "var(--muted)" }} href={RESIDENTS} target="_blank" rel="noopener noreferrer">{t.source}</a>}
              {i === 0 ? <a href="#plan" className={under}>{a.link}</a> : <Link href={to(i === 1 ? "invest" : "fespaco")} className={under}>{a.link}</Link>}
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
        <div className="wrap sec grid lg:grid-cols-3 gap-x-12 gap-y-5">
          <h2>{c.about.title}</h2>
          <div className="lg:col-span-2 space-y-4 text-lg">{c.about.body.map((b) => <p key={b}>{b}</p>)}</div>
        </div>
        <details className="wrap pb-8 text-sm" style={{ color: "var(--muted)" }}>
          <summary className="cursor-pointer py-2 underline underline-offset-4">{t.credits}</summary>
          <ul className="mt-2 space-y-1">
            {photos.map((id) => { const p = PHOTOS[id]; return <li key={id}>{p[lang]}. Photo: <a className="underline" href={file(p.page)} target="_blank" rel="noreferrer">{p.author}</a>, <a className="underline" href={p.url} target="_blank" rel="noreferrer">{p.license}</a>{lang === "fr" ? ", recadrée" : ", cropped"}</li>; })}
          </ul>
        </details>
      </section>
    </>
  );
}
