import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { brotliCompress, constants, gzip } from "node:zlib";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const brotli = promisify(brotliCompress);
const gz = promisify(gzip);

/**
 * Po buildzie zapisuje obok plików tekstowych gotowe wersje .br i .gz (najmocniejsza kompresja, raz).
 * Serwer (@fastify/static z `preCompressed`) podaje je wg Accept-Encoding, bez kompresji przy każdym żądaniu.
 * Pomija mapy źródeł i katalogi z kropką (.vite/manifest.json).
 */
function precompress(): Plugin {
  let outDir = "";
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.name.startsWith(".") ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
    );
  return {
    name: "podrecznik:precompress",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const files = walk(outDir).filter((f) => /\.(js|css|html|svg|json|txt|xml|webmanifest)$/.test(f));
      await Promise.all(
        files.map(async (file) => {
          const raw = readFileSync(file);
          if (raw.length < 1024) return;
          const [br, gzipped] = await Promise.all([
            brotli(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 11, [constants.BROTLI_PARAM_SIZE_HINT]: raw.length } }),
            gz(raw, { level: 9 }),
          ]);
          writeFileSync(`${file}.br`, br);
          writeFileSync(`${file}.gz`, gzipped);
        }),
      );
    },
  };
}

// API_URL – inne API niż domyślne (np. drugi zestaw serwerów w osobnym worktree, gdy :4000 i :5273 są zajęte)
const apiProxy = { target: process.env.API_URL ?? "http://127.0.0.1:4000", changeOrigin: true };

export default defineConfig({
  plugins: [react(), precompress()],
  resolve: {
    // Modele „Świata 3D” mieszkają w osobnym katalogu `gesty/`; three.js i MediaPipe muszą być te same co w portalu.
    alias: { "swiat-3d": resolve(import.meta.dirname, "../../gesty/src/topics/portal.ts") },
    dedupe: ["three", "@mediapipe/tasks-vision"],
  },
  // MediaPipe ładuje swoje pliki .wasm przez adresy, których wstępne pakowanie nie rozumie.
  optimizeDeps: { exclude: ["@mediapipe/tasks-vision"] },
  server: {
    port: Number(process.env.PORT ?? 5273),
    strictPort: true,
    proxy: {
      "/api": apiProxy,
      "/robots.txt": apiProxy,
      "/sitemap.xml": apiProxy,
    },
  },
  build: {
    target: "es2022",
    sourcemap: true,
    // dist/.vite/manifest.json – mapa źródło → chunk; czyta ją scripts/check-bundle.ts (serwer jej nie podaje)
    manifest: true,
    // three.js (sceny) to osobny chunk ~1 MB, ładowany tylko w lekcjach ze scenami
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      // Pliki zestawu scen nie mają efektów ubocznych przy imporcie – scena SVG, która importuje z „../kit”
      // tylko SvgStage, nie musi wtedy wykonywać (ani pobierać) modułów 3D z tego samego katalogu.
      treeshake: { moduleSideEffects: [{ test: /src[\\/]scenes[\\/]kit[\\/]/, sideEffects: false }] },
      output: {
        codeSplitting: {
          groups: [
            // Część zestawu scen bez three.js dostaje własny chunk – inaczej Rolldown wkłada ją do wspólnego
            // chunka z three.js i każda scena SVG ściąga WebGL (~270 KB gzip). Pilnuje tego `npm run check:bundle`.
            { name: "scena-svg", test: /src[\\/]scenes[\\/]kit[\\/](Svg|math)\.tsx?$/ },
          ],
        },
      },
    },
  },
});
