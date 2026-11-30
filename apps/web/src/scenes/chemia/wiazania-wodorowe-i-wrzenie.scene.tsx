/**
 * Wiązania wodorowe a temperatura wrzenia (SVG, bez three.js) – chemia kl. II LO, zespół: C2 (scena spoza listy).
 * Lekcje: `wiazania-wodorowe-i-wlasciwosci-fizyczne`, `izomeria-konstytucyjna`, `grupy-funkcyjne-i-klasy-zwiazkow`,
 * `powtorka-wstep-do-chemii-organicznej`.
 *
 * Naczynie z kilkoma cząsteczkami wybranej substancji (`substancja`) i suwak temperatury. Poniżej temperatury wrzenia
 * cząsteczki leżą ciasno; tam, gdzie atom H związany z tlenem (δ⁺) trafia na tlen sąsiedniej cząsteczki (δ⁻), rysowana
 * jest kropkowana linia – wiązanie wodorowe (liczone z położeń: H bliżej niż ok. jedna długość wiązania od obcego O).
 * Powyżej temperatury wrzenia cząsteczki rozlatują się po całym naczyniu: znikają tylko linie kropkowane, a każda
 * cząsteczka zostaje cała (wiązania kowalencyjne się nie zrywają). Dane z lekcji: etan 30 u, −89 °C; eter dimetylowy
 * 46 u, −24 °C; etanol 46 u, +78 °C; mrówczan metylu 60 u, +32 °C; propan-1-ol 60 u, +97 °C; kwas octowy 60 u,
 * +118 °C (dimery spięte dwoma mostkami); glicerol 92 u, +290 °C (trzy grupy –OH). Masa cząsteczkowa jest liczona
 * z atomów (C 12, H 1, O 16). Temperatury topnienia (tablicowe) służą tylko do nazwania stanu skupienia.
 * Rysunek jest płaski i umowny: atomów H przy węglu nie rysujemy (szara kulka = atom C ze swoimi atomami H),
 * cząsteczek jest kilka, a w gazie odległości między nimi byłyby dużo większe.
 *
 * Elementy (`parts`): "czasteczka", "grupa-oh" (obwódka wokół O–H jednej cząsteczki), "wiazanie-wodorowe",
 *   "termometr", "odczyty".
 * Klucze stanu (`controls` / `state` / `params`):
 *   substancja  ("etanol") – "etan" | "eter" | "etanol" | "ester" | "propanol" | "kwas" | "glicerol",
 *   temperatura (20)       – °C, zakres rysunku −100 … 300,
 *   ladunki     (false)    – dopisuje δ⁺ / δ⁻ przy grupie O–H i tlenie, do którego prowadzi mostek.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp, kolorPierwiastka, lerp } from "./svg-wspolne";
import { Tx, useSzeroko } from "./wieza-destylacyjna-i-spalanie-wspolne";

interface At {
  el: "C" | "O" | "H";
  x: number;
  y: number;
  /** atomy H przy tym węglu (nierysowane) */
  h?: number;
}
interface Subst {
  nazwa: string;
  pol: string;
  klasa: string;
  tw: number;
  tt: number;
  at: At[];
  wi: [number, number, number?][];
  /** druga cząsteczka w rzędzie: odbicie lustrzane ("lustro") albo obrót o 180° ("obrot") i przesunięcie */
  para: "lustro" | "obrot";
  px: number;
  py: number;
  /** odstęp rzędów i liczba rzędów */
  dy: number;
  rzedy: number;
  uwaga: string;
}

const S: Record<string, Subst> = {
  etan: {
    nazwa: "etan", pol: "CH_{3}–CH_{3}", klasa: "alkan", tw: -89, tt: -183,
    at: [{ el: "C", x: -0.5, y: 0, h: 3 }, { el: "C", x: 0.5, y: 0, h: 3 }],
    wi: [[0, 1]], para: "lustro", px: 1.9, py: 0.45, dy: 0.95, rzedy: 3,
    uwaga: "brak atomu O – nie ma czym tworzyć mostków",
  },
  eter: {
    nazwa: "eter dimetylowy", pol: "CH_{3}–O–CH_{3}", klasa: "eter", tw: -24, tt: -141,
    at: [{ el: "C", x: -0.85, y: 0.18, h: 3 }, { el: "O", x: 0, y: -0.25 }, { el: "C", x: 0.85, y: 0.18, h: 3 }],
    wi: [[0, 1], [1, 2]], para: "lustro", px: 2.5, py: 0.5, dy: 1.05, rzedy: 3,
    uwaga: "tlen jest, ale żaden H nie jest z nim związany",
  },
  etanol: {
    nazwa: "etanol", pol: "CH_{3}–CH_{2}–OH", klasa: "alkohol", tw: 78, tt: -114,
    at: [{ el: "C", x: -1.6, y: 0.2, h: 3 }, { el: "C", x: -0.7, y: -0.2, h: 2 }, { el: "O", x: 0.2, y: 0.2 }, { el: "H", x: 0.72, y: 0.45 }],
    wi: [[0, 1], [1, 2], [2, 3]], para: "lustro", px: 1.7, py: 0.5, dy: 1.0, rzedy: 3,
    uwaga: "jedna grupa –OH: cząsteczki łączą się w łańcuszek",
  },
  ester: {
    nazwa: "mrówczan metylu", pol: "H–COO–CH_{3}", klasa: "ester", tw: 32, tt: -100,
    at: [{ el: "C", x: -0.75, y: 0.1, h: 1 }, { el: "O", x: -0.95, y: -0.78 }, { el: "O", x: 0.15, y: 0.42 }, { el: "C", x: 1.05, y: 0.05, h: 3 }],
    wi: [[0, 1, 2], [0, 2], [2, 3]], para: "lustro", px: 3.0, py: 0.7, dy: 1.45, rzedy: 3,
    uwaga: "dwa atomy O, ale żadnego wiązania O–H",
  },
  propanol: {
    nazwa: "propan-1-ol", pol: "CH_{3}–CH_{2}–CH_{2}–OH", klasa: "alkohol", tw: 97, tt: -126,
    at: [{ el: "C", x: -2.5, y: -0.2, h: 3 }, { el: "C", x: -1.6, y: 0.2, h: 2 }, { el: "C", x: -0.7, y: -0.2, h: 2 }, { el: "O", x: 0.2, y: 0.2 }, { el: "H", x: 0.72, y: 0.45 }],
    wi: [[0, 1], [1, 2], [2, 3], [3, 4]], para: "lustro", px: 1.7, py: 0.5, dy: 1.0, rzedy: 3,
    uwaga: "jedna grupa –OH: pojedyncze mostki",
  },
  kwas: {
    nazwa: "kwas octowy", pol: "CH_{3}–COOH", klasa: "kwas karboksylowy", tw: 118, tt: 17,
    at: [{ el: "C", x: -0.9, y: 0, h: 3 }, { el: "C", x: 0, y: 0 }, { el: "O", x: 0.75, y: -0.55 }, { el: "O", x: 0.75, y: 0.55 }, { el: "H", x: 1.3, y: 0.55 }],
    wi: [[0, 1], [1, 2, 2], [1, 3], [3, 4]], para: "obrot", px: 2.9, py: 0, dy: 2.2, rzedy: 3,
    uwaga: "pary cząsteczek (dimery) spięte dwoma mostkami",
  },
  glicerol: {
    nazwa: "glicerol", pol: "HOCH_{2}–CH(OH)–CH_{2}OH", klasa: "alkohol z 3 grupami –OH", tw: 290, tt: 18,
    at: [
      { el: "C", x: 0, y: -1, h: 2 }, { el: "C", x: 0, y: 0, h: 1 }, { el: "C", x: 0, y: 1, h: 2 },
      { el: "O", x: 0.9, y: -1 }, { el: "H", x: 1.4, y: -0.75 },
      { el: "O", x: 0.9, y: 0 }, { el: "H", x: 1.4, y: 0.25 },
      { el: "O", x: 0.9, y: 1 }, { el: "H", x: 1.4, y: 1.25 },
    ],
    wi: [[0, 1], [1, 2], [0, 3], [3, 4], [1, 5], [5, 6], [2, 7], [7, 8]], para: "lustro", px: 3.1, py: 0.5, dy: 3.0, rzedy: 2,
    uwaga: "trzy grupy –OH: gęsta sieć mostków",
  },
};

const MASA: Record<string, number> = { C: 12, H: 1, O: 16 };
const R_AT: Record<string, number> = { C: 0.33, O: 0.3, H: 0.21 };
const T_MIN = -100;
const T_MAX = 300;

/** Cząsteczki w cieczy: w każdym rzędzie dwie, zwrócone do siebie grupami z tlenem. */
function ciecz(s: Subst): { x: number; y: number; lustro: boolean; obrot: boolean }[] {
  const out: { x: number; y: number; lustro: boolean; obrot: boolean }[] = [];
  for (let r = 0; r < s.rzedy; r++) {
    out.push({ x: 0, y: r * s.dy, lustro: false, obrot: false });
    out.push({ x: s.px, y: r * s.dy + s.py, lustro: s.para === "lustro", obrot: s.para === "obrot" });
  }
  return out;
}

export default function WiazaniaWodoroweIWrzenie() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const idIn = String(useSceneValue("substancja", "etanol"));
  const T = clamp(Number(useSceneValue("temperatura", 20)) || 0, T_MIN, T_MAX);
  const ladunki = !!useSceneValue("ladunki", false);
  const id = S[idIn] ? idIn : "etanol";
  const s = S[id]!;
  const gaz = T >= s.tw;
  const [gT] = useTween([gaz ? 1 : 0], 4, scene.motion > 0);
  const g = gT ?? (gaz ? 1 : 0);

  const W = wide ? 940 : 560;
  const H = wide ? 480 : 512;
  const fs = wide ? 18 : 22;
  const box = wide ? { x: 16, y: 16, w: 564, h: 372 } : { x: 12, y: 12, w: 536, h: 250 };
  const u = wide ? 44 : 46;

  const uklad = useMemo(() => {
    const c = ciecz(s);
    // ramka cieczy w jednostkach rysunku
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    const lokalne = c.map((m) =>
      s.at.map((a) => {
        const lx = m.lustro || m.obrot ? -a.x : a.x;
        const ly = m.obrot ? -a.y : a.y;
        const x = m.x + lx;
        const y = m.y + ly;
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
        return { lx, ly };
      }),
    );
    const los = seeded(7 + id.length * 13);
    const n = c.length;
    const kol = Math.ceil(n / 2);
    const gazowe = c.map((_, i) => ({
      fx: (0.5 + (i % kol)) / kol + (los() - 0.5) * 0.08,
      fy: (i < kol ? 0.27 : 0.73) + (los() - 0.5) * 0.12,
      kat: (los() - 0.5) * 1.3,
    }));
    return { c, lokalne, gazowe, cx: (x0 + x1) / 2, yDol: y1, szer: x1 - x0, wys: y1 - y0 };
  }, [s, id]);

  // skala: ciecz ma się mieścić w naczyniu także przy propan-1-olu
  const k = Math.min(u, (box.w - 60) / (uklad.szer + 1), (box.h * 0.84) / (uklad.wys + 0.8));
  const dno = box.y + box.h - 22 - 0.4 * k;
  const czast = uklad.c.map((m, i) => {
    const gz = uklad.gazowe[i]!;
    const cxL = box.x + box.w / 2 + (m.x - uklad.cx) * k;
    const cyL = dno + (m.y - uklad.yDol) * k;
    const cxG = box.x + 30 + gz.fx * (box.w - 60);
    const cyG = box.y + 30 + gz.fy * (box.h - 60);
    // w gazie cząsteczka obraca się wokół własnego środka
    const sx = uklad.lokalne[i]!.reduce((a, p) => a + p.lx, 0) / s.at.length;
    const sy = uklad.lokalne[i]!.reduce((a, p) => a + p.ly, 0) / s.at.length;
    const kat = gz.kat * g;
    const cs = Math.cos(kat);
    const sn = Math.sin(kat);
    const ox = lerp(cxL + sx * k, cxG, g);
    const oy = lerp(cyL + sy * k, cyG, g);
    return uklad.lokalne[i]!.map((p) => {
      const dx = (p.lx - sx) * k;
      const dy = (p.ly - sy) * k;
      return { x: ox + dx * cs - dy * sn, y: oy + dx * sn + dy * cs };
    });
  });

  // wiązania wodorowe: H związany z tlenem bliżej niż ~1 długość wiązania od tlenu innej cząsteczki
  const mostki: { x1: number; y1: number; x2: number; y2: number; op: number; dawca: number; biorca: number; iO: number }[] = [];
  const PROG = 1.0;
  for (let i = 0; i < czast.length; i++) {
    for (let ia = 0; ia < s.at.length; ia++) {
      if (s.at[ia]!.el !== "H") continue;
      const h = czast[i]![ia]!;
      let najD = PROG;
      let najJ = -1;
      let najO = -1;
      for (let j = 0; j < czast.length; j++) {
        if (j === i) continue;
        for (let ib = 0; ib < s.at.length; ib++) {
          if (s.at[ib]!.el !== "O") continue;
          const d = Math.hypot(czast[j]![ib]!.x - h.x, czast[j]![ib]!.y - h.y) / k;
          if (d < najD) {
            najD = d;
            najJ = j;
            najO = ib;
          }
        }
      }
      if (najJ >= 0) {
        const o = czast[najJ]![najO]!;
        mostki.push({ x1: h.x, y1: h.y, x2: o.x, y2: o.y, op: clamp((PROG - najD) / 0.12, 0, 1), dawca: i, biorca: najJ, iO: najO });
      }
    }
  }
  const ileMostkow = mostki.filter((m) => m.op > 0.5).length;

  const masa = s.at.reduce((a, x) => a + (MASA[x.el] ?? 0) + (x.h ?? 0), 0);
  const ileOH = s.at.filter((a) => a.el === "H").length;
  const stan = T >= s.tw ? "gaz" : T >= s.tt ? "ciecz" : "ciało stałe";
  const fmtT = (t: number) => `${t < 0 ? "−" : t > 0 ? "+" : ""}${Math.abs(t)} °C`;

  // termometr
  const tb = wide ? { x: 16, y: 416, w: 564 } : { x: 12, y: 280, w: 536 };
  const tx = (t: number) => tb.x + ((clamp(t, T_MIN, T_MAX) - T_MIN) / (T_MAX - T_MIN)) * tb.w;
  const panel = wide ? { x: 606, y: 30, w: 318 } : { x: 16, y: 338, w: 528 };
  const dyL = fs * 1.5;

  const iOH = s.at.findIndex((a) => a.el === "H");
  const ohA = iOH >= 0 ? czast[0]![iOH]! : null;
  const wiOH = iOH >= 0 ? s.wi.find(([a, b]) => a === iOH || b === iOH) : undefined;
  const ohO = wiOH ? czast[0]![wiOH[0] === iOH ? wiOH[1] : wiOH[0]]! : null;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${s.nazwa} w temperaturze ${fmtT(T)}: ${stan}; wiązań wodorowych na rysunku: ${ileMostkow}.`}>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={16} fill={C.panel} stroke={C.line} />
      {g < 0.98 && <rect x={box.x + 8} y={dno - (uklad.wys + 0.9) * k} width={box.w - 16} height={(uklad.wys + 0.9) * k + 0.4 * k + 14} rx={10} fill="rgba(160,170,210,0.09)" opacity={1 - g} />}
      <text x={box.x + 14} y={box.y + fs * 1.35} fontSize={fs} fill={C.muted} fontFamily={FONT}>
        {stan} · {fmtT(T)}
      </text>

      <SvgPart id="wiazanie-wodorowe" anchor={mostki[0] ? [(mostki[0].x1 + mostki[0].x2) / 2 + 20, (mostki[0].y1 + mostki[0].y2) / 2 - 24] : undefined}>
        {mostki.map((m, i) => (
          <g key={i} opacity={m.op}>
            <line x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="transparent" strokeWidth={14} />
            <line x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke={C.accent} strokeWidth={3} strokeDasharray="2 7" strokeLinecap="round" />
          </g>
        ))}
      </SvgPart>

      {czast.map((pts, i) => (
        <SvgPart key={i} id="czasteczka" anchor={i === 0 ? [pts[0]!.x - 20, pts[0]!.y - 26] : undefined}>
          {s.wi.map(([a, b, kr], j) => {
            const A = pts[a]!;
            const B = pts[b]!;
            const L = Math.hypot(B.x - A.x, B.y - A.y) || 1;
            const nx = (-(B.y - A.y) / L) * 3.2;
            const ny = ((B.x - A.x) / L) * 3.2;
            return kr === 2 ? (
              <g key={j}>
                <line x1={A.x + nx} y1={A.y + ny} x2={B.x + nx} y2={B.y + ny} stroke="rgba(235,238,255,0.75)" strokeWidth={2.6} />
                <line x1={A.x - nx} y1={A.y - ny} x2={B.x - nx} y2={B.y - ny} stroke="rgba(235,238,255,0.75)" strokeWidth={2.6} />
              </g>
            ) : (
              <line key={j} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="rgba(235,238,255,0.75)" strokeWidth={3.4} strokeLinecap="round" />
            );
          })}
          {s.at.map((a, j) => (
            <circle key={j} cx={pts[j]!.x} cy={pts[j]!.y} r={(R_AT[a.el] ?? 0.3) * k} fill={kolorPierwiastka(a.el)} stroke={a.el === "C" ? "rgba(255,255,255,0.6)" : "rgba(13,12,24,0.55)"} strokeWidth={1.4} />
          ))}
        </SvgPart>
      ))}

      {ohA && ohO && (
        <SvgPart id="grupa-oh" anchor={[ohO.x - 6, ohO.y - 0.75 * k]}>
          <ellipse
            cx={(ohA.x + ohO.x) / 2}
            cy={(ohA.y + ohO.y) / 2}
            rx={0.72 * k}
            ry={0.46 * k}
            transform={`rotate(${(Math.atan2(ohA.y - ohO.y, ohA.x - ohO.x) * 180) / Math.PI} ${(ohA.x + ohO.x) / 2} ${(ohA.y + ohO.y) / 2})`}
            fill="transparent"
            stroke={C.accent}
            strokeWidth={1.8}
            strokeDasharray="5 5"
          />
          {ladunki && (
            <>
              <text x={ohO.x} y={ohO.y - 0.5 * k} textAnchor="middle" fontSize={fs * 0.85} fontWeight={700} fill={kolorPierwiastka("O")} fontFamily={FONT}>
                δ⁻
              </text>
              <text x={ohA.x + 0.1 * k} y={ohA.y - 0.36 * k} textAnchor="middle" fontSize={fs * 0.85} fontWeight={700} fill={C.text} fontFamily={FONT}>
                δ⁺
              </text>
            </>
          )}
        </SvgPart>
      )}

      <SvgPart id="termometr" anchor={[tb.x + tb.w - 20, tb.y - 6]}>
        <rect x={tb.x} y={tb.y} width={tb.w} height={12} rx={6} fill="rgba(255,255,255,0.08)" stroke={C.line} />
        <rect x={tb.x} y={tb.y} width={Math.max(6, tx(T) - tb.x)} height={12} rx={6} fill={gaz ? C.plus : C.minus} opacity={0.75} />
        <line x1={tx(s.tw)} y1={tb.y - 7} x2={tx(s.tw)} y2={tb.y + 19} stroke={C.accent} strokeWidth={2.4} />
        <text x={clamp(tx(s.tw), tb.x + fs * 4.6, tb.x + tb.w - fs * 4.6)} y={tb.y + 19 + fs * 1.05} textAnchor="middle" fontSize={fs} fontWeight={650} fill={C.accent} fontFamily={FONT}>
          wrze w {fmtT(s.tw)}
        </text>
        <circle cx={tx(T)} cy={tb.y + 6} r={9} fill={C.text} stroke={C.ink} strokeWidth={2} />
      </SvgPart>

      <SvgPart id="odczyty" anchor={[panel.x + panel.w - 22, panel.y + 2]}>
        <rect x={panel.x} y={panel.y - 8} width={panel.w} height={dyL * (wide ? 6.4 : 5.3)} fill="transparent" />
        <text x={panel.x} y={panel.y + fs * 1.1} fontSize={fs * 1.3} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {s.nazwa}
        </text>
        <Tx x={panel.x} y={panel.y + fs * 1.1 + dyL} s={s.pol} size={fs * 1.05} weight={650} />
        <text x={panel.x} y={panel.y + fs * 1.1 + dyL * 2} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {s.klasa} · masa {masa} u
        </text>
        {wide ? (
          <>
            <text x={panel.x} y={panel.y + fs * 1.1 + dyL * 3.1} fontSize={fs} fill={C.text} fontFamily={FONT}>
              wiązania O–H w cząsteczce: <tspan fontWeight={700}>{ileOH}</tspan>
            </text>
            <text x={panel.x} y={panel.y + fs * 1.1 + dyL * 4.1} fontSize={fs} fill={C.text} fontFamily={FONT}>
              mostki wodorowe na rysunku: <tspan fontWeight={700} fill={ileMostkow ? C.accent : C.text}>{ileMostkow}</tspan>
            </text>
          </>
        ) : (
          <text x={panel.x} y={panel.y + fs * 1.1 + dyL * 3.05} fontSize={fs} fill={C.text} fontFamily={FONT}>
            O–H w cząsteczce: <tspan fontWeight={700}>{ileOH}</tspan> · mostki na rysunku: <tspan fontWeight={700} fill={ileMostkow ? C.accent : C.text}>{ileMostkow}</tspan>
          </text>
        )}
        <text x={panel.x} y={panel.y + fs * 1.1 + dyL * (wide ? 5.1 : 4.05)} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {gaz ? (ileOH ? "cząsteczki całe – zniknęły tylko mostki" : "cząsteczki całe – puściły słabe oddziaływania") : s.uwaga}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
