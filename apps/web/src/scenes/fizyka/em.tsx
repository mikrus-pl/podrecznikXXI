/**
 * Wspólny język wizualny scen o polu elektromagnetycznym, świetle i prądzie (plik pomocniczy – nie jest sceną).
 *
 * We WSZYSTKICH scenach tych rozdziałów te same rzeczy wyglądają tak samo – uczeń uczy się kodu raz:
 *   ładunek dodatni  = różowa kula z „+”        (EM.plus)
 *   ładunek ujemny   = niebieska kula z „−”     (EM.minus)  – także elektron
 *   pole elektryczne = żółte strzałki           (EM.E)
 *   pole magnetyczne = fioletowe strzałki/igły  (EM.B)
 *   energia, bieg fali, foton bez barwy = limonkowy (EM.energy)
 * Dłuższa i jaśniejsza strzałka = silniejsze pole. Nie używaj tych kolorów do niczego innego.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Color, ConeGeometry, CylinderGeometry, Matrix4, Plane, Quaternion, Vector3, type InstancedMesh, type InterleavedBufferAttribute } from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { PartMaterial, type Vec3 } from "../kit";
import { FONT, noRaycast, useCanvasTexture } from "./lab";

export const EM = {
  plus: "#f06a8e",
  minus: "#4aa8ff",
  E: "#f2c14e",
  B: "#a08bff",
  energy: "#c8f257",
  metal: "#b9c0e6",
  copper: "#d98a5a",
  ink: "#0d0c18",
  dim: "#77759a",
  text: "#f2f1f8",
} as const;

/** Prędkość światła w próżni [m/s] i stała Plancka [eV·s]. */
export const C_LIGHT = 299_792_458;
export const H_EV = 4.135_667_696e-15;

/** Energia jednego fotonu [eV] dla długości fali w nanometrach: E = h·c/λ. */
export function photonEnergyEV(nm: number): number {
  return (H_EV * C_LIGHT) / (nm * 1e-9);
}

/**
 * Barwa światła o danej długości fali (380–750 nm) jako [r, g, b] w zakresie 0–1 (przybliżenie Brutona).
 * Poza zakresem widzialnym zwraca czerń – oko nic nie widzi.
 */
export function wavelengthToRgb(nm: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / 60;
    b = 1;
  } else if (nm < 490) {
    g = (nm - 440) / 50;
    b = 1;
  } else if (nm < 510) {
    g = 1;
    b = -(nm - 510) / 20;
  } else if (nm < 580) {
    r = (nm - 510) / 70;
    g = 1;
  } else if (nm < 645) {
    r = 1;
    g = -(nm - 645) / 65;
  } else if (nm <= 750) {
    r = 1;
  }
  // oko słabiej widzi skraje widma
  let k = 0;
  if (nm >= 380 && nm < 420) k = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm >= 420 && nm <= 700) k = 1;
  else if (nm > 700 && nm <= 750) k = 0.3 + (0.7 * (750 - nm)) / 50;
  const gamma = 0.8;
  return [Math.pow(r * k, gamma), Math.pow(g * k, gamma), Math.pow(b * k, gamma)];
}

export function wavelengthToCss(nm: number): string {
  const [r, g, b] = wavelengthToRgb(nm);
  return `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)})`;
}

/** Znak zawsze zwrócony do kamery („+”, „−”, „N”, „S”, „e⁻”). Dekoracja – nie przechwytuje kliknięć. */
export function Glyph({
  text,
  color = EM.ink,
  size = 0.3,
  position,
  onTop = false,
}: {
  text: string;
  color?: string;
  size?: number;
  position?: Vec3;
  /** rysuj nad wszystkim (znak widoczny także przez inne bryły) */
  onTop?: boolean;
}) {
  const tex = useCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `800 ${text.length > 1 ? 72 : 104}px ${FONT}`;
      ctx.fillText(text, w / 2, h / 2 + 6);
    },
    [text, color],
  );
  return (
    <sprite position={position} scale={[size, size, 1]} raycast={noRaycast} renderOrder={onTop ? 20 : 2}>
      <spriteMaterial map={tex} transparent depthWrite={false} depthTest={!onTop} toneMapped={false} />
    </sprite>
  );
}

/**
 * Ładunek elektryczny: kula w kolorze znaku z „+” albo „−”. Używaj wewnątrz <Part>, wtedy świeci po wybraniu.
 * `sign` > 0 = dodatni (różowy), < 0 = ujemny (niebieski).
 */
export function ChargeBall({ sign, radius = 0.3, glyph = true, glow = 0.3 }: { sign: number; radius?: number; glyph?: boolean; glow?: number }) {
  const color = sign > 0 ? EM.plus : EM.minus;
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 48, 32]} />
        <PartMaterial color={color} baseGlow={glow} roughness={0.35} />
      </mesh>
      {glyph && <Glyph text={sign > 0 ? "+" : "−"} size={radius * 1.7} position={[0, 0, 0]} onTop />}
    </group>
  );
}

export interface ArrowWriter {
  /**
   * Ustawia strzałkę `i`: punkt (x, y, z), kierunek (dx, dy, dz) – nie musi być znormalizowany,
   * długość w jednostkach sceny i jasność 0–1 (0 = niewidoczna).
   */
  set(i: number, x: number, y: number, z: number, dx: number, dy: number, dz: number, length: number, brightness?: number): void;
  /** chowa strzałkę `i` */
  hide(i: number): void;
}

const UP = new Vector3(0, 1, 0);

/**
 * Pole strzałek rysowane jednym wywołaniem (instancedMesh) – do map pola: setki strzałek bez spadku płynności.
 * `update` jest wołane w każdej klatce; ustaw w nim strzałki przez `w.set(...)`. Zero alokacji w pętli.
 *
 *   <ArrowField count={120} color={EM.E} update={(w) => { for (...) w.set(i, x, y, z, ex, ey, ez, len, jasnosc); }} />
 */
export function ArrowField({
  count,
  color,
  width = 0.026,
  head = 0.16,
  anchor = "tail",
  update,
}: {
  count: number;
  color: string;
  /** promień trzonu */
  width?: number;
  /** największa długość grotu (krótkie strzałki mają grot proporcjonalnie mniejszy) */
  head?: number;
  /** "tail" – strzałka zaczyna się w punkcie; "center" – punkt jest w środku strzałki (igły, mapy pola) */
  anchor?: "tail" | "center";
  update(w: ArrowWriter, dt: number): void;
}) {
  const shafts = useRef<InstancedMesh>(null);
  const heads = useRef<InstancedMesh>(null);
  const geo = useMemo(() => {
    const shaft = new CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0);
    const cone = new ConeGeometry(2.7, 1, 16).translate(0, 0.5, 0);
    return { shaft, cone };
  }, []);
  useEffect(
    () => () => {
      geo.shaft.dispose();
      geo.cone.dispose();
    },
    [geo],
  );
  const tools = useMemo(() => {
    const base = new Color(color);
    const c = new Color();
    const m = new Matrix4();
    const q = new Quaternion();
    const d = new Vector3();
    const p = new Vector3();
    const s = new Vector3();
    const zero = new Matrix4().makeScale(0, 0, 0);
    return { base, c, m, q, d, p, s, zero };
  }, [color]);

  const writer = useMemo<ArrowWriter>(() => {
    const { base, c, m, q, d, p, s, zero } = tools;
    return {
      hide(i) {
        shafts.current?.setMatrixAt(i, zero);
        heads.current?.setMatrixAt(i, zero);
      },
      set(i, x, y, z, dx, dy, dz, length, brightness = 1) {
        const sh = shafts.current;
        const hd = heads.current;
        if (!sh || !hd) return;
        const n = Math.hypot(dx, dy, dz);
        if (n < 1e-9 || length < 1e-4 || brightness <= 0.002) {
          sh.setMatrixAt(i, zero);
          hd.setMatrixAt(i, zero);
          return;
        }
        d.set(dx / n, dy / n, dz / n);
        q.setFromUnitVectors(UP, d);
        const headLen = Math.min(head, length * 0.45);
        const shaftLen = length - headLen;
        const off = anchor === "center" ? -length / 2 : 0;
        p.set(x + d.x * off, y + d.y * off, z + d.z * off);
        s.set(width, shaftLen, width);
        sh.setMatrixAt(i, m.compose(p, q, s));
        p.set(x + d.x * (off + shaftLen), y + d.y * (off + shaftLen), z + d.z * (off + shaftLen));
        const hw = width * Math.min(1, headLen / head + 0.35);
        s.set(hw, headLen, hw);
        hd.setMatrixAt(i, m.compose(p, q, s));
        c.copy(base).multiplyScalar(Math.min(1, brightness));
        sh.setColorAt(i, c);
        hd.setColorAt(i, c);
      },
    };
  }, [tools, width, head, anchor]);

  useEffect(() => {
    // instanceColor musi istnieć przed pierwszą klatką
    for (const mesh of [shafts.current, heads.current]) {
      if (!mesh) continue;
      for (let i = 0; i < count; i++) {
        mesh.setMatrixAt(i, tools.zero);
        mesh.setColorAt(i, tools.base);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }, [count, tools]);

  useFrame((_, dt) => {
    const sh = shafts.current;
    const hd = heads.current;
    if (!sh || !hd) return;
    update(writer, Math.min(dt, 0.05));
    sh.instanceMatrix.needsUpdate = true;
    hd.instanceMatrix.needsUpdate = true;
    if (sh.instanceColor) sh.instanceColor.needsUpdate = true;
    if (hd.instanceColor) hd.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={shafts} args={[geo.shaft, undefined, count]} frustumCulled={false} raycast={noRaycast}>
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={heads} args={[geo.cone, undefined, count]} frustumCulled={false} raycast={noRaycast}>
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/**
 * Przeciąganie elementu sceny palcem albo myszą po zadanej płaszczyźnie. Na czas przeciągania wyłącza obracanie kamery.
 * Zwrócone uchwyty podaj siatce, którą uczeń łapie:
 *
 *   const drag = useDrag({ normal: [0, 1, 0], point: [0, 0, 0], onDrag: (p) => pos.current.copy(p) });
 *   <mesh {...drag}>…</mesh>
 *
 * `normal`/`point` wyznaczają płaszczyznę ruchu (np. [0,1,0] = poziomy stół; [0,0,1] = pionowa tablica).
 */
export function useDrag({
  normal,
  point = [0, 0, 0],
  onDrag,
  onStart,
  onEnd,
}: {
  normal: Vec3;
  point?: Vec3;
  onDrag(p: Vector3): void;
  onStart?(): void;
  onEnd?(): void;
}) {
  const controls = useThree((s) => s.controls) as unknown as { enabled: boolean } | null;
  const gl = useThree((s) => s.gl);
  const dragging = useRef(false);
  const tools = useMemo(() => ({ plane: new Plane(), hit: new Vector3(), n: new Vector3(), p: new Vector3() }), []);
  const cb = useRef({ onDrag, onStart, onEnd });
  cb.current = { onDrag, onStart, onEnd };
  const key = `${normal.join(",")}|${point.join(",")}`;
  useEffect(() => {
    tools.plane.setFromNormalAndCoplanarPoint(tools.n.set(...normal).normalize(), tools.p.set(...point));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, tools]);
  // gdyby scena zniknęła w trakcie przeciągania – oddaj kamerę
  useEffect(
    () => () => {
      if (dragging.current && controls) controls.enabled = true;
    },
    [controls],
  );
  return useMemo(
    () => ({
      onPointerDown(e: ThreeEvent<PointerEvent>) {
        e.stopPropagation();
        dragging.current = true;
        if (controls) controls.enabled = false;
        (e.target as Element | null)?.setPointerCapture?.(e.pointerId);
        gl.domElement.style.cursor = "grabbing";
        cb.current.onStart?.();
      },
      onPointerMove(e: ThreeEvent<PointerEvent>) {
        if (!dragging.current) return;
        e.stopPropagation();
        if (e.ray.intersectPlane(tools.plane, tools.hit)) cb.current.onDrag(tools.hit);
      },
      onPointerUp(e: ThreeEvent<PointerEvent>) {
        if (!dragging.current) return;
        dragging.current = false;
        if (controls) controls.enabled = true;
        (e.target as Element | null)?.releasePointerCapture?.(e.pointerId);
        gl.domElement.style.cursor = "grab";
        cb.current.onEnd?.();
      },
      onPointerCancel() {
        dragging.current = false;
        if (controls) controls.enabled = true;
      },
      onPointerOver() {
        if (!dragging.current) gl.domElement.style.cursor = "grab";
      },
    }),
    [controls, gl, tools],
  );
}

/**
 * Grube odcinki (w pikselach ekranu) przeliczane w każdej klatce – do linii pola, fal i śladów, które się ruszają.
 * Jedno wywołanie rysowania dla wszystkich odcinków; współrzędne wpisujesz prosto do tablicy, bez alokacji:
 *
 *   const seg = useFatSegments(200, { color: EM.E, width: 2 });
 *   useFrame(() => { seg.array.set([x1, y1, z1, x2, y2, z2], i * 6); …; seg.commit(); });
 *   <primitive object={seg.object} />
 *
 * `fade(i)` (0–1) przyciemnia i-ty odcinek na stałe (np. wygaszanie linii przy brzegu sceny).
 */
export function useFatSegments(
  count: number,
  { color, width = 2, opacity = 1, fade }: { color: string; width?: number; opacity?: number; fade?: (i: number) => number },
) {
  const line = useMemo(() => {
    const geo = new LineSegmentsGeometry();
    geo.setPositions(new Float32Array(count * 6));
    if (fade) {
      const c = new Color(color);
      const col = new Float32Array(count * 6);
      for (let i = 0; i < count; i++) {
        const k = Math.max(0, Math.min(1, fade(i)));
        col.set([c.r * k, c.g * k, c.b * k, c.r * k, c.g * k, c.b * k], i * 6);
      }
      geo.setColors(col);
    }
    const mat = new LineMaterial({
      color: fade ? 0xffffff : color,
      linewidth: width,
      vertexColors: !!fade,
      transparent: opacity < 1,
      opacity,
      depthWrite: false,
      toneMapped: false,
    });
    const obj = new LineSegments2(geo, mat);
    obj.frustumCulled = false;
    obj.raycast = () => {};
    return obj;
    // `fade` celowo poza zależnościami – to stały wzór wygaszania
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, color, width, opacity]);
  useEffect(
    () => () => {
      line.geometry.dispose();
      line.material.dispose();
    },
    [line],
  );
  return useMemo(() => {
    const data = (line.geometry.attributes.instanceStart as InterleavedBufferAttribute).data;
    return {
      object: line,
      array: data.array as Float32Array,
      commit() {
        data.needsUpdate = true;
      },
    };
  }, [line]);
}

/**
 * Foton jako „pakiecik fali”: krótka sinusoida w dzwonowatej obwiedni. Wpisuje `segments` odcinków do tablicy
 * grubych odcinków (zob. useFatSegments), zaczynając od indeksu `o` (w liczbach, nie w odcinkach); zwraca nowy indeks.
 *   from      – skąd foton wyleciał,
 *   dir       – jednostkowy kierunek lotu,
 *   s0        – droga, jaką przebył środek pakiecika; rysujemy tylko część toru [min, max],
 *   lambda    – długość fali w jednostkach sceny (proporcjonalna do prawdziwej),
 *   amp/length/sigma – rozmiary pakiecika.
 * Pakiecik drga „do góry” (prostopadle do toru). Wszystkie fotony w scenach mają tę samą prędkość.
 */
export function writeWavePacket(
  arr: Float32Array,
  o: number,
  from: Vec3,
  dir: Vec3,
  s0: number,
  min: number,
  max: number,
  lambda: number,
  { segments = 30, length = 1.25, sigma = 0.3, amp = 0.13 }: { segments?: number; length?: number; sigma?: number; amp?: number } = {},
): number {
  const [dx, dy, dz] = dir;
  // składowa wektora „do góry” prostopadła do toru
  let wx = -dy * dx;
  let wy = 1 - dy * dy;
  let wz = -dy * dz;
  let wn = Math.hypot(wx, wy, wz);
  if (wn < 1e-4) {
    // tor pionowy: drgania w poziomie
    wx = 1;
    wy = 0;
    wz = 0;
    wn = 1;
  }
  let px = 0;
  let py = 0;
  let pz = 0;
  for (let s = 0; s <= segments; s++) {
    const q = (s / segments - 0.5) * length;
    const along = Math.max(min, Math.min(max, s0 + q));
    const a = (amp * Math.exp(-(q * q) / (sigma * sigma)) * Math.sin((2 * Math.PI * q) / lambda)) / wn;
    const x = from[0] + dx * along + wx * a;
    const y = from[1] + dy * along + wy * a;
    const z = from[2] + dz * along + wz * a;
    if (s > 0) {
      arr[o++] = px;
      arr[o++] = py;
      arr[o++] = pz;
      arr[o++] = x;
      arr[o++] = y;
      arr[o++] = z;
    }
    px = x;
    py = y;
    pz = z;
  }
  return o;
}

/** Długość fali pakiecika w jednostkach sceny dla prawdziwej długości fali w nanometrach (ta sama skala we wszystkich scenach). */
export function packetLambda(nm: number): number {
  return (nm / 1000) * 0.62;
}

/** Światło do wyboru w scenach o fotonach: długość fali [nm] i kolor rysowania (dla niewidzialnego – umowny, jasnoszary). */
export const LIGHTS: Record<string, { nm: number; css: string; visible: boolean }> = {
  podczerwien: { nm: 1000, css: "#cfc4c0", visible: false },
  czerwone: { nm: 650, css: wavelengthToCss(650), visible: true },
  zielone: { nm: 530, css: wavelengthToCss(530), visible: true },
  niebieskie: { nm: 460, css: wavelengthToCss(460), visible: true },
  nadfiolet: { nm: 300, css: "#cdc8ee", visible: false },
};
/** Energia fotonu czerwonego (650 nm) – jednostka odniesienia na wskaźnikach („czerwony = 1”). */
export const E_RED_EV = photonEnergyEV(650);
