// Pliki WASM z node_modules projektu zamiast z sieci. Tylko dla Vite (przyrostek ?url).
import wasmLoaderPath from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import wasmBinaryPath from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';

export const localAssets = {
  wasmLoaderPath,
  wasmBinaryPath,
  model: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
};
