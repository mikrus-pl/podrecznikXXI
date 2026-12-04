// zespół: c8
/**
 * Sacharoza z glukozy i fruktozy (SVG, bez three.js) – chemia kl. VIII, lekcja „Cukry proste i dwucukry”.
 *
 * Pierścień glukozy (sześciokąt) i pierścień fruktozy (pięciokąt) – schematycznie; z grup –OH pokazane są tylko
 * dwie, które biorą udział w reakcji (atomy jak w innych scenach chemii). Etapy (`etap`, przejścia płynne):
 *   0 – dwie cząsteczki cukrów prostych, obie C₆H₁₂O₆,
 *   1 – zaznaczone fragmenty, które odejdą jako woda: grupa –OH glukozy i atom H z grupy –OH fruktozy,
 *   2 – woda odchodzi, pierścienie łączą się mostkiem –O–: powstaje sacharoza C₁₂H₂₂O₁₁.
 * Licznik atomów C, H, O liczony z modelu: glukoza + fruktoza = razem; razem − H₂O = sacharoza
 * (C₆H₁₂O₆ + C₆H₁₂O₆ − H₂O = C₁₂H₂₂O₁₁), jak w bilansie z lekcji.
 * Umowność: pierścienie bez pozostałych atomów, płasko; kształt pierścieni (6 i 5 boków) zgodny z budową cząsteczek.
 *
 * Elementy (`parts`): "glukoza", "fruktoza", "oh-glukozy", "h-fruktozy", "woda", "mostek", "licznik".
 * Stan (`controls` / `state` / `params`): etap (0–2).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, clamp, lerp } from "./svg-wspolne";
import { FS, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

type Sklad = { C: number; H: number; O: number };
const GLUKOZA: Sklad = { C: 6, H: 12, O: 6 };
const FRUKTOZA: Sklad = { C: 6, H: 12, O: 6 };
const WODA: Sklad = { C: 0, H: 2, O: 1 };
const dodaj = (a: Sklad, b: Sklad, z = 1): Sklad => ({ C: a.C + z * b.C, H: a.H + z * b.H, O: a.O + z * b.O });
const RAZEM = dodaj(GLUKOZA, FRUKTOZA);
const SACHAROZA = dodaj(RAZEM, WODA, -1);
const wzor = (s: Sklad) => `C${s.C}H${s.H}O${s.O}`;

const Y = 214;
const RG = 62;
const RF = 60;
const CUKIER = "#e9dcb4"; // pierścień cukru (jasny, ciepły)

/** wielokąt foremny: `n` boków, wierzchołek pod kątem `kat0` (rad) */
function wielokat(cx: number, cy: number, r: number, n: number, kat0: number): string {
  return Array.from({ length: n }, (_, i) => {
    const a = kat0 + (i * 2 * Math.PI) / n;
    return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
}

export default function SacharozaZGlukozyIFruktozy() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 2);
  const [e] = useTween([etap], 2.4, scene.motion > 0) as [number];
  const zazn = clamp(e, 0, 1);
  const u = clamp(e - 1, 0, 1);

  // położenia: pierścienie zbliżają się, mostek O (z fruktozy) zostaje pośrodku, woda odchodzi w górę
  const gx = lerp(140, 196, u);
  const fx = lerp(460, 398, u);
  const vG = gx + RG; // prawy wierzchołek glukozy
  const vF = fx - RF; // lewy wierzchołek fruktozy (wierzchołek pięciokąta w stronę glukozy)
  const oG: [number, number] = [lerp(244, 300, u), lerp(Y, 104, u)];
  const hG: [number, number] = [lerp(280, 270, u), lerp(Y, 124, u)];
  const hF: [number, number] = [lerp(326, 330, u), lerp(Y, 124, u)];
  const oF: [number, number] = [lerp(362, 300, u), Y];
  const ROH = 17;
  const RHH = 11;

  const linia = (a: [number, number], b: [number, number], ra: number, rb: number, key: string, op = 1, kolor = "rgba(235,238,255,0.72)") => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const ux = (b[0] - a[0]) / L;
    const uy = (b[1] - a[1]) / L;
    return <line key={key} x1={a[0] + ux * ra} y1={a[1] + uy * ra} x2={b[0] - ux * rb} y2={b[1] - uy * rb} stroke={kolor} strokeWidth={4} strokeLinecap="round" opacity={op} />;
  };
  const zrywane = 1 - clamp(u * 3, 0, 1);
  const nowe = clamp((u - 0.7) / 0.3, 0, 1);
  const pokazSach = etap >= 2;

  const opisy = ["dwa cukry proste", "–OH i H, które odejdą jako woda", "powstaje sacharoza i woda"];

  const wiersze: { nazwa: string; s: Sklad; od: number; kolor?: string; znak?: string }[] = [
    { nazwa: "glukoza", s: GLUKOZA, od: 0 },
    { nazwa: "fruktoza", s: FRUKTOZA, od: 0, znak: "+" },
    { nazwa: "razem", s: RAZEM, od: 0 },
    { nazwa: "woda H2O", s: WODA, od: 1, kolor: C.accent, znak: "−" },
    { nazwa: "sacharoza", s: SACHAROZA, od: 2, kolor: C.text },
  ];

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Powstawanie sacharozy, etap ${etap}: ${opisy[etap]}`}>
      <text x={14} y={34} fontSize={FS.txt} fill={C.text} fontFamily={FONT}>
        <tspan fontWeight={750} fill={C.accent}>{`Etap ${etap}: `}</tspan>
        {opisy[etap]}
      </text>

      {/* ── pierścienie ── */}
      <SvgPart id="glukoza" anchor={[gx - RG - 6, Y - RG]}>
        <polygon points={wielokat(gx, Y, RG, 6, 0)} fill="rgba(233,220,180,0.12)" stroke={CUKIER} strokeWidth={4} strokeLinejoin="round" />
        <Tekst x={gx} y={Y + 8} anchor="middle" size={FS.small} color={CUKIER} weight={600}>
          glukoza
        </Tekst>
        {u < 0.5 && <Rownanie x={gx} y={Y + RG + 30} t={[wzor(GLUKOZA)]} size={FS.txt} anchor="middle" color={C.muted} />}
      </SvgPart>
      <SvgPart id="fruktoza" anchor={[fx + RF + 6, Y - RF]}>
        <polygon points={wielokat(fx, Y, RF, 5, Math.PI)} fill="rgba(233,220,180,0.12)" stroke={CUKIER} strokeWidth={4} strokeLinejoin="round" />
        <Tekst x={fx + 6} y={Y + 7} anchor="middle" size={17} color={CUKIER} weight={600}>
          fruktoza
        </Tekst>
        {u < 0.5 && <Rownanie x={fx} y={Y + RG + 30} t={[wzor(FRUKTOZA)]} size={FS.txt} anchor="middle" color={C.muted} />}
      </SvgPart>

      {/* wiązania grup –OH */}
      {linia([vG, Y], oG, 4, ROH * 0.8, "g-o", zrywane)}
      {linia(oG, hG, ROH * 0.8, RHH * 0.8, "o-h")}
      {linia(hF, oF, RHH * 0.8, ROH * 0.8, "h-o", zrywane)}
      {linia(oF, [vF, Y], ROH * 0.8, 4, "o-f")}
      {u > 0.6 && linia(oG, hF, ROH * 0.8, RHH * 0.8, "woda2", clamp((u - 0.6) / 0.4, 0, 1))}

      <SvgPart id="mostek" anchor={[oF[0], Y + 40]}>
        {nowe > 0 && linia([vG, Y], oF, 4, ROH * 0.8, "most", nowe, C.accent)}
        <Atom x={oF[0]} y={oF[1]} el="O" r={ROH} wyroznij={nowe > 0.5} />
      </SvgPart>
      <SvgPart id="oh-glukozy" anchor={[oG[0] - 4, oG[1] - 36]}>
        <Atom x={oG[0]} y={oG[1]} el="O" r={ROH} wyroznij={zazn > 0.5 && u < 0.6} />
        <Atom x={hG[0]} y={hG[1]} el="H" r={RHH} wyroznij={zazn > 0.5 && u < 0.6} />
      </SvgPart>
      <SvgPart id="h-fruktozy" anchor={[hF[0] + 4, hF[1] + 32]}>
        <Atom x={hF[0]} y={hF[1]} el="H" r={RHH} wyroznij={zazn > 0.5 && u < 0.6} />
      </SvgPart>
      {u > 0.6 && (
        <SvgPart id="woda" anchor={[oG[0] + 70, oG[1]]}>
          <circle cx={oG[0]} cy={oG[1] + 8} r={40} fill="transparent" />
          <Rownanie x={oG[0] + 42} y={oG[1] + 8} t={["H2O"]} size={FS.txt} color={C.accent} />
        </SvgPart>
      )}
      {zazn > 0.5 && u < 0.4 && (
        <>
          <Tekst x={(oG[0] + hG[0]) / 2} y={Y - 30} anchor="middle" size={FS.small} color={C.accent}>
            –OH
          </Tekst>
          <Tekst x={hF[0]} y={Y - 30} anchor="middle" size={FS.small} color={C.accent}>
            H
          </Tekst>
        </>
      )}
      {u > 0.6 && (
        <g opacity={clamp((u - 0.6) / 0.4, 0, 1)}>
          <Tekst x={300} y={Y + RG + 26} anchor="middle" size={FS.small} color={C.muted}>
            sacharoza
          </Tekst>
        </g>
      )}

      {/* ── licznik atomów ── */}
      <SvgPart id="licznik" anchor={[580, 380]}>
        <rect x={14} y={352} width={572} height={240} rx={14} fill={C.panel} stroke={C.line} />
        {(["C", "H", "O"] as const).map((el, kk) => (
          <Atom key={el} x={330 + kk * 90} y={380} el={el} r={el === "H" ? 12 : 16} />
        ))}
        {wiersze.map((w, i) => {
          const y = 422 + i * 37;
          const widac = etap >= w.od;
          const kolor = w.kolor ?? C.muted;
          return (
            <g key={w.nazwa} opacity={widac ? 1 : 0.28}>
              {i === 2 || i === 4 ? <line x1={30} y1={y - 28} x2={570} y2={y - 28} stroke={C.line} strokeWidth={1.4} /> : null}
              <Tekst x={34} y={y} size={FS.small} color={C.accent}>
                {w.znak ?? ""}
              </Tekst>
              <Rownanie x={56} y={y} t={[w.nazwa]} size={FS.small} color={kolor} weight={i === 4 ? 700 : 500} />
              {(["C", "H", "O"] as const).map((el, kk) => (
                <Tekst key={el} x={330 + kk * 90} y={y} anchor="middle" size={FS.txt} weight={i === 4 ? 750 : 600} color={i === 4 ? (pokazSach ? C.text : C.dim) : kolor === C.muted ? C.text : kolor}>
                  {i === 4 && !pokazSach ? "?" : String(w.s[el])}
                </Tekst>
              ))}
            </g>
          );
        })}
      </SvgPart>
      <Rownanie x={300} y={Y + RG + 62} anchor="middle" size={20} color={pokazSach ? C.text : C.dim} t={pokazSach ? [wzor(GLUKOZA), "+", wzor(FRUKTOZA), "→", wzor(SACHAROZA), "+", "H2O"] : [wzor(GLUKOZA), "+", wzor(FRUKTOZA), "→", "?"]} />
    </SvgStage>
  );
}
