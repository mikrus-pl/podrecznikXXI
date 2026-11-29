/**
 * Hydratacja jonów – kryształ soli w wodzie (2D, SVG).
 *
 * Kryształ jonowy (`sol`: "NaCl" albo "CuSO4"; na rysunku wycinek 4 × 3 jony) wpada do wody. Po naciśnięciu
 * przycisku „Wrzuć sól” (start → pauza → dalej → od nowa; przebieg sam się kończy) dipole wody podpływają do jonów
 * na brzegu kryształu i obracają się: tlenem (δ⁻) do kationów, wodorami (δ⁺) do anionów. Kilka dipoli naraz wyrywa
 * jon z sieci – od narożników do środka – i odprowadza go w otoczce hydratacyjnej. Na końcu wszystkie jony są
 * rozproszone w roztworze. Nad wodą równanie dysocjacji; licznik pokazuje, ile jonów jest już swobodnych.
 * `obwod` dokłada elektrody z baterią i żarówką: żarówka świeci tym jaśniej, im więcej jonów jest ruchomych
 * (przy nietkniętym krysztale nie świeci), a strzałki pokazują, dokąd dryfują kationy (do elektrody −) i aniony (do +).
 * Model jest płaski i umowny: prawdziwy kryształ jest trójwymiarowy, a wody jest nieporównanie więcej.
 *
 * Elementy (id → YAML `parts`): "krysztal", "kation", "anion", "woda", "otoczka", "dipol", "rownanie", "obwod".
 * Stan (`controls` / `state` / `params`):
 *   sol    ("NaCl") – "NaCl" | "CuSO4",
 *   obwod  (false)  – elektrody, bateria i żarówka,
 *   start  (0)      – od którego miejsca przebiegu zaczyna scena (0–1); kroki przewodnika ustawiają np. 0,22
 *                     (dipole zorientowane) albo 1 (wszystko rozpuszczone); przycisk odtwarza resztę.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { C, Wzor, clamp, lerp } from "./svg-wspolne";
import { Delta, FS, Jon, Napis, Strzalka, VB, Woda, kier, smooth01 } from "./wiazanie-kowalencyjne-i-dipol-wspolne";

type Pt = [number, number];
type JonDef = { wzor: string; el?: string; q: number; r: number; txt: string };
type Sol = { wzor: string; kation: JonDef; anion: JonDef; xs: [number, number, number, number, number] };

const SOLE: Record<string, Sol> = {
  NaCl: {
    wzor: "NaCl",
    kation: { wzor: "Na", el: "Na", q: 1, r: 15, txt: "Na⁺" },
    anion: { wzor: "Cl", el: "Cl", q: -1, r: 20, txt: "Cl⁻" },
    xs: [40, 124, 216, 278, 306],
  },
  CuSO4: {
    wzor: "CuSO4",
    kation: { wzor: "Cu", el: "Cu", q: 2, r: 15, txt: "Cu²⁺" },
    anion: { wzor: "SO4", q: -2, r: 22, txt: "SO₄²⁻" },
    xs: [40, 148, 240, 320, 348],
  },
};

const T = 14.5; // czas całego przebiegu [s]
const A = 38; // odstęp jonów w sieci
const KOL = 4;
const RZ = 3;
const SRODEK: Pt = [300, 300];
const START_Y = -150; // kryształ przed wrzuceniem – tuż pod powierzchnią
const T_SPADKU = 1.0;
const T_PIERWSZY = 3.2;
const ODSTEP = 0.8;
const T_DROGI = 2.2;
const WODA_GORA = 84;
const WODA_DOL = 470;
const NA_JON = 4;

type IonSim = { kation: boolean; home: Pt; cel: Pt; td: number; out: number };
type WaterSim = { ion: number; j: number; s: Pt; phi0: number };

/** Układ deterministyczny: kolejność wyrywania jonów, ich miejsca w roztworze i przydział dipoli. */
function zbudujUklad() {
  const rnd = seeded(41);
  const ions: IonSim[] = [];
  for (let r = 0; r < RZ; r++)
    for (let c = 0; c < KOL; c++) {
      const home: Pt = [SRODEK[0] + (c - (KOL - 1) / 2) * A, SRODEK[1] + (r - (RZ - 1) / 2) * A];
      ions.push({ kation: (r + c) % 2 === 0, home, cel: home, td: 0, out: 0 });
    }
  // kolejność: najpierw jony najdalsze od środka (narożniki), na końcu wnętrze
  const kolej = ions.map((_, i) => i).sort((a, b) => Math.hypot(ions[b]!.home[0] - 300, ions[b]!.home[1] - 300) - Math.hypot(ions[a]!.home[0] - 300, ions[a]!.home[1] - 300) || a - b);
  const komorki: Pt[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) komorki.push([85 + c * 143.3 + (rnd() - 0.5) * 16, 150 + r * 127 + (rnd() - 0.5) * 14]);
  const wolneKom = komorki.slice();
  kolej.forEach((i, ord) => {
    const ion = ions[i]!;
    ion.td = T_PIERWSZY + ord * ODSTEP;
    ion.out = (Math.atan2(-(ion.home[1] - 300), ion.home[0] - 300) * 180) / Math.PI;
    // komórka w kierunku „na zewnątrz” od jonu, możliwie daleko od środka
    let best = 0;
    let bestV = Infinity;
    wolneKom.forEach((k, n) => {
      const v = Math.hypot(k[0] - ion.home[0], k[1] - ion.home[1]) - 0.9 * Math.hypot(k[0] - 300, k[1] - 300);
      if (v < bestV) {
        bestV = v;
        best = n;
      }
    });
    ion.cel = wolneKom.splice(best, 1)[0]!;
  });
  // dipole wody: losowo w roztworze, poza kolumną, w której spada i leży kryształ
  const pts: Pt[] = [];
  let guard = 0;
  while (pts.length < ions.length * NA_JON && guard++ < 20000) {
    const p: Pt = [40 + rnd() * 520, 108 + rnd() * 344];
    if (Math.abs(p[0] - 300) < 106 && p[1] < 388) continue;
    if (pts.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 30)) continue;
    pts.push(p);
  }
  const wolne = pts.map((p) => ({ p, phi0: rnd() * 360 }));
  const waters: WaterSim[] = [];
  kolej.forEach((i) => {
    const ion = ions[i]!;
    for (let j = 0; j < NA_JON; j++) {
      if (!wolne.length) break;
      let best = 0;
      let bestD = Infinity;
      wolne.forEach((w, n) => {
        const d = Math.hypot(w.p[0] - ion.home[0], w.p[1] - ion.home[1]);
        if (d < bestD) {
          bestD = d;
          best = n;
        }
      });
      const w = wolne.splice(best, 1)[0]!;
      waters.push({ ion: i, j, s: w.p, phi0: w.phi0 });
    }
  });
  return { ions, waters };
}

const PRZED = [-66, -22, 22, 66];
const PO = [-135, -45, 45, 135];
const katDo = (from: Pt, to: Pt) => (Math.atan2(-(to[1] - from[1]), to[0] - from[0]) * 180) / Math.PI;
const lerpKat = (a: number, b: number, t: number) => a + ((((b - a) % 360) + 540) % 360 - 180) * t;

export default function HydratacjaJonow() {
  const scene = useScene();
  const klucz = String(useSceneValue("sol", "NaCl"));
  const sol = SOLE[klucz] ?? SOLE.NaCl!;
  const obwod = !!useSceneValue("obwod", false);
  const start = clamp(Number(useSceneValue("start", 0)) || 0, 0, 1);
  const ruch = scene.motion !== 0;
  const [startT] = useTween([start], 3, ruch) as [number];
  const play = usePlay(`${klucz}|${start}|${scene.step}`, T * (1 - start), ruch);
  const t = Math.min(T, startT * T + play.t);
  const { ions, waters } = useMemo(zbudujUklad, []);

  const spadek = (1 - smooth01(t / T_SPADKU)) * START_Y;
  const ionPos = ions.map((ion): Pt => {
    const k = smooth01((t - ion.td) / T_DROGI);
    return [lerp(ion.home[0], ion.cel[0], k), lerp(ion.home[1] + spadek, ion.cel[1], k)];
  });
  const wolny = ions.map((ion) => t >= ion.td + 0.35);
  const nWolnych = wolny.filter(Boolean).length;
  const nKat = ions.filter((ion, i) => ion.kation && wolny[i]).length;
  const nAn = nWolnych - nKat;
  const ulamek = nWolnych / ions.length;

  const wody = waters.map((w) => {
    const ion = ions[w.ion]!;
    const def = ion.kation ? sol.kation : sol.anion;
    const p = ionPos[w.ion]!;
    const podejscie = smooth01((t - Math.max(T_SPADKU * 0.6, ion.td - 2.2)) / 1.6);
    const rozklad = smooth01((t - ion.td) / 1.2);
    const kat = ion.out + lerp(PRZED[w.j]!, PO[w.j]!, rozklad);
    const [dx, dy] = kier(kat);
    const cel: Pt = [p[0] + dx * (def.r + 15), p[1] + dy * (def.r + 15)];
    const pos: Pt = [lerp(w.s[0], cel[0], podejscie), lerp(w.s[1], cel[1], podejscie)];
    // kation: tlen (δ⁻) do jonu; anion: wodory (δ⁺) do jonu, czyli tlen od jonu
    const doJonu = katDo(pos, p);
    const phi = lerpKat(w.phi0, ion.kation ? doJonu : doJonu + 180, podejscie);
    return { pos, phi };
  });

  const pierwszyK = ions.findIndex((i) => i.kation);
  const pierwszyA = ions.findIndex((i) => !i.kation);
  const kryW = (KOL - 1) * A + 56;
  const kryH = (RZ - 1) * A + 56;
  const napis = napisGuzika(play.faza, start >= 1 ? "Od nowa" : start > 0 ? "Dalej" : "Wrzuć sól", "Od nowa");
  const [x0, x1, x2, x3, x4] = sol.xs;

  return (
    <SvgStage viewBox={VB}>
      {/* woda */}
      <rect x={8} y={WODA_GORA} width={584} height={WODA_DOL - WODA_GORA} rx={10} fill={C.woda} />
      <line x1={8} y1={WODA_GORA} x2={592} y2={WODA_GORA} stroke={C.wodaBrzeg} strokeWidth={2} />

      <SvgPart id="rownanie" anchor={[x1 + 40, 86]}>
        <rect x={10} y={32} width={x4 + 90} height={44} fill="transparent" />
        <Wzor x={x0} y={66} s={sol.wzor} size={FS.big} color={ulamek < 1 ? C.text : C.muted} />
        <Strzalka x1={x1} y1={57} x2={x2 - 14} y2={57} color={C.muted} width={2.6} />
        <Wzor x={(x1 + x2 - 14) / 2} y={48} s="H2O" size={17} color={C.muted} anchor="middle" weight={500} />
        <Wzor x={x2} y={66} s={`${sol.kation.wzor}^${Math.abs(sol.kation.q) > 1 ? Math.abs(sol.kation.q) : ""}+`} size={FS.big} color={nKat > 0 ? C.accent : C.muted} />
        <Napis x={x3} y={66} color={C.muted} size={FS.big}>
          +
        </Napis>
        <Wzor x={x4} y={66} s={`${sol.anion.wzor}^${Math.abs(sol.anion.q) > 1 ? Math.abs(sol.anion.q) : ""}-`} size={FS.big} color={nAn > 0 ? C.accent : C.muted} />
      </SvgPart>

      {obwod && (
        <SvgPart id="obwod" anchor={[548, 100]}>
          <path d={`M22,108 L22,22 L578,22 L578,108`} fill="none" stroke={C.metal} strokeWidth={2.5} />
          <rect x={16} y={108} width={12} height={330} rx={3} fill={C.metal} />
          <rect x={572} y={108} width={12} height={330} rx={3} fill={C.metal} />
          <Napis x={44} y={124} anchor="middle" color={C.minus} size={FS.big} weight={700}>
            −
          </Napis>
          <Napis x={556} y={126} anchor="middle" color={C.plus} size={FS.big} weight={700}>
            +
          </Napis>
          {/* bateria */}
          <rect x={436} y={12} width={20} height={20} fill="#16152a" />
          <line x1={440} y1={12} x2={440} y2={32} stroke={C.metal} strokeWidth={2.5} />
          <line x1={452} y1={6} x2={452} y2={38} stroke={C.metal} strokeWidth={2.5} />
          {/* żarówka: jasność ∝ udział swobodnych jonów */}
          <circle cx={520} cy={22} r={15} fill="#16152a" stroke={C.light} strokeWidth={2.5} />
          <circle cx={520} cy={22} r={15} fill={C.light} opacity={ulamek} />
          <Napis x={586} y={66} anchor="end" color={nWolnych ? C.light : C.muted} size={FS.small}>
            {nWolnych ? "świeci" : "nie świeci"}
          </Napis>
        </SvgPart>
      )}

      <SvgPart id="krysztal" anchor={[SRODEK[0] - kryW / 2 - 6, SRODEK[1] + spadek - kryH / 2]}>
        <rect x={SRODEK[0] - kryW / 2} y={SRODEK[1] + spadek - kryH / 2} width={kryW} height={kryH} rx={10} fill="rgba(255,255,255,0.05)" stroke={C.osad} strokeOpacity={0.6 * (1 - ulamek)} strokeWidth={1.6} strokeDasharray="5 6" fillOpacity={1 - ulamek} />
      </SvgPart>

      <SvgPart id="woda" anchor={wody[0] ? [wody[wody.length - 1]!.pos[0], wody[wody.length - 1]!.pos[1] - 22] : undefined}>
        {wody.map((w, i) => (
          <Woda key={i} x={w.pos[0]} y={w.pos[1]} phi={w.phi} />
        ))}
      </SvgPart>

      <SvgPart id="otoczka">
        {ions.map((ion, i) => {
          if (!wolny[i]) return null;
          const def = ion.kation ? sol.kation : sol.anion;
          return <circle key={i} cx={ionPos[i]![0]} cy={ionPos[i]![1]} r={def.r + 29} fill="transparent" stroke={C.accent} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="3 6" />;
        })}
      </SvgPart>

      <SvgPart id="kation" anchor={[ionPos[pierwszyK]![0] - 24, ionPos[pierwszyK]![1] - 24]}>
        {ions.map((ion, i) => (ion.kation ? <Jon key={i} x={ionPos[i]![0]} y={ionPos[i]![1]} wzor={sol.kation.wzor} el={sol.kation.el} r={sol.kation.r} ladunek={sol.kation.q} /> : null))}
      </SvgPart>
      <SvgPart id="anion" anchor={[ionPos[pierwszyA]![0] + 26, ionPos[pierwszyA]![1] - 26]}>
        {ions.map((ion, i) => (!ion.kation ? <Jon key={i} x={ionPos[i]![0]} y={ionPos[i]![1]} wzor={sol.anion.wzor} el={sol.anion.el} r={sol.anion.r} ladunek={sol.anion.q} /> : null))}
      </SvgPart>

      {obwod &&
        ions.map((ion, i) => {
          if (!wolny[i] || t < ion.td + T_DROGI) return null;
          const def = ion.kation ? sol.kation : sol.anion;
          const s = ion.kation ? -1 : 1;
          const y = ionPos[i]![1] - def.r - 36;
          return <Strzalka key={i} x1={ionPos[i]![0] - s * 16} y1={y} x2={ionPos[i]![0] + s * 16} y2={y} color={ion.kation ? C.plus : C.minus} width={3} />;
        })}

      {/* legenda: dipol wody */}
      <SvgPart id="dipol" anchor={[30, 496]}>
        <rect x={12} y={486} width={166} height={104} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <Woda x={96} y={532} phi={0} s={2.3} />
        <Delta x={150} y={540} znak={-1} size={FS.txt} />
        <Delta x={40} y={540} znak={1} size={FS.txt} />
        <Napis x={95} y={580} anchor="middle" size={FS.small}>
          dipol wody
        </Napis>
      </SvgPart>

      {start < 1 && <Guzik x={194} y={506} w={210} label={napis} onClick={play.toggle} />}

      <g pointerEvents="none">
        <Napis x={420} y={516} size={FS.small}>
          swobodne jony:
        </Napis>
        <Napis x={420} y={548} color={C.text} size={FS.txt} weight={700}>
          {nKat} {sol.kation.txt}
        </Napis>
        <Napis x={420} y={580} color={C.text} size={FS.txt} weight={700}>
          {nAn} {sol.anion.txt}
        </Napis>
      </g>
    </SvgStage>
  );
}
