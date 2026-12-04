/**
 * Rozwój ryby kostnoszkieletowej (2D, SVG) – cztery etapy z lekcji `ryby-kostnoszkieletowe`, jeden pod drugim:
 *   1 zapłodnione jajo (ikra): zarodek w miękkiej osłonce, owinięty wokół kuli żółtka,
 *   2 larwa (wylęg) z woreczkiem żółtkowym: prawie przezroczysta, bez łusek, z fałdem płetwowym zamiast płetw,
 *   3 narybek: woreczek wchłonięty, płetwy i łuski ukształtowane – miniatura dorosłej ryby,
 *   4 dorosła ryba (okoń – ten sam rysunek co w scenie `biologia/ryba-przystosowania`).
 * Suwak `zoltko` pokazuje, co dzieje się między etapem 2 a 3: zapas w woreczku żółtkowym maleje (pole woreczka na
 * rysunku jest proporcjonalne do zapasu), a gdy się skończy, młoda ryba musi sama zdobywać pokarm.
 * Rysunki nie są w jednej skali – przy każdym etapie podana jest przybliżona wielkość (wartości dla okonia).
 *
 * Elementy (id → YAML `parts`): "ikra", "larwa", "woreczek-zoltkowy", "narybek", "dorosla-ryba".
 * Stan (`controls` / `state` / `params`):
 *   zoltko (100) – zapas w woreczku żółtkowym larwy w procentach, 0…100.
 * Zespół: B6c.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { useTween } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { Okon, R, T } from "./ryba-przystosowania-wspolne";

const W = 600;
const H = 600;

const PASY = [
  { id: "ikra", nazwa: "zapłodnione jajo (ikra)", y: 6, h: 116, wielkosc: "ok. 2 mm" },
  { id: "larwa", nazwa: "larwa z woreczkiem żółtkowym", y: 128, h: 142, wielkosc: "ok. 6 mm" },
  { id: "narybek", nazwa: "narybek", y: 276, h: 98, wielkosc: "ok. 2 cm" },
  { id: "dorosla-ryba", nazwa: "dorosła ryba", y: 380, h: 214, wielkosc: "ok. 25 cm" },
] as const;

/** Jajo: przejrzysta osłonka, żółtko i zarodek owinięty wokół żółtka. */
function Jajo({ cx, cy, r, zarodek = true }: { cx: number; cy: number; r: number; zarodek?: boolean }) {
  const rz = r * 0.56;
  const zx = cx + r * 0.06;
  const zy = cy + r * 0.1;
  const ro = rz + r * 0.17;
  // zarodek: łuk od głowy (u góry po lewej) wokół żółtka
  const a0 = (-150 * Math.PI) / 180;
  const a1 = (95 * Math.PI) / 180;
  const p = (a: number) => `${(zx + Math.cos(a) * ro).toFixed(1)},${(zy + Math.sin(a) * ro).toFixed(1)}`;
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={r} fill="#dff3ff" fillOpacity={0.1} stroke="#dff3ff" strokeOpacity={0.6} strokeWidth={Math.max(1.2, r * 0.05)} />
      <circle cx={zx} cy={zy} r={rz} fill={R.zoltko} fillOpacity={0.9} />
      {zarodek ? (
        <>
          <path d={`M${p(a0)} A${ro.toFixed(1)},${ro.toFixed(1)} 0 1 1 ${p(a1)}`} fill="none" stroke="#c9d3bd" strokeWidth={r * 0.22} strokeLinecap="round" />
          <circle cx={zx + Math.cos(a0) * ro} cy={zy + Math.sin(a0) * ro} r={r * 0.17} fill="#c9d3bd" />
          <circle cx={zx + Math.cos(a0) * ro - r * 0.02} cy={zy + Math.sin(a0) * ro} r={r * 0.09} fill={R.zrenica} />
        </>
      ) : (
        <circle cx={zx - r * 0.2} cy={zy - r * 0.34} r={r * 0.14} fill="#3a3528" />
      )}
    </g>
  );
}

/** Larwa (wylęg): ramka 0–320 × 0–96, głowa po lewej; `zoltko` 0–1 – zapas w woreczku żółtkowym. */
function Larwa({ zoltko, hl, owin }: { zoltko: number; hl: boolean; owin: (dzieci: ReactNode) => ReactNode }) {
  const s = Math.sqrt(clamp(zoltko, 0, 1)); // pole woreczka ∝ zapas
  return (
    <g>
      {/* fałd płetwowy – jedna ciągła błona zamiast osobnych płetw */}
      <path d="M72,24 C140,6 252,14 310,41 C252,68 150,76 86,58 Z" fill="#dff3ff" fillOpacity={0.1} stroke="#dff3ff" strokeOpacity={0.45} strokeWidth={1.3} pointerEvents="none" />
      {/* woreczek żółtkowy pod brzuchem */}
      {s > 0.05 &&
        owin(
          <g transform={`translate(66 52) scale(${s.toFixed(3)})`}>
            <ellipse cx={0} cy={14} rx={38} ry={24} fill={R.zoltko} fillOpacity={0.92} stroke={hl ? R.hl : "#f6e3a8"} strokeWidth={(hl ? 3.2 : 1.4) / Math.max(0.3, s)} />
            <circle cx={-12} cy={10} r={7} fill="#fff3c9" opacity={0.7} pointerEvents="none" />
          </g>,
        )}
      {/* ciało prawie przezroczyste */}
      <path d="M8,40 C8,25 30,19 50,24 C120,31 230,36 304,41 C230,47 120,55 50,56 C30,60 8,55 8,40 Z" fill="#dfe6d6" fillOpacity={0.3} stroke="#dfe6d6" strokeOpacity={0.9} strokeWidth={1.5} pointerEvents="none" />
      <g pointerEvents="none">
        <path d="M54,36 C120,38 220,40 296,41" fill="none" stroke="#dfe6d6" strokeOpacity={0.7} strokeWidth={2} />
        <path d={Array.from({ length: 12 }, (_, i) => `M${78 + i * 17},${(31 + i * 0.6).toFixed(1)} l5,${(9 - i * 0.5).toFixed(1)} l-5,${(9 - i * 0.5).toFixed(1)}`).join(" ")} fill="none" stroke="#dfe6d6" strokeOpacity={0.4} strokeWidth={1.2} />
        <circle cx={28} cy={37} r={9} fill="#e9e4d4" />
        <circle cx={27} cy={37} r={5.6} fill={R.zrenica} />
        {[
          [96, 46],
          [132, 47],
          [170, 46],
          [210, 45],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={1.8} fill="#3a3528" opacity={0.7} />
        ))}
      </g>
    </g>
  );
}

export default function RybaRozwoj() {
  const scene = useScene();
  const zoltkoIn = clamp(Number(useSceneValue<number>("zoltko", 100)), 0, 100);
  const zoltko = useTween(Number.isFinite(zoltkoIn) ? zoltkoIn : 100, 0.5, scene.motion > 0);
  const hl = (id: string) => scene.active === id || scene.focus === id;
  const wchloniety = zoltko <= 0.5;

  const opis = `Rozwój ryby: ikra, larwa z woreczkiem żółtkowym (zapas ${Math.round(zoltko)} %), narybek, dorosła ryba.`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {/* oś czasu łącząca etapy */}
      <line x1={36} y1={30} x2={36} y2={408} stroke={B.line} strokeWidth={3} pointerEvents="none" />
      {PASY.map((p, i) => {
        const a = hl(p.id) || (p.id === "larwa" && hl("woreczek-zoltkowy"));
        const dalej = p.id === "narybek" && wchloniety;
        return (
          <SvgPart key={p.id} id={p.id}>
            <rect x={8} y={p.y} width={584} height={p.h} rx={14} fill={a ? "rgba(200,242,87,0.07)" : B.panel} stroke={a ? B.accent : B.line} strokeWidth={a ? 2 : 1} />
            <circle cx={36} cy={p.y + 28} r={19} fill={a || dalej ? B.accent : "#1d1b2a"} stroke={a || dalej ? B.accent : B.dim} strokeWidth={2.5} />
            <text x={36} y={p.y + 36} textAnchor="middle" fontSize={22} fontWeight={700} fill={a || dalej ? "#16210a" : B.muted} fontFamily={FONT} pointerEvents="none">
              {i + 1}
            </text>
            <T x={66} y={p.y + 36} size={23} weight={700}>
              {p.nazwa}
            </T>
            <T x={580} y={p.y + p.h - 12} size={21} color={B.muted} anchor="end">
              {p.wielkosc}
            </T>

            {p.id === "ikra" && (
              <g>
                <Jajo cx={112} cy={p.y + 76} r={34} />
                {[
                  [206, 70, 15],
                  [240, 84, 15],
                  [274, 68, 15],
                  [308, 84, 15],
                  [342, 70, 15],
                  [376, 86, 15],
                ].map(([x, y, r], k) => (
                  <Jajo key={k} cx={x!} cy={p.y + y!} r={r!} zarodek={false} />
                ))}
              </g>
            )}
            {p.id === "larwa" && (
              <g transform={`translate(56 ${p.y + 38}) scale(1.18)`}>
                <Larwa
                  zoltko={zoltko / 100}
                  hl={hl("woreczek-zoltkowy")}
                  owin={(dzieci) => (
                    <SvgPart id="woreczek-zoltkowy">{dzieci}</SvgPart>
                  )}
                />
              </g>
            )}
            {p.id === "larwa" && (
              <g>
                {/* pod nagłówkiem, po prawej – nad ogonem larwy jest wolne miejsce */}
                <T x={580} y={p.y + 70} size={22} color={wchloniety ? B.accent : R.zoltko} anchor="end" weight={700}>
                  {wchloniety ? "woreczek" : "zapas żółtka"}
                </T>
                <T x={580} y={p.y + 96} size={22} color={wchloniety ? B.accent : R.zoltko} anchor="end" weight={700}>
                  {wchloniety ? "wchłonięty" : `${Math.round(zoltko)} %`}
                </T>
              </g>
            )}
            {p.id === "narybek" && (
              <g pointerEvents="none">
                <g transform={`translate(176 ${p.y + 24}) scale(0.27)`}>
                  <Okon detale={false} k={2.4} />
                </g>
                <g transform={`translate(330 ${p.y + 32}) scale(0.27)`}>
                  <Okon detale={false} k={2.4} />
                </g>
              </g>
            )}
            {p.id === "dorosla-ryba" && (
              <g transform={`translate(128 ${p.y + 32}) scale(0.74)`} pointerEvents="none">
                <Okon k={1.2} />
              </g>
            )}
          </SvgPart>
        );
      })}
    </SvgStage>
  );
}
