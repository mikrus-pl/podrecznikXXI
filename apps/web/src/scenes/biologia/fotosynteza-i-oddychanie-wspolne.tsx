/**
 * Wspólne rzeczy sceny `biologia/fotosynteza-i-oddychanie` (SVG, bez three.js – plik pomocniczy, nie scena):
 * - `P` – kolory (to samo znaczenie = ten sam kolor w każdym widoku: światło, CO₂, woda, tlen, glukoza, zieleń),
 * - model: `tempoFotosyntezy` (czynnik ograniczający – tempo wyznacza składnik, którego jest najmniej),
 *   `ODDYCHANIE` (stałe, umowne tempo oddychania),
 * - drobne rysunki: `Napis`, `Strzalka`, `Romb`, `wzdluz` (punkt na łamanej),
 * - `WidokNazw` – krótki widok systematyki: dwuimienne nazwy gatunków z tabeli w lekcji.
 */
import type { ReactNode } from "react";
import { SvgPart, useScene } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";

export const P = {
  lisc: "#5fae62", // zielone komórki, chloroplasty, chlorofil
  liscCiemny: "#2f6b3c",
  skorka: "#a9d596",
  swiatlo: "#f6e9a8",
  co2: B.violet, // jak HCO₃⁻/CO₂ w scenie „transport we krwi”
  woda: B.cyan,
  tlen: "#e8707a", // jak tlen w scenie „transport we krwi”
  glukoza: B.sun, // żółte romby – jak tam
  oddychanie: "#ee9a78",
} as const;

/** Napisy w jednostkach planszy 600 × 600 (na telefonie 600 j. ≈ 340 px, więc 23 j. ≈ 13 px). */
export const FS = { big: 26, txt: 23, small: 21 } as const;

export type Pt = [number, number];

/** Umowne, stałe tempo oddychania liścia (w tych samych jednostkach co tempo fotosyntezy: 100 = największe). */
export const ODDYCHANIE = 10;

export type Czynnik = "swiatlo" | "co2" | "woda";
export const NAZWA_CZYNNIKA: Record<Czynnik, string> = { swiatlo: "światło", co2: "CO₂", woda: "woda" };

/**
 * Tempo fotosyntezy w procentach największego. Model czynnika ograniczającego: o tempie decyduje ten składnik,
 * którego jest najmniej – dokładanie pozostałych nic nie daje, dopóki nie przybędzie brakującego.
 */
export function tempoFotosyntezy(swiatlo: number, co2: number, woda: number) {
  const v: Record<Czynnik, number> = { swiatlo: clamp(swiatlo, 0, 100), co2: clamp(co2, 0, 100), woda: clamp(woda, 0, 100) };
  const tempo = Math.min(v.swiatlo, v.co2, v.woda);
  const ogranicza = tempo >= 100 ? [] : (Object.keys(v) as Czynnik[]).filter((k) => v[k] === tempo);
  return { tempo, ogranicza, v };
}

export function Napis({
  x,
  y,
  children,
  anchor = "start",
  color = B.muted,
  size = FS.txt,
  weight = 400,
  italic = false,
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  weight?: number;
  italic?: boolean;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fontStyle={italic ? "italic" : undefined} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

/** Strzałka z grotem od a do b. */
export function Strzalka({ a, b, color, width = 3, opacity = 1, dash }: { a: Pt; b: Pt; color: string; width?: number; opacity?: number; dash?: string }) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 9 + width * 1.2;
  const bx = b[0] - Math.cos(ang) * h * 0.8;
  const by = b[1] - Math.sin(ang) * h * 0.8;
  const p1: Pt = [b[0] - Math.cos(ang - 0.45) * h * 1.5, b[1] - Math.sin(ang - 0.45) * h * 1.5];
  const p2: Pt = [b[0] - Math.cos(ang + 0.45) * h * 1.5, b[1] - Math.sin(ang + 0.45) * h * 1.5];
  return (
    <g opacity={opacity} pointerEvents="none">
      <line x1={a[0]} y1={a[1]} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dash} />
      <polygon points={`${b[0]},${b[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={color} />
    </g>
  );
}

/** Romb – cząsteczka glukozy (umownie). */
export function Romb({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return <rect x={x - r} y={y - r} width={2 * r} height={2 * r} transform={`rotate(45 ${x} ${y})`} fill={P.glukoza} stroke="rgba(0,0,0,0.35)" />;
}

/** Punkt na łamanej dla ułamka drogi f (0…1). */
export function wzdluz(pts: Pt[], f: number): Pt {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const d = clamp(f, 0, 1) * L[L.length - 1]!;
  for (let i = 1; i < pts.length; i++) {
    if (d <= L[i]! || i === pts.length - 1) {
      const u = clamp((d - L[i - 1]!) / (L[i]! - L[i - 1]! || 1), 0, 1);
      return [pts[i - 1]![0] + (pts[i]![0] - pts[i - 1]![0]) * u, pts[i - 1]![1] + (pts[i]![1] - pts[i - 1]![1]) * u];
    }
  }
  return pts[0]!;
}

/* ───── systematyka: nazwy dwuimienne (tabela z lekcji) ───── */

export const GATUNKI = [
  { id: "wilk", pl: "wilk szary", rodzaj: "Canis", epitet: "lupus" },
  { id: "pies", pl: "pies domowy", rodzaj: "Canis", epitet: "familiaris" },
  { id: "sosna", pl: "sosna zwyczajna", rodzaj: "Pinus", epitet: "sylvestris" },
  { id: "kosodrzewina", pl: "sosna górska", rodzaj: "Pinus", epitet: "mugo" },
  { id: "czlowiek", pl: "człowiek rozumny", rodzaj: "Homo", epitet: "sapiens" },
  { id: "mniszek", pl: "mniszek lekarski", rodzaj: "Taraxacum", epitet: "officinale" },
] as const;

const C_RODZAJ = B.accent;
const C_EPITET = B.cyan;

/** Widok „nazwy”: wybrany gatunek rozłożony na nazwę rodzajową i epitet; karty z tym samym rodzajem się podświetlają. */
export function WidokNazw({ gatunek }: { gatunek: string }) {
  const scene = useScene();
  const g = GATUNKI.find((q) => q.id === gatunek) ?? GATUNKI[0];
  const krewni = GATUNKI.filter((q) => q.rodzaj === g.rodzaj && q.id !== g.id);
  // szerokość wyrazu w przybliżeniu (krój Inter, kursywa pogrubiona): 0,56 wysokości pisma na znak
  const fs = 44;
  const wR = g.rodzaj.length * fs * 0.56;
  const wE = g.epitet.length * fs * 0.56;
  const gap = 16;
  const x0 = 300 - (wR + gap + wE) / 2;
  const xR = x0 + wR / 2;
  const xE = x0 + wR + gap + wE / 2;
  return (
    <>
      <Napis x={300} y={44} anchor="middle" color={B.muted} size={FS.txt}>
        {g.pl}
      </Napis>
      <SvgPart id="rodzaj" anchor={[x0 - 26, 96]}>
        <rect x={x0 - 8} y={64} width={wR + 16} height={62} rx={12} fill={C_RODZAJ} fillOpacity={0.1} />
        <Napis x={xR} y={110} anchor="middle" color={C_RODZAJ} size={fs} weight={700} italic>
          {g.rodzaj}
        </Napis>
        <line x1={xR} y1={128} x2={150} y2={162} stroke={C_RODZAJ} strokeWidth={2} />
        <Napis x={150} y={188} anchor="middle" color={C_RODZAJ} size={FS.txt} weight={700}>
          nazwa rodzajowa
        </Napis>
        <Napis x={150} y={216} anchor="middle" size={FS.small}>
          „nazwisko” – wielką literą
        </Napis>
      </SvgPart>
      <SvgPart id="epitet" anchor={[x0 + wR + gap + wE + 26, 96]}>
        <rect x={x0 + wR + gap - 8} y={64} width={wE + 16} height={62} rx={12} fill={C_EPITET} fillOpacity={0.1} />
        <Napis x={xE} y={110} anchor="middle" color={C_EPITET} size={fs} weight={700} italic>
          {g.epitet}
        </Napis>
        <line x1={xE} y1={128} x2={450} y2={162} stroke={C_EPITET} strokeWidth={2} />
        <Napis x={450} y={188} anchor="middle" color={C_EPITET} size={FS.txt} weight={700}>
          epitet gatunkowy
        </Napis>
        <Napis x={450} y={216} anchor="middle" size={FS.small}>
          „imię” – małą literą
        </Napis>
      </SvgPart>

      {/* karty gatunków – kliknięcie wybiera gatunek */}
      {GATUNKI.map((q, i) => {
        const x = 16 + (i % 2) * 290;
        const y = 248 + Math.floor(i / 2) * 92;
        const wybrany = q.id === g.id;
        const krewny = q.rodzaj === g.rodzaj;
        return (
          <g
            key={q.id}
            role="button"
            tabIndex={0}
            aria-label={`${q.pl}: ${q.rodzaj} ${q.epitet}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (!wybrany) scene.setValue("gatunek", q.id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (!wybrany) scene.setValue("gatunek", q.id);
              }
            }}
          >
            <rect x={x} y={y} width={278} height={80} rx={14} fill={krewny ? C_RODZAJ : "#ffffff"} fillOpacity={krewny ? 0.1 : 0.04} stroke={krewny ? C_RODZAJ : B.line} strokeWidth={wybrany ? 3 : 1.5} />
            <Napis x={x + 16} y={y + 31} color={B.muted} size={FS.small}>
              {q.pl}
            </Napis>
            <text x={x + 16} y={y + 63} fontSize={FS.txt} fontWeight={700} fontStyle="italic" fontFamily={FONT} pointerEvents="none">
              <tspan fill={krewny ? C_RODZAJ : B.text}>{q.rodzaj}</tspan>
              <tspan fill={wybrany ? C_EPITET : B.text}> {q.epitet}</tspan>
            </text>
          </g>
        );
      })}

      <Napis x={300} y={556} anchor="middle" color={B.text} size={FS.txt} weight={700}>
        {krewni.length > 0 ? `Ten sam rodzaj ${g.rodzaj} – bliscy krewni:` : `W tej tabeli nie ma drugiego gatunku`}
      </Napis>
      <Napis x={300} y={586} anchor="middle" color={krewni.length > 0 ? C_RODZAJ : B.text} size={FS.txt} weight={krewni.length > 0 ? 400 : 700}>
        {krewni.length > 0 ? `${g.pl} i ${krewni.map((k) => k.pl).join(", ")}` : `z rodzaju ${g.rodzaj}.`}
      </Napis>
    </>
  );
}
