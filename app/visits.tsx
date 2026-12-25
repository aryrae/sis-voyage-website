"use client";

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
