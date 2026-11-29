/**
 * Zmienność środowiskowa w terenie (2D, SVG): mniszek pospolity na dwóch stanowiskach – A (słońce) i B (cień).
 * U góry największy zdrowy liść kolejnej rośliny przy linijce (ta sama skala na obu stanowiskach),
 * na dole wykres rozrzutu: długość liścia (oś pozioma) i szerokość (oś pionowa), jeden punkt = jedna roślina.
 * Dane to przykładowa tabela z lekcji (po 10 osobników); średnie liczone są z roślin zmierzonych do tej pory,
 * więc widać, jak jedna roślina niewiele mówi, a dziesięć daje wiarygodny wynik (A: 8,0 × 2,2 cm, B: 19,0 × 4,4 cm).
 *
 * Elementy (id → YAML `parts`): stanowisko-slonce, stanowisko-cien, linijka, wykres, srednie.
 * Stan (`state` / `controls`):
 *   zmierzone  (10)    – ile roślin zmierzono na każdym stanowisku, 0…10,
 *   srednie    (true)  – pokaż średnie (krzyżyki na wykresie i liczby),
 *   odtwarzaj  (false) – scena sama mierzy kolejne rośliny (co ok. 0,8 s) i staje po dziesiątej.
 * Kliknięcie punktu na wykresie pokazuje u góry liść tej rośliny.
 */
import { useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { B, FONT, clamp, useAutoplay } from "./svg-wspolne";

const VB_W = 600;
const VB_H = 640;

/** tabela z lekcji: [długość, szerokość] największego zdrowego liścia w cm */
const SLONCE: [number, number][] = [
  [7.5, 2.1],
  [9.0, 2.4],
  [6.5, 1.8],
  [8.0, 2.2],
  [10.0, 2.6],
  [7.0, 2.0],
  [8.5, 2.3],
  [9.5, 2.5],
  [6.0, 1.9],
  [8.0, 2.2],
];
const CIEN: [number, number][] = [
  [18.0, 4.2],
  [21.5, 4.8],
  [16.5, 3.9],
  [19.0, 4.5],
  [22.0, 5.0],
  [17.5, 4.1],
  [20.0, 4.6],
  [18.5, 4.4],
  [16.0, 3.8],
  [21.0, 4.7],
];

const C_A = "#e6c84f";
const C_B = B.cyan;
const pl = (v: number) => (Math.round(v * 10 + 1e-9) / 10).toFixed(1).replace(".", ",");
const srednia = (d: [number, number][], n: number, k: 0 | 1) => d.slice(0, n).reduce((s, p) => s + p[k], 0) / n;

/* panele stanowisk */
const CM = 11.5;
const PANEL = { y: 10, h: 196, w: 286 };
const PAN_X = [10, 304] as const;

/* wykres */
const PX0 = 72;
const PX1 = 582;
const PY0 = 564;
const PY1 = 248;
const X = (v: number) => PX0 + (v / 24) * (PX1 - PX0);
const Y = (v: number) => PY0 - (v / 6) * (PY0 - PY1);

function Txt({ x, y, children, size = 23, color = B.muted, anchor = "middle", weight = 400, rotate }: { x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number; rotate?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none" transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}>
      {children}
    </text>
  );
}

/** Liść mniszka: długość i szerokość w cm; `wciecia` 0…1 – jak głęboko jest powycinany. */
function lisc(x0: number, cy: number, dl: number, sz: number, wciecia: number) {
  const L = dl * CM;
  const W = (sz * CM) / 2;
  const N = 48;
  const gora: string[] = [];
  const dol: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    // obrys: wąski przy nasadzie, najszerszy w 2/3 długości
    const obrys = Math.pow(Math.sin(Math.PI * Math.pow(u, 1.5)), 0.7);
    const zab = 1 - wciecia * Math.abs(((u * 6) % 1) - 0.5) * 2 * (u < 0.86 ? 1 : 0);
    const w = Math.max(u < 0.2 ? 2.2 : 0, W * obrys * zab);
    gora.push(`${(x0 + u * L).toFixed(1)},${(cy - w).toFixed(1)}`);
    dol.push(`${(x0 + u * L).toFixed(1)},${(cy + w).toFixed(1)}`);
  }
  return `M${gora.join(" L")} L${dol.reverse().join(" L")} Z`;
}

function Stanowisko({ id, x, tytul, kolor, zielen, wciecia, pomiar, nr, anchor }: { id: string; x: number; tytul: string; kolor: string; zielen: string; wciecia: number; pomiar: [number, number] | null; nr: number; anchor: [number, number] }) {
  const x0 = x + 16;
  const cy = PANEL.y + 104;
  return (
    <SvgPart id={id} anchor={anchor}>
      <rect x={x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
      <circle cx={x + 62} cy={PANEL.y + 25} r={8} fill={kolor} />
      <Txt x={x + 78} y={PANEL.y + 33} anchor="start" size={24} color={B.text} weight={600}>
        {tytul}
      </Txt>
      {pomiar ? (
        <>
          <Txt x={x + PANEL.w - 14} y={PANEL.y + 62} anchor="end" size={22} color={kolor}>
            {`nr ${nr}: ${pl(pomiar[0])} × ${pl(pomiar[1])} cm`}
          </Txt>
          <path d={lisc(x0, cy, pomiar[0], pomiar[1], wciecia)} fill={zielen} stroke="#16151f" strokeWidth={1.5} strokeLinejoin="round" />
          <line x1={x0} y1={cy} x2={x0 + pomiar[0] * CM - 4} y2={cy} stroke="#16151f" strokeOpacity={0.45} strokeWidth={1.5} />
          {/* znacznik końca liścia na linijce */}
          <line x1={x0 + pomiar[0] * CM} y1={cy} x2={x0 + pomiar[0] * CM} y2={PANEL.y + 146} stroke={kolor} strokeWidth={1.5} strokeDasharray="4 4" />
        </>
      ) : (
        <Txt x={x + PANEL.w / 2} y={cy + 6} color={B.dim}>
          brak pomiaru
        </Txt>
      )}
    </SvgPart>
  );
}

function Linijka({ x }: { x: number }) {
  const x0 = x + 16;
  const y = PANEL.y + 146;
  return (
    <g pointerEvents="none">
      <rect x={x0 - 4} y={y} width={22 * CM + 8} height={16} rx={3} fill="#d9cf9f" fillOpacity={0.22} stroke="#d9cf9f" strokeWidth={1.2} />
      {Array.from({ length: 23 }, (_, i) => (
        <line key={i} x1={x0 + i * CM} y1={y} x2={x0 + i * CM} y2={y + (i % 5 === 0 ? 16 : 8)} stroke="#d9cf9f" strokeWidth={i % 5 === 0 ? 2 : 1.2} />
      ))}
      {[0, 10, 20].map((v) => (
        <Txt key={v} x={x0 + v * CM} y={y + 39} size={22}>
          {v}
        </Txt>
      ))}
      <Txt x={x0 + 15 * CM} y={y + 39} size={22} color={B.dim}>
        cm
      </Txt>
    </g>
  );
}

export default function ZmiennoscRoslin() {
  const n = clamp(Math.round(Number(useSceneValue<number>("zmierzone", 10))), 0, 10);
  const pokazSrednie = !!useSceneValue("srednie", true);
  useAutoplay("odtwarzaj", "zmierzone", n, { min: 0, max: 10, inc: 1, ms: 800 });

  // roślina wybrana kliknięciem w punkt – ważna tylko dla bieżącej liczby pomiarów
  const [sel, setSel] = useState<{ n: number; i: number } | null>(null);
  const i = n === 0 ? -1 : sel && sel.n === n && sel.i < n ? sel.i : n - 1;

  const mA: [number, number] | null = n ? [srednia(SLONCE, n, 0), srednia(SLONCE, n, 1)] : null;
  const mB: [number, number] | null = n ? [srednia(CIEN, n, 0), srednia(CIEN, n, 1)] : null;

  const opis =
    n === 0
      ? "Dwa stanowiska mniszka: słońce i cień. Nic jeszcze nie zmierzono."
      : `Zmierzono po ${n} roślin. Średnia w słońcu ${pl(mA![0])} na ${pl(mA![1])} cm, w cieniu ${pl(mB![0])} na ${pl(mB![1])} cm.`;

  const punkt = (d: [number, number][], k: number, kolor: string, romb: boolean) => {
    const [dl, sz] = d[k]!;
    const cx = X(dl);
    const cy = Y(sz);
    const wybrany = k === i;
    return (
      <g
        key={`${romb ? "b" : "a"}${k}`}
        role="button"
        tabIndex={0}
        aria-label={`Roślina ${k + 1}, ${romb ? "cień" : "słońce"}: ${pl(dl)} na ${pl(sz)} cm`}
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          setSel({ n, i: k });
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSel({ n, i: k });
          }
        }}
      >
        <circle cx={cx} cy={cy} r={18} fill="transparent" />
        {wybrany && <circle cx={cx} cy={cy} r={14} fill="none" stroke={B.accent} strokeWidth={2.5} />}
        {romb ? (
          <rect x={cx - 7} y={cy - 7} width={14} height={14} transform={`rotate(45 ${cx} ${cy})`} fill={kolor} stroke="#16151f" strokeWidth={1.5} />
        ) : (
          <circle cx={cx} cy={cy} r={8} fill={kolor} stroke="#16151f" strokeWidth={1.5} />
        )}
      </g>
    );
  };

  const krzyzyk = (m: [number, number], kolor: string) => {
    const cx = X(m[0]);
    const cy = Y(m[1]);
    return (
      <g pointerEvents="none">
        <line x1={cx} y1={cy} x2={cx} y2={PY0} stroke={kolor} strokeWidth={1.5} strokeDasharray="5 5" opacity={0.7} />
        <line x1={PX0} y1={cy} x2={cx} y2={cy} stroke={kolor} strokeWidth={1.5} strokeDasharray="5 5" opacity={0.7} />
        <path d={`M${cx - 13},${cy} H${cx + 13} M${cx},${cy - 13} V${cy + 13}`} stroke={B.text} strokeWidth={5} strokeLinecap="round" />
        <path d={`M${cx - 13},${cy} H${cx + 13} M${cx},${cy - 13} V${cy + 13}`} stroke={kolor} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    );
  };

  return (
    <SvgStage viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={opis}>
      <Stanowisko id="stanowisko-slonce" x={PAN_X[0]} tytul="A: słońce" kolor={C_A} zielen="#93bf5c" wciecia={0.5} pomiar={i >= 0 ? SLONCE[i]! : null} nr={i + 1} anchor={[PAN_X[0] + 28, PANEL.y + 26]} />
      <Stanowisko id="stanowisko-cien" x={PAN_X[1]} tytul="B: cień" kolor={C_B} zielen="#3f8f52" wciecia={0.3} pomiar={i >= 0 ? CIEN[i]! : null} nr={i + 1} anchor={[PAN_X[1] + 28, PANEL.y + 26]} />
      <SvgPart id="linijka" anchor={[PAN_X[0] + PANEL.w - 24, PANEL.y + 172]}>
        <Linijka x={PAN_X[0]} />
        <Linijka x={PAN_X[1]} />
      </SvgPart>

      {/* ───── wykres rozrzutu ───── */}
      <SvgPart id="wykres" anchor={[PX1 - 16, PY0 - 22]}>
        <rect x={PX0} y={PY1} width={PX1 - PX0} height={PY0 - PY1} fill={B.panel} />
        {[5, 10, 15, 20].map((v) => (
          <line key={`x${v}`} x1={X(v)} y1={PY1} x2={X(v)} y2={PY0} stroke={B.line} strokeWidth={1} />
        ))}
        {[2, 4, 6].map((v) => (
          <line key={`y${v}`} x1={PX0} y1={Y(v)} x2={PX1} y2={Y(v)} stroke={B.line} strokeWidth={1} />
        ))}
        <path d={`M${PX0},${PY1} V${PY0} H${PX1}`} fill="none" stroke={B.muted} strokeWidth={2} />
        {[0, 5, 10, 15, 20].map((v) => (
          <Txt key={`tx${v}`} x={X(v)} y={PY0 + 26}>
            {v}
          </Txt>
        ))}
        {[0, 2, 4, 6].map((v) => (
          <Txt key={`ty${v}`} x={PX0 - 10} y={Y(v) + 7} anchor="end">
            {v}
          </Txt>
        ))}
        <Txt x={(PX0 + PX1) / 2} y={VB_H - 14}>
          długość liścia [cm]
        </Txt>
        <Txt x={24} y={(PY0 + PY1) / 2} rotate={-90}>
          szerokość [cm]
        </Txt>
        {SLONCE.slice(0, n).map((_, k) => punkt(SLONCE, k, C_A, false))}
        {CIEN.slice(0, n).map((_, k) => punkt(CIEN, k, C_B, true))}
        {n === 0 && (
          <Txt x={(PX0 + PX1) / 2} y={(PY0 + PY1) / 2} color={B.dim}>
            każda zmierzona roślina = jeden punkt
          </Txt>
        )}
      </SvgPart>

      {/* ───── średnie ───── */}
      {n > 0 && (
        <SvgPart id="srednie" anchor={[PX0 + 22, PY1 + 22]}>
          {pokazSrednie && krzyzyk(mA!, C_A)}
          {pokazSrednie && krzyzyk(mB!, C_B)}
          <circle cx={PX0 + 58} cy={PY1 + 24} r={7} fill={C_A} />
          <Txt x={PX0 + 72} y={PY1 + 31} anchor="start" color={C_A}>
            {pokazSrednie ? `średnia A: ${pl(mA![0])} × ${pl(mA![1])} cm` : "A: słońce"}
          </Txt>
          <rect x={PX0 + 52} y={PY1 + 48} width={12} height={12} transform={`rotate(45 ${PX0 + 58} ${PY1 + 54})`} fill={C_B} />
          <Txt x={PX0 + 72} y={PY1 + 61} anchor="start" color={C_B}>
            {pokazSrednie ? `średnia B: ${pl(mB![0])} × ${pl(mB![1])} cm` : "B: cień"}
          </Txt>
        </SvgPart>
      )}
    </SvgStage>
  );
}
