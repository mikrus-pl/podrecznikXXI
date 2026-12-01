// zespół: msp
/**
 * Odcinek na kracie układu współrzędnych: środek odcinka, drugi koniec z danego środka i punkty kratowe na prostej AB
 * (SVG, kl. VII). Wszystko opiera się na „schodku”: z punktu A do punktu B idziemy dx kratek w poziomie
 * (błękit, w prawo albo w lewo) i dy kratek w pionie (fiolet, w górę albo w dół).
 *
 * Tryby (`tryb`):
 * - "srodek": A i B. Etap 0 – odcinek, 1 – schodek A → B, 2 – pół schodka prowadzi do środka S,
 *   3 – rachunek: x_S = (x_A + x_B) : 2, y_S = (y_A + y_B) : 2 (średnia współrzędnych).
 * - "drugi-koniec": A i środek S. Etap 0 – szukamy B, 1 – schodek A → S, 2 – ten sam schodek jeszcze raz: S → B,
 *   3 – rachunek: x_B = 2 · x_S − x_A.
 * - "kratowe": prosta AB przez dwa punkty kratowe. Etap 0 – prosta, 1 – schodek A → B, 2 – schodek dzielony
 *   na NWD(|dx|, |dy|) jednakowych małych schodków (punkty kratowe między A i B), 3 – małe schodki w obie strony
 *   aż do brzegu kraty (punkty kratowe za A i za B).
 * Punkty A, B (i S w trybie „drugi-koniec”) przeciąga się po punktach kratowych – przesunięcie jest lokalne
 * i wraca do ustawienia kroku przy zmianie kroku.
 *
 * Elementy (id → YAML `parts`): "uklad", "punkt-a", "punkt-b", "srodek", "schodek", "polowa", "prosta", "kratowe",
 *   "rachunek".
 * Stan (`params` / `state` / `controls`): tryb ("srodek" | "drugi-koniec" | "kratowe"), etap (0–3, domyślnie 3),
 *   ax, ay, bx, by (A i B), sx, sy (środek w trybie „drugi-koniec”, mogą być połówkami),
 *   xmin, xmax, ymin, ymax (params: zakres kraty, domyślnie −6…6 i −4…5).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useSvgDrag, type Pt } from "./katy-wspolne";

const H = 450;
const TEKST = 118; // wysokość pasa na rachunek pod kratą
const TLO = "#0b0a17";

const nwd = (a: number, b: number): number => {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) [a, b] = [b, a % b];
  return a;
};
const num = (v: unknown, d: number) => {
  const x = Number(v);
  return Number.isFinite(x) ? x : d;
};
const krok = (v: number, poziom: boolean) =>
  v === 0 ? (poziom ? "0 w poziomie" : "0 w pionie") : `${liczba(Math.abs(v))} ${poziom ? (v > 0 ? "w prawo" : "w lewo") : v > 0 ? "w górę" : "w dół"}`;
/** Napis z indeksami dolnymi: „x_S” → x i małe S niżej (przesunięcie w jednostkach rysunku). */
function zIndeksami(t: string, fs: number) {
  const d = fs * 0.28;
  const out: { s: string; sub: boolean }[] = [];
  let last = 0;
  for (const m of t.matchAll(/([xy])_([A-Z])/g)) {
    out.push({ s: t.slice(last, m.index! + 1), sub: false }, { s: m[2]!, sub: true });
    last = m.index! + m[0].length;
  }
  out.push({ s: t.slice(last), sub: false });
  return out.map((c, k) => (
    <tspan key={k} dy={c.sub ? d : k > 0 && out[k - 1]!.sub ? -d : undefined} fontSize={c.sub ? fs * 0.72 : undefined}>
      {c.s}
    </tspan>
  ));
}

/** Liczba w nawiasie, gdy ujemna (do rachunków typu 2 + (−3)). */
const wN = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

export default function OdcinekNaKracie() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "srodek"));
  const tryb = trybRaw === "drugi-koniec" || trybRaw === "kratowe" ? trybRaw : "srodek";
  const etap = Math.round(Math.min(3, Math.max(0, num(useSceneValue("etap", 3), 3))));
  const axIn = num(useSceneValue("ax", -4), -4);
  const ayIn = num(useSceneValue("ay", -2), -2);
  const bxIn = num(useSceneValue("bx", 4), 4);
  const byIn = num(useSceneValue("by", 3), 3);
  const sxIn = num(useSceneValue("sx", 1), 1);
  const syIn = num(useSceneValue("sy", 1), 1);
  const xmin = Math.round(num(useSceneValue("xmin", -6), -6));
  const xmax = Math.round(num(useSceneValue("xmax", 6), 6));
  const ymin = Math.round(num(useSceneValue("ymin", -4), -4));
  const ymax = Math.round(num(useSceneValue("ymax", 5), 5));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const fs = narrow ? 17 : 15;

  // przeciągnięte punkty – lokalnie, do zmiany kroku albo danych
  const [lok, setLok] = useState<Partial<Record<"ax" | "ay" | "bx" | "by" | "sx" | "sy", number>>>({});
  useEffect(() => setLok({}), [scene.step, tryb, axIn, ayIn, bxIn, byIn, sxIn, syIn]);
  const A: Pt = { x: lok.ax ?? axIn, y: lok.ay ?? ayIn };
  const Bdane: Pt = { x: lok.bx ?? bxIn, y: lok.by ?? byIn };
  const Sdane: Pt = { x: lok.sx ?? sxIn, y: lok.sy ?? syIn };

  /* ── krata ── */
  const plotH = H - TEKST - 20;
  const u = Math.min((W - 36) / (xmax - xmin), plotH / (ymax - ymin));
  const ox = W / 2 - (u * (xmin + xmax)) / 2;
  const oy = 14 + plotH / 2 + (u * (ymin + ymax)) / 2;
  const X = (x: number) => ox + x * u;
  const Y = (y: number) => oy - y * u;
  const co = u < 26 ? 2 : 1;

  const naKrate = (kx: "ax" | "bx" | "sx", ky: "ay" | "by" | "sy") => (p: Pt) => {
    const x = Math.min(xmax, Math.max(xmin, Math.round((p.x - ox) / u)));
    const y = Math.min(ymax, Math.max(ymin, Math.round((oy - p.y) / u)));
    setLok((o) => (o[kx] === x && o[ky] === y ? o : { ...o, [kx]: x, [ky]: y }));
  };
  const dragA = useSvgDrag(svgRef, naKrate("ax", "ay"));
  const dragB = useSvgDrag(svgRef, naKrate("bx", "by"));
  const dragS = useSvgDrag(svgRef, naKrate("sx", "sy"));

  /* ── geometria trybu ── */
  const B: Pt = tryb === "drugi-koniec" ? { x: 2 * Sdane.x - A.x, y: 2 * Sdane.y - A.y } : Bdane;
  const S: Pt = tryb === "drugi-koniec" ? Sdane : { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const dx = tryb === "drugi-koniec" ? S.x - A.x : B.x - A.x;
  const dy = tryb === "drugi-koniec" ? S.y - A.y : B.y - A.y;
  const ten = A.x === B.x && A.y === B.y;
  const g = nwd(dx, dy) || 1;
  const mx = dx / g;
  const my = dy / g;
  const wKracie = (p: Pt) => p.x >= xmin - 1e-9 && p.x <= xmax + 1e-9 && p.y >= ymin - 1e-9 && p.y <= ymax + 1e-9;

  // prosta AB przycięta do kraty
  const prostaKonce = (() => {
    if (ten) return null;
    let t0 = -Infinity;
    let t1 = Infinity;
    const ddx = B.x - A.x;
    const ddy = B.y - A.y;
    const clip = (p: number, q: number) => {
      if (Math.abs(p) < 1e-12) return q >= 0;
      const r = q / p;
      if (p < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
      return true;
    };
    if (!clip(-ddx, A.x - xmin) || !clip(ddx, xmax - A.x) || !clip(-ddy, A.y - ymin) || !clip(ddy, ymax - A.y) || t0 > t1) return null;
    return [
      { x: A.x + ddx * t0, y: A.y + ddy * t0 },
      { x: A.x + ddx * t1, y: A.y + ddy * t1 },
    ];
  })();

  // punkty kratowe na prostej (widoczne)
  const kratowe: { p: Pt; k: number }[] = [];
  if (tryb === "kratowe" && !ten) {
    for (let k = -60; k <= 60; k++) {
      const p = { x: A.x + k * mx, y: A.y + k * my };
      if (wKracie(p)) kratowe.push({ p, k });
    }
  }
  const miedzy = kratowe.filter(({ k }) => k > 0 && k < g);
  const poza = kratowe.filter(({ k }) => k < 0 || k > g);

  /* ── rachunek ── */
  // przy współrzędnej z przecinkiem dziesiętnym oddzielamy je średnikiem, żeby się nie myliły
  const wsp = (p: Pt) => `(${liczba(p.x)}${Number.isInteger(p.x) && Number.isInteger(p.y) ? "," : ";"} ${liczba(p.y)})`;
  let l1 = "";
  let l2 = "";
  let l3 = "";
  if (ten) {
    l1 = "A i B to ten sam punkt";
    l2 = "przeciągnij jeden z nich";
  } else if (tryb === "srodek") {
    if (etap === 0) {
      l1 = `A = ${wsp(A)},  B = ${wsp(B)}`;
      l2 = "gdzie leży środek odcinka AB?";
    } else if (etap === 1) {
      l1 = `schodek z A do B: ${krok(dx, true)}, ${krok(dy, false)}`;
      l2 = "środek jest w połowie drogi – w połowie każdego kroku";
    } else if (etap === 2) {
      l1 = `pół schodka: ${krok(dx / 2, true)}, ${krok(dy / 2, false)}`;
      l2 = `S = ${wsp(S)}`;
    } else {
      l1 = `x_S = (${liczba(A.x)} + ${wN(B.x)}) : 2 = ${liczba(A.x + B.x)} : 2 = ${liczba(S.x)}`;
      l2 = `y_S = (${liczba(A.y)} + ${wN(B.y)}) : 2 = ${liczba(A.y + B.y)} : 2 = ${liczba(S.y)}`;
      l3 = `S = ${wsp(S)} – średnia współrzędnych końców`;
    }
  } else if (tryb === "drugi-koniec") {
    if (etap === 0) {
      l1 = `A = ${wsp(A)},  S = ${wsp(S)}`;
      l2 = "S jest środkiem odcinka AB – gdzie jest B?";
    } else if (etap === 1) {
      l1 = `schodek z A do S: ${krok(dx, true)}, ${krok(dy, false)}`;
      l2 = "z S do B prowadzi dokładnie taki sam schodek";
    } else if (etap === 2) {
      l1 = `ten sam schodek z S: B = ${wsp(B)}`;
      l2 = `sprawdzenie: środek A i B to ${wsp({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 })}`;
    } else {
      l1 = `x_B = 2 · ${wN(S.x)} − ${wN(A.x)} = ${liczba(B.x)}`;
      l2 = `y_B = 2 · ${wN(S.y)} − ${wN(A.y)} = ${liczba(B.y)}`;
      l3 = `B = ${wsp(B)}`;
    }
  } else {
    if (etap === 0) {
      l1 = `prosta AB: A = ${wsp(A)},  B = ${wsp(B)}`;
      l2 = "które jeszcze punkty kratowe leżą na tej prostej?";
    } else if (etap === 1) {
      l1 = `schodek z A do B: ${krok(dx, true)}, ${krok(dy, false)}`;
      l2 = g > 1 ? `oba kroki dzielą się przez ${g}` : "kroków nie da się podzielić na mniejsze równe";
    } else if (etap === 2) {
      l1 = `NWD(${Math.abs(dx)}, ${Math.abs(dy)}) = ${g}  →  mały schodek: ${krok(mx, true)}, ${krok(my, false)}`;
      l2 = miedzy.length ? `między A i B: ${miedzy.map(({ p }) => wsp(p)).join(", ")}` : "między A i B nie ma innych punktów kratowych";
    } else {
      l1 = `mały schodek: ${krok(mx, true)}, ${krok(my, false)} – w obie strony`;
      const lista = kratowe.map(({ p }) => wsp(p));
      const krotka = lista.length > 6 ? `${lista.slice(0, 5).join(", ")}, …` : lista.join(", ");
      l2 = `na kracie: ${krotka}`;
      l3 = "i dalej bez końca – co mały schodek";
    }
  }

  /* ── rysunek schodka z punktu P o (sx, sy) ── */
  const schodek = (p: Pt, sx: number, sy: number, key: string, kreski = false, grubosc = 3.5) => (
    <g key={key} pointerEvents="none">
      <line x1={X(p.x)} y1={Y(p.y)} x2={X(p.x + sx)} y2={Y(p.y)} stroke={P.x} strokeWidth={grubosc} strokeLinecap="round" strokeDasharray={kreski ? "7 6" : undefined} />
      <line x1={X(p.x + sx)} y1={Y(p.y)} x2={X(p.x + sx)} y2={Y(p.y + sy)} stroke={P.y} strokeWidth={grubosc} strokeLinecap="round" strokeDasharray={kreski ? "7 6" : undefined} />
    </g>
  );
  const podpisKroku = (p: Pt, sx: number, sy: number) => (
    <g pointerEvents="none" fontSize={fs - 1} fontWeight={700}>
      {sx !== 0 && (
        <text x={X(p.x + sx / 2)} y={Y(p.y) + (sy > 0 ? 20 : -10)} textAnchor="middle" fill={P.x} stroke={TLO} strokeWidth={4} paintOrder="stroke">
          {krok(sx, true)}
        </text>
      )}
      {sy !== 0 && (
        <text x={X(p.x + sx) + (sx >= 0 ? 8 : -8)} y={Y(p.y + sy / 2) + 5} textAnchor={sx >= 0 ? "start" : "end"} fill={P.y} stroke={TLO} strokeWidth={4} paintOrder="stroke">
          {krok(sy, false)}
        </text>
      )}
    </g>
  );
  const punkt = (p: Pt, nazwa: string, kolor: string, dragProps?: ReturnType<typeof useSvgDrag>, r = 7) => (
    <g>
      <circle cx={X(p.x)} cy={Y(p.y)} r={r} fill={kolor} stroke={TLO} strokeWidth={2.5} pointerEvents="none" />
      <text x={X(p.x) - 10} y={Y(p.y) - 12} textAnchor="end" fontSize={fs + 1} fontWeight={700} fill={kolor} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
        {nazwa}
      </text>
      {dragProps && (
        <g {...dragProps} role="button" aria-label={`Przesuń punkt ${nazwa}`}>
          <circle cx={X(p.x)} cy={Y(p.y)} r={22} fill="transparent" />
          <circle cx={X(p.x)} cy={Y(p.y)} r={12} fill="none" stroke={kolor} strokeWidth={1.5} strokeDasharray="3 3" />
        </g>
      )}
    </g>
  );

  const xs = Array.from({ length: xmax - xmin + 1 }, (_, i) => xmin + i);
  const ys = Array.from({ length: ymax - ymin + 1 }, (_, i) => ymin + i);
  const widacB = tryb !== "drugi-koniec" || etap >= 2;
  const widacS = (tryb === "srodek" && etap >= 2) || tryb === "drugi-koniec";
  const fsR = narrow ? 18 : 17;
  const yR = H - TEKST + 30;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${l1}. ${l2}`} style={{ touchAction: "none" }} fontFamily={FONT}>
      <SvgPart id="uklad" anchor={[X(xmax) - 16, Y(0) - 22]}>
        <g pointerEvents="none">
          {xs.map((x) => (
            <line key={`x${x}`} x1={X(x)} x2={X(x)} y1={Y(ymin)} y2={Y(ymax)} stroke={P.grid} strokeWidth={x === 0 ? 0 : 1.2} />
          ))}
          {ys.map((y) => (
            <line key={`y${y}`} x1={X(xmin)} x2={X(xmax)} y1={Y(y)} y2={Y(y)} stroke={P.grid} strokeWidth={y === 0 ? 0 : 1.2} />
          ))}
          <line x1={X(xmin) - 6} x2={X(xmax) + 10} y1={Y(0)} y2={Y(0)} stroke={P.line} strokeWidth={2} />
          <path d={`M${X(xmax) + 16},${Y(0)} l-11,-6 v12 Z`} fill={P.line} />
          <line x1={X(0)} x2={X(0)} y1={Y(ymin) + 6} y2={Y(ymax) - 10} stroke={P.line} strokeWidth={2} />
          <path d={`M${X(0)},${Y(ymax) - 16} l-6,11 h12 Z`} fill={P.line} />
          <text x={X(xmax) + 6} y={Y(0) + 22} fontSize={fs} fill={P.muted} fontStyle="italic">
            x
          </text>
          <text x={X(0) + 10} y={Y(ymax) - 6} fontSize={fs} fill={P.muted} fontStyle="italic">
            y
          </text>
          {xs
            .filter((x) => x !== 0 && x % co === 0 && x !== xmax)
            .map((x) => (
              <text key={`tx${x}`} x={X(x)} y={Y(0) + 17} textAnchor="middle" fontSize={fs - 2} fill={P.dim}>
                {liczba(x)}
              </text>
            ))}
          {ys
            .filter((y) => y !== 0 && y % co === 0 && y !== ymax)
            .map((y) => (
              <text key={`ty${y}`} x={X(0) - 6} y={Y(y) + 4} textAnchor="end" fontSize={fs - 2} fill={P.dim}>
                {liczba(y)}
              </text>
            ))}
          <text x={X(0) - 6} y={Y(0) + 17} textAnchor="end" fontSize={fs - 2} fill={P.dim}>
            0
          </text>
        </g>
      </SvgPart>

      {/* prosta AB (tryb kratowe) albo odcinek */}
      {tryb === "kratowe" && prostaKonce && (
        <SvgPart id="prosta" anchor={[X(prostaKonce[1]!.x) - 18, Y(prostaKonce[1]!.y) + 20]}>
          <line x1={X(prostaKonce[0]!.x)} y1={Y(prostaKonce[0]!.y)} x2={X(prostaKonce[1]!.x)} y2={Y(prostaKonce[1]!.y)} stroke={P.line} strokeWidth={2.5} />
        </SvgPart>
      )}
      {tryb !== "kratowe" && !ten && widacB && (
        <line x1={X(A.x)} y1={Y(A.y)} x2={X(B.x)} y2={Y(B.y)} stroke={P.line} strokeWidth={3} pointerEvents="none" />
      )}

      {/* schodek */}
      {!ten && etap >= 1 && (
        <SvgPart id="schodek" anchor={[X(A.x + dx / 2), Y(A.y) + (dy > 0 ? 34 : -34)]}>
          {tryb === "kratowe" && etap >= 2
            ? Array.from({ length: g }, (_, i) => schodek({ x: A.x + i * mx, y: A.y + i * my }, mx, my, `m${i}`))
            : schodek(A, dx, dy, "s", tryb === "srodek" && etap >= 2, tryb === "srodek" && etap >= 2 ? 2.5 : 3.5)}
          {tryb === "drugi-koniec" && etap >= 2 && schodek(S, dx, dy, "s2")}
          {!(tryb !== "drugi-koniec" && etap >= 2) && podpisKroku(A, dx, dy)}
          {tryb === "kratowe" && etap >= 2 && g > 1 && podpisKroku(A, mx, my)}
        </SvgPart>
      )}

      {/* pół schodka do środka */}
      {tryb === "srodek" && !ten && etap >= 2 && (
        <SvgPart id="polowa" anchor={[X(A.x + dx / 4), Y(A.y) + (dy > 0 ? 30 : -30)]}>
          {schodek(A, dx / 2, dy / 2, "p", false, 5)}
          {podpisKroku(A, dx / 2, dy / 2)}
        </SvgPart>
      )}

      {/* punkty kratowe na prostej */}
      {tryb === "kratowe" && !ten && etap >= 2 && (
        <SvgPart id="kratowe" anchor={[X((miedzy[0] ?? kratowe[0] ?? { p: A }).p.x) + 22, Y((miedzy[0] ?? kratowe[0] ?? { p: A }).p.y) - 22]}>
          <g pointerEvents="none">
            {miedzy.map(({ p, k }) => (
              <circle key={`m${k}`} cx={X(p.x)} cy={Y(p.y)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
            ))}
            {etap >= 3 &&
              poza.map(({ p, k }) => (
                <g key={`p${k}`}>
                  {/* mały schodek, który prowadzi do tego punktu od strony A i B */}
                  {schodek(k > 0 ? { x: p.x - mx, y: p.y - my } : p, mx, my, `z${k}`, true, 2)}
                  <circle cx={X(p.x)} cy={Y(p.y)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
                </g>
              ))}
          </g>
        </SvgPart>
      )}

      {/* punkty */}
      <SvgPart id="punkt-a" anchor={[X(A.x) - 30, Y(A.y) + 22]}>
        {punkt(A, "A", P.text, dragA)}
      </SvgPart>
      {widacB && !ten && (
        <SvgPart id="punkt-b" anchor={[X(B.x) + 28, Y(B.y) + 22]}>
          {wKracie(B) ? punkt(B, "B", tryb === "drugi-koniec" ? P.accent : P.text, tryb === "drugi-koniec" ? undefined : dragB) : (
            <text x={W / 2} y={30} textAnchor="middle" fontSize={fs} fill={P.warn}>
              {`B = ${wsp(B)} – poza kratą`}
            </text>
          )}
        </SvgPart>
      )}
      {widacS && !ten && (
        <SvgPart id="srodek" anchor={[X(S.x) + 26, Y(S.y) - 24]}>
          {punkt(S, "S", tryb === "srodek" ? P.accent : P.text, tryb === "drugi-koniec" ? dragS : undefined, 8)}
        </SvgPart>
      )}

      {/* rachunek */}
      {/* rachunek: pole do klikania jest elementem sceny, a tekst stoi poza nim – nie przygasa, gdy krok skupia się gdzie indziej */}
      <SvgPart id="rachunek" anchor={[narrow ? 22 : 40, yR - 6]}>
        <rect x={8} y={H - TEKST + 4} width={W - 16} height={TEKST - 10} rx={12} fill="rgba(10,9,26,0.6)" />
      </SvgPart>
      <g pointerEvents="none">
        {[l1, l2, l3].filter(Boolean).map((t, i) => {
          const f = i === 0 ? fsR + 1 : fsR - 1;
          const fit = Math.min(f, (W - 30) / (t.length * 0.54));
          return (
            <text key={i} x={W / 2} y={yR + i * 30} textAnchor="middle" fontSize={fit} fontWeight={i === 0 ? 700 : 400} fill={i === 0 ? P.text : P.muted} pointerEvents="none">
              {zIndeksami(t, fit)}
            </text>
          );
        })}
      </g>
    </SvgStage>
  );
}
