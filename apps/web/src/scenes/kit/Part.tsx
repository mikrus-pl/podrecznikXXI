import { useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Color, DoubleSide, FrontSide, MathUtils, Vector3, type MeshPhysicalMaterial, type Object3D } from "three";
import { PartIdContext, partLook, useScene, type Vec3 } from "./context";

type GroupProps = ThreeElements["group"];

export interface PartProps extends Omit<GroupProps, "id"> {
  /** identyfikator elementu — ten sam co w `parts[].id` w YAML-u lekcji */
  id: string;
  /** miejsce znacznika i punkt, na który leci kamera (współrzędne lokalne grupy) */
  anchor?: Vec3;
  /** „skorupa” (np. błona, ściana): wybierana tylko wtedy, gdy pod kursorem nie ma nic innego (= layer 0) */
  shell?: boolean;
  /**
   * Priorytet przy klikaniu, gdy promień trafia kilka elementów naraz (domyślnie 10, shell = 0).
   * Np. błona 0, cytoplazma 1, organelle 10 — klik „w środek” wybierze organellum, a obok niego cytoplazmę.
   */
  layer?: number;
  children?: ReactNode;
}

/**
 * Element modelu, który uczeń może kliknąć. Owiń nim siatki (mesh) danej struktury,
 * a w siatkach użyj <PartMaterial>, żeby element świecił po wybraniu i przygasał, gdy wybrano inny.
 */
export function Part({ id, anchor, shell, layer, children, ...group }: PartProps) {
  const scene = useScene();
  const anchorRef = useRef<Object3D>(null);
  const info = scene.parts.get(id);
  const look = partLook(scene, id);

  useEffect(() => {
    const a = anchorRef.current;
    if (!a) return;
    // kilka <Part> z tym samym id (np. dwie wodniczki): kamera leci do pierwszego z jawnym `anchor`
    const current = scene.anchors.get(id);
    if (current && (current.userData.explicitAnchor || !anchor)) return;
    a.userData.explicitAnchor = !!anchor;
    scene.anchors.set(id, a);
    return () => {
      if (scene.anchors.get(id) === a) scene.anchors.delete(id);
    };
  }, [id, anchor, scene.anchors]);

  return (
    <PartIdContext.Provider value={id}>
      <group {...group} userData={{ partId: id, layer: layer ?? (shell ? 0 : 10) }}>
        {children}
        <object3D ref={anchorRef} position={anchor ?? [0, 0, 0]} />
        {info && anchor && scene.showMarkers && (
          <Marker
            position={anchor}
            n={info.n}
            name={info.name}
            active={look.active}
            hovered={look.hovered}
            visited={scene.visited.has(id)}
            onSelect={() => scene.setActive(scene.active === id ? null : id)}
            onHover={(h) => scene.setHovered(h ? id : null)}
          />
        )}
      </group>
    </PartIdContext.Provider>
  );
}

const v1 = new Vector3();
const v2 = new Vector3();

interface MarkerProps {
  position: Vec3;
  n: number;
  name: string;
  active: boolean;
  hovered: boolean;
  visited: boolean;
  onSelect(): void;
  onHover(h: boolean): void;
}

/** Numerowany, pulsujący znacznik przypięty do elementu modelu. Przygasa, gdy jest „za” modelem. */
function Marker({ position, n, name, active, hovered, visited, onSelect, onHover }: MarkerProps) {
  const holder = useRef<Object3D>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useFrame(({ camera, controls }) => {
    const h = holder.current;
    const b = btn.current;
    if (!h || !b) return;
    // za modelem = dalej od kamery niż punkt, wokół którego kamera krąży
    const target = (controls as unknown as { getTarget?(v: Vector3): Vector3 } | null)?.getTarget?.(v2) ?? v2.set(0, 0, 0);
    const behind = h.getWorldPosition(v1).distanceTo(camera.position) > target.distanceTo(camera.position) + 0.15;
    b.dataset.behind = behind && !active ? "1" : "0";
  });
  return (
    <object3D ref={holder} position={position}>
      <Html center zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
        <button
          ref={btn}
          type="button"
          className={`scene-marker${active ? " is-active" : ""}${hovered ? " is-hover" : ""}${visited ? " is-visited" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerEnter={() => onHover(true)}
          onPointerLeave={() => onHover(false)}
          aria-label={`${n}. ${name}`}
          aria-pressed={active}
        >
          <span className="scene-marker-dot">{visited && !active ? "✓" : n}</span>
          <span className="scene-marker-name">{name}</span>
        </button>
      </Html>
    </object3D>
  );
}

type PhysicalProps = ThreeElements["meshPhysicalMaterial"];

export interface PartMaterialProps extends Omit<PhysicalProps, "color" | "emissive"> {
  color: string;
  /** kolor świecenia (domyślnie = color) */
  glow?: string;
  /** bazowe świecenie, gdy element nie jest wybrany */
  baseGlow?: number;
  opacity?: number;
  /** półprzezroczysta „szklana” powłoka (błona, ściana, naczynie) — nie zasłania tego, co w środku */
  glass?: boolean;
}

/**
 * Materiał elementu: świeci, gdy element jest wybrany lub pod kursorem, przygasa, gdy wybrano inny.
 * Działa wewnątrz <Part>; poza nim zachowuje się jak zwykły materiał.
 */
export function PartMaterial({ color, glow, baseGlow = 0.06, opacity = 1, glass = false, ...rest }: PartMaterialProps) {
  const id = useContext(PartIdContext);
  const scene = useScene();
  const mat = useRef<MeshPhysicalMaterial>(null);
  const look = partLook(scene, id);
  const glowColor = useMemo(() => new Color(glow ?? color), [glow, color]);

  useFrame((_, dt) => {
    const m = mat.current;
    if (!m) return;
    const targetGlow = look.active ? 0.7 : look.hovered ? 0.38 : look.dimmed ? 0 : baseGlow;
    const targetOpacity = look.dimmed ? opacity * (glass ? 0.35 : 0.16) : opacity;
    m.emissiveIntensity = MathUtils.damp(m.emissiveIntensity, targetGlow, 9, dt);
    m.opacity = MathUtils.damp(m.opacity, targetOpacity, 9, dt);
    const wantTransparent = glass || m.opacity < 0.995;
    if (m.transparent !== wantTransparent) {
      m.transparent = wantTransparent;
      m.depthWrite = !wantTransparent;
      m.needsUpdate = true;
    }
  });

  return (
    <meshPhysicalMaterial
      ref={mat}
      color={color}
      emissive={glowColor}
      emissiveIntensity={baseGlow}
      roughness={glass ? 0.12 : 0.42}
      metalness={0.02}
      clearcoat={glass ? 1 : 0.5}
      clearcoatRoughness={0.25}
      transparent={glass || opacity < 1}
      depthWrite={!(glass || opacity < 1)}
      opacity={opacity}
      side={glass ? DoubleSide : FrontSide}
      {...(glass ? { iridescence: 0.6, iridescenceIOR: 1.3, iridescenceThicknessRange: [120, 420] as [number, number] } : {})}
      {...rest}
    />
  );
}

/** Wygładzone przejście wartości w useFrame: `value = damp(value, target, dt)`. */
export function damp(current: number, target: number, dt: number, lambda = 6) {
  return MathUtils.damp(current, target, lambda, dt);
}
