import cors from "@fastify/cors";
import Fastify, { type FastifyServerOptions } from "fastify";
import type { ContentStore } from "./content/store.js";
import { registerRoutes } from "./routes.js";

/** Buduje instancję API (bez nasłuchiwania) — używane przez serwer i testy. */
export async function buildApp(getStore: () => ContentStore, opts: FastifyServerOptions & { dev?: boolean } = {}) {
  const { dev = true, ...fastifyOpts } = opts;
  const app = Fastify(fastifyOpts);
  await app.register(cors, { origin: dev ? true : false });
  registerRoutes(app, getStore);
  return app;
}
