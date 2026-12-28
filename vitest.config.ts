import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["apps/**/test/**/*.test.ts", "packages/**/test/**/*.test.ts"],
    environment: "node",
    // Testy komponentów używają React.act również podczas budowania aplikacji z NODE_ENV=production.
    env: { NODE_ENV: "test" },
  },
});
