/** Skąd wziąć pliki rozpoznawania dłoni. */
export interface Assets { wasmLoaderPath: string; wasmBinaryPath: string; model: string }

// Wersja jest przypięta celowo: wydania od 1.0 wysyłają metryki użycia do Google bez oficjalnego wyłącznika.
const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm/vision_wasm_internal';

export const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

/** Działa wszędzie, ale pobiera pliki z sieci. Projekty na Vite mogą użyć `gesty/vite-assets` i serwować je same. */
export const CDN_ASSETS: Assets = { wasmLoaderPath: `${WASM}.js`, wasmBinaryPath: `${WASM}.wasm`, model: MODEL_URL };
