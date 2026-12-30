import type { FastifyInstance } from "fastify";
import { textbookPath } from "@podrecznik/shared";
import type { ContentStore } from "./content/store.js";

// Jeden adres dla wszystkich robotów, także przy zapytaniach przez domenę hostingu.
const SITE_ORIGIN = "https://www.podrecznik.online";
const PUBLIC_PAGES = ["/", "/tematy", "/swiat-3d", "/nauka", "/mapa", "/wersje", "/o-projekcie", "/pracownia"];

function buildSitemap(store: ContentStore): string {
  const paths = new Set(PUBLIC_PAGES);
  for (const { manifest } of store.textbooks.values()) {
    const lessons = manifest.chapters.flatMap((chapter) => chapter.lessons).filter((lesson) => lesson.hasContent);
    if (!lessons.length) continue;
    paths.add(textbookPath(manifest));
    for (const lesson of lessons) {
      paths.add(`/lekcja/${encodeURIComponent(manifest.id)}/${encodeURIComponent(lesson.id)}`);
    }
  }

  const entries = Array.from(paths, (path) => {
    const url = new URL(path, SITE_ORIGIN);
    // Adres URL jest już zakodowany. Separator parametrów trzeba dodatkowo zapisać jako encję XML.
    return `  <url><loc>${url.href.replaceAll("&", "&amp;")}</loc></url>`;
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

export function registerSitemap(app: FastifyInstance, getStore: () => ContentStore) {
  app.get("/sitemap.xml", async (_req, reply) =>
    reply.type("application/xml; charset=utf-8").header("cache-control", "no-cache").send(buildSitemap(getStore())),
  );
  app.get("/robots.txt", async (_req, reply) =>
    reply.type("text/plain; charset=utf-8").header("cache-control", "no-cache")
      .send(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`),
  );
}
