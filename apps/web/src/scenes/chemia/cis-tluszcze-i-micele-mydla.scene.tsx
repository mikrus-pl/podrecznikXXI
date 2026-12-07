/**
 * Kształt łańcuchów tłuszczu i micela mydła (SVG, bez three.js) – zespół: C3, chemia liceum kl. III.
 * Dwa widoki jednej opowieści o długich łańcuchach węglowodorowych (`widok`):
 *
 * 1. "upakowanie" – dlaczego tłuszcz nasycony jest stały, a nienasycony cis ciekły. U góry pięć prostych łańcuchów
 *    (18 atomów C, reszty kwasu stearynowego), na dole pięć łańcuchów z kolankiem cis przy C9=C10 (kwas oleinowy).
 *    Kształt liczony „żółwiem” (kąt między wiązaniami 120°; cis zgina oś łańcucha o 60°), układ – tym samym
 *    algorytmem dla obu: każda cząsteczka najbliżej poprzednich, jak się da (plik `-wspolne`). Żółte kropki to atomy
 *    węgla, które mają tuż obok sąsiednią cząsteczkę – ich liczba (styki) jest liczona z rysunku. Suwak temperatury:
 *    powyżej temperatury topnienia ruch cieplny rozsuwa cząsteczki (ciecz). `uwodornienie` prostuje kolanka
 *    (C=C + H₂ → C–C): dolny układ staje się taki jak górny. Model płaski i umowny: bez atomów wodoru, bez glicerolu
 *    (same „ogony”), w krysztale łańcuchów są miliardy.
 *    Liczby z lekcji według `przyklad`: "tluszcz" – tristearynian glicerolu ok. +72 °C, trioleinian ok. −5 °C;
 *    "kwas" – kwas stearynowy ok. 70 °C, kwas oleinowy ok. 13–14 °C.
 *    Elementy: "lancuch-nasycony", "lancuch-cis", "kolanko", "styki", "termometr".
 *    Klucze: przyklad ("tluszcz"), temperatura (20, °C; −20…100), uwodornienie (false), liczby (true – pokaż liczbę
 *    styków i kropki; false – do kroku z pytaniem), etykiety ("lo" – domyślnie; "sp" – szkoła podstawowa: na skali
 *    temperatury „nienasycony” zamiast „cis”, bez terminu spoza klasy VIII; dodane przez zespół C8).
 *
 * 2. "micela" – jak mydło zamyka tłuszcz i dlaczego przegrywa z twardą wodą. 14 anionów stearynianowych
 *    (głowa –COO⁻ niebieska z minusem, ogon – zygzak), 14 kationów Na⁺, kropelka tłuszczu. `etap` 0: aniony wolne
 *    w wodzie; 1: ogony wbite w tłuszcz, głowy na zewnątrz – micela o ujemnej powierzchni; 2: dwie micele odpychają
 *    się. Suwak `ca` (0–7) – jony Ca²⁺ z twardej wody: każdy wiąże dwa aniony (2 C₁₇H₃₅COO⁻ + Ca²⁺ →
 *    (C₁₇H₃₅COO)₂Ca↓) i opada z nimi jako osad; płaszcz miceli rzednie. Bilans anionów jest liczony.
 *    Liczby drobin umowne (prawdziwa micela mydła ma ich kilkadziesiąt i więcej), proporcje nie w skali.
 *    Elementy: "glowa", "ogon", "tluszcz", "jon-sodu", "jon-wapnia", "osad", "bilans".
 *    Klucze: etap (0), ca (0), jony (true – pokaż Na⁺), surfaktant ("mydlo" – domyślnie, dawne działanie;
 *    "detergent" – dodecylosiarczan(VI) sodu SLS: głowa –OSO₃⁻, krótszy ogon C₁₂, sól wapniowa rozpuszczalna – jony
 *    Ca²⁺ zostają w roztworze, płaszcz miceli się nie przerzedza; dodane przez zespół C4a).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, clamp, kolorPierwiastka, lerp, losowe } from "./svg-wspolne";
import { D_CIECZ, D_STALE, R_STYK, SPEC, lancuch, styki, upakuj, wSwiecie, type Pkt, type Poza } from "./cis-tluszcze-i-micele-mydla-wspolne";

const TLEN = kolorPierwiastka("O");
const fmtT = (t: number) => `${t > 0 ? "+" : t < 0 ? "−" : ""}${String(Math.abs(t)).replace(".", ",")} °C`;

/* ═══════════════════════════ 1. upakowanie łańcuchów ═══════════════════════════ */

const SK = 0.74; // skala rysunku łańcuchów (geometria i odległości liczone w jednostkach modelu)
const G_TOP = 68; // górny blok
const D_TOP = 308; // dolny blok
const naEkran = (mol: Pkt[][], top: number): Pkt[][] => mol.map((m) => m.map(([x, y]) => [300 + (x - 300) * SK, top + y * SK] as Pkt));

const UKLAD = {
  gS: upakuj(0, SPEC.prosteStale, D_STALE, 0),
  gC: upakuj(0, SPEC.prosteCiecz, D_CIECZ, 0),
  dS: upakuj(1, SPEC.cisStale, D_STALE, 0),
  dC: upakuj(1, SPEC.cisCiecz, D_CIECZ, 0),
  uS: upakuj(0, SPEC.uwodStale, D_STALE, 0),
  uC: upakuj(0, SPEC.uwodCiecz, D_CIECZ, 0),
};

const mieszaj = (a: Poza[], b: Poza[], t: number): Poza[] => a.map((p, i) => ({ x: lerp(p.x, b[i]!.x, t), y: lerp(p.y, b[i]!.y, t), rot: lerp(p.rot, b[i]!.rot, t) }));

const DANE = {
  tluszcz: {
    gora: { nazwa: "tristearynian glicerolu", tt: 72, ttNapis: "ok. +72 °C" },
    dol: { nazwa: "trioleinian glicerolu", tt: -5, ttNapis: "ok. −5 °C" },
    uwod: "po uwodornieniu: tristearynian",
  },
  kwas: {
    gora: { nazwa: "kwas stearynowy", tt: 70, ttNapis: "ok. 70 °C" },
    dol: { nazwa: "kwas oleinowy", tt: 13.5, ttNapis: "ok. 13–14 °C" },
    uwod: "po uwodornieniu: kwas stearynowy",
  },
} as const;

function Lancuch({ pts }: { pts: Pkt[] }) {
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <g>
      <path d={d} fill="none" stroke="#ffffff" strokeOpacity={0.09} strokeWidth={22 * SK} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={C.metal} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[0]![0]} cy={pts[0]![1]} r={6} fill={TLEN} stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

/** Atomy węgla, które mają w zasięgu sąsiednią cząsteczkę: `mol` w jednostkach modelu, `ekran` – te same punkty na rysunku. */
function Styki({ mol, ekran }: { mol: Pkt[][]; ekran: Pkt[][] }) {
  const out: Pkt[] = [];
  mol.forEach((m, i) => {
    m.forEach((p, k) => {
      if (mol.some((u, j) => j !== i && u.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= R_STYK))) out.push(ekran[i]![k]!);
    });
  });
  return (
    <g fill={C.light}>
      {out.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.6} />
      ))}
    </g>
  );
}

function Stan({ x, y, ciecz }: { x: number; y: number; ciecz: boolean }) {
  const kolor = ciecz ? C.hot : C.cold;
  return (
    <g>
      <rect x={x} y={y - 23} width={150} height={31} rx={15.5} fill={kolor} fillOpacity={0.14} stroke={kolor} strokeWidth={1.6} />
      <text x={x + 75} y={y} textAnchor="middle" fontSize={22} fontWeight={700} fill={kolor} fontFamily={FONT}>
        {ciecz ? "ciecz" : "ciało stałe"}
      </text>
    </g>
  );
}

function Upakowanie() {
  const scene = useScene();
  const przyklad = String(useSceneValue("przyklad", "tluszcz")) === "kwas" ? "kwas" : "tluszcz";
  const T = clamp(Number(useSceneValue("temperatura", 20)) || 0, -20, 100);
  const uwod = useSceneValue<unknown>("uwodornienie", false) === true;
  const liczby = useSceneValue<unknown>("liczby", true) !== false;
  const sp = String(useSceneValue("etykiety", "lo")) === "sp";
  const dane = DANE[przyklad];
  const ttDol = uwod ? dane.gora.tt : dane.dol.tt;
  const cieczG = T > dane.gora.tt;
  const cieczD = T > ttDol;
  const [mG, mD, c] = useTween([cieczG ? 1 : 0, cieczD ? 1 : 0, uwod ? 0 : 1], 4, scene.motion !== 0) as [number, number, number];

  const pozyG = mieszaj(UKLAD.gS, UKLAD.gC, mG);
  const pozyD = mieszaj(mieszaj(UKLAD.uS, UKLAD.uC, mD), mieszaj(UKLAD.dS, UKLAD.dC, mD), c);
  const modG = pozyG.map((p, i) => wSwiecie(lancuch(0, SPEC.prosteStale[i]!.z), p));
  const modD = pozyD.map((p, i) => wSwiecie(lancuch(c, SPEC.cisStale[i]!.z), p));
  const sG = styki(modG, R_STYK);
  const sD = styki(modD, R_STYK);
  const ile = modG.length * 18;
  const molG = naEkran(modG, G_TOP);
  const molD = naEkran(modD, D_TOP);

  const X0 = 46;
  const X1 = 554;
  const tx = (t: number) => X0 + ((t + 20) / 120) * (X1 - X0);
  const opis = `Upakowanie łańcuchów w ${T} °C: ${dane.gora.nazwa} – ${cieczG ? "ciecz" : "ciało stałe"}, styki ${sG} z ${ile}; ${uwod ? dane.uwod : dane.dol.nazwa} – ${cieczD ? "ciecz" : "ciało stałe"}, styki ${sD} z ${ile}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {/* górny blok: łańcuchy nasycone */}
      <text x={10} y={24} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {dane.gora.nazwa}
      </text>
      <Stan x={10} y={55} ciecz={cieczG} />
      {liczby && (
        <text x={176} y={55} fontSize={22} fill={C.muted} fontFamily={FONT}>
          {`styki: ${sG} z ${ile}`}
        </text>
      )}
      <SvgPart id="lancuch-nasycony" anchor={[170, G_TOP + 60]}>
        <rect x={190} y={G_TOP} width={220} height={110} fill="transparent" />
        {molG.map((pts, i) => (
          <Lancuch key={i} pts={pts} />
        ))}
      </SvgPart>

      {/* dolny blok: łańcuchy z kolankiem cis */}
      <line x1={10} y1={240} x2={590} y2={240} stroke={C.line} strokeWidth={1.2} />
      <text x={10} y={266} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {uwod ? dane.uwod : dane.dol.nazwa}
      </text>
      <Stan x={10} y={297} ciecz={cieczD} />
      {liczby && (
        <text x={176} y={297} fontSize={22} fill={C.muted} fontFamily={FONT}>
          {`styki: ${sD} z ${ile}`}
        </text>
      )}
      <SvgPart id="lancuch-cis" anchor={[60, D_TOP + 150]}>
        {molD.map((pts, i) => (
          <Lancuch key={i} pts={pts} />
        ))}
      </SvgPart>
      <SvgPart id="kolanko" anchor={[molD[0]![9]![0], molD[0]![9]![1] - 28]}>
        {molD.map((pts, i) => {
          const [a, b] = [pts[8]!, pts[9]!];
          return (
            <g key={i} opacity={c}>
              <circle cx={(a[0] + b[0]) / 2} cy={(a[1] + b[1]) / 2} r={14} fill="transparent" />
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.accent} strokeWidth={6} strokeLinecap="round" />
            </g>
          );
        })}
      </SvgPart>
      {liczby && (
        <SvgPart id="styki" anchor={[440, G_TOP + 60]}>
          <Styki mol={modG} ekran={molG} />
          <Styki mol={modD} ekran={molD} />
        </SvgPart>
      )}

      {/* termometr: skala z temperaturami topnienia */}
      <SvgPart id="termometr" anchor={[24, 520]}>
        <rect x={10} y={500} width={580} height={96} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <line x1={X0} y1={554} x2={X1} y2={554} stroke={C.muted} strokeWidth={3} strokeLinecap="round" />
        {[-20, 0, 20, 40, 60, 80, 100].map((t) => (
          <line key={t} x1={tx(t)} y1={548} x2={tx(t)} y2={560} stroke={C.muted} strokeWidth={2} />
        ))}
        {(
          [
            [ttDol, uwod ? "" : sp ? "nienasycony" : "cis"],
            [dane.gora.tt, "nasycony"],
          ] as const
        ).map(([t, napis], k) =>
          napis ? (
            <g key={k}>
              <line x1={tx(t)} y1={542} x2={tx(t)} y2={566} stroke={C.text} strokeWidth={3} />
              <text x={clamp(tx(t), 80, 480)} y={588} textAnchor="middle" fontSize={22} fill={C.text} fontFamily={FONT}>
                {`${napis}: ${fmtT(t).replace(" °C", "°")}`}
              </text>
            </g>
          ) : null,
        )}
        <path d={`M ${tx(T)} 546 l -10 -15 h 20 z`} fill={C.accent} />
        <text x={clamp(tx(T), 70, 530)} y={524} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {`${T} °C`.replace("-", "−")}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ═══════════════════════════ 2. micela i twarda woda ═══════════════════════════ */

const N_AN = 14;
const R_TL = 64; // promień kropelki tłuszczu
const R_GL = 9; // promień głowy
const OGON = 48;
const MY = 164;
/** Kolejność, w jakiej Ca²⁺ zabiera aniony (pary rozrzucone równomiernie po płaszczu). */
const KOLEJ = [0, 7, 3, 10, 5, 12, 1, 8, 4, 11, 6, 13, 2, 9];
const RANGA = KOLEJ.reduce<number[]>((acc, an, r) => ((acc[an] = r), acc), []);

const LOS = (() => {
  const r = losowe(41);
  return {
    kat: Array.from({ length: N_AN }, () => r() * 360),
    na: Array.from({ length: N_AN }, (_, i) => {
      const fi = ((i + 0.5) / N_AN) * Math.PI * 2;
      const rr = 0.72 + r() * 0.28;
      return [300 + Math.cos(fi) * 268 * rr, 190 + Math.sin(fi) * 128 * rr] as Pkt;
    }),
  };
})();

const paraXY = (j: number): Pkt => (j < 4 ? [84 + 144 * j, 356] : [156 + 144 * (j - 4), 400]);
/** Jony Ca²⁺ w roztworze detergentu (nie tworzą osadu) – niżej niż kationy Na⁺, z dala od miceli. */
const CA_WOLNE: Pkt[] = [
  [90, 372],
  [300, 376],
  [510, 372],
  [195, 404],
  [405, 404],
  [40, 410],
  [560, 410],
];

function Ogon({ x, y, kat, dl = OGON }: { x: number; y: number; kat: number; dl?: number }) {
  const a = (kat * Math.PI) / 180;
  const [ux, uy] = [Math.cos(a), Math.sin(a)];
  const seg = 6;
  let d = `M ${(x + ux * R_GL).toFixed(1)} ${(y + uy * R_GL).toFixed(1)}`;
  for (let k = 1; k <= seg; k++) {
    const s = R_GL + (dl * k) / seg;
    const o = k === seg ? 0 : k % 2 ? 4 : -4;
    d += ` L ${(x + ux * s - uy * o).toFixed(1)} ${(y + uy * s + ux * o).toFixed(1)}`;
  }
  return <path d={d} fill="none" stroke={C.metal} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;
}

function Glowa({ x, y, r = R_GL }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={C.minus} stroke={C.ink} strokeWidth={1.2} />
      <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

function Plus({ x, y, r, kolor, znak }: { x: number; y: number; r: number; kolor: string; znak: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={kolor} stroke={C.ink} strokeWidth={1.2} />
      <text x={x} y={y + r * 0.42} textAnchor="middle" fontSize={r * 1.15} fontWeight={800} fill={C.ink} fontFamily={FONT}>
        {znak}
      </text>
    </g>
  );
}

function Micela() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0)) || 0), 0, 2);
  const ca = clamp(Math.round(Number(useSceneValue("ca", 0)) || 0), 0, 7);
  const jony = useSceneValue<unknown>("jony", true) !== false;
  const det = String(useSceneValue("surfaktant", "mydlo")) === "detergent";
  const KOL_NA = kolorPierwiastka("Na");
  const KOL_CA = kolorPierwiastka("Ca");

  const mx = etap === 2 ? 172 : 300;
  const wOsadzie = (i: number) => !det && RANGA[i]! < 2 * ca;
  const dlOgona = det ? 36 : OGON;
  const cel: number[] = [];
  for (let i = 0; i < N_AN; i++) {
    if (wOsadzie(i)) {
      const r = RANGA[i]!;
      const [cx, cy] = paraXY(Math.floor(r / 2));
      const lewy = r % 2 === 0;
      cel.push(cx + (lewy ? -22 : 22), cy, lewy ? 180 : 0);
    } else if (etap >= 1) {
      const th = (360 * i) / N_AN - 90;
      const a = (th * Math.PI) / 180;
      cel.push(mx + (R_TL + R_GL) * Math.cos(a), MY + (R_TL + R_GL) * Math.sin(a), th + 180);
    } else {
      const fi = ((360 * i) / N_AN + 12) * (Math.PI / 180);
      cel.push(300 + 214 * Math.cos(fi), MY + 96 * Math.sin(fi), LOS.kat[i]!);
    }
  }
  cel.push(mx, etap === 2 ? 1 : 0);
  const cur = useTween(cel, 4.5, scene.motion !== 0);
  const cx = cur[N_AN * 3]!;
  const dwie = cur[N_AN * 3 + 1]!;
  const an = Array.from({ length: N_AN }, (_, i) => ({ x: cur[3 * i]!, y: cur[3 * i + 1]!, kat: cur[3 * i + 2]! }));

  const osad = det ? 0 : 2 * ca;
  const reszta = N_AN - osad;
  let l1 = det ? "Detergent w wodzie: aniony i kationy Na⁺." : "Mydło w wodzie: aniony i kationy Na⁺.";
  let l2 = "Tłuszcz nie miesza się z wodą.";
  if (det && ca > 0) {
    l1 = etap >= 1 ? "Płaszcz miceli zostaje cały." : "Ca²⁺ nie strąca anionów detergentu.";
    l2 = etap >= 1 ? "Detergent myje także w twardej wodzie." : "Jego sól wapniowa jest rozpuszczalna.";
  } else if (etap === 0 && ca > 0) {
    l1 = "Każdy jon Ca²⁺ wiąże dwa aniony mydła.";
    l2 = "Opadają razem jako nierozpuszczalny osad.";
  } else if (etap >= 1) {
    if (reszta === 0) {
      l1 = "Całe mydło jest w osadzie.";
      l2 = "Kropelka tłuszczu zostaje bez osłony.";
    } else if (ca > 0) {
      l1 = "Część mydła wypadła jako osad.";
      l2 = "Płaszcz kropelki ma coraz większe luki.";
    } else if (etap === 2) {
      l1 = "Ujemne powierzchnie miceli odpychają się.";
      l2 = "Kropelki tłuszczu nie zlewają się w plamę.";
    } else {
      l1 = "Ogony wbite w tłuszcz, głowy ku wodzie.";
      l2 = "Powierzchnia miceli jest ujemna.";
    }
  }
  const gdzie = etap >= 1 ? "micela" : "wolne";
  const opis = `${det ? "Detergent" : "Mydło"} i tłuszcz w wodzie. Anionów: ${N_AN}, w tym ${gdzie} ${reszta}, w osadzie ${osad}. Jonów wapnia: ${ca}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {/* legenda */}
      <g fontFamily={FONT} fontSize={22} fill={C.muted}>
        <Glowa x={20} y={22} r={10} />
        <text x={36} y={30}>{det ? "głowa –OSO₃⁻" : "głowa –COO⁻"}</text>
        <Ogon x={186} y={22} kat={0} dl={38} />
        <text x={246} y={30}>ogon</text>
        {jony && <Plus x={322} y={22} r={10} kolor={KOL_NA} znak="+" />}
        {jony && <text x={338} y={30}>Na⁺</text>}
        <Plus x={410} y={22} r={13} kolor={KOL_CA} znak="2+" />
        <text x={430} y={30}>Ca²⁺</text>
      </g>

      {/* woda */}
      <rect x={8} y={44} width={584} height={388} rx={16} fill={C.woda} stroke={C.wodaBrzeg} strokeWidth={1.4} />

      {/* osad na dnie */}
      {ca > 0 && !det && (
        <SvgPart id="osad" anchor={[566, 330]}>
          <rect x={14} y={330} width={572} height={96} rx={12} fill={C.osad} fillOpacity={0.1} stroke={C.osad} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="6 6" />
          <text x={24} y={322} fontSize={22} fontWeight={700} fill={C.osad} fontFamily={FONT}>
            osad: stearynian wapnia
          </text>
        </SvgPart>
      )}

      {/* kropelka tłuszczu */}
      <SvgPart id="tluszcz" anchor={[cx, MY + 30]}>
        <circle cx={cx} cy={MY} r={R_TL} fill={C.light} fillOpacity={0.2} stroke={C.light} strokeWidth={2} />
      </SvgPart>

      {/* druga micela i odpychanie */}
      {dwie > 0.02 && (
        <g opacity={dwie}>
          <circle cx={428} cy={MY} r={R_TL} fill={C.light} fillOpacity={0.2} stroke={C.light} strokeWidth={2} />
          {Array.from({ length: N_AN }, (_, i) => {
            if (wOsadzie(i)) return null;
            const th = (360 * i) / N_AN - 90;
            const a = (th * Math.PI) / 180;
            const [hx, hy] = [428 + (R_TL + R_GL) * Math.cos(a), MY + (R_TL + R_GL) * Math.sin(a)];
            return (
              <g key={i}>
                <Ogon x={hx} y={hy} kat={th + 180} dl={dlOgona} />
                <Glowa x={hx} y={hy} />
              </g>
            );
          })}
          {reszta > 0 && (
            <g stroke={C.minus} strokeWidth={3.4} strokeLinecap="round" fill="none">
              <path d={`M 292 ${MY} H 262 m 10 -8 l -10 8 l 10 8`} />
              <path d={`M 308 ${MY} H 338 m -10 -8 l 10 8 l -10 8`} />
            </g>
          )}
        </g>
      )}

      {/* aniony mydła: ogony i głowy osobno, żeby dało się je wskazać */}
      <SvgPart id="ogon" anchor={[an[3]!.x, an[3]!.y + 34]}>
        {an.map((a, i) => (
          <Ogon key={i} x={a.x} y={a.y} kat={a.kat} dl={wOsadzie(i) ? 34 : dlOgona} />
        ))}
      </SvgPart>
      <SvgPart id="glowa" anchor={[an[11]!.x, an[11]!.y - 30]}>
        {an.map((a, i) => (
          <Glowa key={i} x={a.x} y={a.y} />
        ))}
      </SvgPart>
      <text x={cx} y={MY + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.light} fontFamily={FONT} stroke={C.ink} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
        tłuszcz
      </text>

      {/* kationy */}
      {jony && (
        <SvgPart id="jon-sodu" anchor={[LOS.na[2]![0] + 26, LOS.na[2]![1]]}>
          {LOS.na.map(([x, y], i) => (
            <Plus key={i} x={x} y={clamp(y, 60, 306)} r={8} kolor={KOL_NA} znak="+" />
          ))}
        </SvgPart>
      )}
      {ca > 0 && (
        <SvgPart id="jon-wapnia" anchor={[paraXY(0)[0], paraXY(0)[1] - 34]}>
          {Array.from({ length: ca }, (_, j) => {
            const [x, y] = det ? CA_WOLNE[j]! : paraXY(j);
            return <Plus key={j} x={x} y={y} r={13} kolor={KOL_CA} znak="2+" />;
          })}
          {det && (
            <text x={24} y={330} fontSize={22} fontWeight={700} fill={C.text} fontFamily={FONT}>
              Ca²⁺ zostaje w roztworze – bez osadu
            </text>
          )}
        </SvgPart>
      )}

      {/* bilans i wniosek */}
      <SvgPart id="bilans" anchor={[572, 466]}>
        <rect x={8} y={440} width={584} height={156} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <text x={22} y={472} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`Aniony ${det ? "detergentu" : "mydła"}: ${N_AN} = ${gdzie} ${reszta} + osad ${osad}`}
        </text>
        <Wzor
          x={22}
          y={506}
          s={det ? (ca > 0 ? "C12H25OSO3⁻ i Ca²⁺ – sól rozpuszczalna" : "C12H25OSO3Na → C12H25OSO3⁻ + Na⁺") : ca > 0 ? "2C17H35COO⁻ + Ca²⁺ → (C17H35COO)2Ca↓" : "C17H35COONa → C17H35COO⁻ + Na⁺"}
          size={22}
          color={ca > 0 && !det ? C.osad : C.muted}
        />
        <text x={22} y={546} fontSize={22} fontWeight={650} fill={etap >= 1 && ca === 0 ? C.accent : C.text} fontFamily={FONT}>
          {l1}
        </text>
        <text x={22} y={576} fontSize={22} fill={C.muted} fontFamily={FONT}>
          {l2}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

export default function CisTluszczeIMiceleMydla() {
  const widok = String(useSceneValue("widok", "upakowanie"));
  return widok === "micela" ? <Micela /> : <Upakowanie />;
}
