/**
 * Zestaw do budowania scen podręcznika (widżet `scene`).
 * Opis dla autorów: docs/CONTENT_GUIDE.md §5 („Sceny interaktywne”) i apps/web/src/scenes/README.md.
 */
export { SceneCanvas, type SceneCanvasProps } from "./SceneCanvas";
export { Part, PartMaterial, damp, type PartProps, type PartMaterialProps } from "./Part";
export { SvgStage, SvgPart, type SvgStageProps, type SvgPartProps } from "./Svg";
export { useScene, useSceneValue, partLook, PartIdContext, type SceneState, type Vec3 } from "./context";
export * from "./shapes";
export { useSceneClock } from "./anim";
export { seeded, smooth } from "./math";
