// zespół: c8
/**
 * Kwasy tłuszczowe i woda bromowa (SVG, bez three.js) – chemia kl. VIII, lekcja „Kwasy tłuszczowe: palmitynowy,
 * stearynowy i oleinowy”. Ten sam język co `chemia/woda-bromowa` (ta sama barwa wody bromowej, probówka, atomy
 * i ten sam sposób przyłączania bromu), ale doświadczenie z lekcji: trzy probówki z wodą bromową –
 *   1 – próba kontrolna (sama woda bromowa),
 *   2 – kwas oleinowy (żółtawa, oleista warstwa na powierzchni),
 *   3 – kwas stearynowy albo palmitynowy (`nasycony`; stopiony, biały).
 * Przycisk „Dodaj kwasy” (pauza / dalej / od nowa) – zakraplacz dodaje kwasy do probówek 2 i 3, potem probówka 2
 * blednie, a 1 i 3 zostają pomarańczowobrunatne. Ograniczenie ruchu – od razu stan końcowy.
 * Lupa (pas pod probówkami): środek łańcucha wybranego kwasu (`lupa`) – atomy C8–C11 (numeracja od węgla grupy
 * –COOH, jak w lekcji) z atomami wodoru; reszta łańcucha w nagłówku wzorem półstrukturalnym.
 *   oleinowy – Br₂ podchodzi do wiązania C9=C10, jedna kreska się otwiera, każdy atom Br łączy się z jednym
 *              atomem węgla (–CHBr–CHBr–),
 *   nasycony – przy każdym atomie węgla już cztery wiązania (CH₂): Br₂ odbija się, nic się nie przyłącza.
 * Umowność: jedna cząsteczka zamiast miliardów; rysunek płaski (kąty 90° jak we wzorze strukturalnym).
 *
 * Elementy (`parts`): "probowka-kontrolna", "probowka-oleinowy", "probowka-nasycony", "zakraplacz", "lancuch",
 *   "wiazanie-podwojne", "brom", "rownanie".
 * Stan (`controls` / `state` / `params`): lupa ("oleinowy" | "nasycony"), nasycony ("stearynowy" | "palmitynowy"),
 *   etap (0 – przed dodaniem kwasów, 1 – po; bez odtwarzania), wniosek (true; false zakrywa obserwację i wniosek).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, clamp, lerp, mieszajKolor } from "./svg-wspolne";
import { FS, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

/** barwa wody bromowej – ta sama co w `chemia/woda-bromowa` */
const BROM = "#d9822b";
const OLEJ = "#e6cf6e";
const STEARYNA = "#efece2";
const T = 8;

const ease = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

type Nas = "stearynowy" | "palmitynowy";
const NASYCONE: Record<Nas, { wzor: string; grupowy: string }> = {
  stearynowy: { wzor: "CH3–(CH2)16–COOH", grupowy: "C17H35COOH" },
  palmitynowy: { wzor: "CH3–(CH2)14–COOH", grupowy: "C15H31COOH" },
};

/* ── plansza ── */
const TY = 74; // góra probówek
const TH = 160;
const TW = 54;
const TX = [62, 222, 382]; // lewe krawędzie probówek 1, 2, 3
const POZ = 0.6;
const LP = { x: 14, y: 298, w: 572, h: 214 }; // pas lupy
const CY = 440; // oś łańcucha w lupie
const CX = [186, 262, 338, 414]; // C8 … C11 (od lewej: C11, C10, C9, C8 – COOH jest po prawej)
const DH = 50;
const RC = 21;
const RH = 13;
const RBR = 22;

export default function KwasyTluszczoweWodaBromowa() {
  const scene = useScene();
  const lupaIn = String(useSceneValue("lupa", "oleinowy"));
  const nasIn = String(useSceneValue("nasycony", "stearynowy"));
  const etap = Number(useSceneValue("etap", 0));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;
  const anim = scene.motion > 0;
  const clip = useId().replace(/:/g, "");

  const lupa: "oleinowy" | "nasycony" = lupaIn === "nasycony" ? "nasycony" : "oleinowy";
  const nas: Nas = nasIn === "palmitynowy" ? "palmitynowy" : "stearynowy";
  const N = NASYCONE[nas];
  const ole = lupa === "oleinowy";

  const play = usePlay(`${lupa}|${nas}|${etap}|${scene.step}`, T, anim);
  const p = play.faza === "idle" ? (etap >= 1 ? 1 : 0) : play.t / T;

  // ── przebieg w probówkach ──
  // zakraplacz: nad probówką 2 (0,04–0,16), nad 3 (0,2–0,32), powrót (0,34–0,42)
  const kropla2 = clamp((p - 0.1) / 0.06, 0, 1);
  const kropla3 = clamp((p - 0.26) / 0.06, 0, 1);
  const warstwa2 = p >= 0.16 ? 1 : 0;
  const warstwa3 = p >= 0.32 ? 1 : 0;
  const odb = ease((p - 0.36) / 0.5);
  const barwa2 = mieszajKolor(BROM, "#f3efe2", odb * 0.6);
  const krycie2 = lerp(0.62, 0.05, odb);
  const zx = p < 0.04 ? lerp(540, TX[1]! + TW / 2, ease(p / 0.04)) : p < 0.18 ? TX[1]! + TW / 2 : p < 0.2 ? lerp(TX[1]! + TW / 2, TX[2]! + TW / 2, ease((p - 0.18) / 0.02)) : p < 0.34 ? TX[2]! + TW / 2 : lerp(TX[2]! + TW / 2, 540, ease((p - 0.34) / 0.08));
  const zy = 20;
  const dropY = (k: number) => lerp(zy + 52, TY + TH - TH * 0.95 * POZ, k);

  // ── lupa: brom ──
  // oleinowy: Br₂ podchodzi z prawej góry (0,4–0,62), rozdziela się (0,62–0,8), kreska otwiera się (0,6–0,72)
  // nasycony: Br₂ podchodzi nad środek łańcucha i dwa razy się odbija
  const srodek = (CX[1]! + CX[2]!) / 2;
  let b1x: number, b1y: number, b2x: number, b2y: number, rozdz = 0;
  if (ole) {
    const doj = ease((p - 0.4) / 0.22);
    const cx = lerp(520, srodek, doj);
    const cy = lerp(CY - 66, CY - DH - 22, doj);
    rozdz = ease((p - 0.62) / 0.18);
    b1x = lerp(cx - 26, CX[1]!, rozdz);
    b2x = lerp(cx + 26, CX[2]!, rozdz);
    b1y = lerp(cy, CY - DH, rozdz);
    b2y = b1y;
  } else {
    // podchodzi (0–0,3), dwa razy odbija się od atomów wodoru (0,3–0,65), odpływa w bok (0,65–1)
    const u = clamp((p - 0.4) / 0.55, 0, 1);
    const doj = ease(u / 0.3);
    const odbicie = Math.abs(Math.sin(2 * Math.PI * clamp((u - 0.3) / 0.35, 0, 1)));
    const odplyw = ease((u - 0.65) / 0.35);
    const cx = lerp(lerp(520, srodek + 10, doj), 505, odplyw);
    const cy = lerp(lerp(CY - 72, CY - DH - 34, doj) - 6 * odbicie, CY - 72, odplyw);
    b1x = cx - 26;
    b2x = cx + 26;
    b1y = cy;
    b2y = cy;
  }
  const brOp = p > 0.36 || etap >= 1 ? 1 : 0;
  const k = ole ? 2 - ease((p - 0.6) / 0.12) : 1; // krotność wiązania C9–C10

  const linia = (xa: number, ya: number, xb: number, yb: number, ra: number, rb: number, key: string, o = 0, a = 1, kolor = "rgba(235,238,255,0.72)") => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const ux = (xb - xa) / L;
    const uy = (yb - ya) / L;
    return (
      <line
        key={key}
        x1={xa + ux * ra * 0.8 - uy * o}
        y1={ya + uy * ra * 0.8 + ux * o}
        x2={xb - ux * rb * 0.8 - uy * o}
        y2={yb - uy * rb * 0.8 + ux * o}
        stroke={kolor}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={a}
      />
    );
  };

  // atomy wodoru: C11 i C8 zawsze CH₂ (góra i dół); C10 i C9 – w oleinowym po jednym H (dół), w nasyconym po dwa
  const wodory: { x: number; y: number }[] = [];
  CX.forEach((x, i) => {
    const srodkowy = i === 1 || i === 2;
    wodory.push({ x, y: CY + DH });
    if (!(ole && srodkowy)) wodory.push({ x, y: CY - DH });
  });
  const t2 = k - 1; // 1 – podwójne, 0 – pojedyncze

  const etykieta = play.faza === "idle" && etap >= 1 ? "Od nowa" : napisGuzika(play.faza, "Dodaj kwasy", "Od nowa");
  const po = p >= 0.8;
  const naglowek = [ole ? "CH3–(CH2)7–CH=CH–(CH2)7–COOH" : N.wzor];

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`Woda bromowa i kwasy tłuszczowe: kwas oleinowy i kwas ${nas}`}>
      <Guzik x={14} y={12} w={210} h={50} label={etykieta} onClick={play.toggle} />

      {/* ── zakraplacz ── */}
      <SvgPart id="zakraplacz" anchor={[zx + 30, zy + 20]}>
        <g pointerEvents="none">
          <path d={`M${zx - 9},${zy} L${zx + 9},${zy} L${zx + 9},${zy + 34} L${zx + 3},${zy + 50} L${zx - 3},${zy + 50} L${zx - 9},${zy + 34} Z`} fill="rgba(235,238,255,0.12)" stroke={C.szklo} strokeWidth={2} strokeLinejoin="round" />
          <rect x={zx - 11} y={zy - 22} width={22} height={24} rx={8} fill="#6c6f86" />
        </g>
      </SvgPart>
      {kropla2 > 0 && kropla2 < 1 && <circle cx={TX[1]! + TW / 2} cy={dropY(kropla2)} r={5} fill={OLEJ} />}
      {kropla3 > 0 && kropla3 < 1 && <circle cx={TX[2]! + TW / 2} cy={dropY(kropla3)} r={5} fill={STEARYNA} />}

      {/* ── probówki ── */}
      {(
        [
          { id: "probowka-kontrolna", i: 0, nazwa: "kontrola", barwa: BROM, krycie: 0.62, warstwa: 0, kol: "" },
          { id: "probowka-oleinowy", i: 1, nazwa: "oleinowy", barwa: barwa2, krycie: krycie2, warstwa: warstwa2, kol: OLEJ },
          { id: "probowka-nasycony", i: 2, nazwa: nas, barwa: BROM, krycie: 0.62, warstwa: warstwa3, kol: STEARYNA },
        ] as const
      ).map((t) => {
        const x = TX[t.i]!;
        const top = TY + TH - TH * 0.95 * POZ;
        return (
          <SvgPart key={t.id} id={t.id} anchor={[x - 14, TY + 30]}>
            <Probowka x={x} y={TY} w={TW} h={TH} poziom={POZ} barwa={t.barwa} krycie={t.krycie} />
            {t.warstwa > 0 && <rect x={x + 2} y={top - 5} width={TW - 4} height={7} rx={3} fill={t.kol} opacity={0.9} />}
            <Tekst x={x + TW / 2} y={TY + TH + 28} anchor="middle" size={FS.txt} weight={700} color={t.i === (ole ? 1 : 2) ? C.accent : C.text}>
              {String(t.i + 1)}
            </Tekst>
            <Tekst x={x + TW / 2} y={TY + TH + 52} anchor="middle" size={FS.small} color={C.muted}>
              {t.nazwa}
            </Tekst>
          </SvgPart>
        );
      })}
      <g pointerEvents="none">
        <rect x={520} y={96} width={34} height={24} rx={6} fill={BROM} opacity={0.85} stroke={C.line} />
        <Tekst x={537} y={146} anchor="middle" size={FS.small} color={C.muted}>
          barwa
        </Tekst>
        <Tekst x={537} y={170} anchor="middle" size={FS.small} color={C.muted}>
          na
        </Tekst>
        <Tekst x={537} y={194} anchor="middle" size={FS.small} color={C.muted}>
          początku
        </Tekst>
      </g>

      {/* ── lupa: środek łańcucha ── */}
      <defs>
        <clipPath id={`lp-${clip}`}>
          <rect x={LP.x + 2} y={LP.y + 2} width={LP.w - 4} height={LP.h - 4} rx={16} />
        </clipPath>
      </defs>
      <rect x={LP.x} y={LP.y} width={LP.w} height={LP.h} rx={18} fill="rgba(74,168,255,0.07)" stroke={C.szklo} strokeWidth={2.2} />
      <Rownanie x={300} y={LP.y + 30} t={naglowek} size={19} anchor="middle" color={C.muted} weight={500} />
      <g clipPath={`url(#lp-${clip})`}>
        <SvgPart id="lancuch" anchor={[LP.x + 26, CY + 40]}>
          {/* dalsza część łańcucha – przerywane wiązania do brzegów lupy */}
          <line x1={LP.x + 10} y1={CY} x2={CX[0]! - RC} y2={CY} stroke="rgba(235,238,255,0.5)" strokeWidth={4} strokeDasharray="6 7" />
          <line x1={CX[3]! + RC} y1={CY} x2={LP.x + LP.w - 10} y2={CY} stroke="rgba(235,238,255,0.5)" strokeWidth={4} strokeDasharray="6 7" />
          {linia(CX[0]!, CY, CX[1]!, CY, RC, RC, "c01")}
          {linia(CX[2]!, CY, CX[3]!, CY, RC, RC, "c23")}
          {!ole && linia(CX[1]!, CY, CX[2]!, CY, RC, RC, "c12")}
          {wodory.map((h, i) => linia(h.x, CY, h.x, h.y, RC, RH, `wh${i}`))}
          {wodory.map((h, i) => (
            <Atom key={`h${i}`} x={h.x} y={h.y} el="H" r={RH} />
          ))}
          {CX.map((x, i) => (
            <Atom key={`c${i}`} x={x} y={CY} el="C" r={RC} />
          ))}
          {CX.map((x, i) => (
            <Tekst key={`n${i}`} x={x + RC + 2} y={CY + 30} size={16} color={C.dim}>
              {String(11 - i)}
            </Tekst>
          ))}
        </SvgPart>
        {ole && (
          <SvgPart id="wiazanie-podwojne" anchor={[srodek, CY + 34]}>
            <rect x={CX[1]! + RC * 0.6} y={CY - 16} width={CX[2]! - CX[1]! - RC * 1.2} height={32} fill="transparent" />
            {linia(CX[1]!, CY, CX[2]!, CY, RC, RC, "cc0", -6 * t2, 1, C.accent)}
            {linia(CX[1]!, CY, CX[2]!, CY, RC, RC, "cc1", 6 * t2, t2, C.accent)}
          </SvgPart>
        )}
        <SvgPart id="brom" anchor={[540, LP.y + 54]}>
          {brOp > 0 && (
            <g>
              {rozdz < 0.6 && linia(b1x, b1y, b2x, b2y, RBR, RBR, "bb", 0, 1 - rozdz / 0.6)}
              {rozdz > 0.6 && (
                <>
                  {linia(CX[1]!, CY, b1x, b1y, RC, RBR, "b1", 0, (rozdz - 0.6) / 0.4)}
                  {linia(CX[2]!, CY, b2x, b2y, RC, RBR, "b2", 0, (rozdz - 0.6) / 0.4)}
                </>
              )}
              <Atom x={b1x} y={b1y} el="Br" r={RBR} />
              <Atom x={b2x} y={b2y} el="Br" r={RBR} />
            </g>
          )}
        </SvgPart>
      </g>

      {/* ── równanie, obserwacja, wniosek ── */}
      <SvgPart id="rownanie" anchor={[574, 532]}>
        <rect x={14} y={512} width={572} height={86} fill="transparent" />
        <Rownanie
          x={20}
          y={537}
          t={ole ? (po ? ["C17H33COOH", "+", "Br2", "→", "C17H33Br2COOH"] : ["C17H33COOH", "+", "Br2", "→", "?"]) : po ? [N.grupowy, "+", "Br2", "→", "brak reakcji"] : [N.grupowy, "+", "Br2", "→", "?"]}
          size={FS.eq}
        />
        <Tekst x={20} y={563} size={FS.txt} color={po && pokazWniosek ? C.text : C.dim}>
          {po && pokazWniosek ? "probówka 2 się odbarwia, 1 i 3 – bez zmian" : "dodaj kwasy i porównaj barwy"}
        </Tekst>
        <Tekst x={20} y={588} size={FS.txt} color={C.accent} weight={600}>
          {po && pokazWniosek ? "kwas oleinowy jest nienasycony (C=C)" : ""}
        </Tekst>
      </SvgPart>
    </SvgStage>
  );
}
