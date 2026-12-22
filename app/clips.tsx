"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "./content";

const BY_SA = { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };
export const CLIPS = [
  { id: "masks", author: "Jacoma226", page: "Tradition,_diversit%C3%A9_culturelle_burkinab%C3%A8_01.webm", en: "Masks dancing at a festival", fr: "Sortie de masques pendant un festival" },
  { id: "pintade", author: "Royaume Saraï", page: "Authenticit%C3%A9_en_canari,_Pintades_au_dolo_de_petit_mil_du_champ.webm", en: "Guinea fowl simmered in millet beer", fr: "Pintade mijotée au dolo" },
  { id: "parade", author: "Yendifa", page: "D%C3%A9fil%C3%A9_des_communaut%C3%A9s_%C3%A0_la_SNC_2026.webm", en: "Parade at National Culture Week 2026", fr: "Défilé à la Semaine nationale de la culture 2026" },
  { id: "cotton", author: "Mariam SAVADOGO", page: "Enfilement_du_coton_02.webm", en: "Spinning cotton by hand", fr: "Le coton, filé à la main" },
];
const T = {
  en: { title: "The culture, in motion", lead: "Food, dance and handwork, in a few seconds each.", play: "Play", pause: "Pause", cut: "shortened and cropped" },
  fr: { title: "La culture en mouvement", lead: "Cuisine, danse et gestes, en quelques secondes.", play: "Lire", pause: "Pause", cut: "raccourcie et recadrée" },
};

export function Clip({ clip, lang, wide }: { clip: (typeof CLIPS)[number]; lang: Lang; wide?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const t = T[lang];

  // Plays only while on screen, and never by itself for visitors who asked for less motion.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    o.observe(v);
    return () => o.disconnect();
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  }

  return (
    <figure className={wide ? "" : "shrink-0 w-[68vw] sm:w-[40vw] lg:w-auto snap-start"}>
      <div className="relative">
        <video ref={ref} src={`/burkina/clips/${clip.id}.mp4`} poster={`/burkina/clips/${clip.id}.jpg`} muted loop playsInline preload="none" aria-label={clip[lang]}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="w-full object-cover" style={{ aspectRatio: wide ? "4 / 3" : "4 / 5", background: "var(--black)" }} />
        <button type="button" onClick={toggle} aria-label={`${playing ? t.pause : t.play}: ${clip[lang]}`} className="absolute right-2 bottom-2 min-h-11 px-4 font-bold" style={{ background: "var(--black)", color: "#fff" }}>{playing ? t.pause : t.play}</button>
      </div>
      <figcaption className="mt-3">
        <span className="font-bold block">{clip[lang]}</span>
        <span className="text-sm" style={{ color: "var(--muted)" }}>
          {lang === "fr" ? "Vidéo : " : "Video: "}<a className="underline" href={`https://commons.wikimedia.org/wiki/File:${clip.page}`} target="_blank" rel="noreferrer">{clip.author}</a>, <a className="underline" href={BY_SA.url} target="_blank" rel="noreferrer">{BY_SA.label}</a>, {t.cut}
        </span>
      </figcaption>
    </figure>
  );
}

export function Clips({ lang }: { lang: Lang }) {
  return (
    <section id="videos" className="wrap sec">
      <h2>{T[lang].title}</h2>
      <p className="lead text-lg mt-4">{T[lang].lead}</p>
      <div className="flex lg:grid lg:grid-cols-3 gap-5 mt-8 overflow-x-auto snap-x">
        {CLIPS.filter((c) => c.id !== "masks").map((c) => <Clip key={c.id} clip={c} lang={lang} />)}
      </div>
    </section>
  );
}
