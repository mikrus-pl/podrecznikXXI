/**
 * Twierdzenie cosinusów i twierdzenie sinusów w dowolnym trójkącie (SVG) – zespół R3a, matematyka LO kl. III,
 * zakres rozszerzony: „Twierdzenie sinusów, twierdzenie cosinusów i twierdzenie odwrotne do Pitagorasa”,
 * „Trygonometria w polach figur, długościach odcinków i objętościach brył”.
 *
 * Tryby (`tryb`):
 *  „zawias” – dwa sztywne boki a = |CB| i b = |CA| połączone w wierzchołku C pod kątem γ (wierzchołek B przeciąga się
 *             wokół C). Trzeci bok c zamyka trójkąt. Przerywany trójkąt to ustawienie γ = 90° (Pitagoras: a² + b²).
 *             Pasek pod rysunkiem porównuje c² z a² + b²: różnica to poprawka −2ab·cos γ (ujemna dla kąta ostrego,
 *             dodatnia dla rozwartego). `wysokosc` – wysokość h z B na prostą CA i odcinek x = a·cos γ z dowodu
 *             (dla kąta rozwartego spodek leży na przedłużeniu boku CA).
 *  „okrag”  – trójkąt ABC wpisany w okrąg o promieniu R; bok a = |BC| leży naprzeciw kąta α. Wierzchołek A przeciąga
 *             się po łuku: kąt α (wpisany, oparty na łuku BC) się nie zmienia, zmieniają się b, c, β, γ – a wszystkie
 *             trzy ilorazy bok : sinus kąta naprzeciw są równe średnicy 2R. `srednica` – średnica BD i trójkąt
 *             prostokątny BCD z dowodu (kąt przy D równy α albo 180° − α).
 *
 * Wszystkie długości i kąty liczone ze współrzędnych. Kolory: bok c / bok a naprzeciw badanego kąta i kąt – akcent,
 * wysokość – fiolet (P.y), odcinek x i średnica – błękit (P.x), poprawka dodatnia – P.warn.
 *
 * Elementy (id → YAML `parts`):
 *   zawias: "bok-a", "bok-b", "bok-c", "kat", "pitagoras", "wysokosc", "poprawka";
 *   okrag:  "okrag", "bok-a", "kat-alfa", "wierzcholek-a", "srednica", "kat-prosty", "ilorazy".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("zawias" | "okrag"), jedn (napis jednostki, domyślnie brak);
 *   zawias: a (3), b (5), gamma (stopnie, 5–175), wysokosc (bool), pitagoras (bool – przerywany trójkąt 90°, true);
 *   okrag:  R (promień okręgu opisanego, 5), alfa (stopnie, 15–165), pa (położenie A na okręgu w stopniach, 90),
 *           srednica (bool).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba } from "./plansza";
import { useTween } from "./wspolne-2d";
import { useDrag } from "./zegar-skoki-wspolne";
import { Label, RAD, RightMark, angleOf, arcPath, stopnie } from "./trygonometria-trojkata-wspolne";
import { Naglowek, Panel, Uchwyt, clamp, num, sinCos, useKadr, wybor, wysPanelu, type Wiersz } from "./okrag-jednostkowy-i-sinusoida-wspolne";

const BG = "#0b0a1c";
const rowne = (v: number, d = 3) => (Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-6 ? "=" : "≈");
const l2 = (v: number) => liczba(v, 2);
const l3 = (v: number) => liczba(v, 3);

export default function TrojkatSinusowICosinusow() {
  const tryb = wybor(useSceneValue<unknown>("tryb", "zawias"), ["zawias", "okrag"] as const, "zawias");
  return tryb === "okrag" ? <Okrag /> : <Zawias />;
}

/* ───────────────────────── twierdzenie cosinusów: zawias ───────────────────────── */

function Zawias() {
  const scene = useScene();
  const a = clamp(num(useSceneValue<unknown>("a", 3), 3), 0.5, 100);
  const b = clamp(num(useSceneValue<unknown>("b", 5), 5), 0.5, 100);
  const gIn = clamp(num(useSceneValue<unknown>("gamma", 60), 60), 5, 175);
  const wysokosc = !!useSceneValue("wysokosc", false);
  const pitagoras = useSceneValue<unknown>("pitagoras", true) !== false;
  const jedn = String(useSceneValue("jedn", "") ?? "");
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const [g] = useTween([gIn], 10, scene.motion > 0) as [number];

  const [, cg] = sinCos(gIn);
  const suma = a * a + b * b;
  const popr = -2 * a * b * cg;
  const c2 = suma + popr;
  const c = Math.sqrt(c2);
  const c2calk = Math.abs(c2 - Math.round(c2)) < 1e-6;
  const cTxt = Math.abs(c - Math.round(c)) < 1e-6 ? `c = ${liczba(Math.round(c))}` : c2calk ? `c = √${liczba(Math.round(c2))} ≈ ${l2(c)}` : `c ≈ ${l2(c)}`;
  const rodzaj = Math.abs(gIn - 90) < 1e-9 ? "prosty" : gIn < 90 ? "ostry" : "rozwarty";
  const j = jedn ? ` ${jedn}` : "";

  const rows: Wiersz[] = [
    { t: `a² + b² = ${l2(a * a)} + ${l2(b * b)} = ${l2(suma)}`, part: "pitagoras" },
    {
      t: (
        <>
          <tspan>{`−2ab·cos γ ${rowne(cg)} −${l2(2 * a * b)} · ${cg < 0 ? `(${l3(cg)})` : l3(cg)} ${rowne(popr, 2)} `}</tspan>
          <tspan fill={popr > 1e-9 ? P.warn : popr < -1e-9 ? P.x : P.muted}>{`${popr > 1e-9 ? "+" : ""}${l2(popr)}`}</tspan>
        </>
      ),
      part: "poprawka",
      znacznik: true,
    },
    { t: `c² ${rowne(c2, 2)} ${l2(c2)},  ${cTxt}${j}`, c: P.accent, part: "bok-c" },
  ];
  if (wysokosc) rows.push({ t: `x = a·cos γ ${rowne(a * cg, 2)} ${l2(a * cg)},  c² = h² + (b − x)²`, c: P.muted, part: "wysokosc" });

  /* układ: trójkąt u góry (albo po lewej), pasek c² pod nim, ramka z rachunkiem */
  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  const bok = !tel && W >= 700;
  const panW = bok ? clamp(W * 0.4, 290, 380) : W - 24;
  const regL = 26;
  const regR = bok ? W - panW - 34 : W - 26;
  const barH = 20;
  const barY = bok ? H - 54 : H - panelH - 54;
  const regT = headH + 26;
  const regB = barY - (wysokosc ? 52 : 44);
  const s = Math.min((regR - regL) / (a + b), (regB - regT) / a);
  const Cx = regL + (regR - regL - (a + b) * s) / 2 + a * s;
  const Cy = regB;
  const P2 = (x: number, y: number): [number, number] => [Cx + x * s, Cy - y * s];
  const [Ax, Ay] = P2(b, 0);
  const gr = g * RAD;
  const [Bx, By] = P2(a * Math.cos(gr), a * Math.sin(gr));
  const [B9x, B9y] = P2(0, a);
  const [Dx] = P2(a * Math.cos(gr), 0);

  const drag = useDrag(ref, (pt) => {
    let v = angleOf(Cx, Cy, pt.x, pt.y);
    if (v > 270) v = 5;
    v = clamp(v, 5, 175);
    const k15 = Math.round(v / 15) * 15;
    const w = Math.abs(v - k15) < 3 ? clamp(k15, 5, 175) : Math.round(v);
    if (w !== gIn) scene.setValue("gamma", w);
  });

  /* pasek: pełna szerokość = (a + b)² (największe możliwe c²) */
  const bx0 = regL;
  const bW = regR - regL;
  const ku = bW / (a + b) ** 2;
  const xs = bx0 + suma * ku;
  const xc = bx0 + c2 * ku;
  const arcR = clamp(a * s * 0.28, 18, 34);
  const mid = (g / 2) * RAD;
  const jedLbl = (v: number) => `${liczba(v, 2)}${j}`;
  const nB = [Math.cos(gr + Math.PI / 2), Math.sin(gr + Math.PI / 2)]; // normalna do boku a (układ matematyczny)
  const strA = gIn > 90 ? -1 : 1; // podpis boku a po stronie, po której nie ma wysokości h

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trójkąt o bokach ${l2(a)} i ${l2(b)} oraz kącie ${stopnie(gIn)} między nimi: trzeci bok ${l2(c)}`}>
      <Naglowek l1={`γ = ${stopnie(gIn)}:  c² = a² + b² − 2ab·cos γ`} l2={`kąt ${rodzaj}: c² ${rodzaj === "prosty" ? "=" : rodzaj === "ostry" ? "<" : ">"} a² + b²${rodzaj === "prosty" ? " (Pitagoras)" : ""}`} fs={fs} tel={tel} />

      {pitagoras && rodzaj !== "prosty" && (
        <SvgPart id="pitagoras">
          <line x1={Cx} y1={Cy} x2={B9x} y2={B9y} stroke={P.dim} strokeWidth={1.6} strokeDasharray="5 6" />
          <line x1={Ax} y1={Ay} x2={B9x} y2={B9y} stroke={P.dim} strokeWidth={1.6} strokeDasharray="5 6" />
          <RightMark x={Cx} y={Cy} d1={[1, 0]} d2={[0, -1]} size={10} color={P.dim} />
        </SvgPart>
      )}
      {wysokosc && (
        <SvgPart id="wysokosc">
          {(Dx < Cx - 1 || Dx > Ax + 1) && <line x1={Dx < Cx ? Dx : Ax} y1={Cy} x2={Dx < Cx ? Cx : Dx} y2={Cy} stroke={P.faint} strokeWidth={1.6} strokeDasharray="4 5" />}
          <line x1={Bx} y1={By} x2={Dx} y2={Cy} stroke={P.y} strokeWidth={2.4} strokeDasharray="6 4" />
          <line x1={Cx} y1={Cy + 7} x2={Dx} y2={Cy + 7} stroke={P.x} strokeWidth={4} strokeLinecap="round" />
          {Math.abs(Dx - Cx) > 26 && (
            <Label x={(Cx + Dx) / 2} y={Cy + 21} color={P.x} size={fs - 2} italic>
              x
            </Label>
          )}
          {Math.abs(Cy - By) > 30 && (
            <Label x={Dx + (Dx < Cx ? -11 : 11)} y={(Cy + By) / 2} color={P.y} size={fs - 2} italic>
              h
            </Label>
          )}
          {Math.abs(Dx - Cx) > 12 && Math.abs(Cy - By) > 12 && <RightMark x={Dx} y={Cy} d1={[Dx > Cx ? -1 : 1, 0]} d2={[0, -1]} size={9} color={P.y} />}
        </SvgPart>
      )}
      <SvgPart id="kat">
        <path d={arcPath(Cx, Cy, arcR, 0, g)} fill="none" stroke={P.accent} strokeWidth={2.4} />
        <Label x={Cx + (arcR + 14) * Math.cos(mid)} y={Cy - (arcR + 14) * Math.sin(mid)} color={P.accent} size={fs - 1}>
          γ
        </Label>
      </SvgPart>
      <SvgPart id="bok-b">
        <line x1={Cx} y1={Cy} x2={Ax} y2={Ay} stroke={P.text} strokeWidth={3.4} strokeLinecap="round" />
        <Label x={Ax - 8} y={Cy + 17} size={fs - 1} anchor="end">{`b = ${jedLbl(b)}`}</Label>
      </SvgPart>
      <SvgPart id="bok-a">
        <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke={P.text} strokeWidth={3.4} strokeLinecap="round" />
        <Label x={(Cx + Bx) / 2 + strA * nB[0]! * 16} y={(Cy + By) / 2 - strA * nB[1]! * 16} size={fs - 1} anchor={strA * nB[0]! < -0.3 ? "end" : strA * nB[0]! > 0.3 ? "start" : "middle"}>{`a = ${jedLbl(a)}`}</Label>
      </SvgPart>
      <SvgPart id="bok-c">
        <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
        <Label x={(Ax + Bx) / 2 + 12} y={(Ay + By) / 2 - 14} color={P.accent} size={fs - 1} anchor="start">{`c ${rowne(c, 2)} ${jedLbl(c)}`}</Label>
      </SvgPart>
      <g pointerEvents="none">
        <circle cx={Cx} cy={Cy} r={5} fill={P.text} />
        <circle cx={Ax} cy={Ay} r={4} fill={P.text} />
        <Label x={Cx - 12} y={Cy + 14} size={fs - 1} color={P.muted}>
          C
        </Label>
        <Label x={Ax + 12} y={Ay + 14} size={fs - 1} color={P.muted}>
          A
        </Label>
        <Label x={Bx + 18 * Math.cos(gr)} y={By - 18 * Math.sin(gr)} size={fs - 1} color={P.muted}>
          B
        </Label>
      </g>
      <Uchwyt x={Bx} y={By} handlers={drag.handlers} aria="Wierzchołek B – przeciągnij, żeby zmienić kąt γ" />

      {/* pasek: c² na tle a² + b² */}
      <SvgPart id="poprawka">
        <rect x={bx0} y={barY} width={bW} height={barH} rx={4} fill="rgba(242,241,248,0.05)" />
        <rect x={bx0} y={barY} width={Math.max(0, Math.min(xs, xc) - bx0)} height={barH} rx={4} fill={P.accent} fillOpacity={0.85} />
        {Math.abs(xc - xs) > 0.5 && <rect x={Math.min(xs, xc)} y={barY} width={Math.abs(xc - xs)} height={barH} fill={popr > 0 ? P.warn : P.x} fillOpacity={popr > 0 ? 0.85 : 0.35} stroke={popr > 0 ? P.warn : P.x} strokeWidth={1.2} strokeDasharray={popr > 0 ? undefined : "4 3"} />}
        <line x1={xs} y1={barY - 7} x2={xs} y2={barY + barH + 7} stroke={P.text} strokeWidth={2} />
        <g fontFamily={FONT} fontSize={fs - 2} pointerEvents="none">
          <text x={clamp(xs, bx0 + 40, bx0 + bW - 40)} y={barY - 12} textAnchor="middle" fill={P.text}>{`a² + b² = ${l2(suma)}`}</text>
          <text x={bx0} y={barY + barH + 19} fill={P.accent}>{`c² ${rowne(c2, 2)} ${l2(c2)}`}</text>
          {Math.abs(popr) > 1e-9 && (
            <text x={bx0 + bW} y={barY + barH + 19} textAnchor="end" fill={popr > 0 ? P.warn : P.x}>{`poprawka ${popr > 0 ? "+" : ""}${l2(popr)}`}</text>
          )}
        </g>
      </SvgPart>

      <Panel x={bok ? W - panW - 14 : 12} y={bok ? headH + (H - headH - panelH) / 2 - 8 : H - panelH - 8} w={panW} rows={rows} fs={fs - 1} rowH={rowH} />
    </SvgStage>
  );
}

/* ───────────────────────── twierdzenie sinusów: okrąg opisany ───────────────────────── */

/** Kąt (stopnie) przy wierzchołku V między półprostymi do P i Q. */
function katPrzy(V: [number, number], P1: [number, number], Q: [number, number]): number {
  const u = [P1[0] - V[0], P1[1] - V[1]];
  const w = [Q[0] - V[0], Q[1] - V[1]];
  const d = (u[0]! * w[0]! + u[1]! * w[1]!) / (Math.hypot(u[0]!, u[1]!) * Math.hypot(w[0]!, w[1]!));
  return Math.acos(clamp(d, -1, 1)) / RAD;
}

/** Łuk kąta przy wierzchołku V (ekran) między kierunkami do P i Q – po krótszej stronie. */
function lukPrzy(V: [number, number], P1: [number, number], Q: [number, number], r: number): { d: string; mx: number; my: number } {
  const a1 = angleOf(V[0], V[1], P1[0], P1[1]);
  const a2 = angleOf(V[0], V[1], Q[0], Q[1]);
  const span = (((a2 - a1) % 360) + 360) % 360;
  const [od, doK] = span <= 180 ? [a1, a2] : [a2, a1];
  const m = (od + ((((doK - od) % 360) + 360) % 360) / 2) * RAD;
  return { d: arcPath(V[0], V[1], r, od, doK), mx: V[0] + (r + 14) * Math.cos(m), my: V[1] - (r + 14) * Math.sin(m) };
}

function Okrag() {
  const scene = useScene();
  const Rj = clamp(num(useSceneValue<unknown>("R", 5), 5), 0.5, 100);
  const alfaIn = clamp(num(useSceneValue<unknown>("alfa", 45), 45), 15, 165);
  const paRaw = num(useSceneValue<unknown>("pa", 90), 90);
  const srednica = !!useSceneValue("srednica", false);
  const jedn = String(useSceneValue("jedn", "") ?? "");
  const { ref, W, H, tel } = useKadr();
  const fs = 15;
  const motion = scene.motion > 0;
  // A leży na łuku od C (α − 90°) do B (270° − α), z odstępem od końców
  const zakres = (al: number): [number, number] => [al - 90 + 8, 270 - al - 8];
  const [lo, hi] = zakres(alfaIn);
  const paIn = clamp(paRaw, lo, hi);
  const [alfa, pa] = useTween([alfaIn, paIn], 10, motion) as [number, number];

  /* liczby z wartości docelowych (współrzędne w jednostkach długości, oś y w górę) */
  const naOkregu = (d: number, r: number): [number, number] => [r * Math.cos(d * RAD), r * Math.sin(d * RAD)];
  const Bm = naOkregu(270 - alfaIn, Rj);
  const Cm = naOkregu(270 + alfaIn, Rj);
  const Am = naOkregu(paIn, Rj);
  const dl = (p: [number, number], q: [number, number]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const a = dl(Bm, Cm);
  const b = dl(Cm, Am);
  const c = dl(Am, Bm);
  const beta = katPrzy(Bm, Am, Cm);
  const gamma = katPrzy(Cm, Am, Bm);
  const j = jedn ? ` ${jedn}` : "";
  const iloraz = (bok: string, kat: string, dlug: number, k: number) => `${bok} : sin ${kat} ${rowne(dlug) === "=" && rowne(Math.sin(k * RAD)) === "=" ? "=" : "≈"} ${l3(dlug)} : ${l3(Math.sin(k * RAD))} ${rowne(dlug / Math.sin(k * RAD))} ${l3(dlug / Math.sin(k * RAD))}`;

  const rows: Wiersz[] = [
    { t: iloraz("a", "α", a, alfaIn), c: P.accent, part: "ilorazy", znacznik: true },
    { t: iloraz("b", "β", b, beta), part: "ilorazy" },
    { t: iloraz("c", "γ", c, gamma), part: "ilorazy" },
    { t: `średnica 2R = ${l3(2 * Rj)}${j}`, c: P.x, part: "srednica" },
  ];
  if (srednica)
    rows.push({
      t: alfaIn < 90 - 1e-9 ? `△BCD: kąt prosty przy C, przy D kąt α → sin α = a : 2R` : alfaIn > 90 + 1e-9 ? `△BCD: przy D kąt 180° − α, ten sam sinus` : "α = 90°: bok a sam jest średnicą",
      c: P.muted,
      part: "kat-prosty",
    });

  const rowH = 24;
  const headH = tel ? 54 : 62;
  const panelH = wysPanelu(rows.length, rowH);
  let R: number, cx: number, cy: number, panX: number, panY: number, panW: number;
  if (tel) {
    R = clamp(Math.min((W - 120) / 2, (H - headH - panelH - 70) / 2), 44, 120);
    cx = W / 2;
    cy = headH + 28 + R;
    panX = 12;
    panW = W - 24;
    panY = H - panelH - 8;
  } else {
    panW = clamp(W * 0.48, 300, 420);
    const availW = W - panW - 30;
    R = clamp(Math.min((availW - 90) / 2, (H - headH - 84) / 2), 60, 170);
    cx = 16 + availW / 2;
    cy = headH + (H - headH) / 2 - 2;
    panX = W - panW - 14;
    panY = Math.max(headH + 4, headH + (H - headH - panelH) / 2 - 6);
  }
  const ek = (d: number): [number, number] => [cx + R * Math.cos(d * RAD), cy - R * Math.sin(d * RAD)];
  const A = ek(pa);
  const B = ek(270 - alfa);
  const C = ek(270 + alfa);
  const D = ek(90 - alfa);

  const drag = useDrag(ref, (pt) => {
    let v = angleOf(cx, cy, pt.x, pt.y);
    if (v > 270) v -= 360;
    const k15 = Math.round(v / 15) * 15;
    const w = clamp(Math.abs(v - k15) < 3 ? k15 : Math.round(v), lo, hi);
    if (w !== paIn) scene.setValue("pa", w);
  });

  const lA = lukPrzy(A, B, C, 24);
  const lB = lukPrzy(B, A, C, 20);
  const lC = lukPrzy(C, A, B, 20);
  const lD = lukPrzy(D, B, C, 22);
  const jednC = (p: [number, number], q: [number, number]): [number, number] => {
    const m = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    return [(q[0] - p[0]) / m, (q[1] - p[1]) / m];
  };
  const na = (d: number, o: number): [number, number] => [cx + (R + o) * Math.cos(d * RAD), cy - (R + o) * Math.sin(d * RAD)];
  const [eAx, eAy] = na(pa, 20);
  const [eBx, eBy] = na(270 - alfa, 18);
  const [eCx, eCy] = na(270 + alfa, 18);
  const [eDx, eDy] = na(90 - alfa, 18);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trójkąt wpisany w okrąg o promieniu ${l2(Rj)}: bok a = ${l2(a)} naprzeciw kąta ${stopnie(alfaIn)}`}>
      <Naglowek l1={`α = ${stopnie(alfaIn)}:  a : sin α = 2R`} l2={`β ${rowne(beta, 1)} ${stopnie(beta)},  γ ${rowne(gamma, 1)} ${stopnie(gamma)}  – przeciągnij A`} fs={fs} tel={tel} />
      <SvgPart id="okrag" anchor={na(200, 0)}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.faint} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={3} fill={P.muted} />
        <Label x={cx - 11} y={cy - 9} size={fs - 2} color={P.muted}>
          O
        </Label>
      </SvgPart>
      {srednica && (
        <>
          <SvgPart id="srednica">
            <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={P.x} strokeWidth={2.4} strokeDasharray="7 5" />
            <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke={P.x} strokeWidth={1.8} strokeOpacity={0.85} />
            <circle cx={D[0]} cy={D[1]} r={5} fill={BG} stroke={P.x} strokeWidth={2.2} />
            <Label x={eDx} y={eDy} size={fs - 1} color={P.x}>
              D
            </Label>
            <Label x={(B[0] + D[0]) / 2 + 13} y={(B[1] + D[1]) / 2 - 13} size={fs - 2} color={P.x}>
              2R
            </Label>
          </SvgPart>
          {Math.abs(alfaIn - 90) > 1 && (
            <SvgPart id="kat-prosty">
              <RightMark x={C[0]} y={C[1]} d1={jednC(C, B)} d2={jednC(C, D)} size={11} color={P.x} />
              <path d={lD.d} fill="none" stroke={P.accent} strokeWidth={2} />
              <Label x={lD.mx} y={lD.my} size={fs - 3} color={P.accent}>
                {alfaIn < 90 ? "α" : "180° − α"}
              </Label>
            </SvgPart>
          )}
        </>
      )}
      <g>
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.text} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={A[0]} y1={A[1]} x2={C[0]} y2={C[1]} stroke={P.text} strokeWidth={2.8} strokeLinecap="round" />
        <path d={lB.d} fill="none" stroke={P.muted} strokeWidth={1.6} />
        <path d={lC.d} fill="none" stroke={P.muted} strokeWidth={1.6} />
        <Label x={lB.mx} y={lB.my} size={fs - 2} color={P.muted}>
          β
        </Label>
        <Label x={lC.mx} y={lC.my} size={fs - 2} color={P.muted}>
          γ
        </Label>
        <Label x={(A[0] + B[0]) / 2 - 10} y={(A[1] + B[1]) / 2 - 10} size={fs - 2} italic>
          c
        </Label>
        <Label x={(A[0] + C[0]) / 2 + 10} y={(A[1] + C[1]) / 2 - 10} size={fs - 2} italic>
          b
        </Label>
      </g>
      <SvgPart id="bok-a">
        <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" />
        <Label x={(B[0] + C[0]) / 2} y={B[1] + (alfaIn > 150 ? -15 : 15)} size={fs - 1} color={P.accent}>{`a ${rowne(a)} ${l3(a)}${j}`}</Label>
      </SvgPart>
      <SvgPart id="kat-alfa">
        <path d={lA.d} fill="none" stroke={P.accent} strokeWidth={2.4} />
        <Label x={lA.mx} y={lA.my} size={fs - 1} color={P.accent}>
          α
        </Label>
      </SvgPart>
      <g pointerEvents="none">
        <circle cx={B[0]} cy={B[1]} r={4.5} fill={P.text} />
        <circle cx={C[0]} cy={C[1]} r={4.5} fill={P.text} />
        <Label x={eBx} y={eBy} size={fs - 1} color={P.muted}>
          B
        </Label>
        <Label x={eCx} y={eCy} size={fs - 1} color={P.muted}>
          C
        </Label>
      </g>
      <SvgPart id="wierzcholek-a">
        <Label x={eAx} y={eAy} size={fs} color={P.accent}>
          A
        </Label>
      </SvgPart>
      <Uchwyt x={A[0]} y={A[1]} handlers={drag.handlers} aria="Wierzchołek A – przeciągnij po okręgu" />
      <Panel x={panX} y={panY} w={panW} rows={rows} fs={tel ? fs - 2 : fs - 1} rowH={rowH} />
    </SvgStage>
  );
}
