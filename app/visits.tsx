"use client";

import { pageview } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";

const KEY = "not-counted";

/** Our own browsers are left out: open any page once with ?team=1 (?team=0 counts this browser again). */
function counted() {
  try {
    const team = new URLSearchParams(location.search).get("team");
    if (team === "1") localStorage.setItem(KEY, "1");
    if (team === "0") localStorage.removeItem(KEY);
    return team !== "1" && !localStorage.getItem(KEY);
  } catch {
    return true;
  }
}

export function Visits() {
  return <Analytics beforeSend={(event) => (counted() ? event : null)} />;
}

const seen = new Set<string>();

/** Counts a place opened on the map, once per visit, as a page named /map/la-terra-cotta: Vercel's free plan counts pages, not events. Same name in both languages. */
export function placeOpened(name: string) {
  const path = `/map/${name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  if (seen.has(path)) return;
  seen.add(path);
  pageview({ route: "/map/[place]", path });
}
