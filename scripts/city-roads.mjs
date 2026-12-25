// Draws the real roads used by the map: node scripts/city-roads.mjs after adding a place; add --all after moving one, to draw every road again.
// Routes: OSRM demo server, OpenStreetMap data (ODbL). Writes app/city-roads.ts.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const src = readFileSync("app/city-map.tsx", "utf8");
const places = [...src.matchAll(/^ {4}\{ at: \[(-?[\d.]+), (-?[\d.]+)\],.*? en: \["([^"]+)"/gm)].map((m) => ({ at: [+m[1], +m[2]], name: m[3] }));
const day = [...src.matchAll(/place: at\("([^"]+)"\)/g)].map((m) => places.find((p) => p.name === m[1]));
const airport = places.find((p) => p.name === "Airport");
const door = [-1.51457, 12.35528]; // car park in front of the terminal
const r = Math.PI / 180, metres = (a, b) => 12742000 * Math.asin(Math.sqrt(Math.sin(((b[1] - a[1]) * r) / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(((b[0] - a[0]) * r) / 2) ** 2));
const trips = [...places.filter((p) => p !== airport).map((p) => [airport, p]), ...day.slice(1).map((p, i) => [day[i], p])];
const known = !process.argv.includes("--all") && existsSync("app/city-roads.ts") ? JSON.parse(readFileSync("app/city-roads.ts", "utf8").match(/= (\{[\s\S]*\});/)[1]) : {};
const out = {};
for (const [a, b] of trips) {
  const name = `${a.name} > ${b.name}`;
  if (known[name]) { out[name] = known[name]; continue; }
  const from = a === airport ? door : a.at;
  const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${from};${b.at}?overview=full&geometries=polyline`, { headers: { "User-Agent": "city-roads/1.0" }, signal: AbortSignal.timeout(20000) });
  const j = await res.json();
  if (j.code !== "Ok") { console.log("NO ROUTE", a.name, b.name, j.code); continue; }
  const km = j.routes[0].distance / 1000, straight = metres(from, b.at) / 1000;
  out[`${a.name} > ${b.name}`] = [Math.round(km * 10) / 10, j.routes[0].geometry];
  console.log(`${a.name} > ${b.name}: ${km.toFixed(1)} km, x${(km / straight).toFixed(1)}, ends ${Math.round(j.waypoints[1].distance)} m away`);
  await new Promise((ok) => setTimeout(ok, 1100));
}
writeFileSync("app/city-roads.ts", `// Made by scripts/city-roads.mjs. Roads: OpenStreetMap contributors (ODbL). [kilometres by road, encoded line]\nexport const ROADS: Record<string, [km: number, line: string]> = ${JSON.stringify(out, null, 1)};\n`);
