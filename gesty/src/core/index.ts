/** Rdzeń: kamera, śledzenie dłoni i rozpoznawanie póz. Bez zależności od three.js i od wyglądu. */
export { CDN_ASSETS, MODEL_URL, type Assets } from './assets';
export { cameraProblem, closeCamera, openCamera } from './camera';
export { isCut, mainHand, MainHand, toFrame, type Frame, type HandFrame } from './frames';
export { clearProfile, loadProfile, parseProfile, saveProfile, type Profile } from './profile';
export { HandReader, isCup, isFist, openPose, shapeOf, type Pose, type Shape } from './recognize';
export { HandTracker, type Hand, type Rect } from './tracker';
export { copyTuning, DEFAULT_TUNING, type Tuning } from './tuning';
