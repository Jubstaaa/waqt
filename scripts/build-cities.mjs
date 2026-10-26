// Builds lib/prayer-times/cities.json from GeoNames (coordinates, time zones,
// population) and Wikidata (city names in every site locale). Run it by hand
// when the city selection changes: `node scripts/build-cities.mjs`.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LOCALES = [
  "ar", "az", "bn", "bs", "en", "zh", "fr", "de", "es", "fa", "hi", "id",
  "ckb", "ml", "ms", "nl", "pt", "ru", "sq", "sw", "ta", "tr", "ur", "uz",
  "it", "am", "ha", "so", "ko", "ja", "nb", "ps", "sv", "th",
];

const MUSLIM_MAJORITY = new Set([
  "TR", "AZ", "SA", "AE", "QA", "KW", "BH", "OM", "YE", "JO", "EG", "SD",
  "LY", "LB", "SY", "PS", "IQ", "MA", "TN", "DZ", "MR", "IR", "AF", "PK",
  "BD", "ID", "MY", "BN", "BA", "AL", "XK", "UZ", "KZ", "KG", "TJ", "TM",
  "SN", "ML", "NE", "SO", "DJ", "NG", "MV",
]);

// India is not Muslim-majority but has the second-largest Muslim population, so
// it skips the per-country cap that keeps e.g. China from dominating the list.
const UNCAPPED = new Set(["IN"]);
const PER_COUNTRY_CAP = 15;

const CITY_FEATURES = new Set(["PPL", "PPLA", "PPLA2", "PPLA3", "PPLC", "PPLG"]);

// Inside the polar circles the sun never reaches the twilight angles for weeks,
// so Fajr and Isha have no value (Longyearbyen is the one capital affected).
const MAX_LATITUDE = 66;

function isSelected({ cc, feature, population, lat }) {
  if (!CITY_FEATURES.has(feature)) return false;
  if (Math.abs(lat) > MAX_LATITUDE) return false;
  if (feature === "PPLC") return true;
  if (cc === "TR" && feature === "PPLA") return true;
  if (MUSLIM_MAJORITY.has(cc)) return population >= 300_000;
  if (cc === "IN") return feature === "PPLA" || population >= 500_000;

  return population >= 1_000_000;
}

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i")
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function loadGeoNames() {
  const dir = mkdtempSync(join(tmpdir(), "geonames-"));
  const zip = join(dir, "cities15000.zip");
  execFileSync("curl", ["-sSL", "-o", zip, "https://download.geonames.org/export/dump/cities15000.zip"]);
  execFileSync("unzip", ["-oq", zip, "-d", dir]);

  return readFileSync(join(dir, "cities15000.txt"), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const f = line.split("\t");
      return {
        id: f[0],
        name: f[1],
        lat: Number(f[4]),
        lng: Number(f[5]),
        feature: f[7],
        cc: f[8],
        admin1: f[10],
        population: Number(f[14]),
        tz: f[17],
      };
    });
}

// Wikidata labels often carry a disambiguator: "Fez, Morocco", "Dubai (birni)",
// "Karabağlar District". Only the place name belongs in a page title.
function cleanLabel(label) {
  return label
    .replace(/\s*\(.*\)\s*$/, "")
    .replace(/,.*$/, "")
    .replace(/\s+(District|ilçesi)$/i, "")
    .trim();
}

async function fetchLabels(ids) {
  const labels = {};
  for (let i = 0; i < ids.length; i += 150) {
    const batch = ids.slice(i, i + 150);
    const query = `SELECT ?gid ?label WHERE {
      VALUES ?gid { ${batch.map((id) => `"${id}"`).join(" ")} }
      ?item wdt:P1566 ?gid ; rdfs:label ?label .
      FILTER(LANG(?label) IN (${[...LOCALES, "zh-hans"].map((l) => `"${l}"`).join(",")}))
    }`;
    const response = await fetch("https://query.wikidata.org/sparql", {
      method: "POST",
      headers: {
        Accept: "application/sparql-results+json",
        "Content-Type": "application/x-www-form-urlencoded",
        "User-Agent": "waqt-site-city-builder/1.0 (https://waqt.haccoo.dev)",
      },
      body: new URLSearchParams({ query }),
    });
    if (!response.ok) throw new Error(`Wikidata ${response.status}`);
    const { results } = await response.json();
    for (const row of results.bindings) {
      const gid = row.gid.value;
      labels[gid] ??= {};
      const lang = row.label["xml:lang"];
      const value = cleanLabel(row.label.value);
      if (!value) continue;
      if (lang === "zh-hans") labels[gid].zh = value;
      else labels[gid][lang] ??= value;
    }
  }

  return labels;
}

const englishRegions = new Intl.DisplayNames(["en"], { type: "region" });
const perCountry = new Map();
const cities = loadGeoNames()
  .filter(isSelected)
  .sort((a, b) => b.population - a.population)
  .filter((city) => {
    if (MUSLIM_MAJORITY.has(city.cc) || UNCAPPED.has(city.cc)) return true;
    if (city.feature === "PPLC") return true;
    const count = (perCountry.get(city.cc) ?? 0) + 1;
    perCountry.set(city.cc, count);

    return count <= PER_COUNTRY_CAP;
  });
const labels = await fetchLabels(cities.map((c) => c.id));

const seen = new Map();
const output = cities.map((city) => {
    const names = labels[city.id] ?? {};
    const english = names.en ?? city.name;
    const country = slugify(englishRegions.of(city.cc));
    let slug = slugify(english) || city.id;
    const key = `${country}/${slug}`;
    if (seen.has(key)) slug = `${slug}-${city.id}`;
    seen.set(`${country}/${slug}`, true);

    return {
      id: city.id,
      slug,
      country,
      cc: city.cc,
      admin1: city.admin1,
      lat: Number(city.lat.toFixed(4)),
      lng: Number(city.lng.toFixed(4)),
      tz: city.tz,
      population: city.population,
      names: { ...names, en: english },
    };
  });

writeFileSync(
  new URL("../lib/prayer-times/cities.json", import.meta.url),
  `${JSON.stringify(output)}\n`
);
console.log(`${output.length} cities`);
