import type { ExpressionSpecification, Map as LibreMap, LayerSpecification, StyleSpecification } from "maplibre-gl";

/** Ouagadougou from above, from morning to night: our own drawing of the free OpenFreeMap tiles (OpenStreetMap data). */
const grow = (...stops: number[]): ExpressionSpecification => ["interpolate", ["exponential", 1.5], ["zoom"], ...stops] as unknown as ExpressionSpecification;
const is = (...classes: string[]): ExpressionSpecification => ["match", ["get", "class"], classes, true, false] as unknown as ExpressionSpecification;
const tiles = { source: "omt" } as const;
const BIG = is("motorway", "trunk", "primary");
const MID = is("secondary", "tertiary");
const SMALL = is("minor", "service", "track");
const round = { "line-cap": "round", "line-join": "round" } as const;
const label = { "text-font": ["Noto Sans Regular"], "text-field": ["coalesce", ["get", "name:latin"], ["get", "name"]] } as const;

const layers = [
  { id: "ground", type: "background", paint: { "background-color": "#f8e6d0" } },
  { id: "park", type: "fill", ...tiles, "source-layer": "landcover", filter: is("wood", "grass"), minzoom: 9, paint: { "fill-color": "#b5d68f" } },
  { id: "water", type: "fill", ...tiles, "source-layer": "water", paint: { "fill-color": "#6fc3dc" } },
  { id: "border", type: "line", ...tiles, "source-layer": "boundary", filter: ["all", ["==", ["get", "admin_level"], 2], ["!=", ["get", "maritime"], 1]], maxzoom: 9, paint: { "line-color": "#b92f15", "line-opacity": 0.6, "line-width": 1.3 } },
  { id: "runway", type: "line", ...tiles, "source-layer": "aeroway", filter: is("runway"), minzoom: 10, paint: { "line-color": "#b9aca0", "line-width": grow(11, 2, 16, 34) } },
  { id: "small", type: "line", ...tiles, "source-layer": "transportation", filter: SMALL, minzoom: 11.5, layout: round, paint: { "line-color": "#ffffff", "line-opacity": ["interpolate", ["linear"], ["zoom"], 11.5, 0.6, 14, 1], "line-width": grow(11.5, 0.4, 14, 1.1, 17, 7) } },
  { id: "mid-glow", type: "line", ...tiles, "source-layer": "transportation", filter: MID, minzoom: 10, layout: round, paint: { "line-color": "#ead3bd", "line-width": grow(10, 1.4, 13, 3.4, 17, 15) } },
  { id: "mid", type: "line", ...tiles, "source-layer": "transportation", filter: MID, minzoom: 9, layout: round, paint: { "line-color": "#fff6ea", "line-width": grow(10, 0.6, 13, 1.8, 17, 11) } },
  { id: "big-glow", type: "line", ...tiles, "source-layer": "transportation", filter: BIG, minzoom: 7, layout: round, paint: { "line-color": "#cfa988", "line-opacity": 0.3, "line-blur": grow(9, 3, 13, 8, 16, 18), "line-width": grow(9, 4, 13, 12, 16, 34) } },
  { id: "big", type: "line", ...tiles, "source-layer": "transportation", filter: BIG, minzoom: 6, layout: round, paint: { "line-color": "#ffffff", "line-width": grow(8, 0.8, 13, 2.6, 17, 14) } },
  { id: "buildings", type: "fill-extrusion", ...tiles, "source-layer": "building", minzoom: 13, paint: { "fill-extrusion-color": "#ffffff", "fill-extrusion-height": ["interpolate", ["linear"], ["zoom"], 13, 0, 14.5, ["coalesce", ["get", "render_height"], 5]], "fill-extrusion-base": ["coalesce", ["get", "render_min_height"], 0], "fill-extrusion-opacity": 0.95 } },
  { id: "streets", type: "symbol", ...tiles, "source-layer": "transportation_name", filter: is("motorway", "trunk", "primary", "secondary", "tertiary"), minzoom: 16.5, layout: { ...label, "symbol-placement": "line", "text-size": 12, "text-letter-spacing": 0.06, "text-max-angle": 25 }, paint: { "text-color": "#4a3c33", "text-halo-color": "#ffffff", "text-halo-width": 1.6 } },
  { id: "districts", type: "symbol", ...tiles, "source-layer": "place", filter: is("suburb", "quarter", "neighbourhood"), minzoom: 11.5, layout: { ...label, "text-size": 11, "text-letter-spacing": 0.08, "text-padding": 24 }, paint: { "text-color": "#7a675a", "text-halo-color": "#fbf5ec", "text-halo-width": 1.4 } },
  { id: "countries", type: "symbol", ...tiles, "source-layer": "place", filter: is("country"), maxzoom: 7, layout: { ...label, "text-size": 13 }, paint: { "text-color": "#4a3c33", "text-halo-color": "#fbf5ec", "text-halo-width": 1.4 } },
];

export type Light = "morning" | "midday" | "sunset" | "night";
type Colors = { ground: string; park: string; water: string; runway: string; small: string; edge: string; mid: string; glow: string; glowing: number; big: string; building: string; text: string; halo: string; sky: string; horizon: string; fog: string; sun: string; power: number; route: string; beam: string };
const LIGHTS: Record<Light, Colors> = {
  morning: { ground: "#fbeadb", park: "#b9dba0", water: "#8fd0e4", runway: "#c4b8ae", small: "#ffffff", edge: "#ead3bd", mid: "#fff8f0", glow: "#cfa988", glowing: 0.75, big: "#ffffff", building: "#fffaf5", text: "#6b5a4e", halo: "#fffaf3", sky: "#9ed6f0", horizon: "#ffd9c2", fog: "#ffeee0", sun: "#ffe9d6", power: 0.26, route: "#0d0c0b", beam: "#ff5a2b" },
  midday: { ground: "#f8e6d0", park: "#b5d68f", water: "#6fc3dc", runway: "#b9aca0", small: "#ffffff", edge: "#e6cdb0", mid: "#fff6ea", glow: "#c49f78", glowing: 0.75, big: "#ffffff", building: "#ffffff", text: "#6b5a4e", halo: "#fbf5ec", sky: "#6fbde6", horizon: "#ffe6c7", fog: "#fbf1e3", sun: "#ffffff", power: 0.22, route: "#0d0c0b", beam: "#ff5a2b" },
  sunset: { ground: "#f3b98a", park: "#a9a862", water: "#d98a8f", runway: "#a5806c", small: "#ffd9b0", edge: "#d99a68", mid: "#ffe2b8", glow: "#b9713f", glowing: 0.6, big: "#fff0d6", building: "#ffd3a3", text: "#54301f", halo: "#ffdcb8", sky: "#d9668a", horizon: "#ffb347", fog: "#ff9d5c", sun: "#ffb066", power: 0.5, route: "#0d0c0b", beam: "#ffe066" },
  night: { ground: "#241c33", park: "#2c3f3a", water: "#2f5d86", runway: "#6a5f78", small: "#6d4a5c", edge: "#5d4a70", mid: "#a58fb0", glow: "#8f76b8", glowing: 0.45, big: "#efe4f5", building: "#7a6280", text: "#e3d6e6", halo: "#241c33", sky: "#171230", horizon: "#a3452f", fog: "#3b2540", sun: "#ffc98a", power: 0.4, route: "#ffe066", beam: "#ffe066" },
};
const skyOf = (c: Colors) => ({ "sky-color": c.sky, "horizon-color": c.horizon, "fog-color": c.fog, "fog-ground-blend": 0.6, "horizon-fog-blend": 0.7, "sky-horizon-blend": 0.8, "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 0.8, 6, 0.4, 9, 0] as unknown as ExpressionSpecification });
const sunOf = (c: Colors) => ({ anchor: "map" as const, position: [1.4, 215, 38] as [number, number, number], color: c.sun, intensity: c.power });

/** Moves the whole city to another time of day. The map fades every colour by itself. */
export function setLight(m: LibreMap, light: Light) {
  const c = LIGHTS[light];
  const paint: [layer: string, property: string, value: string | number][] = [
    ["ground", "background-color", c.ground], ["park", "fill-color", c.park], ["water", "fill-color", c.water], ["runway", "line-color", c.runway],
    ["small", "line-color", c.small], ["mid-glow", "line-color", c.edge], ["mid", "line-color", c.mid], ["big-glow", "line-color", c.glow], ["big-glow", "line-opacity", c.glowing], ["big", "line-color", c.big],
    ["buildings", "fill-extrusion-color", c.building], ["route", "line-color", c.route], ["beam", "fill-extrusion-color", c.beam],
    ...["streets", "districts", "countries"].flatMap((id): [string, string, string][] => [[id, "text-color", c.text], [id, "text-halo-color", c.halo]]),
  ];
  for (const [layer, property, value] of paint) m.setPaintProperty(layer, property as "line-color", value as string);
  m.setSky(skyOf(c)); m.setLight(sunOf(c));
}

export const cityStyle = (fade: number): StyleSpecification => ({
  transition: { duration: fade, delay: 0 },
  version: 8,
  projection: { type: "globe" },
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
    route: { type: "geojson", data: { type: "FeatureCollection", features: [] } },
    beam: { type: "geojson", data: { type: "FeatureCollection", features: [] } },
  },
  sky: skyOf(LIGHTS.morning),
  light: sunOf(LIGHTS.morning),
  layers: [
    ...(layers as unknown as LayerSpecification[]),
    { id: "route-glow", type: "line", source: "route", layout: round, paint: { "line-color": "#ffd23f", "line-opacity": 0.7, "line-blur": 8, "line-width": 14 } },
    { id: "route", type: "line", source: "route", layout: round, paint: { "line-color": "#0d0c0b", "line-width": 3 } },
    { id: "beam", type: "fill-extrusion", source: "beam", paint: { "fill-extrusion-color": "#ff5a2b", "fill-extrusion-height": ["get", "top"], "fill-extrusion-opacity": 0.55 } },
  ],
});
