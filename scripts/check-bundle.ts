/**
 * Kontrola zbudowanego portalu (po `npm run build`):
 *  - sceny SVG nie mogą ściągać three.js (chunk z WebGL to ~270 KB gzip, potrzebny tylko scenom 3D),
 *  - strona startowa nie może ładować three.js ani scen.
 * Użycie: npm run check:bundle   — kod wyjścia 1, jeśli coś jest nie tak.
 *
 * Scena 3D = plik *.scene.tsx, który sam używa <SceneCanvas>; pozostałe sceny traktujemy jako SVG.
 * Typowa przyczyna błędu: scena SVG importuje pomocnika ze wspólnego pliku przedmiotu, który
 * importuje three / @react-three – przenieś wtedy czyste funkcje do osobnego pliku bez three.js.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

interface ManifestChunk {
  file: string;
  src?: string;
  isEntry?: boolean;
  imports?: string[];
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const web = join(root, "apps/web");
const dist = join(web, "dist");
const manifestFile = join(dist, ".vite/manifest.json");
if (!existsSync(manifestFile)) {
  console.error("Brak apps/web/dist/.vite/manifest.json — najpierw `npm run build`.");
  process.exit(1);
}
const manifest = JSON.parse(readFileSync(manifestFile, "utf8")) as Record<string, ManifestChunk>;

/** Chunki zawierające renderer WebGL z three.js. */
const webgl = new Set(
  Object.entries(manifest)
    .filter(([, c]) => c.file.endsWith(".js") && readFileSync(join(dist, c.file), "utf8").includes("isWebGLRenderer"))
    .map(([key]) => key),
);
if (webgl.size === 0) {
  console.error("Nie znaleziono chunka z three.js (isWebGLRenderer) — skrypt wymaga aktualizacji.");
  process.exit(1);
}

/** Wszystkie chunki ładowane statycznie razem z danym (bez importów dynamicznych). */
function staticClosure(key: string, seen = new Set<string>()): Set<string> {
  if (seen.has(key)) return seen;
  seen.add(key);
  for (const dep of manifest[key]?.imports ?? []) staticClosure(dep, seen);
  return seen;
}
const pullsWebgl = (key: string) => [...staticClosure(key)].some((k) => webgl.has(k));

const problems: string[] = [];
let figures = 0;
let svg = 0;
let threeD = 0;
for (const [key, chunk] of Object.entries(manifest)) {
  const src = chunk.src ?? "";
  if (src.endsWith(".html") && chunk.isEntry && pullsWebgl(key)) problems.push(`${src}: strona startowa ładuje three.js`);
  if (!/^src\/scenes\/[^/]+\/[^/]+\.(?:scene|figure)\.tsx$/.test(src)) continue;
  if (readFileSync(join(web, src), "utf8").includes("SceneCanvas")) {
    threeD++;
    continue;
  }
  if (src.endsWith(".figure.tsx")) figures++;
  else svg++;
  if (pullsWebgl(key)) problems.push(`${src}: scena SVG ładuje three.js`);
}

console.log(`Sceny: ${svg} SVG, ${threeD} 3D; rysunki zadań: ${figures}; chunki z three.js: ${[...webgl].map((k) => manifest[k]!.file).join(", ")}`);
if (problems.length > 0) {
  for (const p of problems) console.error(`✗ ${p}`);
  process.exit(1);
}
console.log("✓ Sceny SVG i strona startowa nie ładują three.js.");
