/**
 * Rodzina fal elektromagnetycznych – taśma widma jak skala starego radia.
 * Elementy (id → YAML `parts`): radio, mikrofale, podczerwien, widzialne, nadfiolet, rentgen, gamma, oko, tasma.
 * Wartości z `controls`/`state`:
 *   miejsce – miejsce w widmie 0–100 (skala logarytmiczna: 0 = fala o długości 1 km, 100 = 1 pm), domyślnie 61,7
 *   lupa    – powiększenie pasma widzialnego (szeroka tęcza pod taśmą), domyślnie false
 *   calosc  – całe widmo naraz (taśma zmniejszona do kadru), domyślnie false
 *   pasmo   – (opcjonalnie) wybór rodzaju fali przyciskami pod sceną: id pasma; scena sama go uzgadnia z `miejsce`
 *
 * Suwak przesuwa TAŚMĘ pod nieruchomym wskaźnikiem (jak skalę radia), więc kamera stoi w miejscu – w krokach
 * przewodnika podawaj `camera`/`target` równe kadrowi sceny, żeby `focus` tylko podświetlał stację.
 *
 * Sterowanie bez szukania: scena się nie obraca (to płaska taśma), za to można ją PRZECIĄGNĄĆ w lewo i w prawo
 * (taśma jedzie pod wskaźnikiem), kliknąć nazwę pasma na taśmie albo ikonę nad nim – taśma sama tam dojedzie.
 * Numerowane znaczniki wyłącz w YAML-u (`markers: false`): tu zasłaniałyby ikony.
 *
 * Fizyka: oś jest logarytmiczna (15 rzędów wielkości), pasmo widzialne 380–750 nm ma uczciwą szerokość
 * (0,3 jednego rzędu). Długość fali i częstotliwość (f = c/λ) w odczycie są liczone z położenia wskaźnika.
 * Umowne: długość „żywej” fali na ekranie (kurczy się ok. 27 razy, a nie biliard razy), jej prędkość na ekranie
 * (stała – jak w próżni), ostre granice pasm (naprawdę pasma na siebie zachodzą).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Line, RoundedBox } from "@react-three/drei";
import { Vector3, type Group, type Mesh, type MeshBasicMaterial, type MeshStandardMaterial, type PerspectiveCamera } from "three";
import { Part, PartMaterial, SceneCanvas, alignY, damp, useScene, useSceneClock, useSceneValue, type Vec3 } from "../kit";
import { C_LIGHT, EM, useFatSegments, wavelengthToCss, wavelengthToRgb } from "./em";
import { FONT, MONO, Readout, Settled, Steam, bool, noRaycast, num, useCanvasTexture } from "./lab";

const U = 1.5; // jednostek sceny na jeden rząd wielkości (przy pełnym powiększeniu)
const DECADES = 15; // od 1 km (10³ m) do 1 pm (10⁻¹² m)
const L = DECADES * U; // długość taśmy
const TH = 1.0; // wysokość taśmy
const S_OVER = 0.345; // skala taśmy w widoku „całe widmo”
const LOG_RED = Math.log10(750e-9);
const LOG_VIOLET = Math.log10(380e-9);

interface Band {
  id: string;
  /** nazwa w odczycie */
  name: string;
  /** krótka nazwa na taśmie */
  short: string;
  /** log₁₀ długości fali [m] na lewym i prawym brzegu pasma */
  from: number;
  to: number;
  /** miejsce (0–100), do którego taśma jedzie po kliknięciu stacji */
  go: number;
}

const BANDS: Band[] = [
  { id: "radio", name: "fale radiowe", short: "fale radiowe", from: 3, to: 0, go: 16.8 },
  { id: "mikrofale", name: "mikrofale", short: "mikrofale", from: 0, to: -3, go: 26 },
  { id: "podczerwien", name: "podczerwień", short: "podczerwień", from: -3, to: LOG_RED, go: 53.3 },
  { id: "widzialne", name: "światło widzialne", short: "", from: LOG_RED, to: LOG_VIOLET, go: 61.7 },
  { id: "nadfiolet", name: "nadfiolet", short: "nadfiolet", from: LOG_VIOLET, to: -8, go: 63.6 },
  { id: "rentgen", name: "promieniowanie rentgenowskie", short: "rentgenowskie", from: -8, to: -11, go: 90 },
  { id: "gamma", name: "promieniowanie gamma", short: "gamma", from: -11, to: -12, go: 98 },
];

const logOfPlace = (m: number) => 3 - (DECADES / 100) * m;
const uOfLog = (lg: number) => (3 - lg) * U;
function bandIndex(lg: number): number {
  for (let i = 0; i < BANDS.length; i++) if (lg > BANDS[i]!.to) return i;
  return BANDS.length - 1;
}

/** Liczba z trzema cyframi znaczącymi, po polsku. */
function sig(v: number): string {
  const digits = v >= 100 ? 0 : v >= 10 ? 1 : 2;
  return v.toLocaleString("pl-PL", { maximumFractionDigits: digits });
}

function fmtLength(m: number): string {
  if (m >= 1000) return `${sig(m / 1000)} km`;
  if (m >= 1) return `${sig(m)} m`;
  if (m >= 1e-2) return `${sig(m * 100)} cm`;
  if (m >= 1e-3) return `${sig(m * 1e3)} mm`;
  if (m >= 1e-6) return `${sig(m * 1e6)} µm`;
  if (m >= 1e-9) return `${sig(m * 1e9)} nm`;
  return `${sig(m * 1e12)} pm`;
}

function fmtFrequency(hz: number): string {
  if (hz < 1e6) return `${sig(hz / 1e3)} kHz`;
  if (hz < 1e9) return `${sig(hz / 1e6)} MHz`;
  if (hz < 1e12) return `${sig(hz / 1e9)} GHz`;
  if (hz < 1e15) return `${sig(hz / 1e12)} THz`;
  if (hz < 1e18) return `${sig(hz / 1e15)} tys. THz`;
  return `${sig(hz / 1e18)} mln THz`;
}

/** Z czym porównać długość fali. */
function sizeLike(m: number): string {
  if (m >= 300) return "fala długości osiedla";
  if (m >= 30) return "fala długości boiska";
  if (m >= 3) return "fala wielkości domu";
  if (m >= 0.5) return "fala wielkości człowieka";
  if (m >= 0.05) return "fala wielkości dłoni";
  if (m >= 5e-3) return "fala wielkości pszczoły";
  if (m >= 3e-4) return "fala wielkości ziarnka maku";
  if (m >= 3e-5) return "fala grubości włosa";
  if (m >= 3e-6) return "fala wielkości komórki";
  if (m >= 3e-7) return "fala wielkości bakterii";
  if (m >= 3e-8) return "fala wielkości wirusa";
  if (m >= 3e-10) return "fala wielkości cząsteczki";
  if (m >= 1e-10) return "fala wielkości atomu";
  return "fala mniejsza niż atom";
}

/** Wspólny stan widoku – liczy go Model, czytają stacje, oko i fala. */
interface View {
  /** wygładzone miejsce w widmie (0–100) */
  m: number;
  /** 0 = całe widmo, 1 = powiększenie */
  z: number;
  /** numer pasma pod wskaźnikiem */
  band: number;
  /** długość fali pod wskaźnikiem [nm] */
  nm: number;
  lens: number;
}

// ───────────────────────── taśma ─────────────────────────

const DECADE_LABELS = ["1 km", "100 m", "10 m", "1 m", "10 cm", "1 cm", "1 mm", "100 µm", "10 µm", "1 µm", "100 nm", "10 nm", "1 nm", "100 pm", "10 pm", "1 pm"];

function Tape() {
  const tex = useCanvasTexture(
    4096,
    182,
    (ctx, w, h) => {
      const px = (lg: number) => ((3 - lg) / DECADES) * w;
      const top = Math.round(h * 0.62);
      ctx.fillStyle = "#141422";
      ctx.fillRect(0, 0, w, h);
      BANDS.forEach((b, i) => {
        const x0 = px(b.from);
        const x1 = px(b.to);
        if (b.id === "widzialne") {
          for (let x = Math.floor(x0); x < x1; x++) {
            const lg = 3 - ((x + 0.5) / w) * DECADES;
            ctx.fillStyle = wavelengthToCss(10 ** lg * 1e9);
            ctx.fillRect(x, 0, 1, top);
          }
          return;
        }
        ctx.fillStyle = i % 2 ? "#2d2d45" : "#24243a";
        ctx.fillRect(x0, 0, x1 - x0, top);
        ctx.fillStyle = "#c3c2da";
        ctx.font = `600 44px ${FONT}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.short, (x0 + x1) / 2, top / 2 + 2);
      });
      // granice pasm
      ctx.fillStyle = "rgba(255,255,255,0.28)";
      for (const b of BANDS.slice(1)) ctx.fillRect(px(b.from) - 1, 0, 2, top);
      // podziałka: każda duża kreska to fala 10 razy krótsza
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fillRect(0, top, w, 2);
      ctx.font = `500 27px ${MONO}`;
      ctx.textBaseline = "middle";
      for (let d = 3; d >= -12; d--) {
        const x = px(d);
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.fillRect(Math.min(w - 3, Math.max(0, x - 1.5)), top, 3, 16);
        ctx.fillStyle = "#a9a8c4";
        ctx.textAlign = d === 3 ? "left" : d === -12 ? "right" : "center";
        ctx.fillText(DECADE_LABELS[3 - d]!, d === 3 ? 8 : d === -12 ? w - 8 : x, top + 44);
        if (d > -12) {
          ctx.fillStyle = "rgba(255,255,255,0.3)";
          for (let k = 2; k <= 9; k++) ctx.fillRect(px(d - Math.log10(k)) - 1, top, 2, 8);
        }
      }
    },
    [],
  );
  return (
    <mesh position={[L / 2, 0, 0]}>
      <planeGeometry args={[L, TH]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/**
 * Pole pasma na taśmie: kliknięcie nazwy fali przewija do niej taśmę (pole zachowuje się jak element o id pasma).
 * Pod kursorem i pod wskaźnikiem lekko jaśnieje – widać, że to przycisk.
 */
function BandHit({ band, index, view }: { band: Band; index: number; view: RefObject<View> }) {
  const scene = useScene();
  const mat = useRef<MeshBasicMaterial>(null);
  const u0 = uOfLog(band.from);
  const u1 = uOfLog(band.to);
  const hovered = scene.hovered === band.id;
  useFrame((_, dt) => {
    if (!mat.current) return;
    const current = view.current?.band === index;
    mat.current.opacity = damp(mat.current.opacity, hovered ? 0.2 : current ? 0.07 : 0, dt, 12);
  });
  return (
    <mesh position={[(u0 + u1) / 2, TH / 2 - 0.31 * TH, 0.012]} userData={{ partId: band.id, layer: 5 }}>
      <planeGeometry args={[u1 - u0, 0.62 * TH]} />
      <meshBasicMaterial ref={mat} color="#ffffff" transparent opacity={0} toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

/** Powiększone pasmo widzialne – szeroka tęcza pod taśmą. */
function Lens({ view }: { view: RefObject<View> }) {
  const W = 5.2;
  const H = 1.04;
  const u1 = uOfLog(LOG_RED);
  const u2 = uOfLog(LOG_VIOLET);
  const uc = (u1 + u2) / 2;
  const Y = -1.86;
  const p = (nm: number) => (LOG_RED - Math.log10(nm * 1e-9)) / (LOG_RED - LOG_VIOLET);
  const tex = useCanvasTexture(
    1024,
    205,
    (ctx, w, h) => {
      const top = 112;
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x++) {
        const lg = LOG_RED + ((x + 0.5) / w) * (LOG_VIOLET - LOG_RED);
        ctx.fillStyle = wavelengthToCss(10 ** lg * 1e9);
        ctx.fillRect(x, 0, 1, top);
      }
      ctx.font = `600 50px ${FONT}`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.textAlign = "left";
      ctx.fillText("czerwone", 60, top / 2);
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(8, 8, 18, 0.8)";
      ctx.fillText("zielone", p(535) * w, top / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.fillText("fioletowe", w - 18, top / 2);
      ctx.font = `500 46px ${MONO}`;
      ctx.textAlign = "center";
      for (const nm of [700, 600, 500, 400]) {
        const x = p(nm) * w;
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.fillRect(x - 2, top, 4, 16);
        ctx.fillStyle = "#d3d2e8";
        ctx.fillText(`${nm} nm`, Math.min(w - 96, Math.max(96, x)), top + 56);
      }
    },
    [],
  );
  const g = useRef<Group>(null);
  const tick = useRef<Mesh>(null);
  useFrame(() => {
    const v = view.current;
    if (!g.current || !v) return;
    g.current.visible = v.lens > 0.02;
    // w widoku całości lupa jest względnie większa, żeby dało się ją odczytać
    g.current.scale.setScalar(Math.max(0.001, v.lens * (1 + 1.2 * (1 - v.z))));
    if (tick.current) {
      const inside = v.nm >= 380 && v.nm <= 750;
      tick.current.visible = inside;
      if (inside) tick.current.position.x = (p(v.nm) - 0.5) * W;
    }
  });
  const fan = "#a5a4c0";
  return (
    <group ref={g} position={[uc, -TH / 2, 0]} visible={false}>
      <Line points={[[u1 - uc, 0, 0.01], [-W / 2, Y + TH / 2 + H / 2, 0.01]]} color={fan} lineWidth={1.2} transparent opacity={0.7} />
      <Line points={[[u2 - uc, 0, 0.01], [W / 2, Y + TH / 2 + H / 2, 0.01]]} color={fan} lineWidth={1.2} transparent opacity={0.7} />
      <group position={[0, Y + TH / 2, 0]}>
        <mesh raycast={noRaycast}>
          <planeGeometry args={[W, H]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
        <mesh ref={tick} position={[0, H / 2 - (H * 112) / 205 / 2, 0.02]} raycast={noRaycast}>
          <boxGeometry args={[0.04, (H * 112) / 205 + 0.12, 0.01]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

// ───────────────────────── stacje ─────────────────────────

/** Cienki pręt między dwoma punktami. */
function Strut({ a, b, r = 0.014, color = EM.metal }: { a: Vec3; b: Vec3; r?: number; color?: string }) {
  const { mid, len, quat } = useMemo(() => {
    const va = new Vector3(...a);
    const vb = new Vector3(...b);
    const dir = vb.clone().sub(va);
    return { mid: va.clone().add(vb).multiplyScalar(0.5), len: dir.length(), quat: alignY(dir) };
  }, [a, b]);
  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 8]} />
      <PartMaterial color={color} metalness={0.6} roughness={0.35} />
    </mesh>
  );
}

function RadioMast() {
  const base = 0.3;
  const legs: Vec3[] = [
    [-base, -0.6, -base],
    [base, -0.6, -base],
    [base, -0.6, base],
    [-base, -0.6, base],
  ];
  const ring = (y: number): Vec3[] => {
    const k = (0.42 - y) / 1.02; // zwężanie ku szczytowi
    return legs.map(([x, , z]) => [x * k, y, z * k] as Vec3);
  };
  return (
    <group>
      {legs.map((p, i) => (
        <Strut key={i} a={p} b={[0, 0.42, 0]} r={0.018} />
      ))}
      {[-0.3, 0.02].map((y) => {
        const r = ring(y);
        return r.map((p, i) => <Strut key={`${y}-${i}`} a={p} b={r[(i + 1) % 4]!} r={0.011} />);
      })}
      <Strut a={[0, 0.42, 0]} b={[0, 0.66, 0]} r={0.012} />
      <mesh position={[0, 0.68, 0]}>
        <sphereGeometry args={[0.04, 16, 12]} />
        <PartMaterial color="#ffffff" baseGlow={0.7} />
      </mesh>
      {/* umowne „kręgi” nadawania */}
      {[0.2, 0.34].map((r) => (
        <group key={r} position={[0, 0.66, 0]}>
          <mesh rotation-z={-Math.PI / 5}>
            <torusGeometry args={[r, 0.011, 8, 20, (Math.PI * 2) / 5]} />
            <PartMaterial color="#d7d6ec" baseGlow={0.4} />
          </mesh>
          <mesh rotation-z={Math.PI - Math.PI / 5}>
            <torusGeometry args={[r, 0.011, 8, 20, (Math.PI * 2) / 5]} />
            <PartMaterial color="#d7d6ec" baseGlow={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Router() {
  return (
    <group position={[0, -0.12, 0]}>
      <RoundedBox args={[0.92, 0.2, 0.56]} radius={0.06} smoothness={4} position={[0, -0.28, 0]}>
        <PartMaterial color="#454b7c" roughness={0.5} />
      </RoundedBox>
      {[-0.32, 0.32].map((x) => (
        <group key={x} position={[x, -0.2, -0.2]} rotation-z={x < 0 ? 0.16 : -0.16}>
          <mesh position={[0, 0.36, 0]}>
            <cylinderGeometry args={[0.028, 0.034, 0.72, 12]} />
            <PartMaterial color="#5a6096" roughness={0.5} />
          </mesh>
        </group>
      ))}
      {[-0.26, -0.13, 0].map((x) => (
        <mesh key={x} position={[x, -0.26, 0.285]}>
          <sphereGeometry args={[0.026, 12, 10]} />
          <PartMaterial color={EM.energy} baseGlow={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function HotMug() {
  return (
    <group position={[0, -0.22, 0]}>
      <mesh>
        <cylinderGeometry args={[0.33, 0.29, 0.62, 40, 1, true]} />
        <PartMaterial color="#dcd7ee" roughness={0.35} side={2} />
      </mesh>
      <mesh position={[0, -0.3, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.29, 40]} />
        <PartMaterial color="#dcd7ee" roughness={0.35} side={2} />
      </mesh>
      <mesh position={[0, 0.24, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.315, 40]} />
        <PartMaterial color="#b9652f" roughness={0.25} baseGlow={0.25} />
      </mesh>
      <mesh position={[0.36, -0.02, 0]}>
        <torusGeometry args={[0.17, 0.045, 12, 28, Math.PI * 1.15]} />
        <PartMaterial color="#dcd7ee" roughness={0.35} />
      </mesh>
      <Steam rate={() => 0.9} level={0.26} radius={0.2} rise={0.75} count={14} size={0.8} seed={11} />
    </group>
  );
}

const PRISM_RAYS = [650, 605, 580, 535, 475, 425];

function Prism() {
  return (
    <group position={[0, -0.08, 0]}>
      <mesh rotation-x={Math.PI / 2} rotation-y={Math.PI / 2}>
        <cylinderGeometry args={[0.46, 0.46, 0.5, 3]} />
        <PartMaterial color="#d5dcff" glass opacity={0.42} />
      </mesh>
      {/* promień światła białego */}
      <Beam from={[-0.72, -0.26, 0]} to={[-0.2, -0.02, 0]} color="#ffffff" width={0.04} />
      {/* fiolet załamuje się najmocniej, czerwień najsłabiej */}
      {PRISM_RAYS.map((nm, i) => (
        <Beam key={nm} from={[0.2, -0.02 - i * 0.012, 0]} to={[0.62, -0.05 - i * 0.066, 0]} color={wavelengthToCss(nm)} width={0.03} />
      ))}
    </group>
  );
}

function Beam({ from, to, color, width }: { from: Vec3; to: Vec3; color: string; width: number }) {
  const { mid, len, angle } = useMemo(() => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    return { mid: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0] as Vec3, len: Math.hypot(dx, dy), angle: Math.atan2(dy, dx) };
  }, [from, to]);
  return (
    <mesh position={mid} rotation-z={angle} raycast={noRaycast}>
      <boxGeometry args={[len, width, width]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Sun() {
  const rays = useMemo(() => Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2), []);
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.3, 40, 28]} />
        <PartMaterial color="#ffd27a" baseGlow={0.85} roughness={0.6} />
      </mesh>
      {rays.map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.45, Math.sin(a) * 0.45, 0]} rotation-z={a - Math.PI / 2}>
          <coneGeometry args={[0.04, 0.16, 10]} />
          <PartMaterial color="#ffd27a" baseGlow={0.85} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function XrayFilm() {
  const tex = useCanvasTexture(
    256,
    340,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#0b1030");
      g.addColorStop(1, "#141d4a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(214, 232, 255, 0.92)";
      // jedna kość: odcinek od (x, y) pod kątem `a` (0 = pionowo w górę); zwraca koniec przesunięty o staw
      const bone = (x: number, y: number, a: number, len: number, width: number): [number, number] => {
        const ex = x + Math.sin(a) * len;
        const ey = y - Math.cos(a) * len;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        return [ex + Math.sin(a) * (width * 0.5 + 5), ey - Math.cos(a) * (width * 0.5 + 5)];
      };
      const fingers: [number, number, number[]][] = [
        [72, -0.2, [54, 30, 20, 14]],
        [104, -0.07, [60, 38, 26, 16]],
        [136, 0.04, [60, 42, 28, 17]],
        [168, 0.16, [56, 36, 24, 15]],
      ];
      for (const [x, a, lens] of fingers) {
        let p: [number, number] = [x, 236];
        lens.forEach((len, i) => {
          p = bone(p[0], p[1], a, len, 13 - i * 1.6);
        });
      }
      let t: [number, number] = [186, 244];
      [40, 28, 20].forEach((len, i) => {
        t = bone(t[0], t[1], 0.85, len, 13 - i * 1.5);
      });
      // nadgarstek i kości przedramienia
      ctx.fillStyle = "rgba(214, 232, 255, 0.9)";
      for (const [x, y] of [[82, 256], [106, 252], [130, 252], [154, 256], [92, 276], [118, 274], [144, 276]] as [number, number][]) {
        ctx.beginPath();
        ctx.ellipse(x, y, 11, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      bone(100, 304, 0.02, -40, 24);
      bone(140, 304, -0.02, -40, 19);
    },
    [],
  );
  return (
    <group rotation-y={-0.18}>
      <RoundedBox args={[0.82, 1.06, 0.05]} radius={0.02} smoothness={3}>
        <PartMaterial color="#1a2150" roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0, 0.027]}>
        <planeGeometry args={[0.74, 0.98]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Nucleus() {
  const balls = useMemo(() => {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw: Vec3[] = [
      [0, 0, 0],
      [-1, t, 0],
      [1, t, 0],
      [-1, -t, 0],
      [1, -t, 0],
      [0, -1, t],
      [0, 1, t],
      [0, -1, -t],
      [0, 1, -t],
      [t, 0, -1],
      [t, 0, 1],
      [-t, 0, -1],
      [-t, 0, 1],
    ];
    return raw.map((p, i) => ({ p: p.map((c) => c * 0.145) as Vec3, proton: i % 2 === 0 }));
  }, []);
  return (
    <group>
      {balls.map((b, i) => (
        <mesh key={i} position={b.p}>
          <sphereGeometry args={[0.165, 24, 18]} />
          <PartMaterial color={b.proton ? EM.plus : "#a3a1bd"} roughness={0.45} baseGlow={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function Station({ band, index, view, children }: { band: Band; index: number; view: RefObject<View>; children: ReactNode }) {
  const g = useRef<Group>(null);
  const stem = useRef<Mesh>(null);
  const stemMat = useRef<MeshBasicMaterial>(null);
  const grow = useRef(1);
  const uc = (uOfLog(band.from) + uOfLog(band.to)) / 2;
  const slot = ((index + 0.5) / BANDS.length) * L;
  useFrame((_, dt) => {
    const v = view.current;
    if (!v || !g.current || !stem.current) return;
    const k = 1 - v.z; // 0 = powiększenie, 1 = całe widmo
    const current = v.band === index;
    grow.current = damp(grow.current, current ? 1.12 : 1, dt, 8);
    // w widoku całości ikony stoją w równych odstępach, a kreski prowadzą do ich pasm
    const x = uc + (slot - uc) * k;
    const y = 1.52 + (3.9 - 1.52) * k;
    const sc = (1 + 0.95 * k) * grow.current;
    g.current.position.set(x, y, 0);
    g.current.scale.setScalar(sc);
    const y0 = TH / 2;
    const y1 = y - 0.7 * sc;
    const dx = x - uc;
    const dy = y1 - y0;
    stem.current.position.set(uc + dx / 2, y0 + dy / 2, -0.05);
    stem.current.rotation.z = -Math.atan2(dx, dy);
    stem.current.scale.set(1 + 1.8 * k, Math.hypot(dx, dy), 1);
    if (stemMat.current) stemMat.current.opacity = current ? 0.95 : 0.4;
  });
  return (
    <>
      <mesh ref={stem} raycast={noRaycast}>
        <boxGeometry args={[0.022, 1, 0.022]} />
        <meshBasicMaterial ref={stemMat} color="#c3c2da" transparent opacity={0.4} toneMapped={false} />
      </mesh>
      <group ref={g}>
        <Part id={band.id} anchor={[0, 0.82, 0.15]}>
          {children}
        </Part>
      </group>
    </>
  );
}

const ICONS: Record<string, () => ReactNode> = {
  radio: () => <RadioMast />,
  mikrofale: () => <Router />,
  podczerwien: () => <HotMug />,
  widzialne: () => <Prism />,
  nadfiolet: () => <Sun />,
  rentgen: () => <XrayFilm />,
  gamma: () => <Nucleus />,
};

// ───────────────────────── fala, oko, odczyt ─────────────────────────

/** Punkt na płaszczyźnie taśmy – do przeliczania pikseli przeciągnięcia na jednostki sceny. */
const TAPE_PLANE = /* @__PURE__ */ new Vector3(0, 1.3, 0);

const X_EYE = 2.95;
const Y_WAVE = 3.0;
const WAVE_X0 = -3.5;
const WAVE_X1 = X_EYE - 0.52;
const NSEG = 600;

function LiveWave({ view }: { view: RefObject<View> }) {
  const clock = useSceneClock();
  const seg = useFatSegments(NSEG, { color: "#ffffff", width: 2.6, fade: (i) => Math.min(1, i / (NSEG * 0.12)) });
  const phase = useRef(0);
  const last = useRef(0);
  useFrame(() => {
    const v = view.current;
    if (!v) return;
    const t = clock.current;
    const dt = Math.min(0.1, Math.max(0, t - last.current));
    last.current = t;
    // długość fali na ekranie: umownie od 3,2 do 0,12 jednostki; prędkość na ekranie stała
    const lambda = 3.2 * Math.pow(0.12 / 3.2, v.m / 100);
    phase.current = (phase.current + (2 * Math.PI * 0.9 * dt) / lambda) % (2 * Math.PI);
    const k = (2 * Math.PI) / lambda;
    const dx = (WAVE_X1 - WAVE_X0) / NSEG;
    const a = seg.array;
    let x = WAVE_X0;
    let y = Y_WAVE + 0.34 * Math.sin(k * (x - WAVE_X1) - phase.current);
    for (let i = 0; i < NSEG; i++) {
      const xn = x + dx;
      const yn = Y_WAVE + 0.34 * Math.sin(k * (xn - WAVE_X1) - phase.current);
      const o = i * 6;
      a[o] = x;
      a[o + 1] = y;
      a[o + 2] = 0;
      a[o + 3] = xn;
      a[o + 4] = yn;
      a[o + 5] = 0;
      x = xn;
      y = yn;
    }
    seg.commit();
    const visible = v.nm >= 380 && v.nm <= 750;
    if (visible) {
      const [r, g, b] = wavelengthToRgb(v.nm);
      seg.object.material.color.setRGB(0.12 + 0.88 * r, 0.12 + 0.88 * g, 0.12 + 0.88 * b);
    } else seg.object.material.color.setRGB(0.74, 0.74, 0.84);
  });
  return <primitive object={seg.object} />;
}

/** Oko: otwiera się i przybiera barwę światła tylko w paśmie 380–750 nm. */
function Eye({ view }: { view: RefObject<View> }) {
  const upper = useRef<Mesh>(null);
  const lower = useRef<Mesh>(null);
  const iris = useRef<MeshStandardMaterial>(null);
  const open = useRef(0);
  const label = useRef<HTMLSpanElement>(null);
  useFrame((_, dt) => {
    const v = view.current;
    if (!v) return;
    const sees = v.nm >= 380 && v.nm <= 750;
    open.current = damp(open.current, sees ? 1 : 0, dt, 9);
    const a = 0.04 + 0.72 * open.current;
    if (upper.current) upper.current.rotation.x = -a;
    if (lower.current) lower.current.rotation.x = a * 0.8;
    if (iris.current) {
      if (sees) {
        const [r, g, b] = wavelengthToRgb(v.nm);
        iris.current.color.setRGB(0.15 + 0.85 * r, 0.15 + 0.85 * g, 0.15 + 0.85 * b);
        iris.current.emissive.setRGB(r * 0.5, g * 0.5, b * 0.5);
      } else {
        iris.current.color.setRGB(0.3, 0.3, 0.36);
        iris.current.emissive.setRGB(0, 0, 0);
      }
    }
    const s = sees ? "widzi" : "nie widzi";
    if (label.current && label.current.textContent !== s) label.current.textContent = s;
  });
  const R = 0.38;
  return (
    <group position={[X_EYE, Y_WAVE, 0]}>
      <Part id="oko" anchor={[0.06, 0.52, 0.2]}>
        {/* patrzy w lewo – stamtąd nadbiega fala */}
        <group rotation-y={-Math.PI / 2 + 0.5}>
          <mesh>
            <sphereGeometry args={[R, 40, 28]} />
            <meshStandardMaterial color="#f1eff8" roughness={0.3} />
          </mesh>
          <mesh rotation-x={Math.PI / 2}>
            <sphereGeometry args={[R * 1.012, 32, 12, 0, Math.PI * 2, 0, 0.56]} />
            <meshStandardMaterial ref={iris} color="#4d4d5c" roughness={0.35} />
          </mesh>
          <mesh rotation-x={Math.PI / 2}>
            <sphereGeometry args={[R * 1.024, 24, 8, 0, Math.PI * 2, 0, 0.25]} />
            <meshStandardMaterial color="#07070d" roughness={0.2} />
          </mesh>
          <mesh ref={upper}>
            <sphereGeometry args={[R * 1.06, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#8e88ac" roughness={0.65} side={2} />
          </mesh>
          <mesh ref={lower}>
            <sphereGeometry args={[R * 1.05, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
            <meshStandardMaterial color="#8e88ac" roughness={0.65} side={2} />
          </mesh>
        </group>
      </Part>
      <Readout position={[0, -0.72, 0]} label="oko" value={<span ref={label}>widzi</span>} color={EM.metal} small />
    </group>
  );
}

function useSettled() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setOk(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return ok;
}

/** Odczyt: pasmo, długość fali, częstotliwość i porównanie rozmiaru – liczone z położenia wskaźnika. */
function Card({ view }: { view: RefObject<View> }) {
  const settled = useSettled();
  const name = useRef<HTMLDivElement>(null);
  const len = useRef<HTMLSpanElement>(null);
  const freq = useRef<HTMLSpanElement>(null);
  const size = useRef<HTMLDivElement>(null);
  useFrame(() => {
    const v = view.current;
    if (!v) return;
    const meters = v.nm * 1e-9;
    const put = (el: HTMLElement | null, s: string) => {
      if (el && el.textContent !== s) el.textContent = s;
    };
    put(name.current, BANDS[v.band]!.name);
    put(len.current, fmtLength(meters));
    put(freq.current, fmtFrequency(C_LIGHT / meters));
    put(size.current, sizeLike(meters));
    if (name.current) name.current.style.color = v.nm >= 380 && v.nm <= 750 ? wavelengthToCss(Math.min(700, Math.max(420, v.nm))) : EM.text;
  });
  if (!settled) return null;
  const dim = { color: "#a9a8c4", fontSize: 10, letterSpacing: "0.04em" } as const;
  return (
    // karta „stoi” dolną krawędzią tuż nad falą i rośnie w górę – na wąskim płótnie nie zasłania fali
    <Html position={[-0.75, Y_WAVE + 0.5, 0]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          transform: "translate(-50%, -100%)",
          pointerEvents: "none",
          userSelect: "none",
          whiteSpace: "nowrap",
          fontFamily: MONO,
          color: EM.text,
          background: "rgba(9, 8, 26, 0.74)",
          border: "1px solid rgba(185, 192, 230, 0.35)",
          borderRadius: 10,
          padding: "5px 11px 6px",
          lineHeight: 1.3,
          minWidth: 176,
        }}
      >
        <div ref={name} style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
          światło widzialne
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 10, alignItems: "baseline" }}>
          <span style={dim}>długość fali</span>
          <span ref={len} style={{ fontSize: 14, fontWeight: 600, textAlign: "right" }} />
          <span style={dim}>częstotliwość</span>
          <span ref={freq} style={{ fontSize: 14, fontWeight: 600, textAlign: "right" }} />
        </div>
        <div ref={size} style={{ fontSize: 11, color: "#cfcee4" }} />
      </div>
    </Html>
  );
}

// ───────────────────────── całość ─────────────────────────

function Model() {
  const scene = useScene();
  const place = Math.min(100, Math.max(0, num(useSceneValue<unknown>("miejsce", 61.7), 61.7)));
  const lens = bool(useSceneValue<unknown>("lupa", false));
  const whole = bool(useSceneValue<unknown>("calosc", false));
  const view = useRef<View>({ m: place, z: whole ? 0 : 1, band: bandIndex(logOfPlace(place)), nm: 10 ** logOfPlace(place) * 1e9, lens: lens ? 1 : 0 });
  const root = useRef<Group>(null);
  const slide = useRef<Group>(null);
  const cursor = useRef<Group>(null);

  // kliknięta stacja albo nazwa pasma na taśmie → taśma jedzie do tego pasma
  const active = scene.active;
  useEffect(() => {
    const b = BANDS.find((x) => x.id === active);
    if (!b) return;
    scene.setValue("miejsce", b.go);
    scene.setValue("calosc", false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  // Przyciski „Rodzaj fali” pod sceną (kontrolka `pasmo`, jeśli lekcja ją ma): wybór przycisku przewija taśmę,
  // a gdy taśma dojedzie do innego pasma inną drogą (suwak, przeciągnięcie, krok przewodnika) – przycisk nadąża.
  const pasmo = useSceneValue<unknown>("pasmo", null);
  const bandNow = BANDS[bandIndex(logOfPlace(place))]!.id;
  const firstPasmo = useRef(true);
  useEffect(() => {
    if (firstPasmo.current) {
      firstPasmo.current = false;
      return;
    }
    if (typeof pasmo !== "string" || pasmo === bandNow) return;
    const b = BANDS.find((x) => x.id === pasmo);
    if (!b) return;
    scene.setValue("miejsce", b.go);
    scene.setValue("calosc", false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pasmo]);
  useEffect(() => {
    if (typeof pasmo === "string" && pasmo !== bandNow) scene.setValue("pasmo", bandNow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bandNow]);

  // Przeciąganie: taśma jedzie za palcem (w widoku całości – wskaźnik jedzie po taśmie). Kliknięcie bez ruchu
  // zostaje kliknięciem (wybór pasma), bo zestaw scen sam odróżnia je od przeciągnięcia.
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const live = useRef({ place, whole, height: size.height });
  live.current = { place, whole, height: size.height };
  useEffect(() => {
    const el = gl.domElement;
    let drag: { id: number; x: number; place: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.button !== 0 || !e.isPrimary) return;
      drag = { id: e.pointerId, x: e.clientX, place: live.current.place };
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) < 4) return;
      // ile jednostek sceny mieści się w jednym pikselu na głębokości taśmy
      const perPx = (2 * camera.position.distanceTo(TAPE_PLANE) * Math.tan((camera.fov * Math.PI) / 360)) / Math.max(1, live.current.height);
      const s = live.current.whole ? S_OVER : 1;
      const dPlace = ((dx * perPx) / (L * s)) * 100;
      const next = Math.min(100, Math.max(0, drag.place + (live.current.whole ? dPlace : -dPlace)));
      scene.setValue("miejsce", Math.round(next * 10) / 10);
    };
    const up = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.id) drag = null;
    };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, camera]);

  useFrame((_, dt) => {
    const v = view.current;
    const still = scene.motion === 0;
    v.m = still ? place : damp(v.m, place, dt, 5.5);
    v.z = still ? (whole ? 0 : 1) : damp(v.z, whole ? 0 : 1, dt, 4.5);
    v.lens = still ? (lens ? 1 : 0) : damp(v.lens, lens ? 1 : 0, dt, 8);
    const lg = logOfPlace(v.m);
    v.band = bandIndex(lg);
    v.nm = 10 ** lg * 1e9;
    // bez lupy pod taśmą jest pusto – całość zjeżdża wtedy trochę niżej, na środek kadru
    if (root.current) root.current.position.y = -0.62 * (1 - v.lens);
    const s = S_OVER + (1 - S_OVER) * v.z;
    const u = uOfLog(lg);
    const pivot = L / 2 + (u - L / 2) * v.z; // punkt taśmy, który stoi na środku kadru
    if (slide.current) {
      slide.current.scale.setScalar(s);
      slide.current.position.x = -s * pivot;
    }
    if (cursor.current) {
      cursor.current.position.x = s * (u - pivot);
      cursor.current.scale.set(1, 0.42 + 0.58 * v.z, 1);
    }
  });

  return (
    <group ref={root}>
      <Part id="tasma" layer={1} anchor={[-3.25, -0.74, 0.1]}>
        <group ref={slide}>
          <Tape />
          {BANDS.map((b, i) => (
            <BandHit key={b.id} band={b} index={i} view={view} />
          ))}
          <Lens view={view} />
          {BANDS.map((b, i) => (
            <Station key={b.id} band={b} index={i} view={view}>
              {ICONS[b.id]!()}
            </Station>
          ))}
        </group>
      </Part>

      {/* wskaźnik – stoi w miejscu, taśma przesuwa się pod nim */}
      <group ref={cursor}>
        <mesh position={[0, 0, 0.05]} raycast={noRaycast}>
          <boxGeometry args={[0.03, TH + 0.34, 0.012]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
        <mesh position={[0, TH / 2 + 0.23, 0.05]} rotation-z={Math.PI} raycast={noRaycast}>
          <coneGeometry args={[0.09, 0.16, 3]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
        <mesh position={[0, -TH / 2 - 0.23, 0.05]} raycast={noRaycast}>
          <coneGeometry args={[0.09, 0.16, 3]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>

      <LiveWave view={view} />
      <Eye view={view} />
      <Card view={view} />
    </group>
  );
}

export default function WidmoScene() {
  return (
    <SceneCanvas
      camera={[0, 1.3, 10.4]}
      target={[0, 1.3, 0]}
      fov={40}
      minDistance={4}
      maxDistance={16}
      autoRotate={false}
      focusDistance={10.4}
      lockRotation
      gestureHint={{ mouse: "przeciągnij w bok – przesuń taśmę · kliknij nazwę fali albo ikonę", touch: "przesuń palcem w bok · stuknij nazwę fali" }}
    >
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}
