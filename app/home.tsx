"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { copy, type Lang } from "./content";
import { CLIPS } from "./clips";
import { PHOTOS } from "./photo";
import { path, type PageId } from "./routes";

type PhotoId = keyof typeof PHOTOS;
type Day = { title: string; text: string; note?: string };
type Copy = {
  play: string; pause: string; video: string; cut: string; seeDays: string;
  weekTitle: string; weekLead: string; day: string; days: Day[]; weekCta: string; weekMore: string;
  careTitle: string; rates: string; care: { when: string; text: string }[]; careMore: string;
  beforeTitle: string; before: string; beforeLink: string;
  nightTitle: string; night: string; places: { name: string; text: string }[]; nightLink: string;
  alsoTitle: string; also: { title: string; text: string; link: string }[]; source: string;
  credits: string;
};

const RESIDENTS = "https://www.moussonews.com/burkina-20-afrodescendants-recoivent-leur-carte-de-resident-permanent-a-ouagadougou/";
/** One picture per day, showing what that day's text says. "cotton" is a clip, the rest are photos. */
const DAY_VISUALS: (PhotoId | "cotton")[] = ["poulet", "mausolee", "mebo", "cotton", "toecin", "crocodile", "cathedrale"];
const DAY_SPAN = ["lg:col-span-5", "lg:col-span-7", "lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-12"];

const T: Record<Lang, Copy> = {
  en: {
    play: "Play video", pause: "Pause video", video: "Masks dancing at a festival. Video", cut: "shortened", seeDays: "See the 7 days",
    weekTitle: "Seven days in Burkina Faso", weekLead: "Come any time of year. This is a first week, and we change it to fit you.", day: "Day",
    days: [
      { title: "Land, and eat well", text: "We meet you at the airport. First dinner outside, straight off the grill." },
      { title: "Meet Sankara", text: "His memorial and mausoleum, in the heart of Ouagadougou." },
      { title: "See a country being built", text: "A street site, then a workshop or factory that agrees to receive us.", note: "Photo: Faso Mêbo launch in Ouahigouya, 2026" },
      { title: "Wear what they weave", text: "Cotton, weavers, bronze workers, and a tailor for your own outfit." },
      { title: "Shop, cook, talk", text: "A neighbourhood market, then a meal cooked with a family." },
      { title: "Sit near a crocodile", text: "Sacred ones, at Bazoulé. Or the carved granite of Laongo. Then a live band." },
      { title: "One last look", text: "Final fitting, gifts, and a ride to your flight." },
    ],
    weekCta: "Plan my week", weekMore: "Shorter and longer trips",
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
    nightTitle: "Eat, drink, dance",
    night: "We keep you a table, and a driver takes you there and back.",
    places: [
      { name: "La Belle Étoile", text: "Kora nights, theatre, DJs" },
      { name: "La Baguette du Faso", text: "Dinner, pastries, live bands" },
      { name: "Squash Time", text: "Terrace, concerts, karaoke" },
      { name: "The Mask", text: "Dancing at the weekend" },
      { name: "The 1XL", text: "Afrobeats, Friday and Saturday" },
    ],
    nightLink: "Restaurants, bars and live music",
    alsoTitle: "Coming for something else?",
    also: [
      { title: "Your roots", text: "People of African descent come to reconnect. In April 2026, twenty received permanent resident cards.", link: "Tell us your story" },
      { title: "A business to look at", text: "Meetings, site visits and an interpreter, arranged around your project.", link: "Plan an investor visit" },
      { title: "A festival", text: "Cinema, crafts, jazz, theatre. The next big one is FESPACO, 20–27 March 2027.", link: "See FESPACO 2027" },
    ],
    source: "Source: Mousso News", credits: "Photo and video credits",
  },
  fr: {
    play: "Lire la vidéo", pause: "Mettre en pause", video: "Sortie de masques pendant un festival. Vidéo", cut: "raccourcie", seeDays: "Voir les 7 jours",
    weekTitle: "Sept jours au Burkina Faso", weekLead: "Venez à tout moment de l'année. Voici une première semaine, que nous adaptons à vous.", day: "Jour",
    days: [
      { title: "Arriver, et bien manger", text: "Nous vous accueillons à l'aéroport. Premier dîner dehors, tout droit de la braise." },
      { title: "Rencontrer Sankara", text: "Son mémorial et son mausolée, au cœur de Ouagadougou." },
      { title: "Voir un pays en chantier", text: "Un chantier de rue, puis un atelier ou une usine qui accepte de nous recevoir.", note: "Photo : lancement de Faso Mêbo à Ouahigouya, 2026" },
      { title: "Porter ce qui se tisse ici", text: "Le coton, les tisserands, les bronziers, et un tailleur pour votre tenue." },
      { title: "Acheter, cuisiner, discuter", text: "Un marché de quartier, puis un repas préparé avec une famille." },
      { title: "S'asseoir près d'un crocodile", text: "Ils sont sacrés, à Bazoulé. Ou bien les granits sculptés de Laongo. Puis un orchestre." },
      { title: "Un dernier regard", text: "Dernier essayage, cadeaux, et la route vers votre vol." },
    ],
    weekCta: "Préparer ma semaine", weekMore: "Séjours plus courts ou plus longs",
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
    nightTitle: "Manger, boire, danser",
    night: "Nous vous gardons une table, et un chauffeur vous emmène et vous ramène.",
    places: [
      { name: "La Belle Étoile", text: "Soirées kora, théâtre, DJ" },
      { name: "La Baguette du Faso", text: "Dîner, pâtisserie, groupes live" },
      { name: "Squash Time", text: "Terrasse, concerts, karaoké" },
      { name: "The Mask", text: "Pour danser le week-end" },
      { name: "The 1XL", text: "Afrobeats, vendredi et samedi" },
    ],
    nightLink: "Restaurants, bars et musique live",
    alsoTitle: "Vous venez pour autre chose ?",
    also: [
      { title: "Vos racines", text: "Des Afro-descendants viennent renouer avec le continent. En avril 2026, vingt ont reçu une carte de résident permanent.", link: "Racontez-nous votre histoire" },
      { title: "Un projet à étudier", text: "Rendez-vous, visites de terrain et interprète, organisés autour de votre projet.", link: "Préparer une visite d'investisseur" },
      { title: "Un festival", text: "Cinéma, artisanat, jazz, théâtre. Le prochain grand rendez-vous : le FESPACO, du 20 au 27 mars 2027.", link: "Voir le FESPACO 2027" },
    ],
    source: "Source : Mousso News", credits: "Crédits photos et vidéos",
  },
};

/** Plays a silent loop while it is on screen, and never by itself for visitors who asked for less motion. */
function useLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    o.observe(v);
    return () => o.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  return { ref, playing, toggle, on: { onPlay: () => setPlaying(true), onPause: () => setPlaying(false) } };
}

function Toggle({ playing, toggle, t, what }: { playing: boolean; toggle: () => void; t: Copy; what: string }) {
  return (
    <button type="button" onClick={toggle} aria-label={`${playing ? t.pause : t.play}: ${what}`} className="w-11 h-11 flex items-center justify-center shrink-0" style={{ background: "var(--black)", color: "#fff" }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h4v12H3zM9 2h4v12H9z" /> : <path d="M3 1l11 7-11 7z" />}</svg>
    </button>
  );
}

function CottonClip({ lang }: { lang: Lang }) {
  const loop = useLoop();
  const clip = CLIPS.find((c) => c.id === "cotton")!;
  return (
    <>
      <video ref={loop.ref} {...loop.on} src="/burkina/clips/cotton.mp4" poster="/burkina/clips/cotton.jpg" muted loop playsInline preload="none" aria-label={clip[lang]} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute right-3 top-3 z-10"><Toggle playing={loop.playing} toggle={loop.toggle} t={T[lang]} what={clip[lang]} /></div>
    </>
  );
}

const CC = "https://creativecommons.org/licenses/by-sa/4.0/";
const file = (p: string) => `https://commons.wikimedia.org/wiki/File:${p}`;

export function Home({ lang, band }: { lang: Lang; band: React.ReactNode }) {
  const t = T[lang];
  const c = copy[lang];
  const to = (id: PageId) => path(lang, id);
  const hero = useLoop();
  const masks = CLIPS[0];
  const under = "inline-block py-2 font-bold underline underline-offset-4";
  const photos: PhotoId[] = [...DAY_VISUALS.filter((v): v is PhotoId => v !== "cotton"), "zindnaaba", "fespaco"];

  return (
    <>
      <section className="hero">
        <picture><source media="(max-width: 640px)" srcSet="/burkina/clips/hero-tall.jpg" /><img src="/burkina/clips/hero-wide.jpg" alt="" className="hero-media" fetchPriority="high" /></picture>
        <video ref={hero.ref} {...hero.on} muted loop playsInline preload="none" aria-label={masks[lang]} className="hero-media">
          <source media="(max-width: 640px)" src="/burkina/clips/hero-tall.mp4" type="video/mp4" />
          <source src="/burkina/clips/hero-wide.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="wrap hero-text">
          <h1 style={{ maxWidth: "13ch" }}>{c.hero.title}</h1>
          <div className="flex flex-wrap gap-3 mt-7">
            <a href="#plan" className="btn btn-millet">{c.hero.cta}</a>
            <a href="#week" className="btn btn-line">{t.seeDays}</a>
          </div>
          <div className="flex items-center gap-3 mt-7 text-sm">
            <Toggle playing={hero.playing} toggle={hero.toggle} t={t} what={masks[lang]} />
            <p>{t.video}{lang === "fr" ? "\u00a0: " : ": "}<a className="underline" href={file(masks.page)} target="_blank" rel="noreferrer">{masks.author}</a>, <a className="underline" href={CC} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, {t.cut}</p>
          </div>
        </div>
      </section>
      {band}

      <section id="week" className="sec">
        <div className="wrap">
          <h2>{t.weekTitle}</h2>
          <p className="lead text-lg mt-3">{t.weekLead}</p>
        </div>
        <ol className="days grid lg:grid-cols-12 gap-2 sm:gap-3 mt-9 px-2 sm:px-3">
          {t.days.map((d, i) => {
            const v = DAY_VISUALS[i];
            return (
              <li key={d.title} className={`day ${DAY_SPAN[i]}`}>
                {v === "cotton" ? <CottonClip lang={lang} /> : <Image src={`/burkina/${v}.jpg`} alt={PHOTOS[v][lang]} fill sizes={i === 6 ? "100vw" : "(min-width: 1024px) 58vw, 100vw"} className="object-cover" style={v === "poulet" ? { transform: "scale(1.45)", transformOrigin: "50% 100%" } : undefined} />}
                <div className="day-text">
                  <p className="font-bold" style={{ color: "var(--millet)" }}>{t.day} {i + 1}</p>
                  <h3 className="mt-1">{d.title}</h3>
                  <p className="mt-2 text-lg max-w-[42ch]">{d.text}</p>
                  {d.note && <p className="mt-1 text-sm">{d.note}</p>}
                </div>
              </li>
            );
          })}
        </ol>
        <div className="wrap flex flex-wrap gap-3 mt-8">
          <a href="#plan" className="btn btn-dark">{t.weekCta}</a>
          <Link href={to("trips")} className="btn btn-line">{t.weekMore}</Link>
        </div>
      </section>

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

      <section style={{ background: "var(--black)", color: "#fff" }}>
        <div className="wrap sec">
          <h2 style={{ color: "var(--millet)" }}>{t.nightTitle}</h2>
          <p className="mt-3 text-lg max-w-[52ch]">{t.night}</p>
          <ul className="mt-8">
            {t.places.map((p) => (
              <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-8 py-3" style={{ borderTop: "1px solid #4a413b" }}>
                <span className="venue">{p.name}</span><span className="text-lg">{p.text}</span>
              </li>
            ))}
          </ul>
          <Link href={to("ouaga")} className="btn btn-millet mt-8">{t.nightLink}</Link>
        </div>
      </section>

      <section className="wrap sec">
        <h2>{t.alsoTitle}</h2>
        <div className="grid md:grid-cols-3 gap-x-8 gap-y-12 mt-9">
          {t.also.map((a, i) => (
            <div key={a.title}>
              {i === 0
                ? <div className="p-6 flex items-end" style={{ aspectRatio: "4 / 3", background: "var(--laterite)", color: "#fff" }}><h3 className="big-h3">{a.title}</h3></div>
                : <><div className="relative" style={{ aspectRatio: "4 / 3" }}><Image src={`/burkina/${i === 1 ? "zindnaaba" : "fespaco"}.jpg`} alt={PHOTOS[i === 1 ? "zindnaaba" : "fespaco"][lang]} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" /></div><h3 className="big-h3 mt-4">{a.title}</h3></>}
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
            {CLIPS.filter((x) => x.id === "cotton").map((x) => <li key={x.id}>{x[lang]}. {lang === "fr" ? "Vidéo : " : "Video: "}<a className="underline" href={file(x.page)} target="_blank" rel="noreferrer">{x.author}</a>, <a className="underline" href={CC} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, {lang === "fr" ? "raccourcie et recadrée" : "shortened and cropped"}</li>)}
          </ul>
        </details>
      </section>
    </>
  );
}
