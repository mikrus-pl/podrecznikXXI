/**
 * Po czym poznajemy ładunek? Obok dużego ładunku leżą trzy cząstki: proton, elektron i neutron.
 * Ładunku nie da się „wyjąć” z cząstki i obejrzeć osobno – poznajemy go wyłącznie po tym, jak cząstka reaguje
 * na inne ładunki: proton jest pchany w jedną stronę, elektron tak samo mocno w przeciwną, neutron – wcale.
 * Elementy (id → YAML `parts`): zrodlo, proton, elektron, neutron, sila, atom.
 * Wartości z `controls`/`state`:
 *   zrodlo – znak dużego ładunku: "plus" | "minus" (domyślnie plus)
 *   atom   – elektron otacza proton chmurą: najprostszy atom, atom wodoru (domyślnie false)
 *   nazwy  – "znaki" (+, −) | "litery" (A, B): nazwy dwóch odmian ładunku są umowne (domyślnie znaki)
 *   pokaz  – ile cząstek leży na stole: 1 = proton, 2 = + elektron, 3 = + neutron (klucz z kroku przewodnika; domyślnie 3)
 *
 * Fizyka: siła Coulomba F = q·Q/r², te same jednostki umowne co w scenie pole-ladunku (odległość w kratkach stołu,
 * siła 1 w odległości 1 kratki). Proton i elektron mają ładunki tej samej wielkości i przeciwnych znaków, neutron – zero.
 * W atomie chmura elektronu otacza jądro symetrycznie (jej środek pokrywa się z protonem), więc z zewnątrz obie siły
 * znoszą się dokładnie. Elektron rysujemy mniejszy, bo jest prawie 2000 razy lżejszy – ładunek ma jednak tak samo duży.
 */
import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { Vector3, type Group, type Mesh } from "three";
import { Part, PartIdContext, PartMaterial, SceneCanvas, damp, partLook, smooth, useScene, useSceneValue } from "../kit";
import { ArrowField, EM, Glyph, useDrag, type ArrowWriter } from "./em";
import { Driver, TableFloor, Tag } from "./em-statyczne";
import { Settled, bool, fmt, num } from "./lab";

const SRC_R = 0.46;
const P_R = 0.26; // proton i neutron
const E_R = 0.17; // elektron
const CLOUD_R = 0.5;
const NEAR = 1; // najbliżej, jak cząstka podchodzi do środka dużego ładunku
const R_MAX = 3.3;
const FLOOR_Y = -SRC_R - 0.02;
const NEUTRAL = "#a9a7c4";

type Kind = "proton" | "elektron" | "neutron";
const KINDS: Kind[] = ["proton", "elektron", "neutron"];
const CHARGE: Record<Kind, number> = { proton: 1, elektron: -1, neutron: 0 };
/** Start: wszystkie trzy w tej samej odległości 1,7 od dużego ładunku. */
const START: Record<Kind, [number, number]> = { proton: [-1.6, -0.58], elektron: [1.6, -0.58], neutron: [0, 1.7] };
const RADIUS: Record<Kind, number> = { proton: P_R, elektron: E_R, neutron: P_R };

/** Możliwe miejsca etykiety: pod, nad, z prawej, z lewej (kierunki na ekranie i przesunięcia CSS). */
const TAG_DIRS = [0, -1, 0, 1, 1, 0, -1, 0];
const TAG_CSS = ["translate(0px, 34px)", "translate(0px, -34px)", "translate(66px, 0px)", "translate(-66px, 0px)"];

/** Długość strzałki siły (∝ pierwiastek z siły + stały kawałek – słaba siła też jest widoczna). */
function forceLength(m: number) {
  return Math.min(1.4, 0.16 + 0.68 * Math.sqrt(m));
}

/** Kula z napisem; `keepLit` = nie przygasa, gdy wybrano coś innego (duży ładunek – bez niego nic nie znaczy). */
function Ball({ id, color, radius, glyph, glow = 0.3, keepLit = false }: { id: string; color: string; radius: number; glyph: string; glow?: number; keepLit?: boolean }) {
  const scene = useScene();
  const dimmed = keepLit && partLook(scene, id).dimmed;
  return (
    <PartIdContext.Provider value={dimmed ? null : id}>
      <mesh>
        <sphereGeometry args={[radius, 40, 28]} />
        <PartMaterial color={color} baseGlow={glow} roughness={0.35} />
      </mesh>
      <Glyph text={glyph} size={radius * 1.7} onTop />
    </PartIdContext.Provider>
  );
}

interface TagRefs {
  box: HTMLDivElement | null;
  name: HTMLDivElement | null;
  value: HTMLDivElement | null;
  side: number;
}

function Model() {
  const scene = useScene();
  const srcSign = useSceneValue<unknown>("zrodlo", "plus") === "minus" ? -1 : 1;
  const atomOn = bool(useSceneValue<unknown>("atom", false));
  const letters = useSceneValue<unknown>("nazwy", "znaki") === "litery";
  const pokaz = Math.round(num(useSceneValue<unknown>("pokaz", 3), 3));

  // kliknięcie elementu na liście „Odkrywaj” pokazuje go
  const { active, setValue } = scene;
  useEffect(() => {
    if (active === "atom" && !atomOn) setValue("atom", true);
    if (active === "elektron" && atomOn) setValue("atom", false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const want = (k: Kind) => {
    const n = k === "proton" ? 1 : k === "elektron" ? 2 : 3;
    // przy aktywnym elemencie w trybie odkrywania pokaż go niezależnie od kroku
    return pokaz >= n || active === k ? 1 : 0;
  };
  const showAtom = atomOn && want("proton") > 0 && want("elektron") > 0;

  const sim = useRef({ q: srcSign as number, vis: KINDS.map((k): number => want(k)), atom: showAtom ? 1 : 0 });
  const pos = useRef<Record<Kind, Vector3>>({
    proton: new Vector3(START.proton[0], 0, START.proton[1]),
    elektron: new Vector3(START.elektron[0], 0, START.elektron[1]),
    neutron: new Vector3(START.neutron[0], 0, START.neutron[1]),
  });
  /** gdzie rysujemy elektron: między jego miejscem na stole a protonem (w atomie) */
  const eDrawn = useRef(new Vector3());

  const groups = useRef<Record<Kind, Group | null>>({ proton: null, elektron: null, neutron: null });
  const cloud = useRef<Group>(null);
  const forceTip = useRef<Group>(null);
  const tags = useRef<Record<Kind, TagRefs>>({
    proton: { box: null, name: null, value: null, side: 0 },
    elektron: { box: null, name: null, value: null, side: 0 },
    neutron: { box: null, name: null, value: null, side: 0 },
  });
  const camera = useThree((st) => st.camera);
  const aspect = useThree((st) => st.size.width / Math.max(1, st.size.height));
  const tools = useMemo(() => ({ f: new Vector3(), a: new Vector3(), b: new Vector3() }), []);

  const constrain = (p: Vector3) => {
    p.y = 0;
    const r = Math.hypot(p.x, p.z);
    if (r > R_MAX) p.multiplyScalar(R_MAX / r);
    else if (r < NEAR) {
      if (r < 1e-4) p.set(0, 0, NEAR);
      else p.multiplyScalar(NEAR / r);
    }
  };

  const dragProton = useDrag({ normal: [0, 1, 0], onDrag: (p) => pos.current.proton.copy(p) });
  const dragElektron = useDrag({ normal: [0, 1, 0], onDrag: (p) => pos.current.elektron.copy(p) });
  const dragNeutron = useDrag({ normal: [0, 1, 0], onDrag: (p) => pos.current.neutron.copy(p) });
  const drags = { proton: dragProton, elektron: dragElektron, neutron: dragNeutron };

  /** Siła na cząstkę o ładunku q w punkcie p (duży ładunek stoi w środku stołu). */
  const forceAt = (q: number, p: Vector3, out: Vector3) => {
    const r2 = p.x * p.x + p.z * p.z + 1e-6;
    const k = (q * sim.current.q) / (r2 * Math.sqrt(r2));
    return out.set(p.x * k, 0, p.z * k);
  };

  /** Etykieta staje po stronie przeciwnej do strzałki (na ekranie) i nie wychodzi z kadru. */
  const placeTag = (t: TagRefs, p: Vector3, dir: Vector3 | null, across = false) => {
    if (!t.box) return;
    const { a, b } = tools;
    a.copy(p).project(camera);
    let ax = 0;
    let ay = 0;
    if (dir) {
      b.copy(dir).add(p).project(camera);
      ax = (b.x - a.x) * aspect;
      ay = b.y - a.y;
      const l = Math.hypot(ax, ay) || 1;
      ax /= l;
      ay /= l;
    }
    let best = t.side;
    let bestScore = Infinity;
    for (let c = 0; c < 4; c++) {
      const cx = TAG_DIRS[c * 2]!;
      const cy = TAG_DIRS[c * 2 + 1]!;
      const dot = cx * ax + cy * ay;
      let score = across ? Math.abs(dot) * 2 : dot; // w atomie strzałki idą w obie strony – etykieta w poprzek
      if (c === 0) score -= 0.15; // najchętniej pod cząstką
      if ((cx > 0 && a.x > 0.45) || (cx < 0 && a.x < -0.45) || (cy > 0 && a.y > 0.6) || (cy < 0 && a.y < -0.6)) score += 2;
      if (c === t.side) score -= 0.3; // bez przeskakiwania przy drobnych ruchach
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    t.side = best;
    const tr = TAG_CSS[best]!;
    if (t.box.style.transform !== tr) t.box.style.transform = tr;
  };

  const setText = (el: HTMLDivElement | null, s: string) => {
    if (el && el.textContent !== s) el.textContent = s;
  };

  const step = (dt: number) => {
    const s = sim.current;
    const instant = scene.motion === 0;
    const go = (cur: number, target: number, lambda = 6) => (instant || Math.abs(cur - target) < 1e-4 ? target : damp(cur, target, dt, lambda));
    s.q = go(s.q, srcSign, 5);
    KINDS.forEach((k, i) => (s.vis[i] = go(s.vis[i]!, want(k), 7)));
    s.atom = go(s.atom, showAtom ? 1 : 0, 3.5);
    const at = smooth(s.atom);

    for (const k of KINDS) constrain(pos.current[k]);
    const pP = pos.current.proton;
    const e = eDrawn.current.copy(pos.current.elektron).lerp(pP, at);

    for (const [i, k] of KINDS.entries()) {
      const g = groups.current[k];
      if (!g) continue;
      const v = s.vis[i]! * (k === "elektron" ? 1 - at : 1);
      g.visible = v > 0.01;
      g.position.copy(k === "elektron" ? e : pos.current[k]);
      g.scale.setScalar(Math.max(0.001, v));
    }
    if (cloud.current) {
      const c = at * Math.min(s.vis[0]!, s.vis[1]!);
      cloud.current.visible = c > 0.01;
      cloud.current.position.copy(pP);
      cloud.current.scale.setScalar(Math.max(0.001, c));
    }

    // etykiety: nazwa i siła; w atomie – rachunek ładunków
    const T = tags.current;
    const { f } = tools;
    // znacznik „siła” idzie za grotem strzałki protonu
    if (forceTip.current) {
      forceAt(1, pP, f);
      const m = f.length();
      if (m > 1e-6) {
        const d = P_R * 0.9 * (1 - at) + CLOUD_R * 0.55 * at + forceLength(m) + 0.16;
        forceTip.current.position.set(pP.x + (f.x / m) * d, 0.08, pP.z + (f.z / m) * d);
      }
    }
    for (const [i, k] of KINDS.entries()) {
      const t = T[k];
      if (!t.box) continue;
      const inAtom = k === "elektron" && at > 0.5;
      const show = s.vis[i]! > 0.5 && !inAtom;
      t.box.style.opacity = show ? "1" : "0";
      if (!show) continue;
      const p = k === "elektron" ? e : pos.current[k];
      if (k === "proton" && at > 0.5) {
        setText(t.name, letters ? "A + B = ?" : "+1 + (−1) = 0");
        setText(t.value, "siła razem 0");
        forceAt(1, p, f);
        placeTag(t, p, f.lengthSq() > 1e-9 ? f.normalize().multiplyScalar(0.6) : null, true);
        continue;
      }
      setText(t.name, k);
      forceAt(CHARGE[k], p, f);
      const m = f.length();
      setText(t.value, CHARGE[k] === 0 ? "siła 0" : `siła ${fmt(m, 2)}`);
      placeTag(t, p, m > 1e-6 ? f.multiplyScalar(0.6 / m) : null);
    }
  };

  const dimSila = partLook(scene, "sila").dimmed ? 0.45 : 1;

  const updateForces = (w: ArrowWriter) => {
    const s = sim.current;
    const at = smooth(s.atom);
    const { f } = tools;
    // 0 – proton, 1 – elektron (w atomie oba wychodzą ze środka atomu, lekko rozsunięte w poprzek), 2 – neutron (zawsze 0)
    for (let i = 0; i < 2; i++) {
      const k = KINDS[i]!;
      const v = s.vis[i]!;
      const p = i === 0 ? pos.current.proton : eDrawn.current;
      forceAt(CHARGE[k], p, f);
      const m = f.length();
      if (v < 0.05 || m < 1e-4) {
        w.hide(i);
        continue;
      }
      const ux = f.x / m;
      const uz = f.z / m;
      // przesunięcie w poprzek strzałki: w atomie dwie strzałki obok siebie, żeby było widać obie
      const side = (i === 0 ? 1 : -1) * 0.07 * at * (m > 0 ? 1 : 0);
      const start = RADIUS[k] * 0.9 * (1 - at) + CLOUD_R * 0.55 * at;
      const x = p.x + ux * start - uz * side;
      const z = p.z + uz * start + ux * side;
      w.set(i, x, 0, z, f.x, 0, f.z, forceLength(m) * v, dimSila * (0.55 + 0.45 * v));
    }
    w.hide(2);
  };

  const srcGlyph = srcSign > 0 ? (letters ? "A" : "+") : letters ? "B" : "−";
  const tagFor = (k: Kind) => (
    <Tag
      ref={(el: HTMLDivElement | null) => {
        tags.current[k].box = el;
      }}
      color={k === "proton" ? EM.plus : k === "elektron" ? EM.minus : NEUTRAL}
    >
      <div
        ref={(el) => {
          tags.current[k].name = el;
        }}
        style={{ opacity: 0.8 }}
      />
      <div
        ref={(el) => {
          tags.current[k].value = el;
        }}
        style={{ fontWeight: 700, fontSize: 12.5 }}
      />
    </Tag>
  );

  return (
    <>
      <Driver step={step} />

      <Part id="zrodlo" anchor={[0, SRC_R + 0.14, 0]}>
        <Ball id="zrodlo" color={srcSign > 0 ? EM.plus : EM.minus} radius={SRC_R} glyph={srcGlyph} keepLit />
      </Part>

      {KINDS.map((k) => (
        <group
          key={k}
          ref={(g) => {
            groups.current[k] = g;
          }}
        >
          <Part id={k} anchor={[0, RADIUS[k] + 0.12, 0]}>
            <Ball
              id={k}
              color={k === "proton" ? EM.plus : k === "elektron" ? EM.minus : NEUTRAL}
              radius={RADIUS[k]}
              glyph={k === "proton" ? (letters ? "A" : "+") : k === "elektron" ? (letters ? "B" : "−") : "0"}
              glow={k === "neutron" ? 0.12 : 0.3}
            />
            {/* większy, niewidoczny uchwyt – łatwiej złapać palcem */}
            <mesh {...drags[k]}>
              <sphereGeometry args={[0.36, 20, 14]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          </Part>
          {tagFor(k)}
        </group>
      ))}

      {/* atom wodoru: proton w środku, chmura elektronu dookoła (proton zostaje uchwytem do przeciągania) */}
      <group ref={cloud}>
        <Part id="atom" anchor={[0, CLOUD_R + 0.1, 0]}>
          <mesh>
            <sphereGeometry args={[CLOUD_R, 40, 28]} />
            <PartMaterial color={EM.minus} baseGlow={0.25} opacity={0.26} roughness={0.6} depthWrite={false} />
          </mesh>
        </Part>
      </group>

      <ArrowField count={3} color={EM.E} width={0.045} head={0.24} update={updateForces} />
      {/* znacznik strzałek siły – tuż za grotem strzałki protonu */}
      <group ref={forceTip} position={[-2.3, 0.08, -0.8]}>
        <Part id="sila" anchor={[0, 0, 0]} />
      </group>
    </>
  );
}

export default function PoCzymPoznacLadunekScene() {
  return (
    <SceneCanvas camera={[0, 4.5, 4.9]} target={[0, 0, 0.3]} fov={40} minDistance={2.6} maxDistance={12} autoRotate={0.1} swing={0.25} focusDistance={4.6} maxPolarAngle={1.25}>
      <Settled>
        <Model />
      </Settled>
      <TableFloor radius={3.7} y={FLOOR_Y} cell={1} />
    </SceneCanvas>
  );
}
