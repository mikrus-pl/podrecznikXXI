import { defineConfig } from 'vite';

/** Paczka dla innych projektów: rdzeń, kalibracja, adaptery i elementy ekranu. Pole treningowe buduje vite.config.ts. */
export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist',
    target: 'es2022',
    minify: false,
    lib: {
      entry: { index: 'src/core/index.ts', calibration: 'src/calibration/index.ts', space: 'src/adapters/space.ts', plane: 'src/adapters/plane.ts', ui: 'src/ui/index.ts' },
      formats: ['es'],
      cssFileName: 'style',
    },
    rollupOptions: { external: ['three', /^@mediapipe\//] },
  },
});
