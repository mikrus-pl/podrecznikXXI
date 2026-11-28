/**
 * Laboratorium pól wielokątów – cięcie i podwajanie (SVG, na kratce).
 *
 * Jedna scena, pięć trybów (`figura`):
 * - „wysokosc” – trójkąt o stałej podstawie a; wierzchołek C jeździ po prostej równoległej do podstawy
 *   (przeciąganie albo suwak `c`): ostrokątny → prostokątny → rozwartokątny (wysokość spada na przedłużenie
 *   podstawy), a wysokość i pole się nie zmieniają; `wszystkie` dorysowuje dwie pozostałe wysokości,
 * - „rownoleglobok” – odcięty wzdłuż wysokości trójkąt przesuwa się na drugą stronę (suwak `ruch`, albo przeciągnij
 *   kawałek) → prostokąt a × h; `s` = przesunięcie górnego boku (pochylenie),
 * - „trojkat” – kopia trójkąta obraca się o 180° wokół środka boku BC → równoległobok a × h, więc P = a · h : 2,
 * - „trapez” – kopia trapezu obraca się o 180° wokół środka ramienia → równoległobok o podstawie a + b,
 * - „romb” – ramka e × f wokół rombu; cztery narożne trójkąty obracają się (o 180° wokół środków boków rombu)
 *   i przykrywają romb dokładnie → romb to połowa ramki, P = e · f : 2.
 * Wszędzie podstawa jest niebieska, wysokość fioletowa, a to, co się rusza – w kolorze akcentu.
 *
 * Elementy (id → YAML `parts`): podstawa, wysokosc, wierzcholek, prosta, przedluzenie, inne-wysokosci, kawalek, bok,
 * kopia, ramka, romb, przekatne, narozniki, wzor.
 * Stan / params: figura ("wysokosc" | "rownoleglobok" | "trojkat" | "trapez" | "romb"), ruch (0–100 %: przesunięcie
 * albo obrót), c (położenie wierzchołka C w kratkach), cmin, cmax (zakres C), wszystkie (trzy wysokości),
 * a, h (podstawa i wysokość w kratkach), s, smax (pochylenie równoległoboku), b, d (górna podstawa trapezu
 * i jej przesunięcie), e, f (przekątne rombu), pole (false = w trybie „wysokosc” bez wzoru na pole), kratka (ile jednostek ma bok kratki, np. 5), jedn ("cm", "m"…).
 */
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import {
  FONT,
  P,
  liczba,
  svgPoint,
  useElementSize,
  viewWidth,
} from "./plansza";
import {
  K,
  Kratka,
  KatProsty,
  Napis,
  dl,
  dopasuj,
  jednostkowy,
  mid,
  obwiednia,
  pole,
  rot,
  sciezka,
  spodek,
  useTween,
  type Pt,
} from "./laboratorium-pol-wspolne";

type Figura = "wysokosc" | "rownoleglobok" | "trojkat" | "trapez" | "romb";
const FIGURY: Figura[] = [
  "wysokosc",
  "rownoleglobok",
  "trojkat",
  "trapez",
  "romb",
];

const H = 440;
const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const probki = (lo: number, hi: number, n = 9) =>
  Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1));

/* ───────── geometria trybów (w kratkach, oś y do góry) ───────── */

const trojkat = (a: number, h: number, c: number): Pt[] => [
  [0, 0],
  [a, 0],
  [c, h],
];
/** kopia obracana zgodnie z ruchem wskazówek zegara wokół środka boku BC */
const kopiaTrojkata = (a: number, h: number, c: number, t: number): Pt[] => {
  const m = mid([a, 0], [c, h]);
  return trojkat(a, h, c).map((p) => rot(p, m, -Math.PI * t));
};
const trapez = (a: number, b: number, h: number, d: number): Pt[] => [
  [0, 0],
  [a, 0],
  [d + b, h],
  [d, h],
];
const kopiaTrapezu = (
  a: number,
  b: number,
  h: number,
  d: number,
  t: number,
): Pt[] => {
  const m = mid([a, 0], [d + b, h]);
  return trapez(a, b, h, d).map((p) => rot(p, m, -Math.PI * t));
};
/** romb o przekątnych e (pozioma) i f (pionowa) w ramce [0,e]×[0,f] */
const romb = (e: number, f: number): Pt[] => [
  [e / 2, 0],
  [e, f / 2],
  [e / 2, f],
  [0, f / 2],
];
const narozniki = (e: number, f: number, t: number): Pt[][] => {
  const r = romb(e, f);
  const rogi: Pt[] = [
    [e, 0],
    [e, f],
    [0, f],
    [0, 0],
  ];
  // narożnik i leży między wierzchołkami rombu r[i] i r[i+1]
  return rogi.map((rog, i) => {
    const p = r[i]!;
    const q = r[(i + 1) % 4]!;
    const m = mid(p, q);
    return [p, rog, q].map((x) => rot(x, m, Math.PI * t));
  });
};
const srodek = (pts: Pt[]): Pt => [
  pts.reduce((s, p) => s + p[0], 0) / pts.length,
  pts.reduce((s, p) => s + p[1], 0) / pts.length,
];

/** Rodzaj trójkąta po iloczynach skalarnych przy wierzchołkach. */
function rodzaj(
  a: number,
  h: number,
  c: number,
): { nazwa: string; gdzie: "A" | "B" | "C" | null } {
  const eps = 1e-6 * (a * a + h * h);
  const dA = a * c;
  const dB = a * (a - c);
  const dC = -c * (a - c) + h * h;
  const list: [number, "A" | "B" | "C"][] = [
    [dA, "A"],
    [dB, "B"],
    [dC, "C"],
  ];
  const tepy = list.find(([v]) => v < -eps);
  if (tepy) return { nazwa: "rozwartokątny", gdzie: tepy[1] };
  const prosty = list.find(([v]) => Math.abs(v) <= eps);
  if (prosty) return { nazwa: "prostokątny", gdzie: prosty[1] };
  return { nazwa: "ostrokątny", gdzie: null };
}

/** Rozmiar czcionki, żeby wiersz zmieścił się w szerokości. */
const fsFit = (s: string, W: number, max = 19) =>
  Math.max(15, Math.min(max, (W - 24) / (s.length * 0.5)));

export default function LaboratoriumPol() {
  const scene = useScene();
  const fig = String(useSceneValue("figura", "wysokosc")) as Figura;
  const figura: Figura = FIGURY.includes(fig) ? fig : "wysokosc";
  const kr = Number(useSceneValue("kratka", 1)) || 1;
  const jedn = String(useSceneValue("jedn", "cm"));
  const a = Number(useSceneValue("a", figura === "trapez" ? 10 : 6));
  const h = Number(useSceneValue("h", figura === "trapez" ? 5 : 4));
  const cmin = Number(useSceneValue("cmin", -4));
  const cmax = Number(useSceneValue("cmax", a + 4));
  const smax = Number(useSceneValue("smax", a));
  const e = Number(useSceneValue("e", 6));
  const f = Number(useSceneValue("f", 4));
  const d = Number(useSceneValue("d", 2));
  const wszystkie = !!useSceneValue("wszystkie", false);
  const pokazPole = useSceneValue<boolean>("pole", true) !== false;
  const [ciagnie, setCiagnie] = useState<null | {
    co: "c" | "ruch";
    x0: number;
    v0: number;
  }>(null);
  const motion = scene.motion;

  const cCel = clamp(Number(useSceneValue("c", 2)), cmin, cmax);
  const bCel = clamp(Number(useSceneValue("b", 6)), 0, a);
  const c = useTween(cCel, ciagnie ? 0 : motion, cmax - cmin);
  const t = useTween(
    clamp(Number(useSceneValue("ruch", 0)) / 100, 0, 1),
    ciagnie ? 0 : motion,
    1,
  );
  const sCel = clamp(Number(useSceneValue("s", 3)), 0, smax);
  const s = useTween(sCel, motion, Math.max(1, smax));
  const b = useTween(bCel, motion, Math.max(1, a));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;

  /* ── obwiednia trybu: w „wysokosc” cały zakres szyny; w pozostałych – bieżący kształt z całym obrotem.
        Podczas przeciągania kadr jest zamrożony, a zmiany kadru przechodzą płynnie. ── */
  const pts: Pt[] = [];
  const ts = probki(0, 1, 13);
  if (figura === "wysokosc") {
    probki(cmin, cmax).forEach((cc) => {
      const tri = trojkat(a, h, cc);
      pts.push(...tri);
      if (wszystkie)
        pts.push(
          spodek(tri[0]!, tri[1]!, tri[2]!).f,
          spodek(tri[1]!, tri[0]!, tri[2]!).f,
        );
    });
  } else if (figura === "trojkat") {
    ts.forEach((tt) => pts.push(...kopiaTrojkata(a, h, cCel, tt)));
    pts.push(...trojkat(a, h, cCel));
  } else if (figura === "rownoleglobok") {
    pts.push([0, 0], [a + sCel, 0], [a + sCel, h], [0, h]);
  } else if (figura === "trapez") {
    ts.forEach((tt) =>
      pts.push(...trapez(a, bCel, h, d), ...kopiaTrapezu(a, bCel, h, d, tt)),
    );
  } else {
    ts.forEach((tt) => narozniki(e, f, tt).forEach((tr) => pts.push(...tr)));
    pts.push([0, 0], [e, f]);
  }
  const cel = obwiednia(pts);
  const zamrozona = useRef(cel);
  if (!ciagnie) zamrozona.current = cel;
  const bx = ciagnie ? zamrozona.current : cel;
  const box = {
    x0: useTween(bx.x0, motion, 4),
    x1: useTween(bx.x1, motion, 4),
    y0: useTween(bx.y0, motion, 4),
    y1: useTween(bx.y1, motion, 4),
  };
  const dolMargines = figura === "trapez" ? 86 : 46;
  const u = dopasuj(
    box,
    { l: 44, r: W - 44, t: 66, b: H - 84 - dolMargines },
    60,
  );
  const { S, X, Y, k } = u;

  /* ── przeciąganie ── */
  const naKratke = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    return p ? u.odwrotnie(p.x, p.y) : null;
  };
  const chwyt = (co: "c" | "ruch", v0: number) => ({
    onPointerDown: (ev: PointerEvent<SVGElement>) => {
      ev.stopPropagation();
      const q = naKratke(ev);
      if (!q) return;
      (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
      setCiagnie({ co, x0: q[0], v0 });
    },
    onPointerMove: (ev: PointerEvent<SVGElement>) => {
      if (!ciagnie || ciagnie.co !== co) return;
      const q = naKratke(ev);
      if (!q) return;
      if (co === "c") {
        const v = clamp(
          Math.round((ciagnie.v0 + q[0] - ciagnie.x0) * 2) / 2,
          cmin,
          cmax,
        );
        if (v !== Number(scene.state.c)) scene.setValue("c", v);
      } else {
        const v = clamp(
          Math.round((ciagnie.v0 + (q[0] - ciagnie.x0) / a) * 100),
          0,
          100,
        );
        if (v !== Number(scene.state.ruch)) scene.setValue("ruch", v);
      }
    },
    onPointerUp: () => setCiagnie(null),
    onPointerCancel: () => setCiagnie(null),
    onClick: (ev: { stopPropagation: () => void }) => ev.stopPropagation(),
  });

  /* ── wspólne elementy rysunku ── */
  const fillFig = "rgba(242,241,248,0.07)";
  const odc = (p: Pt, q: Pt, color: string, w = 4, dash?: string) => (
    <line
      x1={X(p[0])}
      y1={Y(p[1])}
      x2={X(q[0])}
      y2={Y(q[1])}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeDasharray={dash}
      pointerEvents="none"
    />
  );
  const fsL = narrow ? 19 : 18;
  const U = jedn;
  const U2 = `${jedn}²`;

  let rysunek: ReactNode = null;
  let gora = "";
  let linia1 = "";
  let linia2 = "";

  /** wysokość z wierzchołka C=(cx,h) na prostą podstawy y=0 (z przedłużeniem, gdy spodek poza [x0,x1]) */
  const wysokoscNaPodstawe = (
    cx: number,
    x0: number,
    x1: number,
    strona?: "l" | "p",
  ) => {
    const fo: Pt = [cx, 0];
    const poza = cx < x0 - 1e-6 || cx > x1 + 1e-6;
    const lewo = strona ? strona === "l" : cx > (x0 + x1) / 2;
    return (
      <>
        {poza && (
          <SvgPart
            id="przedluzenie"
            anchor={[X((cx + (cx < x0 ? x0 : x1)) / 2), Y(0) + 26]}
          >
            {odc(fo, [cx < x0 ? x0 : x1, 0], K.podstawa, 3, "7 7")}
          </SvgPart>
        )}
        <SvgPart
          id="wysokosc"
          anchor={[X(cx) + (lewo ? -26 : 26), Y(h * 0.78)]}
        >
          {odc([cx, h], fo, K.wysokosc, 4)}
          <KatProsty
            f={S(fo)}
            u={[cx > x1 ? -1 : 1, 0]}
            v={[0, 1]}
            color={K.wysokosc}
          />
          <Napis
            x={X(cx) + (lewo ? -12 : 12)}
            y={Y(h / 2)}
            anchor={lewo ? "end" : "start"}
            fill={K.wysokosc}
            size={fsL}
            weight={600}
          >
            h = {dl(h, kr)} {U}
          </Napis>
        </SvgPart>
      </>
    );
  };

  if (figura === "wysokosc" || figura === "trojkat") {
    const tri = trojkat(a, h, c);
    const [A, B, C] = tri as [Pt, Pt, Pt];
    const rz = rodzaj(a, h, c);
    const copy = kopiaTrojkata(a, h, c, t);
    const poza = c < -1e-6 || c > a + 1e-6;

    const inne =
      figura === "wysokosc" && wszystkie
        ? [
            { z: A, q: B, r: C },
            { z: B, q: A, r: C },
          ].map(({ z, q, r }, i) => {
            const { f: fo, s: sp } = spodek(z, q, r);
            const kon = sp < 0 ? q : sp > 1 ? r : null;
            const dir = jednostkowy(q, r);
            const wz = jednostkowy(fo, z);
            const uu: Pt = sp > 0.5 ? [-dir[0], -dir[1]] : dir;
            return (
              <g key={i}>
                {kon && odc(fo, kon, P.muted, 2.5, "6 6")}
                {odc(z, fo, K.wysokosc, 3, "2 6")}
                <KatProsty f={S(fo)} u={uu} v={wz} color={K.wysokosc} s={11} />
              </g>
            );
          })
        : null;

    rysunek = (
      <>
        {figura === "wysokosc" && (
          <SvgPart id="prosta" anchor={[X(box.x1) + 4, Y(h) - 22]}>
            <line
              x1={X(box.x0) - 30}
              x2={X(box.x1) + 30}
              y1={Y(h)}
              y2={Y(h)}
              stroke={P.muted}
              strokeWidth={2}
              strokeDasharray="3 7"
              strokeLinecap="round"
            />
          </SvgPart>
        )}
        {figura === "trojkat" && (
          <SvgPart id="kopia" anchor={S(srodek(copy))}>
            <path
              d={sciezka(copy, S)}
              fill={K.ruch}
              fillOpacity={0.2}
              stroke={K.ruch}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </SvgPart>
        )}
        <path
          d={sciezka(tri, S)}
          fill={fillFig}
          stroke={P.line}
          strokeWidth={2.5}
          strokeLinejoin="round"
          pointerEvents="none"
        />
        {inne && (
          <SvgPart id="inne-wysokosci" anchor={S(spodek(A, B, C).f)}>
            <g>{inne}</g>
          </SvgPart>
        )}
        <SvgPart id="podstawa" anchor={[X(a / 2) + 70, Y(0) + 30]}>
          {odc(A, B, K.podstawa, 5)}
          <Napis
            x={X(a / 2)}
            y={Y(0) + 24}
            fill={K.podstawa}
            size={fsL}
            weight={600}
          >
            a = {dl(a, kr)} {U}
          </Napis>
        </SvgPart>
        {wysokoscNaPodstawe(
          c,
          0,
          a,
          figura === "trojkat" ? (c < 0 ? "p" : "l") : undefined,
        )}
        <Napis x={X(0) - 4} y={Y(0) + 22} anchor="end" fill={P.muted} size={16}>
          A
        </Napis>
        <Napis
          x={X(a) + 4}
          y={Y(0) + 22}
          anchor="start"
          fill={P.muted}
          size={16}
        >
          B
        </Napis>
        <SvgPart id="wierzcholek" anchor={[X(c), Y(h) - 34]}>
          <circle
            cx={X(c)}
            cy={Y(h)}
            r={8}
            fill={P.text}
            stroke="rgba(10,9,26,0.9)"
            strokeWidth={2}
          />
          <Napis
            x={X(c) + 16}
            y={Y(h) - 14}
            anchor="start"
            fill={P.text}
            size={16}
            weight={600}
          >
            C
          </Napis>
        </SvgPart>
        <circle
          cx={X(c)}
          cy={Y(h)}
          r={24}
          fill="transparent"
          style={{ cursor: ciagnie ? "grabbing" : "grab", touchAction: "none" }}
          {...chwyt("c", c)}
        />
      </>
    );

    if (figura === "wysokosc") {
      gora = `trójkąt ${rz.nazwa}${rz.gdzie ? (rz.nazwa === "prostokątny" ? ` (kąt prosty przy ${rz.gdzie})` : ` (kąt rozwarty przy ${rz.gdzie})`) : ""}`;
      linia1 = poza
        ? "wysokość spada na przedłużenie podstawy"
        : rz.nazwa === "prostokątny"
          ? "wysokość to bok trójkąta (przyprostokątna)"
          : "wysokość leży wewnątrz trójkąta";
      linia2 = pokazPole
        ? `P = a · h : 2 = ${dl(a, kr)} · ${dl(h, kr)} : 2 = ${pole((a * h) / 2, kr)} ${U2}`
        : `h = ${dl(h, kr)} ${U} – przy każdym położeniu C`;
    } else {
      const prost = rz.nazwa === "prostokątny" && rz.gdzie !== "C";
      gora =
        t < 0.02
          ? "trójkąt i jego kopia (na razie leży na nim)"
          : t > 0.98
            ? prost
              ? "dwa trójkąty = prostokąt a × h"
              : "dwa trójkąty = równoległobok a × h"
            : `obracamy kopię: ${Math.round(t * 180)}°`;
      linia1 =
        t > 0.98
          ? `dwa trójkąty: a · h = ${dl(a, kr)} · ${dl(h, kr)} = ${pole(a * h, kr)} ${U2}`
          : `a = ${dl(a, kr)} ${U},  h = ${dl(h, kr)} ${U}`;
      linia2 = `jeden trójkąt: P = a · h : 2 = ${pole((a * h) / 2, kr)} ${U2}`;
    }
  } else if (figura === "rownoleglobok") {
    const ss = Math.min(s, smax);
    const dx = t * a;
    const kaw: Pt[] = [
      [dx, 0],
      [ss + dx, 0],
      [ss + dx, h],
    ];
    const reszta: Pt[] = [
      [ss, 0],
      [a, 0],
      [a + ss, h],
      [ss, h],
    ];
    const ghost: Pt[] = [
      [0, 0],
      [a, 0],
      [a + ss, h],
      [ss, h],
    ];
    const bokDl = Math.hypot(ss, h) * kr;
    const bokTxt =
      Math.abs(bokDl - Math.round(bokDl)) < 0.01
        ? liczba(bokDl)
        : `≈ ${liczba(bokDl, 1)}`;
    const mBok = mid(kaw[0]!, kaw[2]!);
    rysunek = (
      <>
        <path
          d={sciezka(ghost, S)}
          fill="none"
          stroke={P.faint}
          strokeWidth={2}
          strokeDasharray="6 6"
          pointerEvents="none"
        />
        <path
          d={sciezka(reszta, S)}
          fill={fillFig}
          stroke={P.line}
          strokeWidth={2.5}
          strokeLinejoin="round"
          pointerEvents="none"
        />
        {ss > 0.01 && (
          <>
            <SvgPart id="kawalek" anchor={S(srodek(kaw))}>
              <path
                d={sciezka(kaw, S)}
                fill={K.ruch}
                fillOpacity={0.22}
                stroke={K.ruch}
                strokeWidth={2.5}
                strokeLinejoin="round"
              />
            </SvgPart>
            <path
              d={sciezka(kaw, S)}
              fill="transparent"
              style={{
                cursor: ciagnie ? "grabbing" : "grab",
                touchAction: "none",
              }}
              {...chwyt("ruch", t)}
            />
            <SvgPart id="bok" anchor={[X(mBok[0]) - 30, Y(mBok[1]) - 26]}>
              {odc(kaw[0]!, kaw[2]!, P.text, 3)}
              {(t < 0.02 || t > 0.98) && (
                <Napis
                  x={X(mBok[0]) - 12}
                  y={Y(mBok[1]) + 4}
                  anchor="end"
                  fill={P.muted}
                  size={narrow ? 15 : 16}
                >
                  {bokTxt} {U}
                </Napis>
              )}
            </SvgPart>
          </>
        )}
        <SvgPart id="podstawa" anchor={[X(a / 2 + ss * t) + 74, Y(0) + 30]}>
          {odc([ss, 0], [a, 0], K.podstawa, 5)}
          {ss > 0.01 && odc([dx, 0], [ss + dx, 0], K.podstawa, 5)}
          <Napis
            x={X(a / 2 + ss * t)}
            y={Y(0) + 24}
            fill={K.podstawa}
            size={fsL}
            weight={600}
          >
            a = {dl(a, kr)} {U}
          </Napis>
        </SvgPart>
        {wysokoscNaPodstawe(ss, ss - 1, a, "p")}
      </>
    );
    gora =
      ss < 0.01
        ? "to już prostokąt – nie ma czego odcinać"
        : t < 0.02
          ? "równoległobok: tniemy wzdłuż wysokości"
          : t > 0.98
            ? "prostokąt a × h – to samo pole"
            : `przesuwamy odcięty trójkąt: ${Math.round(t * 100)}%`;
    linia1 = `a = ${dl(a, kr)} ${U},  h = ${dl(h, kr)} ${U}  (bok ${bokTxt} ${U} – niepotrzebny)`;
    linia2 = `P = a · h = ${dl(a, kr)} · ${dl(h, kr)} = ${pole(a * h, kr)} ${U2}`;
  } else if (figura === "trapez") {
    const tr = trapez(a, b, h, d);
    const cp = kopiaTrapezu(a, b, h, d, t);
    const gotowe = t > 0.98;
    rysunek = (
      <>
        <SvgPart id="kopia" anchor={S(srodek(cp))}>
          <path
            d={sciezka(cp, S)}
            fill={K.ruch}
            fillOpacity={0.2}
            stroke={K.ruch}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          {odc(cp[0]!, cp[1]!, K.podstawa, 4)}
          {b > 0.01 && odc(cp[2]!, cp[3]!, K.podstawa, 4)}
        </SvgPart>
        <path
          d={sciezka(tr, S)}
          fill={fillFig}
          stroke={P.line}
          strokeWidth={2.5}
          strokeLinejoin="round"
          pointerEvents="none"
        />
        <SvgPart id="podstawa" anchor={[X(a / 2) + 64, Y(0) + 30]}>
          {odc(tr[0]!, tr[1]!, K.podstawa, 5)}
          {b > 0.01 && odc(tr[2]!, tr[3]!, K.podstawa, 5)}
          <Napis
            x={X(a / 2)}
            y={Y(0) + 24}
            fill={K.podstawa}
            size={fsL}
            weight={600}
          >
            a = {dl(a, kr)} {U}
          </Napis>
          {b > 0.01 && (
            <Napis
              x={X(d + b / 2)}
              y={Y(h) - 22}
              fill={K.podstawa}
              size={fsL}
              weight={600}
            >
              b = {dl(b, kr)} {U}
            </Napis>
          )}
          {gotowe && b > 0.01 && (
            <>
              <Napis
                x={X(a + b / 2)}
                y={Y(0) + 24}
                fill={K.podstawa}
                size={fsL}
                weight={600}
              >
                b
              </Napis>
              <Napis
                x={X(d + b + a / 2)}
                y={Y(h) - 22}
                fill={K.podstawa}
                size={fsL}
                weight={600}
              >
                a
              </Napis>
            </>
          )}
          {gotowe && (
            <g>
              <path
                d={`M${X(0)},${Y(0) + 44} v8 H${X(a + b)} v-8`}
                fill="none"
                stroke={K.podstawa}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <Napis
                x={X((a + b) / 2)}
                y={Y(0) + 70}
                fill={K.podstawa}
                size={fsL}
                weight={700}
              >
                a + b = {dl(a + b, kr)} {U}
              </Napis>
            </g>
          )}
        </SvgPart>
        {wysokoscNaPodstawe(d, 0, a, "p")}
      </>
    );
    const nazwa =
      b < 0.01
        ? "trójkąt (b = 0)"
        : Math.abs(b - a) < 0.01
          ? "równoległobok (b = a)"
          : "trapez";
    gora =
      t < 0.02
        ? `${nazwa} i jego kopia`
        : gotowe
          ? b < 0.01
            ? "dwa trójkąty = równoległobok a × h"
            : "dwa trapezy = równoległobok o podstawie a + b"
          : `obracamy kopię: ${Math.round(t * 180)}°`;
    linia1 = gotowe
      ? `${b < 0.01 ? "dwa trójkąty" : "dwa trapezy"}: (a + b) · h = ${dl(a + b, kr)} · ${dl(h, kr)} = ${pole((a + b) * h, kr)} ${U2}`
      : `a = ${dl(a, kr)} ${U},  b = ${dl(b, kr)} ${U},  h = ${dl(h, kr)} ${U}`;
    linia2 = `P = (${dl(a, kr)} + ${dl(b, kr)}) · ${dl(h, kr)} : 2 = ${pole(((a + b) * h) / 2, kr)} ${U2}`;
  } else {
    const r = romb(e, f);
    const nar = narozniki(e, f, t);
    const O: Pt = [e / 2, f / 2];
    rysunek = (
      <>
        <SvgPart id="ramka" anchor={[X(e) + 4, Y(f) - 4]}>
          <rect
            x={X(0)}
            y={Y(f)}
            width={e * k}
            height={f * k}
            fill="none"
            stroke={P.muted}
            strokeWidth={2}
            strokeDasharray="7 6"
          />
        </SvgPart>
        <SvgPart id="romb" anchor={S([e * 0.3, f * 0.62])}>
          <path
            d={sciezka(r, S)}
            fill={fillFig}
            stroke={P.line}
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
        </SvgPart>
        <SvgPart id="narozniki" anchor={S(srodek(nar[0]!))}>
          {nar.map((tr, i) => (
            <path
              key={i}
              d={sciezka(tr, S)}
              fill={K.ruch}
              fillOpacity={0.22}
              stroke={K.ruch}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
          ))}
        </SvgPart>
        <SvgPart id="przekatne" anchor={[X(O[0]) + 26, Y(O[1]) + 26]}>
          {odc([0, f / 2], [e, f / 2], K.podstawa, 4)}
          {odc([e / 2, 0], [e / 2, f], K.wysokosc, 4)}
          <KatProsty f={S(O)} u={[1, 0]} v={[0, 1]} color={P.text} s={12} />
          <Napis
            x={X(e * 0.8)}
            y={Y(f / 2) + 18}
            fill={K.podstawa}
            size={fsL}
            weight={600}
          >
            e = {dl(e, kr)} {U}
          </Napis>
          <Napis
            x={X(e / 2) + 12}
            y={Y(f * 0.86)}
            anchor="start"
            fill={K.wysokosc}
            size={fsL}
            weight={600}
          >
            f = {dl(f, kr)} {U}
          </Napis>
        </SvgPart>
      </>
    );
    gora =
      t < 0.02
        ? "romb w ramce e × f"
        : t > 0.98
          ? "narożniki przykryły romb – romb to połowa ramki"
          : `obracamy narożniki: ${Math.round(t * 180)}°`;
    linia1 = `ramka: e · f = ${dl(e, kr)} · ${dl(f, kr)} = ${pole(e * f, kr)} ${U2}`;
    linia2 = `romb: P = e · f : 2 = ${pole((e * f) / 2, kr)} ${U2}`;
  }

  const fs1 = fsFit(linia1, W, 17);
  const fs2 = fsFit(linia2, W, 21);
  const fsG = fsFit(gora, W, 19);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${gora}. ${linia2}`}
      style={{ touchAction: ciagnie ? "none" : undefined }}
    >
      <Kratka W={W} H={H} u={u} />
      <text
        x={W / 2}
        y={32}
        textAnchor="middle"
        fontSize={fsG}
        fontWeight={600}
        fill={P.text}
        fontFamily={FONT}
        pointerEvents="none"
      >
        {gora}
      </text>
      {rysunek}
      <SvgPart id="wzor" anchor={[W - 30, H - 58]}>
        <rect
          x={10}
          y={H - 78}
          width={W - 20}
          height={68}
          rx={12}
          fill="rgba(10,9,26,0.78)"
          stroke={P.faint}
        />
        <text
          x={W / 2}
          y={H - 55}
          textAnchor="middle"
          fontSize={fs1}
          fill={P.muted}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {linia1}
        </text>
        <text
          x={W / 2}
          y={H - 25}
          textAnchor="middle"
          fontSize={fs2}
          fontWeight={700}
          fill={P.accent}
          fontFamily={FONT}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {linia2}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
