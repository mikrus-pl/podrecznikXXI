/**
 * Synteza deuteru z trytem: bariera odpychania i deficyt masy (SVG).
 *
 * Widok „zderzenie” (`widok: zderzenie`): jądro deuteru (1 proton + 1 neutron) nadlatuje na jądro trytu
 *   (1 proton + 2 neutrony). Oba są dodatnie, więc się odpychają: energia odpychania rośnie jak 1/r („górka”
 *   na wykresie pod torem), a za jej szczytem – tam, gdzie jądra niemal się stykają – jest głęboki „dołek” sił
 *   jądrowych. Pozioma kreska to energia ruchu jąder, proporcjonalna do temperatury plazmy; tam, gdzie kreska
 *   przecina górkę, jądra zawracają: r_min = 100 mln °C / T (w zasięgach sił jądrowych). Od 100 mln °C kreska
 *   przechodzi nad szczytem: ²H + ³H → ⁴He + n, a neutron odlatuje 4 razy szybciej niż hel (zachowanie pędu).
 *   UPROSZCZENIA (nazwane w lekcji): tryt stoi w miejscu (liczy się tylko ruch względny); scena śledzi jedną
 *   z najszybszych par i pomija zjawiska kwantowe (tunelowanie), więc próg 100 mln °C jest umowny i ostry;
 *   skala energii jest umowna, a dołek w rzeczywistości jest kilkadziesiąt razy głębszy, niż górka jest wysoka
 *   (17,6 MeV uwolnionej energii przy barierze rzędu 0,4 MeV).
 * Widok „bilans” (`widok: bilans`): waga – po lewej deuter i tryt, po prawej hel-4 i neutron: te same 2 protony
 *   i 3 neutrony, a masa mniejsza. Masy atomowe zaokrąglone do 4 miejsc: 2,0141 + 3,0160 = 5,0301 u,
 *   4,0026 + 1,0087 = 5,0113 u, Δm = 0,0188 u (0,37 %). Niżej E = Δm·c² dla ubytku masy z suwaka (c = 3·10⁸ m/s):
 *   1 g → 9·10¹³ J = 25 000 000 kWh ≈ 10 000 mieszkań przez rok (2500 kWh na mieszkanie – liczby z lekcji).
 *
 * Elementy (id → YAML `parts`):
 *   zderzenie: "deuter", "tryt", "gorka", "energia-ruchu", "dolek", "produkty"
 *   bilans:    "substraty", "wynik", "waga", "ubytek", "energia"
 * Stan (`params` / `state` / `controls`):
 *   widok       – "zderzenie" | "bilans"
 *   temperatura – temperatura plazmy w mln °C (1–150)
 *   ubytek      – ubytek masy Δm w gramach (0,1–1,0; widok bilans)
 * Przycisk „zderz” w scenie odtwarza zbliżenie jeszcze raz; zmiana suwaka pokazuje od razu wynik.
 */
import { type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, lerp, sup, useElementSize, viewWidth } from "./svg-wspolne";
import { Guzik, J, Kulka, R_KULKI, STYL_GUZIKA, Strzalka, faza, miejsca, typyNukleonow, useNaEkranie, usePlayer, useRun, useStanKroku } from "./rozpad-jadra-wspolne";

const H = 440;
const T_PROG = 100; // mln °C – umowny próg modelu
const R0 = 10.5; // początkowa odległość jąder (w zasięgach sił jądrowych)
const T_Z = 3.0;

/** Jądro z kilku nukleonów (deuter, tryt, hel-4, neutron). */
function Jadro({ x, y, Z, A, d, opacity, duch }: { x: number; y: number; Z: number; A: number; d: number; opacity?: number; duch?: boolean }) {
  const m = A === 2 ? [{ x: 0, y: -d / 2 }, { x: 0, y: d / 2 }] : miejsca(A, d);
  const t = typyNukleonow(Z, A);
  return (
    <g opacity={opacity}>
      {m.map((p, i) =>
        duch ? (
          <circle key={i} cx={x + p.x} cy={y + p.y} r={d * R_KULKI} fill="none" stroke={t[i] ? J.proton : J.neutron} strokeWidth={1.6} strokeDasharray="3 3" />
        ) : (
          <Kulka key={i} x={x + p.x} y={y + p.y} r={d * R_KULKI} p={t[i]!} />
        ),
      )}
    </g>
  );
}

function Zderzenie({ W, narrow, naEkranie }: { W: number; narrow: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const T = clamp(Number(useSceneValue("temperatura", 15)) || 1, 1, 150);
  const [nr, setNr] = useStanKroku(`${scene.step}`, () => 0);
  const gracz = usePlayer(`${scene.step}|${nr}`, T_Z, scene.motion > 0, naEkranie);
  const t = gracz.t;
  const fs = narrow ? 17 : 15;

  const synteza = T >= T_PROG;
  const rMin = synteza ? 1 : Math.min(T_PROG / T, R0 - 0.3);
  const pozaRysunkiem = !synteza && T_PROG / T > R0 - 0.3;

  /* geometria: wspólna oś odległości dla toru i wykresu */
  const xT = W - (narrow ? 46 : 70);
  const xL = narrow ? 34 : 60;
  const u = (xT - xL) / R0;
  const X = (r: number) => xT - r * u;
  const yL = narrow ? 70 : 76;
  const d = clamp(u * 0.58, 15, 26);
  const yB = narrow ? 322 : 330;
  const sE = narrow ? 104 : 112;
  const Y = (e: number) => yB - e * sE;
  const Ek = T / T_PROG;

  /* ruch */
  let r = R0;
  let zlane = 0; // 0…1: jądra połączone
  let rozlot = 0; // 0…1: produkty się rozlatują
  if (synteza) {
    r = lerp(R0, 1, Math.sin((Math.PI / 2) * faza(t, 0, 1.3)));
    zlane = smooth(faza(t, 1.3, 1.6));
    rozlot = smooth(faza(t, 1.6, 2.6));
  } else {
    const tam = Math.sin((Math.PI / 2) * faza(t, 0, 1.3));
    const powrot = 1 - Math.cos((Math.PI / 2) * faza(t, 1.5, 2.8));
    r = lerp(lerp(R0, rMin, tam), R0, powrot);
  }
  const xD = X(r);
  // siła odpychania ~ 1/r²; strzałki obu jąder są jednakowe (III zasada dynamiki)
  const sila = Math.min(62 / (r * r), narrow ? 40 : 60);
  const yS = yL - d * 1.2;
  const silaMin = Math.min(62 / (rMin * rMin), narrow ? 40 : 60);
  const koniec = t >= T_Z - 0.01;

  /* górka i dołek */
  const pts: string[] = [];
  for (let q = R0; q >= 1; q -= 0.1) pts.push(`${X(q).toFixed(1)},${Y(1 / q).toFixed(1)}`);
  pts.push(`${X(1).toFixed(1)},${Y(1).toFixed(1)}`);
  const xDol0 = X(0.62);
  const xDol1 = X(0.12);
  const yDol = yB + 16;
  const gorka = `M${pts.join(" L")}`;
  const dolek = `M${X(1).toFixed(1)},${Y(1).toFixed(1)} L${xDol0.toFixed(1)},${yDol} H${xDol1.toFixed(1)} V${Y(0.5).toFixed(1)}`;

  /* kulka na wykresie */
  const kulaX = zlane > 0 ? lerp(X(1), (xDol0 + xDol1) / 2, zlane) : X(Math.max(1, r));
  const kulaY = zlane > 0 ? lerp(Y(1), yDol - 7, zlane) : Y(1 / Math.max(1, r)) - 7;

  /* produkty: neutron 4 razy szybszy od helu */
  const xHe = xT + 6 * rozlot;
  const xN = xT - u * 0.6 - rozlot * Math.min(4.2 * u, xT - xL - 60);
  const pokazProdukty = synteza && zlane >= 1;

  const czesci: ReactNode[] = [];
  if (!pokazProdukty) {
    czesci.push(
      <SvgPart key="deuter" id="deuter" anchor={[xD, yL - d - 22]}>
        <Jadro x={xD} y={yL} Z={1} A={2} d={d} />
        {sila > 3 && <Strzalka x1={xD} y1={yS} x2={xD - sila} y2={yS} kolor={J.proton} w={3} grot={Math.min(9, sila)} />}
        <text x={clamp(xD, 44, W - 60)} y={yL + d + 30} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
          deuter
        </text>
      </SvgPart>,
    );
    czesci.push(
      <SvgPart key="tryt" id="tryt" anchor={[xT + 4, yL - d - 22]}>
        <Jadro x={xT} y={yL} Z={1} A={3} d={d} />
        {sila > 3 && <Strzalka x1={xT} y1={yS} x2={xT + sila} y2={yS} kolor={J.proton} w={3} grot={Math.min(9, sila)} />}
        <text x={xT} y={yL + d + 30} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
          tryt
        </text>
      </SvgPart>,
    );
  } else {
    czesci.push(
      <SvgPart key="produkty" id="produkty" anchor={[xHe - 4, yL - d - 22]}>
        {/* błysk energii w miejscu połączenia */}
        <g opacity={0.9 - 0.5 * rozlot} stroke={F.accent} strokeWidth={2.4} strokeLinecap="round">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * Math.PI) / 4 + 0.4;
            const r1 = d * 1.25 + 8 * rozlot;
            const r2 = r1 + 9;
            const sx0 = xT - u * 0.3;
            return <line key={i} x1={sx0 + r1 * Math.cos(a)} y1={yL + r1 * Math.sin(a) * 0.8} x2={sx0 + r2 * Math.cos(a)} y2={yL + r2 * Math.sin(a) * 0.8} />;
          })}
        </g>
        <Jadro x={xHe} y={yL} Z={2} A={4} d={d} />
        <Jadro x={xN} y={yL} Z={0} A={1} d={d} />
        <g opacity={rozlot}>
          <Strzalka x1={xN - d * 0.6} y1={yL} x2={xN - d * 0.6 - (narrow ? 56 : 72)} y2={yL} kolor={F.accent} w={3} />
          <Strzalka x1={xHe + d * 1.1} y1={yL} x2={xHe + d * 1.1 + (narrow ? 14 : 18)} y2={yL} kolor={F.accent} w={3} grot={7} />
          <text x={xN} y={yL + d + 30} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
            neutron
          </text>
          <text x={xHe - 4} y={yL + d + 30} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
            hel-4
          </text>
        </g>
      </SvgPart>,
    );
  }

  const linia1 = synteza ? "synteza: hel-4 + neutron" : pozaRysunkiem ? "zawracają bardzo daleko" : `najbliżej na ${fmt(T_PROG / T, 1)} zasięgu`;
  const linia2 = synteza ? "+ energia ruchu produktów" : "odpychanie wygrywa";
  const bw = narrow ? 112 : 124;
  const bh = narrow ? 50 : 42;

  return (
    <>
      {/* tor zderzenia */}
      <line x1={xL - 18} y1={yL} x2={xT + 24} y2={yL} stroke={F.line} strokeWidth={1} strokeDasharray="2 6" />
      {!synteza && !pozaRysunkiem && koniec && (
        <g pointerEvents="none">
          <Jadro x={X(rMin)} y={yL} Z={1} A={2} d={d} duch />
          {silaMin > 3 && <Strzalka x1={X(rMin)} y1={yS} x2={X(rMin) - silaMin} y2={yS} kolor={J.proton} w={3} grot={Math.min(9, silaMin)} opacity={0.75} />}
          {silaMin > 3 && <Strzalka x1={xT} y1={yS} x2={xT + silaMin} y2={yS} kolor={J.proton} w={3} grot={Math.min(9, silaMin)} opacity={0.75} />}
          <line x1={X(rMin)} y1={yL + d} x2={X(rMin)} y2={Y(Ek)} stroke={F.muted} strokeWidth={1} strokeDasharray="3 4" />
        </g>
      )}
      {czesci}

      {/* legenda wykresu */}
      <g fontFamily={FONT} fontSize={fs - 0.5}>
        <line x1={xL - 18} y1={narrow ? 143 : 151} x2={xL - 2} y2={narrow ? 143 : 151} stroke={J.proton} strokeWidth={3} strokeLinecap="round" />
        <text x={xL + 4} y={narrow ? 148.5 : 156} fill={F.text}>
          energia odpychania
        </text>
        <line x1={xL + (narrow ? 164 : 160)} y1={narrow ? 143 : 151} x2={xL + (narrow ? 180 : 176)} y2={narrow ? 143 : 151} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
        <text x={xL + (narrow ? 186 : 182)} y={narrow ? 148.5 : 156} fill={F.text}>
          energia ruchu jąder
        </text>
      </g>

      {/* oś odległości */}
      <line x1={xL - 18} y1={yB} x2={xT + 24} y2={yB} stroke={F.line} strokeWidth={1.4} />
      {[10, 5, 2, 1].map((q) => (
        <g key={q} fontFamily={FONT}>
          <line x1={X(q)} y1={yB} x2={X(q)} y2={yB + 6} stroke={F.muted} strokeWidth={1.2} />
          <text x={X(q)} y={yB + 23} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted}>
            {q}
          </text>
        </g>
      ))}
      <text x={xL - 18} y={yB + 44} fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
        odległość jąder (1 = zasięg sił jądrowych)
      </text>

      {/* górka odpychania */}
      <SvgPart id="gorka" anchor={[X(1.7), Y(0.62) - 26]}>
        <path d={`${gorka} L${X(1).toFixed(1)},${yB} L${X(R0).toFixed(1)},${yB} Z`} fill={J.proton} fillOpacity={0.1} stroke="none" />
        <path d={gorka} fill="none" stroke={J.proton} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      </SvgPart>

      {/* dołek sił jądrowych */}
      <SvgPart id="dolek" anchor={[xT + 14, yB - 20]}>
        <path d={dolek} fill="none" stroke={J.neutron} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        <rect x={xDol0 - 6} y={Y(1)} width={xDol1 - xDol0 + 14} height={yDol - Y(1) + 4} fill="transparent" />
      </SvgPart>

      {/* energia ruchu: pozioma kreska do miejsca zawracania */}
      <SvgPart id="energia-ruchu" anchor={[(xL + X(rMin)) / 2, Y(Ek) - 24]}>
        <line x1={xL - 18} y1={Y(Ek)} x2={synteza ? X(0.9) : X(rMin)} y2={Y(Ek)} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
        <line x1={xL - 18} y1={Y(Ek)} x2={xT} y2={Y(Ek)} stroke="transparent" strokeWidth={16} />
        {synteza && <Strzalka x1={X(0.9)} y1={Y(Ek)} x2={(xDol0 + xDol1) / 2} y2={Y(Ek) + Math.min(30, (Ek - 0.6) * sE)} kolor={F.accent} w={3} />}
        <circle cx={kulaX} cy={kulaY} r={7} fill={F.accent} stroke={J.kontur} strokeWidth={1.4} />
      </SvgPart>

      {/* odczyt i przycisk */}
      <g fontFamily={FONT}>
        <text x={xL - 18} y={narrow ? 396 : 402} fontSize={narrow ? 18 : 17} fontWeight={700} fill={synteza ? F.accent : F.text}>
          {linia1}
        </text>
        <text x={xL - 18} y={narrow ? 419 : 424} fontSize={fs - 0.5} fill={synteza ? F.accent : F.muted}>
          {linia2}
        </text>
      </g>
      <Guzik x={W - bw - (narrow ? 10 : 20)} y={H - bh - (narrow ? 8 : 10)} w={bw} h={bh} label={gracz.running ? "pauza" : gracz.paused ? "▶ dalej" : "▶ zderz"} opis={gracz.running ? "pauza" : gracz.paused ? "dalej" : "zderz jądra"} onClick={() => (gracz.running || gracz.paused ? gracz.toggle() : setNr(nr + 1))} fs={narrow ? 17 : 16} />
    </>
  );
}

/* ═════════════════════════ bilans masy i E = mc² ═════════════════════════ */

const M_D = 2.0141;
const M_T = 3.016;
const M_HE = 4.0026;
const M_N = 1.0087;
const M_PRZED = Math.round((M_D + M_T) * 1e4) / 1e4;
const M_PO = Math.round((M_HE + M_N) * 1e4) / 1e4;
const DM = Math.round((M_PRZED - M_PO) * 1e4) / 1e4;
const C2 = 9e16; // (3·10⁸ m/s)²
const KWH = 3.6e6;
const NA_MIESZKANIE = 2500; // kWh na rok – jak w lekcji

const tys = (v: number) => Math.round(v).toLocaleString("pl-PL").replace(/\s/g, " ");
function potega(v: number): string {
  const e = Math.floor(Math.log10(v) + 1e-9);
  return `${fmt(v / 10 ** e, 1)} · 10${sup(e)}`;
}

function Bilans({ W, narrow, naEkranie }: { W: number; narrow: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const dm = clamp(Math.round((Number(useSceneValue("ubytek", 1)) || 0.1) * 10) / 10, 0.1, 1);
  const t = useRun(`${scene.step}`, 1.6, scene.motion > 0, naEkranie);
  const fs = narrow ? 17 : 15;
  const cx = W / 2;
  const Lb = narrow ? 112 : 150;
  const yP = narrow ? 58 : 66;
  const kat = ((narrow ? 5 : 4.5) * Math.PI) / 180 * smooth(faza(t, 0.3, 1.4));
  const lx = cx - Lb * Math.cos(kat);
  const ly = yP + Lb * Math.sin(kat);
  const rx = cx + Lb * Math.cos(kat);
  const ry = yP - Lb * Math.sin(kat);
  const lina = narrow ? 58 : 62;
  const pw = narrow ? 118 : 140;
  const d = narrow ? 19 : 21;

  const E = (dm / 1000) * C2;
  const kwh = E / KWH;
  const paliwo = (dm * M_PRZED) / DM;

  const szalka = (px: number, py: number): ReactNode => (
    <>
      <path d={`M${px},${py} L${px - pw / 2 + 8},${py + lina} M${px},${py} L${px + pw / 2 - 8},${py + lina}`} stroke={F.muted} strokeWidth={1.4} fill="none" strokeOpacity={0.6} />
      <path d={`M${px - pw / 2},${py + lina} H${px + pw / 2} L${px + pw / 2 - 14},${py + lina + 12} H${px - pw / 2 + 14} Z`} fill="rgba(242,241,248,0.14)" stroke={F.muted} strokeWidth={1.6} strokeLinejoin="round" />
    </>
  );
  const pol = narrow ? 77 : 80;
  const kol = (x0: number, wiersze: [string, number][], suma: number, kolor: string) => (
    <g fontFamily={FONT} fontSize={fs - 0.5} style={{ fontVariantNumeric: "tabular-nums" }}>
      {wiersze.map(([n, m], i) => (
        <g key={n}>
          <text x={x0 - pol} y={yT + i * 21} fill={F.muted}>
            {n}
          </text>
          <text x={x0 + pol} y={yT + i * 21} textAnchor="end" fill={F.text}>
            {`${fmt(m, 4)} u`}
          </text>
        </g>
      ))}
      <line x1={x0 - pol} y1={yT + 28} x2={x0 + pol} y2={yT + 28} stroke={F.line} strokeWidth={1.2} />
      <text x={x0 - pol} y={yT + 48} fill={F.muted}>
        razem
      </text>
      <text x={x0 + pol} y={yT + 48} textAnchor="end" fontWeight={700} fill={kolor}>
        {`${fmt(suma, 4)} u`}
      </text>
    </g>
  );
  const yT = narrow ? 196 : 212;
  const xLk = narrow ? cx - 110 : cx - Lb;
  const xPk = narrow ? cx + 110 : cx + Lb;
  const yD = yT + (narrow ? 80 : 84);
  const yE = yD + (narrow ? 30 : 34);

  return (
    <>
      <text x={cx} y={narrow ? 24 : 28} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
        po obu stronach: 2 protony i 3 neutrony
      </text>

      {/* waga */}
      <SvgPart id="waga" anchor={[cx + 30, yP + lina + 24]}>
        <path d={`M${cx},${yP} V${yP + lina + 46}`} stroke={F.muted} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${cx - 34},${yP + lina + 50} Q${cx},${yP + lina + 36} ${cx + 34},${yP + lina + 50} Z`} fill="rgba(242,241,248,0.16)" stroke={F.muted} strokeWidth={1.6} />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={F.text} strokeWidth={5} strokeLinecap="round" />
        <circle cx={cx} cy={yP} r={7} fill={J.kontur} stroke={F.text} strokeWidth={2.4} />
      </SvgPart>
      <SvgPart id="substraty" anchor={[lx - pw / 2 + 12, ly + lina - 30]}>
        {szalka(lx, ly)}
        <Jadro x={lx - pw * 0.2} y={ly + lina - d * 0.95} Z={1} A={2} d={d} />
        <Jadro x={lx + pw * 0.2} y={ly + lina - d * 0.9} Z={1} A={3} d={d} />
      </SvgPart>
      <SvgPart id="wynik" anchor={[rx + pw / 2 - 12, ry + lina - 30]}>
        {szalka(rx, ry)}
        <Jadro x={rx - pw * 0.16} y={ry + lina - d * 0.95} Z={2} A={4} d={d} />
        <Jadro x={rx + pw * 0.28} y={ry + lina - d * 0.45} Z={0} A={1} d={d} />
      </SvgPart>

      {/* masy */}
      {kol(xLk, [["deuter", M_D], ["tryt", M_T]], M_PRZED, F.text)}
      {kol(xPk, [["hel-4", M_HE], ["neutron", M_N]], M_PO, F.text)}

      <SvgPart id="ubytek" anchor={[W - 24, yD - 8]}>
        <rect x={10} y={yD - 20} width={W - 20} height={28} fill="transparent" />
        <text x={cx} y={yD} textAnchor="middle" fontSize={narrow ? 18 : 17} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`ubytek masy: Δm = ${fmt(DM, 4)} u (${fmt((DM / M_PRZED) * 100, 2)}%)`}
        </text>
      </SvgPart>

      <SvgPart id="energia" anchor={[W - 24, yE + 14]}>
        <rect x={10} y={yE - 16} width={W - 20} height={H - yE + 10} fill="transparent" />
        <line x1={16} y1={yE - 15} x2={W - 16} y2={yE - 15} stroke={F.line} strokeWidth={1.2} />
        <g fontFamily={FONT} textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>
          <text x={cx} y={yE + 8} fontSize={fs - 0.5} fill={F.text}>
            {`gdy w reakcjach ubędzie Δm = ${fmt(dm, 1)} g masy:`}
          </text>
          <text x={cx} y={yE + 36} fontSize={narrow ? 21 : 22} fontWeight={700} fill={F.accent}>
            {`E = Δm · c² = ${potega(E)} J`}
          </text>
          <text x={cx} y={yE + 60} fontSize={fs - 0.5} fill={F.text}>
            {`czyli ${tys(kwh)} kWh – tyle zużywa przez rok`}
          </text>
          <text x={cx} y={yE + 81} fontSize={fs - 0.5} fill={F.text}>
            {`około ${tys(kwh / NA_MIESZKANIE)} mieszkań`}
          </text>
          <text x={cx} y={yE + 102} fontSize={fs - 0.5} fill={F.muted}>
            {`(tyle ubywa z ok. ${Math.round(paliwo)} g deuteru i trytu)`}
          </text>
        </g>
      </SvgPart>
    </>
  );
}

export default function SyntezaJadrowa() {
  const widok = String(useSceneValue("widok", "zderzenie"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 720);
  const narrow = W < 500;
  const naEkranie = useNaEkranie(svgRef);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={widok === "bilans" ? "Waga: deuter i tryt są cięższe niż hel-4 i neutron" : "Zderzenie jąder deuteru i trytu: energia odpychania i energia ruchu"}>
      <style>{STYL_GUZIKA}</style>
      {widok === "bilans" ? <Bilans W={W} narrow={narrow} naEkranie={naEkranie} /> : <Zderzenie W={W} narrow={narrow} naEkranie={naEkranie} />}
    </SvgStage>
  );
}
