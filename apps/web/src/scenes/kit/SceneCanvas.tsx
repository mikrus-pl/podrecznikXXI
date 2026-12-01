import { useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { CameraControls, Environment, Lightformer } from "@react-three/drei";
import { Vector3, type Intersection, type Object3D } from "three";
import { useScene, type Vec3 } from "./context";
import { portraitDolly } from "./shapes";

export interface SceneCanvasProps {
  children: ReactNode;
  /** początkowa pozycja kamery */
  camera?: Vec3;
  /** punkt, na który patrzy kamera */
  target?: Vec3;
  fov?: number;
  minDistance?: number;
  maxDistance?: number;
  /** leniwy ruch kamery, gdy nikt nie dotyka modelu (prędkość; true = 0.25, false = bez ruchu) */
  autoRotate?: boolean | number;
  /** true = pełny obrót dookoła; domyślnie kamera tylko kołysze się ±`swing` radianów wokół kadru */
  spin?: boolean;
  /** amplituda kołysania kamery (rad) */
  swing?: number;
  /** odległość kamery od elementu, na którym skupia się krok przewodnika */
  focusDistance?: number;
  /** blokada obracania (np. scena „płaska” 2.5D) – zostaje przybliżanie */
  lockRotation?: boolean;
  /** ograniczenie kąta biegunowego (w radianach), np. żeby nie zaglądać pod „podłogę” */
  maxPolarAngle?: number;
  /** domyślne światła i odbicia – wyłącz, jeśli scena ustawia własne */
  lights?: boolean;
  /** własna podpowiedź gestów pod sceną (gdy scena obsługuje przeciąganie po swojemu) */
  gestureHint?: { mouse: string; touch: string };
}

/** Element modelu trafiony promieniem: najwyższy `layer`, a przy remisie – najbliższy kamery. */
function resolvePart(hits: Intersection[]): string | null {
  let best: string | null = null;
  let bestLayer = -Infinity;
  for (const hit of hits) {
    let o: Object3D | null = hit.object;
    while (o && o.userData.partId === undefined) o = o.parent;
    if (!o) continue;
    const layer = (o.userData.layer as number | undefined) ?? 10;
    if (layer > bestLayer) {
      best = o.userData.partId as string;
      bestLayer = layer;
    }
  }
  return best;
}

/**
 * Zawartość sceny montujemy dopiero, gdy płótno podłączy obsługę zdarzeń. Wcześniej <Html> z drei dopina się
 * do innego elementu DOM, a po podłączeniu przepina się (odmontowanie + nowy root) i bywa pusty.
 */
function WhenConnected({ children }: { children: ReactNode }) {
  const connected = useThree((s) => s.events.connected);
  return connected ? <>{children}</> : null;
}

function PickRoot({ children }: { children: ReactNode }) {
  const scene = useScene();
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    gl.domElement.style.cursor = scene.hovered ? "pointer" : "grab";
  }, [gl, scene.hovered]);
  return (
    <group
      onPointerMove={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        const id = resolvePart(e.intersections);
        if (id !== scene.hovered) scene.setHovered(id);
      }}
      onPointerOut={() => scene.setHovered(null)}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (e.delta > 6) return; // to było przeciągnięcie, nie klik
        const id = resolvePart(e.intersections);
        if (id) scene.setActive(id === scene.active ? null : id);
      }}
    >
      {children}
    </group>
  );
}

const tmpA = /* @__PURE__ */ new Vector3();
const tmpB = /* @__PURE__ */ new Vector3();
const tmpC = /* @__PURE__ */ new Vector3();

/** Co klatkę przesuwa przyciski-znaczniki (DOM, nakładka widżetu) nad kotwice elementów modelu. */
function MarkerProjector() {
  const scene = useScene();
  useFrame(({ camera, size, controls }) => {
    if (!scene.showMarkers) return;
    const target = (controls as unknown as { getTarget?(v: Vector3): Vector3 } | null)?.getTarget?.(tmpB) ?? tmpB.set(0, 0, 0);
    const targetDist = target.distanceTo(camera.position);
    for (const [id, el] of scene.markerEls) {
      const a = scene.anchors.get(id);
      if (!a || !a.userData.explicitAnchor) {
        el.hidden = true;
        continue;
      }
      a.getWorldPosition(tmpA);
      const behind = tmpA.distanceTo(camera.position) > targetDist + 0.15;
      tmpC.copy(tmpA).project(camera);
      if (tmpC.z > 1 || Math.abs(tmpC.x) > 1.2 || Math.abs(tmpC.y) > 1.2) {
        el.hidden = true;
        continue;
      }
      el.hidden = false;
      const x = ((tmpC.x + 1) / 2) * size.width;
      const y = ((1 - tmpC.y) / 2) * size.height;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.dataset.behind = behind && scene.active !== id ? "1" : "0";
    }
  });
  return null;
}

/** Kamera: lot do elementu z kroku przewodnika, powrót, leniwy obrót w spoczynku. */
/** punkt `target + (from − target)·k` – ta sama linia widzenia, k razy dalej */
function pullBack(from: Vec3, target: Vec3, k: number): Vec3 {
  return [target[0] + (from[0] - target[0]) * k, target[1] + (from[1] - target[1]) * k, target[2] + (from[2] - target[2]) * k];
}

function CameraRig({
  autoRotate,
  spin,
  swing,
  focusDistance,
  maxDistance,
  camera,
  target,
  onUsed,
}: {
  /** uczeń obrócił albo przybliżył model – podpowiedź gestów nie jest już potrzebna */
  onUsed?: () => void;
  autoRotate: number;
  spin: boolean;
  swing: number;
  focusDistance: number;
  maxDistance: number;
  camera: Vec3;
  target: Vec3;
}) {
  const controls = useThree((s) => s.controls) as unknown as CameraControls | null;
  const gl = useThree((s) => s.gl);
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  // telefon w pionie: kamera dalej, żeby kadr autora mieścił się w poziomie (zaokrąglone – bez drgań przy resize)
  const k = Math.round(portraitDolly(aspect) * 20) / 20;
  const scene = useScene();
  const idle = useRef(0);
  const sway = useRef<{ base: number; t: number } | null>(null);

  useEffect(() => {
    if (!controls) return;
    controls.maxDistance = maxDistance * k;
    void controls.setLookAt(...pullBack(camera, target, k), ...target, false);
    controls.saveState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls, k]);

  useEffect(() => {
    if (!controls) return;
    // Kółko myszy przybliża model, gdy uczeń najechał na niego kursorem (poruszył myszą nad sceną) albo go kliknął
    // i zaczyna nowy ruch kółkiem. Gdy strona jest właśnie przewijana, a scena tylko wjeżdża pod nieruchomy kursor,
    // kółko dalej przewija stronę – inaczej każda scena po drodze „łapałaby” przewijanie.
    // Po zjechaniu kursorem ze sceny kółko znowu przewija stronę. Gest dwoma palcami na ekranie dotykowym działa zawsze.
    const el = gl.domElement;
    const NONE = 0;
    const DOLLY = 16;
    controls.mouseButtons.wheel = NONE;
    let armed = false; // kursor świadomie nad sceną
    let lastWheel = 0;
    let gesture: "zoom" | "page" = "page";
    let px = NaN;
    let py = NaN;
    const calm = () => {
      idle.current = -4;
      sway.current = null;
      onUsed?.();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // po przewinięciu strony przeglądarka wysyła „sztuczny” ruch bez zmiany położenia – on się nie liczy
      if (e.clientX === px && e.clientY === py) return;
      const first = Number.isNaN(px);
      px = e.clientX;
      py = e.clientY;
      if (!first) armed = true;
    };
    const onLeave = () => {
      armed = false;
      px = py = NaN;
      controls.mouseButtons.wheel = NONE;
    };
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const over = e.target === el;
      // nowy ruch kółkiem (po przerwie) decyduje, co robimy; w trakcie ruchu nie zmieniamy zdania
      if (now - lastWheel > 260) {
        gesture = over && armed ? "zoom" : "page";
        if (gesture === "zoom") calm();
      }
      lastWheel = now;
      controls.mouseButtons.wheel = gesture === "zoom" && over ? DOLLY : NONE;
    };
    const wake = () => {
      calm();
      armed = true;
    };
    controls.addEventListener("controlstart", wake);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    // na oknie i w fazie przechwytywania: ustawiamy tryb, zanim kółko obsłuży kamera
    window.addEventListener("wheel", onWheel, { capture: true, passive: true });
    return () => {
      controls.removeEventListener("controlstart", wake);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("wheel", onWheel, { capture: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls]);

  const info = scene.stepInfo;
  useEffect(() => {
    if (!controls) return;
    if (info?.camera) {
      const t = info.target ?? [0, 0, 0];
      void controls.setLookAt(...pullBack(info.camera, t, k), ...t, true);
      return;
    }
    const focusId = scene.focus;
    const anchor = focusId ? scene.anchors.get(focusId) : undefined;
    if (anchor) {
      const p = anchor.getWorldPosition(tmpA);
      const dir = controls.camera.position.clone().sub(controls.getTarget(tmpB)).normalize();
      const pos = p.clone().add(dir.multiplyScalar((info?.distance ?? focusDistance) * k));
      void controls.setLookAt(pos.x, pos.y, pos.z, p.x, p.y, p.z, true);
    } else {
      // krok bez `focus` albo przejście do swobodnego odkrywania → kadr początkowy
      void controls.reset(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls, scene.step, scene.focus, info, k]);

  useFrame((_, dt) => {
    idle.current += dt;
    if (!controls || !autoRotate || !scene.motion) return;
    // ruszamy kamerą tylko przy swobodnym odkrywaniu – w przewodniku kadr ustawia autor
    const calm = scene.step < 0 && idle.current > 1.5 && !scene.active && !scene.hovered;
    if (!calm) {
      sway.current = null;
      return;
    }
    if (spin) {
      controls.azimuthAngle += dt * autoRotate;
      return;
    }
    sway.current ??= { base: controls.azimuthAngle, t: 0 };
    sway.current.t += dt * autoRotate;
    controls.azimuthAngle = sway.current.base + swing * Math.sin(sway.current.t);
  });
  return null;
}

function DefaultLights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#cfe9ff", "#24123d", 0.7]} />
      <directionalLight position={[5, 7, 5]} intensity={1.6} />
      <pointLight position={[-7, -2, -5]} color="#ff4f8b" intensity={45} />
      <pointLight position={[7, -3, 6]} color="#38e8ff" intensity={45} />
      {/* odbicia na szklistych powierzchniach – generowane lokalnie, bez pobierania plików HDR */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, -6]} scale={[12, 4, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={1.4} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#38e8ff" />
        <Lightformer form="rect" intensity={1.4} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#ff4f8b" />
        <Lightformer form="ring" intensity={1.2} position={[0, -6, 0]} rotation-x={Math.PI / 2} scale={5} color="#8b6cff" />
      </Environment>
    </>
  );
}

/** Rysuje <Canvas> dopiero, gdy scena zbliża się do ekranu, i zatrzymuje animację poza ekranem. */
function useNearViewport<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        const v = entry?.isIntersecting ?? false;
        setVisible(v);
        if (v) setMounted(true);
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, mounted, visible };
}

/**
 * Płótno three.js dla scen podręcznika: kamera z obracaniem i przybliżaniem, światła w stylu portalu,
 * wybieranie elementów (<Part>), przeloty kamery w krokach przewodnika.
 */
export function SceneCanvas({
  children,
  camera = [0, 1.2, 7],
  target = [0, 0, 0],
  fov = 40,
  minDistance = 2,
  maxDistance = 18,
  autoRotate = true,
  spin = false,
  swing = 0.45,
  focusDistance = 3.2,
  lockRotation = false,
  maxPolarAngle = Math.PI,
  lights = true,
  gestureHint,
}: SceneCanvasProps) {
  const { ref, mounted, visible } = useNearViewport<HTMLDivElement>();
  const scene = useScene();
  const [used, setUsed] = useState(false);
  const speed = autoRotate === true ? 0.3 : autoRotate || 0;
  return (
    <div ref={ref} className="scene-canvas">
      {mounted && (
        <Canvas
          // na ekranach retina 1,5 zamiast 2: ok. 45% mniej pikseli do policzenia, różnica ledwo widoczna
          dpr={[1, 1.5]}
          frameloop={visible ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: camera, fov, near: 0.05, far: 200 }}
          onPointerMissed={(e) => {
            if (e.type === "click") scene.setActive(null);
          }}
          fallback={<div className="scene-fallback">Ta przeglądarka nie wyświetla grafiki 3D (WebGL).</div>}
        >
          {lights && <DefaultLights />}
          <CameraControls
            makeDefault
            minDistance={minDistance}
            maxDistance={maxDistance}
            maxPolarAngle={maxPolarAngle}
            azimuthRotateSpeed={lockRotation ? 0 : 1}
            polarRotateSpeed={lockRotation ? 0 : 1}
            smoothTime={0.45}
          />
          <CameraRig
            autoRotate={speed}
            spin={spin}
            swing={swing}
            focusDistance={focusDistance}
            maxDistance={maxDistance}
            camera={camera}
            target={target}
            onUsed={() => setUsed(true)}
          />
          <MarkerProjector />
          <WhenConnected>
            <PickRoot>{children}</PickRoot>
          </WhenConnected>
        </Canvas>
      )}
      <div className={`scene-gesture-hint${used ? " is-used" : ""}`} aria-hidden="true">
        <span className="hint-mouse">
          {gestureHint?.mouse ?? (lockRotation ? "kółko myszy – przybliż" : "przeciągnij – obróć · kółko myszy – przybliż")}
        </span>
        <span className="hint-touch">{gestureHint?.touch ?? (lockRotation ? "dwa palce – przybliż" : "przesuń palcem – obróć · dwa palce – przybliż")}</span>
      </div>
    </div>
  );
}
