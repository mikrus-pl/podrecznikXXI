import type { FastifyInstance, FastifyRequest } from "fastify";
import type { ContentStore } from "./content/store.js";

/**
 * Pamięć podręczna odpowiedzi API (ETag + If-None-Match).
 *
 * Odpowiedź API zależy tylko od adresu, rewizji treści i wersji kodu serwera. ETag = rewizja + wersja kodu,
 * więc przeglądarka (i CDN) przy każdym zapytaniu pyta „czy coś się zmieniło?” i zwykle dostaje 304 bez ciała.
 * Po wdrożeniu nowej treści albo kodu ETag się zmienia i od razu idzie nowa odpowiedź.
 *
 * `codeId` rozróżnia wersje kodu: w produkcji skrót zbudowanego serwera (taki sam na każdej instancji),
 * w trybie deweloperskim losowy przy każdym starcie (tsx watch restartuje serwer po zmianie kodu).
 */
export function registerApiCache(app: FastifyInstance, getStore: () => ContentStore, codeId: string) {
  const etag = () => `W/"${getStore().revision}-${codeId}"`;
  // /api/health ma pokazywać stan na żywo
  const cacheable = (req: FastifyRequest) =>
    (req.method === "GET" || req.method === "HEAD") && req.url.startsWith("/api/") && !req.url.startsWith("/api/health");

  app.addHook("onRequest", async (req, reply) => {
    if (!cacheable(req)) return;
    const tag = etag();
    const inm = req.headers["if-none-match"];
    if (inm && inm.split(",").some((t) => t.trim() === tag || t.trim() === "*")) {
      reply.code(304).header("etag", tag).header("cache-control", "no-cache").send();
      return reply;
    }
  });

  app.addHook("onSend", async (req, reply, payload) => {
    if (cacheable(req) && reply.statusCode === 200) reply.header("etag", etag()).header("cache-control", "no-cache");
    return payload;
  });
}
