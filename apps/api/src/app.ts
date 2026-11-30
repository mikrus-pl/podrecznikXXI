import { randomUUID } from "node:crypto";
import compress from "@fastify/compress";
import cors from "@fastify/cors";
import Fastify, { type FastifyServerOptions } from "fastify";
import { registerApiCache } from "./cache.js";
import type { ContentStore } from "./content/store.js";
import { registerRoutes } from "./routes.js";
import { registerSitemap } from "./sitemap.js";

export interface AppOptions extends FastifyServerOptions {
  dev?: boolean;
  /** wersja kodu serwera do ETagów API (zob. cache.ts); domyślnie losowa */
  codeId?: string;
}

/** Buduje instancję API (bez nasłuchiwania) — używane przez serwer i testy. */
export async function buildApp(getStore: () => ContentStore, opts: AppOptions = {}) {
  const { dev = true, codeId = randomUUID().slice(0, 8), ...fastifyOpts } = opts;
  const app = Fastify(fastifyOpts);
  await app.register(cors, { origin: dev ? true : false });
  // Kompresja w locie (br/gzip) dla JSON-a z API. Pliki frontendu mają gotowe .br/.gz z builda
  // (@fastify/static preCompressed) – te już mają Content-Encoding, więc nie są kompresowane drugi raz.
  await app.register(compress, { threshold: 1024 });
  registerApiCache(app, getStore, codeId);
  registerRoutes(app, getStore);
  registerSitemap(app, getStore);
  return app;
}
