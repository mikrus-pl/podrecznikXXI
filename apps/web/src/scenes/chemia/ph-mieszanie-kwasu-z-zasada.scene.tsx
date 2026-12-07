// zespół: c2a
/**
 * pH po zmieszaniu mocnego kwasu z mocną zasadą (SVG, bez three.js) – chemia LO kl. 2 (rozszerzona), lekcja
 * `skala-ph-iloczyn-jonowy-wody-i-odczyn-po-reakcji`.
 *
 * Trzy zlewki: z lewej kwas solny (200 cm³, 0,20 mol/dm³ – jak w Przykładzie 2), z prawej zasada (NaOH 0,15 mol/dm³
 * albo Ba(OH)₂ 0,10 mol/dm³, objętość z suwaka), w środku mieszanina. Kropki to porcje jonów: różowa – H⁺,
 * niebieska – OH⁻; jedna kropka = 0,0025 mola (jony Na⁺, Ba²⁺ i Cl⁻ pominięto – nie biorą udziału w reakcji).
 * Przycisk „Zmieszaj” (pauza / dalej / od nowa): kropki przelatują do środkowej zlewki, pary H⁺ + OH⁻ łączą się
 * w wodę i znikają, zostaje nadmiar; ciecz przyjmuje barwę wskaźnika dla obliczonego pH.
 * Pod spodem rachunek jak w algorytmie z lekcji: n = c·V (dla Ba(OH)₂ razy 2), nadmiar, łączna objętość V₁ + V₂,
 * stężenie nadmiaru, pOH i pH (25 °C, objętości addytywne).
 *
 * Elementy (id → YAML `parts`): "kwas", "zasada", "mieszanina", "jony", "rachunek", "wynik".
 * Stan (`params` / `controls` / `state`):
 *   vZasady  – objętość roztworu zasady w cm³, 100–400 co 50 (domyślnie 300),
 *   zasada   – "naoh" | "baoh2" (domyślnie "naoh"),
 *   wskaznik – "fenoloftaleina" | "oranz" | "papierek" (domyślnie "fenoloftaleina"),
 *   gotowe   – true: przed kliknięciem pokaż stan po zmieszaniu (domyślnie false).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { C, Guzik, Wzor, Zlewka, clamp, fmt, lerp, usePlay } from "./svg-wspolne";
import { NAZWA_WSKAZNIKA, barwaWskaznika, kolorCieczy, type Wskaznik } from "./skala-ph-i-zobojetnianie-wspolne";
import { Napis, S, Tekst, dziesietnie } from "./rownowaga-wspolne";

const W = 540;
const H = 560;
const DUR = 4.5;

const V_KWASU = 0.2; // dm³
const C_KWASU = 0.2; // mol/dm³
const PORCJA = 0.0025; // mol na kropkę

const ZASADY = {
  naoh: { wzor: "NaOH", c: 0.15, ile: 1 },
  baoh2: { wzor: "Ba(OH)2", c: 0.1, ile: 2 },
} as const;

/* zlewki */
const LX = 16;
const LW = 130;
const RX = 394;
const SY = 52;
const SH = 190;
const MX = 184;
const MW = 172;
const MY = 52;
const MH = 210;
const POZIOM_BOK = 0.82;

/** Rozmieszczenie kropek w prostokącie (kolumny × rzędy), kolejność przetasowana – powtarzalnie. */
function sloty(x: number, y: number, w: number, h: number, kol: number, rz: number, seed: number) {
  const rnd = seeded(seed);
  const out: { x: number; y: number }[] = [];
  for (let j = 0; j < rz; j++)
    for (let i = 0; i < kol; i++) out.push({ x: x + ((i + 0.5 + (rnd() - 0.5) * 0.5) * w) / kol, y: y + ((j + 0.5 + (rnd() - 0.5) * 0.5) * h) / rz });
  for (let i = out.length - 1; i > 0; i--) {
    const k = Math.floor(rnd() * (i + 1));
    [out[i], out[k]] = [out[k]!, out[i]!];
  }
  return out;
}

export default function PhMieszanieKwasuZZasada() {
  const scene = useScene();
  const vIn = Number(useSceneValue("vZasady", 300));
  const zIn = String(useSceneValue("zasada", "naoh"));
  const wIn = String(useSceneValue("wskaznik", "fenoloftaleina"));
  const gotowe = !!useSceneValue("gotowe", false);
  const vZ = clamp(Math.round((Number.isFinite(vIn) ? vIn : 300) / 50) * 50, 100, 400) / 1000; // dm³
  const z = zIn === "baoh2" ? ZASADY.baoh2 : ZASADY.naoh;
  const wsk: Wskaznik = wIn === "oranz" || wIn === "papierek" ? wIn : "fenoloftaleina";
  const play = usePlay(`${vZ}|${zIn}|${scene.step}`, DUR, scene.motion > 0);
  const p = play.faza === "idle" ? (gotowe ? 1 : 0) : play.t / DUR;

  // rachunek
  const nH = V_KWASU * C_KWASU;
  const nOH = z.ile * z.c * vZ;
  const vC = V_KWASU + vZ;
  const nadm = Math.abs(nH - nOH);
  const rowne = nadm < 1e-9;
  const kwasNadm = nH > nOH && !rowne;
  const stez = nadm / vC;
  const pH = rowne ? 7 : kwasNadm ? -Math.log10(stez) : 14 + Math.log10(stez);
  const pOH = 14 - pH;
  const barwa = barwaWskaznika(wsk, pH);

  // kropki
  const kH = Math.round(nH / PORCJA);
  const kOH = Math.round(nOH / PORCJA);
  const par = Math.min(kH, kOH);
  const poziomM = (vC * 1000) / 700;
  const gornaM = MY + MH - MH * 0.92 * poziomM;
  const slotyL = useMemo(() => sloty(LX + 10, SY + SH - SH * 0.92 * POZIOM_BOK + 10, LW - 20, SH * 0.92 * POZIOM_BOK - 20, 5, 7, 11), []);
  const slotyR = useMemo(() => sloty(RX + 10, SY + SH - SH * 0.92 * POZIOM_BOK + 10, LW - 20, SH * 0.92 * POZIOM_BOK - 20, 5, 7, 13), []);
  const rzM = Math.max(3, Math.floor((MY + MH - 8 - gornaM - 10) / 21));
  const slotyM = useMemo(() => sloty(MX + 10, gornaM + 10, MW - 20, MY + MH - 8 - gornaM - 10, 9, rzM, 17), [gornaM, rzM]);
  const wSrodku = (k: number, typ: "H" | "OH") => slotyM[(typ === "H" ? k : kH + k) % slotyM.length]!;

  const lot = smooth(clamp(p / 0.3, 0, 1));
  const faza2 = clamp((p - 0.3) / 0.5, 0, 1);
  const koniec = p >= 0.999;
  const kolorM = koniec ? kolorCieczy(barwa) : C.woda;

  const kropka = (k: number, typ: "H" | "OH") => {
    const odkad = typ === "H" ? slotyL[k % slotyL.length]! : slotyR[k % slotyR.length]!;
    const m = wSrodku(k, typ);
    let x = lerp(odkad.x, m.x, lot);
    let y = lerp(odkad.y, m.y, lot);
    let op = 1;
    let blysk = 0;
    if (k < par && p > 0.3) {
      // para H⁺ + OH⁻ → H₂O: zbliżają się i znikają
      const tPar = (k / Math.max(1, par)) * 0.8;
      const u = clamp((faza2 - tPar) / 0.2, 0, 1);
      const drugi = wSrodku(k, typ === "H" ? "OH" : "H");
      const sx = (m.x + drugi.x) / 2;
      const sy = (m.y + drugi.y) / 2;
      x = lerp(m.x, sx, smooth(u));
      y = lerp(m.y, sy, smooth(u));
      op = 1 - u;
      blysk = u > 0.5 && u < 1 ? 1 - Math.abs(u - 0.75) * 4 : 0;
    }
    if (op <= 0.01) return null;
    return (
      <g key={`${typ}${k}`} opacity={op}>
        {blysk > 0 && typ === "H" && <circle cx={x} cy={y} r={12} fill="none" stroke={C.accent} strokeWidth={2} opacity={blysk} />}
        <circle cx={x} cy={y} r={typ === "H" ? 5.6 : 6.6} fill={typ === "H" ? C.plus : C.minus} />
      </g>
    );
  };

  const nTxt = (v: number) => dziesietnie(v, 2);
  const vTxt = (v: number) => fmt(v, 3);
  const etykieta = napisGuzika(play.faza, gotowe ? "Od nowa" : "Zmieszaj", "Od nowa");
  const pokazWynik = koniec;

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Zmieszano 200 centymetrów sześciennych kwasu solnego z ${Math.round(vZ * 1000)} centymetrami sześciennymi zasady. pH po zmieszaniu ${fmt(pH, 1)}.`}
    >
      {/* kwas */}
      <SvgPart id="kwas" anchor={[LX + 10, SY + 14]}>
        <Wzor x={LX + LW / 2} y={36} s="HCl" size={S.txt} anchor="middle" />
        <Zlewka x={LX} y={SY} w={LW} h={SH} poziom={lot < 1 ? POZIOM_BOK * (1 - lot) : 0} />
        <Napis x={LX + LW / 2} y={SY + SH + 30} anchor="middle" size={S.small} color={C.muted}>
          200 cm³
        </Napis>
        <Napis x={LX + LW / 2} y={SY + SH + 58} anchor="middle" size={S.small} color={C.muted}>
          0,20 mol/dm³
        </Napis>
      </SvgPart>

      {/* zasada */}
      <SvgPart id="zasada" anchor={[RX + LW - 10, SY + 14]}>
        <Wzor x={RX + LW / 2} y={36} s={z.wzor} size={S.txt} anchor="middle" />
        <Zlewka x={RX} y={SY} w={LW} h={SH} poziom={lot < 1 ? POZIOM_BOK * (1 - lot) : 0} />
        <Napis x={RX + LW / 2} y={SY + SH + 30} anchor="middle" size={S.small} color={C.muted}>
          {`${Math.round(vZ * 1000)} cm³`}
        </Napis>
        <Napis x={RX + LW / 2} y={SY + SH + 58} anchor="middle" size={S.small} color={C.muted}>
          {`${dziesietnie(z.c, 2)} mol/dm³`}
        </Napis>
      </SvgPart>

      {/* mieszanina */}
      <SvgPart id="mieszanina" anchor={[MX + MW / 2, MY + 18]}>
        <Napis x={MX + MW / 2} y={36} anchor="middle" size={S.small} color={C.muted}>
          mieszanina
        </Napis>
        <Zlewka x={MX} y={MY} w={MW} h={MH} poziom={poziomM * lot} ciecz={kolorM} />
        <Napis x={MX + MW / 2} y={MY + MH + 30} anchor="middle" size={S.small} color={lot > 0 ? C.text : C.dim}>
          {`V = ${Math.round(vC * 1000)} cm³`}
        </Napis>
      </SvgPart>

      {/* porcje jonów */}
      <SvgPart id="jony" anchor={[MX + MW / 2, MY + MH + 50]}>
        {Array.from({ length: kH }, (_, k) => kropka(k, "H"))}
        {Array.from({ length: kOH }, (_, k) => kropka(k, "OH"))}
        <circle cx={MX + 6} cy={MY + MH + 56} r={5.6} fill={C.plus} />
        <circle cx={MX + 22} cy={MY + MH + 56} r={6.6} fill={C.minus} />
        <Napis x={MX + 34} y={MY + MH + 64} size={S.small} color={C.muted}>
          = 0,0025 mola
        </Napis>
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={[W - 16, 360]}>
        <Tekst x={16} y={362} czesci={[["n(H", "n"], ["+", "g"], [`) = 0,200 · 0,20 = ${nTxt(nH)} mol`, "n"]]} color={C.plus} />
        <Tekst
          x={16}
          y={396}
          color={C.minus}
          czesci={[["n(OH", "n"], ["−", "g"], [`) = ${z.ile === 2 ? "2 · " : ""}${vTxt(vZ)} · ${dziesietnie(z.c, 2)} = ${nTxt(nOH)} mol`, "n"]]}
        />
        {pokazWynik && (
          <Tekst
            x={16}
            y={430}
            czesci={
              rowne
                ? [["brak nadmiaru: wszystkie jony zobojętnione", "n"]]
                : [[`nadmiar ${kwasNadm ? "H" : "OH"}`, "n"], [kwasNadm ? "+" : "−", "g"], [`: ${nTxt(nadm)} mol w ${vTxt(vC)} dm³`, "n"]]
            }
          />
        )}
      </SvgPart>
      {pokazWynik && (
        <SvgPart id="wynik" anchor={[W - 16, 456]}>
          <Tekst
            x={16}
            y={464}
            weight={700}
            color={C.accent}
            czesci={
              rowne
                ? [["pH = 7,0 (odczyn obojętny)", "n"]]
                : kwasNadm
                  ? [["[H", "n"], ["+", "g"], [`] = ${nTxt(stez)} → pH = ${fmt(pH, 1)}`, "n"]]
                  : [["[OH", "n"], ["−", "g"], [`] = ${nTxt(stez)} → pOH = ${fmt(pOH, 1)} → pH = ${fmt(pH, 1)}`, "n"]]
            }
          />
        </SvgPart>
      )}

      <Guzik x={16} y={490} w={190} h={60} fs={S.txt} label={etykieta} onClick={play.toggle} />
      {pokazWynik && (
        <g>
          <Napis x={224} y={514} size={S.small} color={C.muted}>
            {NAZWA_WSKAZNIKA[wsk]}
          </Napis>
          <Napis x={224} y={542} size={S.small} color={C.text} weight={650}>
            {`barwa: ${barwa.nazwa}`}
          </Napis>
        </g>
      )}
    </SvgStage>
  );
}
