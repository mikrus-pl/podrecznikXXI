import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: Number(process.env.PORT ?? 5273),
    strictPort: true,
    proxy: {
      "/api": { target: "http://127.0.0.1:4000", changeOrigin: true },
    },
  },
  build: {
    target: "es2022",
    sourcemap: true,
    // three.js (sceny) to osobny chunk ~1 MB, ładowany tylko w lekcjach ze scenami
    chunkSizeWarningLimit: 1200,
  },
});
