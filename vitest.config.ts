import { defineConfig } from "vitest/config";

export default defineConfig({
  // Ten sam alias co w apps/web/vite.config.ts.
  resolve: { alias: { "swiat-3d": new URL("./gesty/src/topics/portal.ts", import.meta.url).pathname } },
  test: {
    include: ["apps/**/test/**/*.test.ts", "packages/**/test/**/*.test.ts"],
    environment: "node",
    // Testy komponentów używają React.act również podczas budowania aplikacji z NODE_ENV=production.
    env: { NODE_ENV: "test" },
  },
});
