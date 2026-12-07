/**
 * Chiralność, odbicie lustrzane i projekcja Fischera – scena 3D (przestrzeń jest tu treścią: czy odbicie da się nałożyć
 * na oryginał, co jest „przed”, a co „za” kartką). Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcja
 * `izomeria-geometryczna-i-optyczna-projekcja-fischera`.
 *
 * Dwa tryby (`tryb`):
 * 1. "lustro" – cząsteczka z jednym atomem węgla sp³ (model kulkowo-pręcikowy, czworościan 109,5°), pionowe lustro
 *    i odbicie lustrzane po drugiej stronie. `czasteczka`: "mlekowy" (kwas mlekowy: H, OH, CH₃, COOH – cztery różne
 *    podstawniki, C*) albo "propan-2-ol" (H, OH, CH₃, CH₃ – dwie jednakowe grupy). `nakladanie` przesuwa odbicie
 *    na oryginał (odbicie półprzezroczyste), `proba` obraca je wokół osi wiązania C–(górny podstawnik): pozostałe trzy
 *    podstawniki krążą co 120°. Liczba podstawników, które się pokrywają, jest liczona z modelu (to samo miejsce
 *    i ta sama grupa). Kwas mlekowy: najwyżej 2 z 4 – odbicia nie da się nałożyć (enancjomer); propan-2-ol: przy
 *    obrocie o 120° pokrywają się 4 z 4 (cząsteczka achiralna).
 * 2. "fischer" – cząsteczka ustawiona tak, jak zakłada projekcja Fischera: łańcuch pionowo i od patrzącego (szare
 *    przerywane wiązania), podstawniki poziome do patrzącego (limonkowe wiązania). `splaszcz` spłaszcza model do
 *    płaszczyzny kartki – zostaje krzyż projekcji Fischera (najlepiej oglądać z przodu: krok z `camera: [0, 0, 8]`).
 *    `czasteczka`: "mlekowy" (wzór A z przykładu 3 w lekcji: COOH u góry, CH₃ na dole, H z lewej, OH z prawej),
 *    "mezo" (kwas mezo-winowy: obie grupy OH po prawej) albo "winowy" (forma czynna optycznie: OH przy C2 z prawej,
 *    przy C3 z lewej). `plaszczyzna` pokazuje płaszczyznę między C2 i C3: w kwasie mezo-winowym jest płaszczyzną
 *    symetrii (limonkowa), w formie czynnej nie (różowa).
 * Umowność: grupy CH₃, OH, COOH to jedna kulka z podpisem; w trybie "fischer" kąty są ustawione pod projekcję
 * (wiązania poziome na wysokości atomu C*), a nie dokładnie czworościenne.
 *
 * Elementy (`parts`): "centrum" (atom C* albo C2 i C3), "podstawniki", "lustro", "odbicie",
 *   "wiazania-poziome", "wiazania-pionowe", "plaszczyzna-symetrii".
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("lustro" | "fischer"), czasteczka ("mlekowy" | "propan-2-ol" | "mezo" | "winowy"),
 *   nakladanie (false), proba (0, stopnie), splaszcz (false), plaszczyzna (true), etykiety (true).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { DoubleSide, MathUtils, Quaternion, Vector3, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, alignY, useScene, useSceneValue } from "../kit";
import { kolorPierwiastka } from "./svg-wspolne";

type V3 = [number, number, number];
type G = "H" | "OH" | "CH3" | "COOH";

const AKCENT = "#c6ff3d";
const ROZ = "#f06a8e";
const S = 1.25; // długość wiązania (umowna)
const A = 0.8165;
const B = 0.5774;
/** kierunki czworościanu w ułożeniu „jak do projekcji Fischera”: pionowe od patrzącego, poziome do patrzącego */
const GORA: V3 = [0, A * S, -B * S];
const DOL: V3 = [0, -A * S, -B * S];
const PRAWO: V3 = [A * S, 0, B * S];
const LEWO: V3 = [-A * S, 0, B * S];

const WYGLAD: Record<G, { kol: string; r: number; tekst: string }> = {
  H: { kol: kolorPierwiastka("H"), r: 0.2, tekst: "H" },
  OH: { kol: kolorPierwiastka("O"), r: 0.3, tekst: "OH" },
  CH3: { kol: "#8a8ea3", r: 0.32, tekst: "CH₃" },
  COOH: { kol: "#b04a42", r: 0.36, tekst: "COOH" },
};
const KOL_C = "#5a5d70";

interface Jedno {
  nazwa: string;
  chiralny: boolean;
  grupy: [G, V3][];
}
const JEDNO: Record<string, Jedno> = {
  mlekowy: { nazwa: "kwas mlekowy", chiralny: true, grupy: [["COOH", GORA], ["CH3", DOL], ["H", LEWO], ["OH", PRAWO]] },
  "propan-2-ol": { nazwa: "propan-2-ol", chiralny: false, grupy: [["H", GORA], ["CH3", DOL], ["OH", LEWO], ["CH3", PRAWO]] },
};

const v = (p: V3) => new Vector3(p[0], p[1], p[2]);
const odbij = (p: V3): V3 => [-p[0], p[1], p[2]];

function useUstalone() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setOk(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return ok;
}

function Podpis({ p, children, kolor = "#e8e6f5", slaby = false }: { p: V3; children: ReactNode; kolor?: string; slaby?: boolean }) {
  const ok = useUstalone();
  if (!ok) return null;
  return (
    <Html position={p} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: "650 14px/1.2 var(--font-body, Inter, sans-serif)",
          color: kolor,
          opacity: slaby ? 0.7 : 1,
          background: "rgba(8, 8, 26, 0.72)",
          border: `1px solid ${kolor}55`,
          borderRadius: 999,
          padding: "1px 8px 2px",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

function Pret({ a, b, r = 0.06, kolor = "#d8d6e6", przerywany = false, opacity = 1 }: { a: V3; b: V3; r?: number; kolor?: string; przerywany?: boolean; opacity?: number }) {
  const kawalki = useMemo(() => {
    const A3 = v(a);
    const B3 = v(b);
    const d = B3.clone().sub(A3);
    const q = alignY(d);
    if (!przerywany) return [{ mid: A3.clone().add(B3).multiplyScalar(0.5), len: d.length(), q }];
    const n = 5;
    const out: { mid: Vector3; len: number; q: Quaternion }[] = [];
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n;
      const t1 = (i + 0.75) / n;
      const p0 = A3.clone().add(d.clone().multiplyScalar(t0));
      const p1 = A3.clone().add(d.clone().multiplyScalar(t1));
      out.push({ mid: p0.add(p1).multiplyScalar(0.5), len: d.length() * (t1 - t0), q });
    }
    return out;
  }, [a, b, przerywany]);
  return (
    <group>
      {kawalki.map((k, i) => (
        <mesh key={i} position={k.mid} quaternion={k.q}>
          <cylinderGeometry args={[r, r, k.len, 16]} />
          <PartMaterial color={kolor} opacity={opacity} />
        </mesh>
      ))}
    </group>
  );
}

function Kula({ p, g, opacity = 1, skala = 1 }: { p: V3; g: G; opacity?: number; skala?: number }) {
  const w = WYGLAD[g];
  return (
    <mesh position={p}>
      <sphereGeometry args={[w.r * skala, 36, 24]} />
      <PartMaterial color={w.kol} opacity={opacity} />
    </mesh>
  );
}

const nazwaPodpisu = (p: V3, r: number): V3 => {
  const d = v(p);
  const L = d.length() || 1;
  const k = (L + r + 0.24) / L;
  return [p[0] * k, p[1] * k, p[2] * k];
};

/* ───────────────────────── tryb: lustro ───────────────────────── */

const OS_PROBY = new Vector3(GORA[0], GORA[1], GORA[2]).normalize();
const X0 = 1.75;

function Lustro({ m, nakladanie, proba, etykiety }: { m: Jedno; nakladanie: boolean; proba: number; etykiety: boolean }) {
  const scene = useScene();
  const img = useRef<Group>(null);
  const cur = useRef({ x: X0, a: 0 });
  const q = useMemo(() => new Quaternion(), []);
  useFrame((_, dt) => {
    const tx = nakladanie ? -X0 : X0;
    const ta = (proba * Math.PI) / 180;
    const c = cur.current;
    if (scene.motion) {
      c.x = MathUtils.damp(c.x, tx, 4.5, dt);
      c.a = MathUtils.damp(c.a, ta, 5, dt);
    } else {
      c.x = tx;
      c.a = ta;
    }
    const g = img.current;
    if (!g) return;
    g.position.x = c.x;
    q.setFromAxisAngle(OS_PROBY, c.a);
    g.quaternion.copy(q);
  });
  const odb = m.grupy.map(([g, p]) => [g, odbij(p)] as [G, V3]);
  const ramka: V3[] = [
    [0, -1.75, -1.6],
    [0, 1.75, -1.6],
    [0, 1.75, 1.6],
    [0, -1.75, 1.6],
    [0, -1.75, -1.6],
  ];
  return (
    <group>
      <group position={[-X0, 0, 0]}>
        <Part id="centrum" anchor={[0, 0, 0.35]}>
          <mesh>
            <sphereGeometry args={[0.28, 36, 24]} />
            <PartMaterial color={KOL_C} />
          </mesh>
        </Part>
        <Part id="podstawniki" anchor={nazwaPodpisu(PRAWO, 0.5)}>
          {m.grupy.map(([g, p], i) => (
            <group key={i}>
              <Pret a={[0, 0, 0]} b={p} />
              <Kula p={p} g={g} />
            </group>
          ))}
        </Part>
        {etykiety && m.grupy.map(([g, p], i) => <Podpis key={i} p={nazwaPodpisu(p, WYGLAD[g].r)}>{WYGLAD[g].tekst}</Podpis>)}
      </group>
      <Part id="lustro" anchor={[0, 1.55, 1.3]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[3.2, 3.5]} />
          <PartMaterial color="#9fdcf0" opacity={nakladanie ? 0.06 : 0.13} side={DoubleSide} depthWrite={false} />
        </mesh>
        <Line points={ramka} color="#9fdcf0" lineWidth={1.6} transparent opacity={0.55} />
      </Part>
      <group ref={img} position={[X0, 0, 0]}>
        <Part id="odbicie" anchor={[0, -1.4, 0.4]}>
          <mesh>
            <sphereGeometry args={[0.28, 36, 24]} />
            <PartMaterial color={KOL_C} opacity={nakladanie ? 0.45 : 1} />
          </mesh>
          {odb.map(([g, p], i) => (
            <group key={i}>
              <Pret a={[0, 0, 0]} b={p} opacity={nakladanie ? 0.4 : 1} />
              {/* nałożone odbicie: trochę większa, półprzezroczysta kulka – spod niej widać kolor oryginału */}
              <Kula p={p} g={g} opacity={nakladanie ? 0.42 : 1} skala={nakladanie ? 1.14 : 1} />
            </group>
          ))}
        </Part>
        {etykiety &&
          odb.map(([g, p], i) => {
            const q = nazwaPodpisu(p, WYGLAD[g].r);
            return (
              <Podpis key={i} p={nakladanie ? [q[0], q[1] - 0.34, q[2]] : q} kolor={nakladanie ? ROZ : "#e8e6f5"} slaby={!nakladanie}>
                {WYGLAD[g].tekst}
              </Podpis>
            );
          })}
      </group>
    </group>
  );
}

/* ───────────────────────── tryb: Fischer ───────────────────────── */

interface Fi {
  nazwa: string;
  /** atomy C* (środki) */
  centra: V3[];
  grupy: { g: G; p: V3; od: number; poziomo: boolean }[];
  /** wiązania C–C między centrami */
  cc: [number, number][];
}

function fischer(klucz: string): Fi {
  if (klucz === "mezo" || klucz === "winowy") {
    const c2: V3 = [0, 0.625, 0];
    const c3: V3 = [0, -0.625, 0];
    const add = (c: V3, d: V3): V3 => [c[0] + d[0], c[1] + d[1], c[2] + d[2]];
    const mezo = klucz === "mezo";
    return {
      nazwa: mezo ? "kwas mezo-winowy" : "kwas winowy (forma czynna)",
      centra: [c2, c3],
      cc: [[0, 1]],
      grupy: [
        { g: "COOH", p: add(c2, GORA), od: 0, poziomo: false },
        { g: "H", p: add(c2, LEWO), od: 0, poziomo: true },
        { g: "OH", p: add(c2, PRAWO), od: 0, poziomo: true },
        { g: "COOH", p: add(c3, DOL), od: 1, poziomo: false },
        { g: mezo ? "H" : "OH", p: add(c3, LEWO), od: 1, poziomo: true },
        { g: mezo ? "OH" : "H", p: add(c3, PRAWO), od: 1, poziomo: true },
      ],
    };
  }
  return {
    nazwa: "kwas mlekowy",
    centra: [[0, 0, 0]],
    cc: [],
    grupy: [
      { g: "COOH", p: GORA, od: 0, poziomo: false },
      { g: "CH3", p: DOL, od: 0, poziomo: false },
      { g: "H", p: LEWO, od: 0, poziomo: true },
      { g: "OH", p: PRAWO, od: 0, poziomo: true },
    ],
  };
}

function Fischer({ f, splaszcz, plaszczyzna, mezo, etykiety }: { f: Fi; splaszcz: boolean; plaszczyzna: boolean; mezo: boolean | null; etykiety: boolean }) {
  const scene = useScene();
  const grp = useRef<Group>(null);
  const k = useRef(1);
  useFrame((_, dt) => {
    const t = splaszcz ? 0.02 : 1;
    k.current = scene.motion ? MathUtils.damp(k.current, t, 4, dt) : t;
    if (grp.current) grp.current.scale.z = k.current;
  });
  const prawy = f.grupy.find((x) => x.poziomo && x.p[0] > 0)!;
  const gorny = f.grupy.find((x) => !x.poziomo)!;
  return (
    <group>
      <group ref={grp}>
        <Part id="centrum" anchor={[-0.35, f.centra[0]![1] + 0.3, 0.2]}>
          {f.centra.map((c, i) => (
            <mesh key={i} position={c}>
              <sphereGeometry args={[0.28, 36, 24]} />
              <PartMaterial color={KOL_C} />
            </mesh>
          ))}
          {f.cc.map(([a, b], i) => (
            <Pret key={i} a={f.centra[a]!} b={f.centra[b]!} />
          ))}
        </Part>
        <Part id="wiazania-poziome" anchor={[prawy.p[0] * 0.55, prawy.p[1] - 0.25, prawy.p[2] * 0.55]}>
          {f.grupy
            .filter((x) => x.poziomo)
            .map((x, i) => (
              <Pret key={i} a={f.centra[x.od]!} b={x.p} r={0.075} kolor={AKCENT} />
            ))}
        </Part>
        <Part id="wiazania-pionowe" anchor={[0.3, gorny.p[1] * 0.6, gorny.p[2] * 0.6]}>
          {f.grupy
            .filter((x) => !x.poziomo)
            .map((x, i) => (
              <Pret key={i} a={f.centra[x.od]!} b={x.p} r={0.06} kolor="#a9a7bf" przerywany />
            ))}
        </Part>
        <Part id="podstawniki" anchor={nazwaPodpisu(prawy.p, 0.55)}>
          {f.grupy.map((x, i) => (
            <Kula key={i} p={x.p} g={x.g} />
          ))}
        </Part>
        {etykiety &&
          f.grupy.map((x, i) => {
            const c = f.centra[x.od]!;
            const d: V3 = [x.p[0] - c[0], x.p[1] - c[1], x.p[2] - c[2]];
            const p = nazwaPodpisu(d, WYGLAD[x.g].r);
            return (
              <Podpis key={i} p={[c[0] + p[0], c[1] + p[1], c[2] + p[2]]}>
                {WYGLAD[x.g].tekst}
              </Podpis>
            );
          })}
      </group>
      {mezo !== null && plaszczyzna && (
        <Part id="plaszczyzna-symetrii" anchor={[1.55, 0, 0.9]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.0, 2.6]} />
            <PartMaterial color={mezo ? AKCENT : ROZ} opacity={0.16} side={DoubleSide} depthWrite={false} />
          </mesh>
          <Line
            points={[
              [-1.5, 0, -1.3],
              [1.5, 0, -1.3],
              [1.5, 0, 1.3],
              [-1.5, 0, 1.3],
              [-1.5, 0, -1.3],
            ]}
            color={mezo ? AKCENT : ROZ}
            lineWidth={1.6}
            transparent
            opacity={0.7}
          />
        </Part>
      )}
    </group>
  );
}

/* ───────────────────────── ramka z opisem ───────────────────────── */

interface Linia {
  t: string;
  kolor?: string;
  gruby?: boolean;
}

function Ramka({ linie }: { linie: Linia[] }) {
  return (
    <div
      aria-live="polite"
      style={{
        position: "absolute",
        bottom: 10,
        left: 10,
        maxWidth: "min(92%, 440px)",
        zIndex: 3,
        pointerEvents: "none",
        background: "rgba(8, 8, 26, 0.76)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 12,
        padding: "6px 11px 7px",
        font: "500 clamp(13px, 1.7cqi, 15px)/1.35 var(--font-body, Inter, sans-serif)",
        color: "#c9c7dc",
      }}
    >
      {linie.map((l, i) => (
        <div key={i} style={{ color: l.kolor, fontWeight: l.gruby ? 700 : undefined, fontSize: l.gruby ? "1.1em" : undefined }}>
          {l.t}
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function ChiralnoscIFischer() {
  const tryb = String(useSceneValue("tryb", "lustro"));
  const klucz = String(useSceneValue("czasteczka", "mlekowy"));
  const nakladanie = !!useSceneValue("nakladanie", false);
  const probaIn = Number(useSceneValue("proba", 0));
  const splaszcz = !!useSceneValue("splaszcz", false);
  const plaszczyzna = useSceneValue<unknown>("plaszczyzna", true) !== false;
  const etykiety = useSceneValue<unknown>("etykiety", true) !== false;
  const proba = Number.isFinite(probaIn) ? ((probaIn % 360) + 360) % 360 : 0;

  const fischerTryb = tryb === "fischer";
  const jedno = JEDNO[klucz] ?? JEDNO.mlekowy!;
  const fi = useMemo(() => fischer(klucz), [klucz]);
  const mezo = klucz === "mezo" ? true : klucz === "winowy" ? false : null;

  // ile podstawników odbicia pokrywa się z oryginałem (to samo miejsce i ta sama grupa)
  const pokrycie = useMemo(() => {
    const q = new Quaternion().setFromAxisAngle(OS_PROBY, (proba * Math.PI) / 180);
    let n = 0;
    for (const [g, p] of jedno.grupy) {
      const w = v(odbij(p)).applyQuaternion(q);
      if (jedno.grupy.some(([g2, p2]) => g2 === g && w.distanceTo(v(p2)) < 0.2)) n++;
    }
    return n;
  }, [jedno, proba]);

  const linie: Linia[] = [];
  if (!fischerTryb) {
    linie.push({ t: `${jedno.nazwa}: ${jedno.chiralny ? "4 różne podstawniki przy C*" : "dwie jednakowe grupy CH₃"}`, kolor: "#f2f1f8", gruby: true });
    if (!nakladanie) linie.push({ t: "z prawej – odbicie w lustrze (ta sama odległość od lustra)" });
    else {
      linie.push({ t: `odbicie (różowe podpisy) na oryginale, obrót o ${Math.round(proba)}°`, kolor: ROZ });
      linie.push({ t: `pokrywa się ${pokrycie} z 4 podstawników`, kolor: pokrycie === 4 ? AKCENT : "#f2f1f8", gruby: pokrycie === 4 });
    }
  } else {
    linie.push({ t: fi.nazwa, kolor: "#f2f1f8", gruby: true });
    linie.push({ t: "limonkowe – do patrzącego, przerywane – od patrzącego", kolor: AKCENT });
    if (splaszcz) linie.push({ t: "spłaszczony model = projekcja Fischera", kolor: "#f2f1f8" });
    if (mezo !== null && plaszczyzna)
      linie.push(
        mezo
          ? { t: "płaszczyzna symetrii: górna połowa = odbicie dolnej", kolor: AKCENT }
          : { t: "ta płaszczyzna nie jest płaszczyzną symetrii", kolor: ROZ },
      );
  }

  return (
    <>
      <SceneCanvas camera={fischerTryb ? [3.6, 1.7, 6.4] : [3.4, 2.2, 9.4]} target={[0, 0, 0]} fov={38} minDistance={4} maxDistance={16} focusDistance={5}>
        {fischerTryb ? (
          <Fischer f={fi} splaszcz={splaszcz} plaszczyzna={plaszczyzna} mezo={mezo} etykiety={etykiety} />
        ) : (
          <Lustro m={jedno} nakladanie={nakladanie} proba={proba} etykiety={etykiety} />
        )}
      </SceneCanvas>
      <Ramka linie={linie} />
    </>
  );
}
