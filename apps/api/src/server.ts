import { createHash } from "node:crypto";
import { existsSync, readFileSync, watch } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import fastifyStatic from "@fastify/static";
import { buildApp } from "./app.js";
import { ContentStore } from "./content/store.js";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../../..");
const CONTENT_DIR = resolve(process.env.CONTENT_DIR ?? resolve(repoRoot, "content"));
const WEB_DIST = resolve(process.env.WEB_DIST ?? resolve(repoRoot, "apps/web/dist"));
const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOST ?? "127.0.0.1";
const isDev = process.env.NODE_ENV !== "production";

let store = new ContentStore(CONTENT_DIR).load();

// Wersja kodu do ETagów API: w produkcji skrót zbudowanego serwera (ten sam na każdej instancji),
// w trybie deweloperskim losowa (zob. cache.ts).
const codeId = isDev
  ? undefined
  : createHash("sha1").update(readFileSync(fileURLToPath(import.meta.url))).digest("hex").slice(0, 8);

const app = await buildApp(() => store, { logger: { level: process.env.LOG_LEVEL ?? "info" }, dev: isDev, codeId });

// W produkcji ten sam serwer podaje zbudowany frontend (SPA).
if (existsSync(WEB_DIST)) {
  await app.register(fastifyStatic, {
    root: WEB_DIST,
    wildcard: false,
    // build zapisuje obok plików gotowe wersje .br i .gz (vite.config.ts) – serwer wybiera je wg Accept-Encoding
    preCompressed: true,
    setHeaders(reply, path) {
      // Pliki z assets/ mają hash w nazwie i nigdy się nie zmieniają – przeglądarka może je trzymać rok.
      // Resztę (index.html, favicon) zawsze sprawdza, żeby po wdrożeniu od razu dostać nową wersję.
      const hashed = relative(WEB_DIST, path).startsWith(`assets${sep}`);
      reply.header("cache-control", hashed ? "public, max-age=31536000, immutable" : "no-cache");
    },
  });
  app.setNotFoundHandler((req, reply) => {
    if (req.url.startsWith("/api/")) return reply.code(404).send({ error: "Nie znaleziono" });
    return reply.sendFile("index.html");
  });
}

const logIssues = () => {
  const s = store.stats();
  app.log.info(
    `treść ${store.revision}: ${store.versions.length} wersji, ${s.requirementSets} zestawów wymagań (${s.requirements} wymagań), ${s.curatedTextbooks} podręczników`,
  );
  for (const i of store.issues.slice(0, 20)) app.log.warn(`[treść] ${i.file}: ${i.message}`);
  if (store.issues.length > 20) app.log.warn(`[treść] …i ${store.issues.length - 20} kolejnych problemów (GET /api/content/issues)`);
};
logIssues();

// Dev: przeładuj treść po każdej zmianie w content/ (z małym opóźnieniem).
if (isDev && existsSync(CONTENT_DIR)) {
  let timer: NodeJS.Timeout | undefined;
  watch(CONTENT_DIR, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        store = new ContentStore(CONTENT_DIR).load();
        logIssues();
      } catch (err) {
        app.log.error(err, "Nie udało się przeładować treści");
      }
    }, 250);
  });
}

await app.listen({ port: PORT, host: HOST });
