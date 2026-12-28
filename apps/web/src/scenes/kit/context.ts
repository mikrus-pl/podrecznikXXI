import { createContext, useContext } from "react";
import type { Object3D } from "three";

/**
 * Wspólny stan sceny interaktywnej (widżet `scene`).
 *
 * Widżet (components/widgets/Scene.tsx) trzyma stan i podaje go przez kontekst. Komponent sceny
 * (scenes/<przedmiot>/<nazwa>.scene.tsx) tylko rysuje i czyta stan przez `useScene()`, a elementy
 * do klikania owija w <Part id="…">. Opisy elementów i kroki przewodnika są w YAML-u lekcji, nie w kodzie.
 */

/** Pozwala wstrzymać ruch bez utraty ustawień widżetu w zasłoniętej lekcji. */
export const ScenePausedContext = createContext(false);

export type Vec3 = [number, number, number];

/** Element sceny opisany w YAML-u lekcji (`parts`). */
export interface ScenePartInfo {
  id: string;
  name: string;
  text?: string;
  /** numer znacznika (1…) */
  n: number;
}

export interface SceneStepInfo {
  title?: string;
  text: string;
  focus?: string | null;
  state?: Record<string, unknown>;
  camera?: Vec3;
  target?: Vec3;
  /** odległość kamery od elementu `focus` w tym kroku (nadpisuje `focusDistance` sceny) */
  distance?: number;
}

export interface SceneState {
  /** element wybrany przez ucznia (klik w model, znacznik albo listę) */
  active: string | null;
  hovered: string | null;
  setActive(id: string | null): void;
  setHovered(id: string | null): void;
  /** elementy z YAML-u, w kolejności numeracji */
  parts: Map<string, ScenePartInfo>;
  /** elementy, które uczeń już obejrzał */
  visited: ReadonlySet<string>;
  /** numer kroku przewodnika (od 0) albo -1, gdy uczeń swobodnie odkrywa */
  step: number;
  /** aktualny krok przewodnika (gdy step ≥ 0) */
  stepInfo: SceneStepInfo | null;
  /** `params` widżetu nadpisane przez `state` bieżącego kroku i wartości `controls` */
  state: Record<string, unknown>;
  /**
   * Scena może sama zmienić wartość w stanie – np. gdy klocki „policzyły się” same albo uczeń kliknął koralik.
   * Jeśli to `id` suwaka/przełącznika z `controls`, kontrolka pod modelem przesunie się razem z modelem.
   */
  setValue(key: string, value: unknown): void;
  /** element, na którym skupia się bieżący krok przewodnika */
  focus: string | null;
  /** 1 = pełna animacja, 0 = użytkownik prosi o ograniczenie ruchu (prefers-reduced-motion) */
  motion: number;
  /** czy rysować numerowane znaczniki elementów */
  showMarkers: boolean;
  /** kotwice elementów (do ustawiania kamery) – wypełnia <Part> */
  anchors: Map<string, Object3D>;
  /** przyciski-znaczniki w nakładce widżetu; płótno co klatkę ustawia ich położenie nad kotwicami */
  markerEls: Map<string, HTMLElement>;
}

const noop = () => {};

export const SceneContext = createContext<SceneState>({
  active: null,
  hovered: null,
  setActive: noop,
  setHovered: noop,
  parts: new Map(),
  visited: new Set(),
  step: -1,
  stepInfo: null,
  state: {},
  setValue: noop,
  focus: null,
  motion: 1,
  showMarkers: true,
  anchors: new Map(),
  markerEls: new Map(),
});

/** Stan sceny: aktywny element, krok przewodnika, parametry z YAML-u. */
export function useScene(): SceneState {
  return useContext(SceneContext);
}

/** Wartość z `params`/`state` (YAML) z wartością domyślną. */
export function useSceneValue<T>(key: string, fallback: T): T {
  const v = useScene().state[key];
  return v === undefined || v === null ? fallback : (v as T);
}

/** Id elementu (<Part>), wewnątrz którego jesteśmy – używa go PartMaterial. */
export const PartIdContext = createContext<string | null>(null);

/** Czy dany element jest wybrany / podświetlony / przygaszony (bo wybrano inny). */
export function partLook(scene: SceneState, id: string | null) {
  const selected = scene.active ?? scene.focus;
  const active = id !== null && (scene.active === id || scene.focus === id);
  const hovered = id !== null && scene.hovered === id;
  const dimmed = selected !== null && !active && id !== null;
  return { active, hovered, dimmed };
}
