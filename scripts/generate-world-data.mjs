import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const res = await fetch(
  "https://restcountries.com/v3.1/all?fields=cca2,translations,idd,flags",
);
const data = await res.json();

const rows = data
  .filter((x) => x.cca2)
  .map((x) => ({
    c: x.cca2,
    n:
      (x.translations?.fra?.common) ??
      (x.translations?.fra?.official) ??
      x.cca2,
    root: x.idd?.root ?? "",
    suf: x.idd?.suffixes?.[0] ?? "",
    flag: x.flags?.emoji ?? "",
  }))
  .sort((a, b) => a.n.localeCompare(b.n, "fr"));

const dialMap = new Map();
for (const x of rows) {
  const rootPart = (x.root || "").replace("+", "");
  const code = rootPart + (x.suf && x.suf !== "" ? x.suf : "");
  if (!code || code === "undefined") continue;
  if (!dialMap.has(code)) dialMap.set(code, []);
  dialMap.get(code).push(x);
}

const dials = [...dialMap.entries()].sort((a, b) => {
  const na = parseInt(a[0], 10);
  const nb = parseInt(b[0], 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb) && String(na) === a[0] && String(nb) === b[0]) {
    return na - nb;
  }
  return a[0].length - b[0].length || a[0].localeCompare(b[0]);
});

const countriesTs = rows.map(
  (x) =>
    `  { value: ${JSON.stringify(x.c)}, label: ${JSON.stringify(`${x.flag ? `${x.flag} ` : ""}${x.n.trim()}`)} }`,
);

const dialsTs = dials.map(([code, list]) => {
  const sample = list
    .slice(0, 3)
    .map((z) => `${z.flag ? `${z.flag} ` : ""}${z.n}`.trim())
    .join(" · ");
  const label = `+${code} — ${sample}${list.length > 3 ? " · …" : ""}`;
  return `  { value: ${JSON.stringify(code)}, label: ${JSON.stringify(label)} }`;
});

const out = `/**
 * Données générées (REST Countries) — pays (noms FR) + indicatifs.
 * Régénérer : node scripts/generate-world-data.mjs
 */

export type WorldCountryRow = { value: string; label: string };
export type WorldDialRow = { value: string; label: string };

export const WORLD_COUNTRIES_FR: WorldCountryRow[] = [
${countriesTs.join(",\n")},
];

export const WORLD_DIAL_CODES: WorldDialRow[] = [
${dialsTs.join(",\n")},
];
`;

fs.writeFileSync(path.join(root, "lib", "world-data.generated.ts"), out, "utf8");
console.log("Wrote lib/world-data.generated.ts");
