"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Lang } from "./content";
import { PHOTOS } from "./photo";

export type Panel = { id: keyof typeof PHOTOS; title: string; text: string; note?: string };
/** Part of each picture kept in a tall crop. */
const KEEP: Partial<Record<Panel["id"], string>> = { mausolee: "40% 50%", concert: "50% 12%", poulet: "50% 88%", crocodile: "12% 50%" };

/** Four tall pictures side by side: the one you point at, tap or tab to opens up. On phones they swipe. */
export function Panels({ items, lang }: { items: Panel[]; lang: Lang }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="panels">
      {items.map((p, i) => (
        <li key={p.id} className="panel" data-open={i === open} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(i); }}>
          <Image src={`/burkina/${p.id}.jpg`} alt={PHOTOS[p.id][lang]} fill sizes="(min-width: 1024px) 55vw, 84vw" style={{ objectPosition: KEEP[p.id], ...(p.id === "poulet" && { transformOrigin: "50% 100%", "--zoom": 1.45, "--zoom-open": 1.2 }) } as CSSProperties} />
          <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>{p.title}</button>
          <div className="panel-text"><p>{p.text}</p>{p.note && <p className="text-sm mt-2">{p.note}</p>}</div>
        </li>
      ))}
    </ul>
  );
}
