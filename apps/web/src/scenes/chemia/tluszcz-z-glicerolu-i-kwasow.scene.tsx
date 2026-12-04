// zespół: c8
/**
 * Tłuszcz z glicerolu i trzech cząsteczek kwasów tłuszczowych (SVG, bez three.js) – chemia kl. VIII, lekcja
 * „Tłuszcze – estry glicerolu i kwasów tłuszczowych”. Ten sam schemat co w lekcji (glicerol po lewej, trzy
 * cząsteczki kwasu po prawej, w każdym rzędzie –OH alkoholu naprzeciw HO– kwasu), narysowany atomami jak w innych
 * scenach chemii; długi łańcuch kwasu – zygzak z podpisem C₁₇H₃₅ (albo C₁₇H₃₃ z wiązaniem C=C).
 * Etapy (`etap`, przejścia płynne):
 *   0 – glicerol (trzy grupy –OH) i trzy cząsteczki kwasu,
 *   1 – zaznaczone fragmenty, które odejdą jako woda: atom H z każdej grupy –OH glicerolu i grupa –OH z każdego kwasu,
 *   2 – w trzech miejscach powstaje wiązanie estrowe –O–CO– i trzy cząsteczki wody (licznik liczony z rzędów).
 * Kwas (`kwas`): "stearynowy" (tristearynian glicerolu) albo "oleinowy" (trioleinian glicerolu).
 * Umowność: rysunek płaski, łańcuch skrócony (zygzak), atomy H w łańcuchu pominięte.
 *
 * Elementy (`parts`): "glicerol", "kwasy", "odchodzi", "woda", "wiazanie-estrowe", "rownanie".
 * Stan (`controls` / `state` / `params`): kwas ("stearynowy" | "oleinowy"), etap (0–2).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, clamp, lerp } from "./svg-wspolne";
import { FS, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

const RZ = [148, 252, 356]; // osie trzech rzędów
const GC = 70; // węgle glicerolu
const GO = 116; // tlen grupy –OH glicerolu
const GH = 150; // wodór grupy –OH glicerolu (odchodzi)
const KH = 196; // wodór grupy –OH kwasu (odchodzi)
const KO = 232; // tlen grupy –OH kwasu (odchodzi)
const KC = 274; // węgiel grupy –COOH
const PRZES = GO + 42 - KC; // o tyle przesuwa się kwas (C łączy się z tlenem glicerolu)
const RC = 17;
const RO = 16;
const RH = 10;
const WODA_X = 530;

export default function TluszczZGliceroluIKwasow() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 2);
  const ole = String(useSceneValue("kwas", "stearynowy")) === "oleinowy";
  const [e] = useTween([etap], 2, scene.motion > 0) as [number];
  const zazn = clamp(e, 0, 1);
  const u = clamp(e - 1, 0, 1);
  const ur = RZ.map((_, r) => clamp(u * 1.6 - r * 0.3, 0, 1));
  const ileWody = ur.filter((x) => x > 0.75).length;
  const nazwaKw = ole ? "oleinowego" : "stearynowego";
  const reszta = ole ? "C17H33" : "C17H35";
  const produkt = ole ? "trioleinian glicerolu" : "tristearynian glicerolu";

  const linia = (xa: number, ya: number, xb: number, yb: number, ra: number, rb: number, key: string, op = 1, kolor = "rgba(235,238,255,0.72)", o = 0) => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const ux = (xb - xa) / L;
    const uy = (yb - ya) / L;
    return <line key={key} x1={xa + ux * ra - uy * o} y1={ya + uy * ra + ux * o} x2={xb - ux * rb - uy * o} y2={yb - uy * rb + ux * o} stroke={kolor} strokeWidth={3.6} strokeLinecap="round" opacity={op} />;
  };

  const opisy = ["glicerol i trzy cząsteczki kwasu", "H i –OH, które odejdą jako woda", `powstaje ${produkt}`];

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Powstawanie tłuszczu z glicerolu i kwasu ${nazwaKw}, etap ${etap}`}>
      <text x={14} y={34} fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
        <tspan fontWeight={750} fill={C.accent}>{`Etap ${etap}: `}</tspan>
        {opisy[etap]}
      </text>
      <Tekst x={KC + 60} y={78} anchor="middle" size={FS.small} color={C.muted} opacity={1 - u}>
        {`3 cząsteczki kwasu ${nazwaKw}`}
      </Tekst>

      {/* ── glicerol ── */}
      <SvgPart id="glicerol" anchor={[GC - 46, RZ[0]! - 40]}>
        {linia(GC, RZ[0]!, GC, RZ[1]!, RC, RC, "gc1")}
        {linia(GC, RZ[1]!, GC, RZ[2]!, RC, RC, "gc2")}
        {RZ.map((y, r) => {
          const hy = r === 1 ? [y] : [y - 28, y + 28];
          return (
            <g key={r}>
              {hy.map((h, k) => linia(GC, y, GC - 40, h, RC, RH, `gh${r}${k}`))}
              {hy.map((h, k) => (
                <Atom key={`h${k}`} x={GC - 40} y={h} el="H" r={RH} />
              ))}
              {linia(GC, y, GO, y, RC, RO, `go${r}`)}
              <Atom x={GC} y={y} el="C" r={RC} />
              <Atom x={GO} y={y} el="O" r={RO} wyroznij={ur[r]! > 0.85} />
            </g>
          );
        })}
        <Tekst x={GC + 10} y={RZ[2]! + 64} anchor="middle" size={FS.small} color={C.muted} opacity={1 - u}>
          glicerol
        </Tekst>
      </SvgPart>

      {/* ── trzy cząsteczki kwasu ── */}
      <SvgPart id="kwasy" anchor={[560, RZ[0]! - 36]}>
        {RZ.map((y, r) => {
          const dx = PRZES * ur[r]!;
          const c = KC + dx;
          const ogon = Array.from({ length: 15 }, (_, k) => [c + 22 + k * 17, y + (k % 2 ? -9 : 9)] as [number, number]);
          const kk = 7; // wiązanie C=C w połowie łańcucha (oleinowy)
          return (
            <g key={r}>
              {linia(c, y, c, y - 42, RC, RO, `co${r}a`, 1, undefined, -3)}
              {linia(c, y, c, y - 42, RC, RO, `co${r}b`, 1, undefined, 3)}
              <polyline points={[[c + 10, y], ...ogon].map((q) => q.join(",")).join(" ")} fill="none" stroke={C.metal} strokeWidth={3} strokeLinejoin="round" />
              {ole && <line x1={ogon[kk]![0]} y1={ogon[kk]![1]} x2={ogon[kk + 1]![0]} y2={ogon[kk + 1]![1]} stroke={C.accent} strokeWidth={6} strokeLinecap="round" />}
              <Atom x={c} y={y} el="C" r={RC} />
              <Atom x={c} y={y - 42} el="O" r={RO} />
              <Rownanie x={c + 150} y={y + 36} t={[reszta]} size={18} color={C.muted} anchor="middle" />
            </g>
          );
        })}
      </SvgPart>

      {/* ── wiązania estrowe ── */}
      <SvgPart id="wiazanie-estrowe" anchor={[GO + 21, RZ[2]! + 46]}>
        {RZ.map((y, r) =>
          ur[r]! > 0.7 ? (
            <g key={r} opacity={(ur[r]! - 0.7) / 0.3}>
              <rect x={GO - 22} y={y - 64} width={KC + PRZES - GO + 44} height={88} rx={12} fill="rgba(200,242,87,0.05)" stroke={C.accent} strokeWidth={2} strokeDasharray="6 5" />
              {linia(GO, y, KC + PRZES, y, RO, RC, `es${r}`, 1, C.accent)}
            </g>
          ) : null,
        )}
      </SvgPart>

      {/* ── odchodzące atomy: H glicerolu, –OH kwasu → woda ── */}
      <SvgPart id="odchodzi" anchor={[KO + 4, RZ[0]! - 34]}>
        {RZ.map((y, r) => {
          const t = ur[r]!;
          const wy = y - 4;
          const o: [number, number] = [lerp(KO, WODA_X, t), lerp(y, wy, t)];
          const h1: [number, number] = [lerp(GH, WODA_X - 26, t), lerp(y, wy + 20, t)];
          const h2: [number, number] = [lerp(KH, WODA_X + 26, t), lerp(y, wy + 20, t)];
          const sel = zazn > 0.5 && t < 0.7;
          const zrywa = 1 - clamp(t * 3, 0, 1);
          return (
            <g key={r}>
              {linia(GO, y, h1[0], h1[1], RO, RH, `gr${r}`, zrywa)}
              {linia(KO, y, KC + PRZES * t, y, RO, RC, `kr${r}`, zrywa)}
              {linia(o[0], o[1], h2[0], h2[1], RO, RH, `w1${r}`)}
              {t > 0.6 && linia(o[0], o[1], h1[0], h1[1], RO, RH, `w2${r}`, (t - 0.6) / 0.4)}
              <Atom x={h1[0]} y={h1[1]} el="H" r={RH} wyroznij={sel} />
              <Atom x={h2[0]} y={h2[1]} el="H" r={RH} wyroznij={sel} />
              <Atom x={o[0]} y={o[1]} el="O" r={RO} wyroznij={sel} />
            </g>
          );
        })}
      </SvgPart>
      {u > 0.5 && ileWody > 0 && (
        <SvgPart id="woda" anchor={[WODA_X, RZ[2]! + 62]}>
          <rect x={WODA_X - 46} y={RZ[0]! - 30} width={92} height={RZ[2]! - RZ[0]! + 66} fill="transparent" />
          <Rownanie x={WODA_X} y={RZ[2]! + 56} t={[`${ileWody}H2O`]} size={FS.txt} color={C.accent} anchor="middle" />
        </SvgPart>
      )}
      {zazn > 0.5 && u < 0.3 && (
        <>
          <Tekst x={GH} y={RZ[0]! - 26} anchor="middle" size={FS.small} color={C.accent}>
            H
          </Tekst>
          <Tekst x={(KH + KO) / 2} y={RZ[0]! - 26} anchor="middle" size={FS.small} color={C.accent}>
            –OH
          </Tekst>
        </>
      )}
      {u > 0.8 && (
        <Tekst x={GO + 21} y={RZ[0]! - 76} anchor="middle" size={FS.small} color={C.accent}>
          wiązania estrowe
        </Tekst>
      )}

      {/* ── równanie ── */}
      <SvgPart id="rownanie" anchor={[576, 470]}>
        <rect x={14} y={440} width={572} height={150} rx={14} fill={C.panel} stroke={C.line} />
        <Rownanie x={30} y={478} t={["glicerol", "+", "3", "cząsteczki", "kwasu", nazwaKw]} size={FS.small} />
        <Rownanie x={30} y={512} t={etap >= 2 ? ["→", produkt, "+", "3H2O"] : ["→", "?"]} size={FS.small} color={etap >= 2 ? C.text : C.dim} />
        <Tekst x={30} y={556} size={FS.small} color={C.muted}>
          {`cząsteczki wody: ${ileWody} z 3 · wiązania estrowe: ${ileWody}`}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}
