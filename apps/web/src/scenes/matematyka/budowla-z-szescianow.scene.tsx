/**
 * Budowla z sześcianów i jej plan z góry.
 *
 * Kostki stoją słupkami na polach planu. Plan (kartka z liczbami) leży przed budowlą – liczba w polu to wysokość
 * słupka. Kliknięcie pola dokłada kostkę (po czwartej pole wraca do zera). Scena na bieżąco sprawdza, których kostek
 * NIE widać z miejsca, w którym stoi kamera (promienie od ścianek kostek do kamery) – rentgen pokazuje je na zielono.
 * Liczenie słupkami (suma liczb z planu) albo warstwami (parter, 1. piętro…), dopełnianie do pełnego pudełka.
 *
 * Elementy (id → YAML `parts`): budowla, plan, ukryte, dopelnienie.
 * Wartości z `controls` / `state` / `params`:
 *   plan     – wysokości słupków, rzędy od tylnego do przedniego oddzielone „/”, np. "321/211" (domyślnie)
 *   rentgen  – kostki półprzezroczyste, ukryte kostki na zielono
 *   licz     – "brak" | "slupki" | "warstwy": sposób liczenia pokazany kolorem i rachunkiem
 *   rozsun   – rozsuń piętra w pionie (widać każdą warstwę osobno)
 *   dopelnij – dorysuj brakujące kostki do pełnego prostopadłościanu (szer. × głęb. × najwyższy słupek)
 *   licznik  – "brak" | "widac" (ile kostek widać z tego miejsca) | "razem" (ile jest wszystkich); domyślnie razem
 *   kartka   – czy pokazywać plan z góry (domyślnie true)
 *   maks     – najwyższy słupek, jaki da się wyklikać na planie (domyślnie 4; 1 = budowle jednowarstwowe)
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { CanvasTexture, Color, Object3D, SRGBColorSpace, Vector3, type Group, type InstancedMesh, type MeshStandardMaterial } from "three";
import { Part, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, gridTexture, noRaycast } from "./wspolne";

const U = 0.62; // bok kostki
const P = 0.56; // bok pola planu
const MAX_H = 4;
const GAP = 0.34; // odstęp między rozsuniętymi piętrami
const MAX_N = 4 * 4 * MAX_H;
const WOOD = "#eccf96";
const WOOD_ALT = "#dfbb78";
const LEVELS = ["#f6e3b4", "#e6bd6c", "#cf9440", "#a86f2c"]; // parter → 3. piętro: coraz ciemniejsze drewno
const HIDDEN = KOLOR.lime;
const GHOST = KOLOR.cyan;

const PILL: CSSProperties = {
  pointerEvents: "none",
  userSelect: "none",
  whiteSpace: "nowrap",
  font: `600 12.5px "Inter", system-ui, sans-serif`,
  color: KOLOR.text,
  background: "rgba(9, 8, 26, 0.76)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: 12,
  padding: "4px 11px",
  textAlign: "center",
  lineHeight: 1.45,
};

const bool = (v: unknown) => v === true || v === "true" || v === 1;

function parsePlan(s: string): number[][] {
  const rows = s
    .split("/")
    .map((r) =>
      r
        .trim()
        .split("")
        .map((ch) => Math.min(MAX_H, Math.max(0, Number(ch) || 0)))
        .slice(0, 4),
    )
    .filter((r) => r.length > 0)
    .slice(0, 4);
  if (!rows.length) return [[1]];
  const C = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => [...r, ...Array.from({ length: C - r.length }, () => 0)]);
}

const digitCache = new Map<number, CanvasTexture>();
function digitTexture(n: number): CanvasTexture {
  const hit = digitCache.get(n);
  if (hit) return hit;
  const S = 128;
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.fillStyle = n === 0 ? "rgba(255,255,255,0.05)" : "rgba(236, 207, 150, 0.22)";
  g.fillRect(0, 0, S, S);
  g.strokeStyle = "rgba(255,255,255,0.55)";
  g.lineWidth = 5;
  g.strokeRect(2.5, 2.5, S - 5, S - 5);
  g.fillStyle = n === 0 ? "rgba(244,242,255,0.45)" : "#f4f2ff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `700 78px "Unbounded", "Inter", system-ui, sans-serif`;
  g.fillText(String(n), S / 2, S / 2 + 5);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  digitCache.set(n, t);
  return t;
}

interface Cube {
  i: number; // kolumna (od lewej)
  j: number; // rząd (0 = tylny)
  k: number; // piętro (0 = parter)
}

/**
 * Których kostek nie widać z punktu `cam` (współrzędne w jednostkach kratki: x = kolumna, y = piętro, z = rząd)?
 * Kostka jest widoczna, jeśli choć z jednego z pięciu punktów którejś jej odsłoniętej ścianki da się poprowadzić
 * do kamery odcinek, którego nie przecina żadna inna kostka.
 */
function hiddenCubes(h: number[][], cubes: Cube[], cam: Vector3): Set<number> {
  const R = h.length;
  const C = h[0]!.length;
  const has = (i: number, j: number, k: number) => i >= 0 && i < C && j >= 0 && j < R && k >= 0 && k < h[j]![i]!;
  const blocked = (px: number, py: number, pz: number) => {
    const dx = cam.x - px;
    const dy = cam.y - py;
    const dz = cam.z - pz;
    for (const q of cubes) {
      // odcinek p → kamera a kostka q (metoda „płyt”)
      let t0 = 1e-4;
      let t1 = 1;
      const lo = [q.i, q.k, q.j];
      const o = [px, py, pz];
      const d = [dx, dy, dz];
      let hit = true;
      for (let a = 0; a < 3; a++) {
        if (Math.abs(d[a]!) < 1e-9) {
          if (o[a]! <= lo[a]! + 1e-6 || o[a]! >= lo[a]! + 1 - 1e-6) {
            hit = false;
            break;
          }
        } else {
          let ta = (lo[a]! + 1e-6 - o[a]!) / d[a]!;
          let tb = (lo[a]! + 1 - 1e-6 - o[a]!) / d[a]!;
          if (ta > tb) [ta, tb] = [tb, ta];
          t0 = Math.max(t0, ta);
          t1 = Math.min(t1, tb);
          if (t0 >= t1) {
            hit = false;
            break;
          }
        }
      }
      if (hit) return true;
    }
    return false;
  };
  const DIRS = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ] as const; // spód kostki zawsze zasłania stół albo kostka niżej
  const SAMPLES = [
    [0, 0],
    [0.36, 0.36],
    [-0.36, 0.36],
    [0.36, -0.36],
    [-0.36, -0.36],
  ] as const;
  const out = new Set<number>();
  cubes.forEach((cb, idx) => {
    let seen = false;
    for (const [dx, dy, dz] of DIRS) {
      if (seen) break;
      if (has(cb.i + dx, cb.j + dz, cb.k + dy)) continue; // ścianka przykryta sąsiadem
      const fx = cb.i + 0.5 + dx * 0.501;
      const fy = cb.k + 0.5 + dy * 0.501;
      const fz = cb.j + 0.5 + dz * 0.501;
      if (dx * (cam.x - fx) + dy * (cam.y - fy) + dz * (cam.z - fz) <= 0) continue; // ścianka odwrócona tyłem
      for (const [u, v] of SAMPLES) {
        const px = fx + (dx === 0 ? u : 0);
        const py = fy + (dy === 0 ? (dx === 0 ? v : u) : 0);
        const pz = fz + (dz === 0 ? v : 0);
        if (!blocked(px, py, pz)) {
          seen = true;
          break;
        }
      }
    }
    if (!seen) out.add(idx);
  });
  return out;
}

const ROW_NAMES: Record<number, string[]> = { 1: ["rząd"], 2: ["tył", "przód"], 3: ["tył", "środek", "przód"], 4: ["rząd 1", "rząd 2", "rząd 3", "rząd 4"] };
const LEVEL_NAMES = ["parter", "1. piętro", "2. piętro", "3. piętro"];

function Model() {
  const scene = useScene();
  const planRaw = String(useSceneValue<unknown>("plan", "321/211"));
  const rentgen = bool(useSceneValue<unknown>("rentgen", false));
  const licz = String(useSceneValue<unknown>("licz", "brak"));
  const rozsun = bool(useSceneValue<unknown>("rozsun", false));
  const dopelnij = bool(useSceneValue<unknown>("dopelnij", false));
  const licznik = String(useSceneValue<unknown>("licznik", "razem"));
  const kartka = bool(useSceneValue<unknown>("kartka", true));
  const maks = Math.min(MAX_H, Math.max(1, Math.round(Number(useSceneValue<unknown>("maks", MAX_H)) || MAX_H)));

  // wysokości słupków: z planu w YAML-u, potem zmieniane kliknięciami – do zmiany planu albo kroku
  const [h, setH] = useState(() => parsePlan(planRaw));
  useEffect(() => setH(parsePlan(planRaw)), [planRaw, scene.step]);

  const R = h.length;
  const C = h[0]!.length;
  const cubes = useMemo(() => {
    const out: Cube[] = [];
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) for (let k = 0; k < h[j]![i]!; k++) out.push({ i, j, k });
    return out;
  }, [h, R, C]);
  const total = cubes.length;
  const maxH = Math.max(1, ...h.flat());
  const ghosts = useMemo(() => {
    const out: Cube[] = [];
    for (let j = 0; j < R; j++) for (let i = 0; i < C; i++) for (let k = h[j]![i]!; k < maxH; k++) out.push({ i, j, k });
    return out;
  }, [h, R, C, maxH]);

  // układ: budowla z tyłu, kartka z planem z przodu
  const planDepth = kartka ? R * P + 0.5 : 0;
  const z0 = -(R * U + planDepth) / 2; // tylna krawędź budowli
  const x0 = -(C * U) / 2;
  const planZ0 = z0 + R * U + 0.5;
  const planX0 = -(C * P) / 2;

  const root = useRef<Group>(null);
  const main = useRef<InstancedMesh>(null);
  const hid = useRef<InstancedMesh>(null);
  const ghost = useRef<InstancedMesh>(null);
  const mainMat = useRef<MeshStandardMaterial>(null);
  const ghostMat = useRef<MeshStandardMaterial>(null);
  const seenText = useRef<HTMLSpanElement>(null);
  const tex = useMemo(() => gridTexture(), []);
  const tools = useMemo(() => ({ o: new Object3D(), c: new Color(), cam: new Vector3(), last: new Vector3(1e9, 0, 0) }), []);
  const st = useRef({ gap: rozsun ? GAP : 0, fade: rentgen ? 1 : 0, ghost: dopelnij ? 1 : 0, hidden: new Set<number>(), dirty: true, since: 1 });

  // każda zmiana danych albo trybu → przelicz instancje
  useEffect(() => {
    st.current.dirty = true;
    st.current.since = 1; // i widoczność
  }, [cubes, ghosts, licz, rentgen, kartka]);

  useFrame(({ camera }, dt0) => {
    const dt = Math.min(dt0, 0.05);
    const s = st.current;
    const instant = !scene.motion;
    const go = (cur: number, target: number, lambda: number) => (instant || Math.abs(cur - target) < 1e-3 ? target : damp(cur, target, dt, lambda));
    const gap = go(s.gap, rozsun ? GAP : 0, 6);
    const fade = go(s.fade, rentgen ? 1 : 0, 7);
    const gh = go(s.ghost, dopelnij ? 1 : 0, 6);
    if (gap !== s.gap || fade !== s.fade || gh !== s.ghost) s.dirty = true;
    s.gap = gap;
    s.fade = fade;
    s.ghost = gh;

    // rozsunięta albo bardzo wysoka budowla jest wyższa od kadru – całość odrobinę maleje
    const k = Math.min(1, 1.95 / (maxH * U + (maxH - 1) * gap));
    root.current?.scale.setScalar(k);

    // widoczność z miejsca kamery: najwyżej kilka razy na sekundę i tylko po ruchu kamery albo zmianie budowli
    s.since += dt;
    if (s.since > 0.2 && (s.since >= 1 || tools.last.distanceToSquared(camera.position) > 0.01)) {
      s.since = 0;
      tools.last.copy(camera.position);
      tools.cam.set((camera.position.x / k - x0) / U, camera.position.y / k / U, (camera.position.z / k - z0) / U);
      const hidden = hiddenCubes(h, cubes, tools.cam);
      let same = hidden.size === s.hidden.size;
      if (same) for (const v of hidden) if (!s.hidden.has(v)) same = false;
      if (!same) {
        s.hidden = hidden;
        s.dirty = true;
      }
      const el = seenText.current;
      if (el) {
        const txt = String(total - hidden.size);
        if (el.textContent !== txt) el.textContent = txt;
      }
    }

    if (mainMat.current) {
      mainMat.current.opacity = 1 - 0.76 * fade;
      mainMat.current.depthWrite = fade < 0.05;
    }
    if (ghostMat.current) ghostMat.current.opacity = 0.2 * gh;
    if (!s.dirty) return;
    s.dirty = false;

    const { o, c } = tools;
    const place = (cb: Cube) => {
      o.position.set(x0 + (cb.i + 0.5) * U, (cb.k + 0.5) * U + cb.k * gap, z0 + (cb.j + 0.5) * U);
      o.scale.setScalar(1);
      o.updateMatrix();
    };
    const M = main.current;
    const Hm = hid.current;
    if (M && Hm) {
      let nm = 0;
      let nh = 0;
      cubes.forEach((cb, idx) => {
        place(cb);
        if (rentgen && s.hidden.has(idx)) {
          Hm.setMatrixAt(nh, o.matrix);
          nh++;
          return;
        }
        M.setMatrixAt(nm, o.matrix);
        c.set(licz === "warstwy" ? LEVELS[cb.k]! : licz === "slupki" && (cb.i + cb.j) % 2 === 1 ? WOOD_ALT : WOOD);
        M.setColorAt(nm, c);
        nm++;
      });
      M.count = nm;
      Hm.count = nh;
      M.instanceMatrix.needsUpdate = true;
      Hm.instanceMatrix.needsUpdate = true;
      if (M.instanceColor) M.instanceColor.needsUpdate = true;
    }
    const G = ghost.current;
    if (G) {
      ghosts.forEach((cb, n) => {
        place(cb);
        G.setMatrixAt(n, o.matrix);
      });
      G.count = gh > 0.01 ? ghosts.length : 0;
      G.instanceMatrix.needsUpdate = true;
    }
  });

  const clickCell = (j: number, i: number) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation(); // dokładanie kostek nie przełącza widżetu w tryb „Odkrywaj”
    if (e.delta > 6) return;
    setH((old) => old.map((row, jj) => row.map((v, ii) => (jj === j && ii === i ? (v + 1) % (maks + 1) : v))));
  };

  // rachunek pod budowlą
  const names = ROW_NAMES[R] ?? [];
  const lines: string[] = [];
  if (licz === "slupki") {
    const sums = h.map((row) => row.reduce((a, b) => a + b, 0));
    h.forEach((row, j) => lines.push(`${names[j] ?? ""}: ${row.join(" + ")} = ${sums[j]}`));
    lines.push(R > 1 ? `razem: ${sums.join(" + ")} = ${total}` : `razem: ${total}`);
  } else if (licz === "warstwy") {
    const per = Array.from({ length: maxH }, (_, k) => cubes.filter((cb) => cb.k === k).length);
    per.forEach((n, k) => lines.push(`${LEVEL_NAMES[k]}: ${n}`));
    lines.push(`razem: ${per.join(" + ")} = ${total}`);
  }
  if (dopelnij) {
    const full = C * R * maxH;
    lines.push(`pełne pudełko: ${C} · ${R} · ${maxH} = ${full}`);
    lines.push(`brakuje: ${full} − ${total} = ${full - total}`);
  }

  const top = maxH * U + (rozsun ? (maxH - 1) * GAP : 0);

  return (
    <group ref={root}>
      <Part id="budowla" anchor={[0, top + 0.1, z0 + (R * U) / 2]}>
        <instancedMesh ref={main} args={[undefined, undefined, MAX_N]} frustumCulled={false}>
          <boxGeometry args={[U * 0.985, U * 0.985, U * 0.985]} />
          <meshStandardMaterial ref={mainMat} map={tex} color="#ffffff" roughness={0.62} transparent />
        </instancedMesh>
      </Part>
      <Part id="ukryte" anchor={[x0 + U / 2, U / 2, z0 + U / 2]}>
        <instancedMesh ref={hid} args={[undefined, undefined, MAX_N]} frustumCulled={false} raycast={noRaycast}>
          <boxGeometry args={[U * 0.97, U * 0.97, U * 0.97]} />
          <meshStandardMaterial map={tex} color={HIDDEN} emissive={HIDDEN} emissiveIntensity={0.25} roughness={0.5} />
        </instancedMesh>
      </Part>
      <Part id="dopelnienie" anchor={[x0 + C * U - U / 2, maxH * U, z0 + R * U - U / 2]}>
        <instancedMesh ref={ghost} args={[undefined, undefined, MAX_N]} frustumCulled={false} raycast={noRaycast}>
          <boxGeometry args={[U * 0.94, U * 0.94, U * 0.94]} />
          <meshStandardMaterial ref={ghostMat} map={tex} color={GHOST} roughness={0.5} transparent opacity={0} depthWrite={false} />
        </instancedMesh>
      </Part>

      {/* plan z góry: kartka przed budowlą */}
      {kartka && (
        <Part id="plan" anchor={[0, 0.1, planZ0 + (R * P) / 2]}>
          {h.map((row, j) =>
            row.map((v, i) => (
              <mesh key={`${j}-${i}`} rotation-x={-Math.PI / 2} position={[planX0 + (i + 0.5) * P, 0.012, planZ0 + (j + 0.5) * P]} onClick={clickCell(j, i)}>
                <planeGeometry args={[P * 0.96, P * 0.96]} />
                <meshBasicMaterial map={digitTexture(v)} transparent toneMapped={false} />
              </mesh>
            )),
          )}
          {R > 1 && (
            <>
              <Label position={[planX0 - 0.36, 0.02, planZ0 + P / 2]} size={11} color={KOLOR.muted}>
                tył
              </Label>
              <Label position={[planX0 - 0.44, 0.02, planZ0 + (R - 0.5) * P]} size={11} color={KOLOR.muted}>
                przód
              </Label>
            </>
          )}
        </Part>
      )}

      {/* liczniki i rachunek */}
      {/* ramka rośnie w górę od punktu zaczepienia – długi rachunek nie zasłania budowli */}
      <Html position={[0, top + 0.3, z0 + (R * U) / 2]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <div style={{ ...PILL, transform: "translate(-50%, -100%)", display: licznik === "brak" && lines.length === 0 ? "none" : "block" }}>
          {licznik === "widac" && (
            <div>
              z tego miejsca widać: <span ref={seenText}>{total}</span>
            </div>
          )}
          {licznik === "razem" && lines.length === 0 && <div>kostek: {total}</div>}
          {lines.map((l, n) => (
            <div key={n} style={n === lines.length - 1 ? { color: KOLOR.lime } : undefined}>
              {l}
            </div>
          ))}
        </div>
      </Html>

      <mesh rotation-x={-Math.PI / 2} position={[0, -0.006, 0]} raycast={noRaycast}>
        <circleGeometry args={[4.4, 64]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function BudowlaZSzescianowScene() {
  return (
    <SceneCanvas camera={[3.0, 3.8, 5.4]} target={[0, 1.0, 0.25]} fov={40} minDistance={2.5} maxDistance={16} autoRotate={0} focusDistance={5} maxPolarAngle={1.5}>
      <Model />
    </SceneCanvas>
  );
}
