/**
 * Rozszerzalność cieplna (SVG, bez three.js) – fizyka kl. I LO: rozszerzalność liniowa ciał stałych, objętościowa
 * cieczy i gazów oraz pokaz z kulką i pierścieniem. zespół: flo1
 *
 * Tryby (`tryb`):
 *   "pret" (domyślny) – pręt L₀ = 500 mm (w 20 °C) w uchwycie z lewej, wolny koniec dotyka trzpienia czujnika
 *     zegarowego (tarcza 100 działek po 0,01 mm, duża wskazówka – 1 obrót = 1 mm, mała – pełne milimetry), pod prętem
 *     palnik. ΔL = α · L₀ · (t − 20 °C); α: stal 12·10⁻⁶, aluminium 23·10⁻⁶, miedź 17·10⁻⁶, inwar 1,2·10⁻⁶ 1/K.
 *     Przy 320 °C: stal 1,80 mm, aluminium 3,45 mm, miedź 2,55 mm, inwar 0,18 mm. Pręt nagrzany równomiernie,
 *     barwa przechodzi lekko w stronę „ciepłej” (umownie – stal w 320 °C nie świeci, wygląda prawie jak zimna).
 *     Ruch końca pręta na rysunku powiększony (5 px na 1 mm). Okienko „od środka” (`atomy`): kratka atomów drga
 *     z amplitudą ∝ √T (T w kelwinach), a średni odstęp rośnie o α·Δt – na rysunku przesadzony 25 razy.
 *     Drgania trwają ok. 8 s po każdej zmianie, potem rysunek staje.
 *   "kulka" – pierścień Gravesande’a: stalowa kulka (w 20 °C średnica 25,00 mm) na pręciku z uchwytem nad stalowym
 *     pierścieniem (otwór 25,05 mm w 20 °C), α = 12·10⁻⁶ 1/K, d = d₀ · (1 + α · Δt). Kulka 420 °C → 25,12 mm,
 *     pierścień 420 °C → otwór 25,17 mm (otwór rośnie razem z materiałem wokół niego). Na rysunku różnice średnic
 *     względem 25 mm są powiększone 100 razy (1 mm = 100 px), więc widać, czy kulka się zmieści. Przyciski w scenie:
 *     podgrzej / ostudź kulkę, podgrzej / ostudź pierścień (każdy najpierw podnosi kulkę), opuść / podnieś kulkę.
 *     Wstawka-lupa: obie średnice i luz albo nadmiar w milimetrach.
 *   "bimetal" – pasek 100 mm z dwóch zespolonych blach po 0,5 mm (razem h = 1 mm): u góry mosiądz (19·10⁻⁶ 1/K),
 *     u dołu stal (12·10⁻⁶ 1/K), zamocowany z lewej. Krzywizna κ = 3(α_m − α_s)·Δt / (2h), kształt – łuk okręgu;
 *     ugięcie końca przy 220 °C ok. 10,5 mm, w stronę stali (mosiądz po zewnętrznej stronie łuku). Długość i ugięcie
 *     w jednej skali, grubość paska powiększona. `termostat`: koniec paska w 20 °C dotyka sprężystego styku obwodu
 *     lampki (bateria + lampka); styk nadąża za paskiem do 3 mm, potem się rozwiera – ok. 77 °C (liczone z modelu).
 *   "ciecz-gaz" – kąpiel wodna na podgrzewaczu, w niej trzy jednakowe kolby po 50 cm³ (w 20 °C) z rurkami
 *     o przekroju 0,2 cm²: woda (zabarwiona; objętość z prawdziwej gęstości wody 20–50 °C), alkohol (denaturat,
 *     β = 1,1·10⁻³ 1/K) i powietrze z kroplą-wskaźnikiem w rurce (stałe ciśnienie: ΔV = V₀ · Δt / 293,15 K).
 *     Przy 50 °C: woda 0,51 cm³ (słupek +2,6 cm), alkohol 1,65 cm³ (+8,25 cm), powietrze 5,12 cm³ (+25,6 cm).
 *     Rurki w skali 6 px na 1 cm. Rozszerzalność szkła kolb pomijamy.
 *
 * Elementy (id → YAML `parts`):
 *   pret:      "pret", "palnik", "czujnik", "atomy"
 *   kulka:     "kulka", "pierscien", "szczelina", "palnik"
 *   bimetal:   "bimetal" (uchwyt), "mosiadz", "stal", "styk" i "lampka" (gdy termostat)
 *   ciecz-gaz: "woda", "alkohol", "powietrze", "kapiel", "rurki"
 *
 * Stan (`params` / `controls` / `state`):
 *   tryb        "pret" | "kulka" | "bimetal" | "ciecz-gaz"                         ("pret")
 *   material    "stal" | "aluminium" | "miedz" | "inwar" (tryb pret)               ("stal")
 *   temperatura °C – pręt 20–320, bimetal 20–220, kąpiel 20–50                      (20)
 *   atomy       okienko „od środka” (tryb pret)                                     (true)
 *   kulka       temperatura kulki °C, 20–420                                        (20)
 *   pierscien   temperatura pierścienia °C, 20–420                                  (20)
 *   opusc       kulka opuszczona na pierścień                                       (false)
 *   termostat   styk i obwód lampki (tryb bimetal)                                  (false)
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, fmt, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import { Guzik, STYL_GUZIKA, useCzas, useOzywienie } from "./rozpad-jadra-wspolne";

const H = 440;
const T0 = 20; // °C – temperatura odniesienia
const EXAG_ATOMY = 25; // przesada odstępu atomów w okienku
const PX_MM_PRET = 5; // ruch końca pręta: px na 1 mm

type Material = "stal" | "aluminium" | "miedz" | "inwar";
const MAT: Record<Material, { nazwa: string; alfa: number; alfaTxt: string; kolor: string }> = {
  stal: { nazwa: "stal", alfa: 12e-6, alfaTxt: "12·10⁻⁶ 1/K", kolor: "#b9c0e6" },
  aluminium: { nazwa: "aluminium", alfa: 23e-6, alfaTxt: "23·10⁻⁶ 1/K", kolor: "#dfe2ee" },
  miedz: { nazwa: "miedź", alfa: 17e-6, alfaTxt: "17·10⁻⁶ 1/K", kolor: F.copper },
  inwar: { nazwa: "inwar", alfa: 1.2e-6, alfaTxt: "1,2·10⁻⁶ 1/K", kolor: "#9ea3bf" },
};

const tak = (v: unknown, d: boolean) => (v === undefined || v === null || v === "" ? d : v === true || v === "true" || v === 1);
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

/** Mieszanie dwóch kolorów #rrggbb. */
function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const k = clamp(t, 0, 1);
  const c = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * k);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

function Tx({ x, y, s = 14, c = F.text, w = 500, a = "start", children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: ReactNode }) {
  return (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

/** Płomień palnika; (x, y) – podstawa płomienia. */
function Plomien({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 9 * s},${y} C${x - 10 * s},${y - 14 * s} ${x - 3 * s},${y - 22 * s} ${x},${y - 34 * s} C${x + 3 * s},${y - 22 * s} ${x + 10 * s},${y - 14 * s} ${x + 9 * s},${y} Z`}
        fill={F.hot}
        fillOpacity={0.85}
      />
      <path d={`M${x - 4 * s},${y} C${x - 5 * s},${y - 8 * s} ${x - 1 * s},${y - 12 * s} ${x},${y - 19 * s} C${x + 1 * s},${y - 12 * s} ${x + 5 * s},${y - 8 * s} ${x + 4 * s},${y} Z`} fill={F.light} />
    </g>
  );
}

/** Palnik: podstawa na stole (yBase), wylot rury w yTop. */
function Palnik({ x, yBase, yTop, plomien, s = 1 }: { x: number; yBase: number; yTop: number; plomien: boolean; s?: number }) {
  return (
    <>
      <path d={`M${x - 24},${yBase} L${x + 24},${yBase} L${x + 15},${yBase - 11} L${x - 15},${yBase - 11} Z`} fill="#26253b" stroke={F.dim} strokeWidth={1.2} />
      <rect x={x - 6} y={yTop} width={12} height={Math.max(0, yBase - 11 - yTop)} fill="#33324c" stroke={F.dim} strokeWidth={1.2} />
      <rect x={x - 6} y={yTop + 10} width={12} height={22} fill="transparent" />
      {plomien && <Plomien x={x} y={yTop} s={s} />}
    </>
  );
}

/* ═══════════════════════════ tryb „pret” ═══════════════════════════ */

function Pret({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const mKey = String(useSceneValue("material", "stal"));
  const material: Material = (mKey in MAT ? mKey : "stal") as Material;
  const temp = clamp(num(useSceneValue("temperatura", T0), T0), 20, 320);
  const atomy = tak(useSceneValue("atomy", true), true);
  const tw = useTween([temp], 3.5, motion)[0] ?? temp;
  const ruch = useOzywienie(`${material}|${temp}|${atomy}|${scene.step}`, 8, motion);
  const czas = useCzas(ruch);

  const m = MAT[material];
  const dT = temp - T0;
  const dL = m.alfa * 500 * dT; // mm – dokładnie dla ustawionej temperatury
  const dLtw = m.alfa * 500 * (tw - T0); // mm – do rysunku (płynnie)
  const narrow = W < 560;

  // ── układ ──
  const R = narrow ? 46 : 60;
  const cy = narrow ? 150 : 160; // oś pręta i środek tarczy
  const cxD = W - 16 - R;
  const tableY = narrow ? 232 : 230;
  const rodX0 = 52;
  const rodEnd0 = cxD - R - (narrow ? 30 : 40);
  const rodEnd = rodEnd0 + dLtw * PX_MM_PRET;
  const goraco = (tw - T0) / 300;
  const kolorPreta = mix(m.kolor.startsWith("#") ? m.kolor : "#b9c0e6", F.hot, goraco * 0.55);
  const palnikX = (rodX0 + rodEnd0) / 2;

  // ── tarcza czujnika ──
  const ticks: ReactNode[] = [];
  for (let i = 0; i < 100; i++) {
    const a = (i / 100) * 2 * Math.PI;
    const dl = i % 10 === 0 ? (narrow ? 9 : 11) : i % 5 === 0 ? 7 : 4;
    const r1 = R - 4;
    const r2 = r1 - dl;
    ticks.push(
      <line
        key={i}
        x1={cxD + Math.sin(a) * r1}
        y1={cy - Math.cos(a) * r1}
        x2={cxD + Math.sin(a) * r2}
        y2={cy - Math.cos(a) * r2}
        stroke={i % 10 === 0 ? F.text : F.muted}
        strokeWidth={i % 10 === 0 ? 1.4 : 0.8}
      />,
    );
  }
  const krok = narrow ? 20 : 10;
  const rLab = R - (narrow ? 20 : 24);
  const etykiety: ReactNode[] = [];
  for (let v = 0; v < 100; v += krok) {
    const a = (v / 100) * 2 * Math.PI;
    etykiety.push(
      <text key={v} x={cxD + Math.sin(a) * rLab} y={cy - Math.cos(a) * rLab + 4.5} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
        {v}
      </text>,
    );
  }
  const aDuza = (((dLtw % 1) + 1) % 1) * 2 * Math.PI;
  const mcx = cxD;
  const mcy = cy - R * 0.3;
  const mr = R * 0.18;
  const aMala = (dLtw / 10) * 2 * Math.PI;

  // ── okienko z atomami ──
  const wy0 = narrow ? 274 : 256;
  const wx0 = 16;
  const wx1 = W - 16;
  const d0 = narrow ? 30 : 36;
  const relRys = m.alfa * (tw - T0) * EXAG_ATOMY;
  const d = d0 * (1 + relRys);
  const nPol = Math.max(2, Math.floor(((wx1 - wx0) / 2 - 26) / (d0 * 1.18)));
  const nKol = 2 * nPol + 1;
  const acx = W / 2;
  const acy = narrow ? 350 : 338;
  const rA = narrow ? 9 : 10;
  const amp = 3.4 * Math.sqrt((tw + 273.15) / 293.15);
  const rnd = seeded(77);
  const atomyRys: ReactNode[] = [];
  for (let j = -1; j <= 1; j++)
    for (let i = -nPol; i <= nPol; i++) {
      const f1 = rnd() * 6.28;
      const f2 = rnd() * 6.28;
      const w1 = 7 + rnd() * 4;
      const w2 = 7 + rnd() * 4;
      const x = acx + i * d + amp * Math.sin(w1 * czas + f1);
      const y = acy + j * d + amp * Math.cos(w2 * czas + f2);
      atomyRys.push(<circle key={`${i},${j}`} cx={x} cy={y} r={rA} fill={kolorPreta} stroke={F.ink} strokeWidth={1} />);
    }
  const by = acy + d + rA + 14;
  const proc = m.alfa * dT * 100;

  const linieY = narrow ? [24, 50, 72, 92] : [28, 56, 80, 100];
  return (
    <>
      {/* odczyty */}
      <Tx x={16} y={linieY[0]!} s={narrow ? 15 : 16} w={700}>{`${m.nazwa} · t = ${Math.round(temp)} °C`}</Tx>
      <Tx x={16} y={linieY[1]!} s={narrow ? 19 : 21} w={700} c={F.accent}>{`ΔL = ${fmt(dL, 2)} mm`}</Tx>
      <Tx x={16} y={linieY[2]!} s={13} c={F.muted}>ΔL = α · L₀ · Δt</Tx>
      <Tx x={16} y={linieY[3]!} s={13} c={F.muted}>{`${m.alfaTxt} · 500 mm · ${Math.round(dT)} K`}</Tx>

      {/* stół */}
      <line x1={8} y1={tableY} x2={W - 8} y2={tableY} stroke={F.line} strokeWidth={2} />

      {/* uchwyt (statyw) */}
      <g pointerEvents="none">
        <rect x={24} y={cy - 26} width={28} height={52} rx={4} fill="#2b2a42" stroke={F.dim} strokeWidth={1.2} />
        <rect x={34} y={cy + 26} width={8} height={tableY - cy - 26} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
        <circle cx={38} cy={cy - 15} r={3.5} fill={F.dim} />
      </g>

      {/* palnik */}
      <SvgPart id="palnik" anchor={[palnikX + 34, tableY - 26]}>
        <Palnik x={palnikX} yBase={tableY} yTop={cy + 40} plomien={temp > T0 + 0.5} s={narrow ? 0.9 : 1} />
      </SvgPart>

      {/* pręt */}
      <SvgPart id="pret" anchor={[rodX0 + (rodEnd0 - rodX0) * 0.25, cy - 24]}>
        <rect x={rodX0} y={cy - 7} width={rodEnd - rodX0} height={14} rx={3} fill={kolorPreta} stroke={F.ink} strokeWidth={1} />
        <rect x={rodX0} y={cy - 7} width={rodEnd - rodX0} height={4} rx={2} fill="#ffffff" fillOpacity={0.12} />
        <rect x={rodX0} y={cy - 14} width={rodEnd - rodX0} height={28} fill="transparent" />
      </SvgPart>

      {/* czujnik zegarowy */}
      <SvgPart id="czujnik" anchor={[cxD + R * 0.72, cy - R * 0.72]}>
        <rect x={rodEnd} y={cy - 3} width={Math.max(0, cxD - R - 8 - rodEnd)} height={6} fill={F.metal} />
        <circle cx={rodEnd + 2} cy={cy} r={4} fill={F.metal} />
        <rect x={cxD - R - 10} y={cy - 8} width={12} height={16} rx={2} fill="#3a3955" stroke={F.dim} />
        <rect x={cxD - 5} y={cy + R} width={10} height={tableY - cy - R} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
        <circle cx={cxD} cy={cy} r={R} fill="#14132a" stroke={F.metal} strokeWidth={3} />
        {ticks}
        {etykiety}
        <circle cx={mcx} cy={mcy} r={mr} fill="none" stroke={F.dim} strokeWidth={1} />
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * 2 * Math.PI;
          return <line key={i} x1={mcx + Math.sin(a) * mr} y1={mcy - Math.cos(a) * mr} x2={mcx + Math.sin(a) * (mr - 3)} y2={mcy - Math.cos(a) * (mr - 3)} stroke={F.muted} strokeWidth={0.8} />;
        })}
        <line x1={mcx} y1={mcy} x2={mcx + Math.sin(aMala) * (mr - 2)} y2={mcy - Math.cos(aMala) * (mr - 2)} stroke={F.text} strokeWidth={1.6} strokeLinecap="round" />
        {!narrow && (
          <text x={cxD} y={cy + R * 0.42} textAnchor="middle" fontSize={13} fill={F.dim} fontFamily={FONT}>
            0,01 mm
          </text>
        )}
        <line
          x1={cxD - Math.sin(aDuza) * 10}
          y1={cy + Math.cos(aDuza) * 10}
          x2={cxD + Math.sin(aDuza) * (R - 10)}
          y2={cy - Math.cos(aDuza) * (R - 10)}
          stroke={F.accent}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <circle cx={cxD} cy={cy} r={4} fill={F.accent} />
      </SvgPart>

      {/* uwagi pod stołem */}
      <Tx x={16} y={tableY + 17} s={13} c={F.dim}>
        {narrow ? "ruch końca pręta na rysunku powiększony" : "ruch końca pręta na rysunku powiększony · gorący pręt wygląda prawie jak zimny"}
      </Tx>
      {narrow && temp > T0 + 0.5 && (
        <Tx x={16} y={tableY + 33} s={13} c={F.dim}>
          gorący pręt wygląda prawie jak zimny
        </Tx>
      )}

      {/* okienko „od środka” */}
      {atomy && (
        <SvgPart id="atomy" anchor={[wx1 - 26, wy0 + 22]}>
          <rect x={wx0} y={wy0} width={wx1 - wx0} height={H - 8 - wy0} rx={12} fill={F.panel} stroke={F.line} strokeWidth={1.2} />
          <Tx x={wx0 + 12} y={wy0 + 20} s={13} c={F.muted} w={600}>
            {narrow ? "od środka (powiększenie umowne)" : "od środka: atomy drgają i średnio odsuwają się od siebie (powiększenie umowne)"}
          </Tx>
          {atomyRys}
          {/* klamra: średni odstęp */}
          <line x1={acx} y1={by} x2={acx + d} y2={by} stroke={F.accent} strokeWidth={1.8} />
          <line x1={acx} y1={by - 6} x2={acx} y2={by + 6} stroke={F.accent} strokeWidth={1.8} />
          <line x1={acx + d} y1={by - 6} x2={acx + d} y2={by + 6} stroke={F.accent} strokeWidth={1.8} />
          <line x1={acx} y1={acy + d + rA + 2} x2={acx} y2={by} stroke={F.accent} strokeOpacity={0.4} strokeDasharray="3 3" />
          <line x1={acx + d} y1={acy + d + rA + 2} x2={acx + d} y2={by} stroke={F.accent} strokeOpacity={0.4} strokeDasharray="3 3" />
          <Tx x={acx + d / 2} y={by + 18} s={13} c={F.accent} w={600} a="middle">
            {`średni odstęp +${fmt(proc, 2)}% (na rysunku ×${EXAG_ATOMY})`}
          </Tx>
        </SvgPart>
      )}
    </>
  );
}

/* ═══════════════════════════ tryb „kulka” ═══════════════════════════ */

const ALFA_STAL = 12e-6;
const PX_MM_ROZNICA = 100; // różnice średnic: 1 mm = 100 px

function Kulka({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const kT = clamp(num(useSceneValue("kulka", T0), T0), 20, 420);
  const pT = clamp(num(useSceneValue("pierscien", T0), T0), 20, 420);
  const opusc = tak(useSceneValue("opusc", false), false);
  const [tk, tp] = useTween([kT, pT], 2.4, motion);
  const tkw = tk ?? kT;
  const tpw = tp ?? pT;

  const narrow = W < 560;
  const dK = 25 * (1 + ALFA_STAL * (kT - T0));
  const dO = 25.05 * (1 + ALFA_STAL * (pT - T0));
  const miesci = dK < dO;
  // do rysunku (płynnie)
  const dKr = 25 * (1 + ALFA_STAL * (tkw - T0));
  const dOr = 25.05 * (1 + ALFA_STAL * (tpw - T0));
  const BASE = narrow ? 72 : 84;
  const rb = (BASE + (dKr - 25) * PX_MM_ROZNICA) / 2;
  const rh = (BASE + (dOr - 25) * PX_MM_ROZNICA) / 2;

  const cx = narrow ? Math.round(W * 0.36) : Math.round(W * 0.34);
  const yr = narrow ? 206 : 214; // górna powierzchnia pierścienia
  const grub = 14; // grubość pierścienia
  const ringW = narrow ? 22 : 26;
  const tableY = narrow ? 334 : 378;
  const rbMax = (BASE + 0.12 * PX_MM_ROZNICA) / 2;
  const yUp = yr - rbMax - 44;
  const yDol = yr + grub + rbMax + 10;
  // spoczynek na pierścieniu (dokładnie dla ustawionych średnic)
  const rbT = (BASE + (dK - 25) * PX_MM_ROZNICA) / 2;
  const rhT = (BASE + (dO - 25) * PX_MM_ROZNICA) / 2;
  const ySpocz = yr - Math.sqrt(Math.max(0, rbT * rbT - rhT * rhT));
  const yCel = !opusc ? yUp : miesci ? yDol : ySpocz;
  const yK = useTween([yCel], 3, motion)[0] ?? yCel;
  const LROD = 52;
  const yRaczki = yK - rb - LROD;

  const kolorK = mix("#b9c0e6", F.hot, ((tkw - T0) / 400) * 0.6);
  const kolorP = mix("#a9afd3", F.hot, ((tpw - T0) / 400) * 0.6);

  // lupa
  const bw = narrow ? 176 : 212;
  const bx = W - 16 - bw;
  const bY = 10;
  const luz = dO - dK;

  const set = (k: string, v: unknown) => scene.setValue(k, v);
  const bh = 42;
  const fsB = 15;
  const wiersz1 = narrow ? H - 98 : H - 54;
  const wiersz2 = H - 50;
  const gw = narrow ? (W - 40) / 2 : (W - 48) / 3;
  const b1 = { x: 16, y: wiersz1 };
  const b2 = { x: 16 + gw + 8, y: wiersz1 };
  const b3 = narrow ? { x: 16, y: wiersz2, w: W - 32 } : { x: 16 + 2 * (gw + 8), y: wiersz1, w: gw };
  const palX = narrow ? W - 54 : Math.min(W - 70, cx + 230);

  return (
    <>
      <style>{STYL_GUZIKA}</style>
      {/* stół */}
      <line x1={8} y1={tableY} x2={W - 8} y2={tableY} stroke={F.line} strokeWidth={2} />

      {/* statyw z ramieniem */}
      <g pointerEvents="none">
        <rect x={20} y={yr - 40} width={8} height={tableY - yr + 40} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
        <rect x={24} y={yr + 3} width={cx - rh - ringW - 24 + 2} height={8} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
        <rect x={12} y={tableY - 8} width={40} height={8} rx={2} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
      </g>

      {/* palnik */}
      <SvgPart id="palnik" anchor={[palX + 30, tableY - 30]}>
        <Palnik x={palX} yBase={tableY} yTop={tableY - 48} plomien s={0.85} />
      </SvgPart>

      {/* kulka na pręciku z rączką */}
      <SvgPart id="kulka" anchor={[cx + rb * 0.75 + 4, yK - rb * 0.75 - 4]}>
        <rect x={cx - 30} y={yRaczki - 12} width={60} height={14} rx={7} fill="#5a4636" stroke={F.dim} strokeWidth={1} />
        <line x1={cx} y1={yRaczki} x2={cx} y2={yK - rb + 2} stroke={F.metal} strokeWidth={3} />
        <circle cx={cx} cy={yK} r={rb} fill={kolorK} stroke={F.ink} strokeWidth={1.2} />
        <circle cx={cx - rb * 0.35} cy={yK - rb * 0.35} r={rb * 0.22} fill="#ffffff" fillOpacity={0.16} />
        <Tx x={cx + rb + 10} y={yK + 5} s={14} w={600} c={tkw > T0 + 2 ? F.hot : F.muted}>{`${Math.round(tkw)} °C`}</Tx>
      </SvgPart>

      {/* pierścień (widok z boku) */}
      <SvgPart id="pierscien" anchor={[cx + rh + ringW + 16, yr - 16]}>
        <rect x={cx - rh - ringW} y={yr} width={ringW} height={grub} rx={3} fill={kolorP} stroke={F.ink} strokeWidth={1} />
        <rect x={cx + rh} y={yr} width={ringW} height={grub} rx={3} fill={kolorP} stroke={F.ink} strokeWidth={1} />
        <line x1={cx - rh} y1={yr + grub / 2} x2={cx + rh} y2={yr + grub / 2} stroke={kolorP} strokeOpacity={0.25} strokeWidth={grub} />
        <Tx x={cx + rh + ringW + 8} y={yr + grub + 18} s={13} c={tpw > T0 + 2 ? F.hot : F.muted} w={600}>{`pierścień ${Math.round(tpw)} °C`}</Tx>
      </SvgPart>

      {/* lupa: luz albo nadmiar */}
      <SvgPart id="szczelina" anchor={[bx + 4, bY + 4]}>
        <rect x={bx} y={bY} width={bw} height={narrow ? 100 : 108} rx={10} fill={F.panel} stroke={F.line} strokeWidth={1.2} />
        <Tx x={bx + 12} y={bY + 22} s={13} c={F.muted}>{`kulka: ${fmt(dK, 2)} mm`}</Tx>
        <Tx x={bx + 12} y={bY + 42} s={13} c={F.muted}>{`otwór: ${fmt(dO, 2)} mm`}</Tx>
        <Tx x={bx + 12} y={bY + (narrow ? 66 : 70)} s={narrow ? 14 : 15} w={700} c={miesci ? F.accent : F.plus}>
          {miesci ? `luz ${fmt(luz, 2)} mm` : `kulka za duża o ${fmt(-luz, 2)} mm`}
        </Tx>
        <Tx x={bx + 12} y={bY + (narrow ? 90 : 96)} s={13} c={F.dim}>
          {narrow ? "rysunek: różnice ×100" : "na rysunku różnice ×100"}
        </Tx>
      </SvgPart>

      {/* przyciski */}
      <Guzik
        x={b1.x}
        y={b1.y}
        w={gw}
        h={bh}
        fs={fsB}
        kolor={kT > T0 ? F.cold : F.hot}
        label={kT > T0 ? "ostudź kulkę" : "podgrzej kulkę"}
        onClick={() => {
          set("opusc", false);
          set("kulka", kT > T0 ? T0 : 420);
        }}
      />
      <Guzik
        x={b2.x}
        y={b2.y}
        w={gw}
        h={bh}
        fs={fsB}
        kolor={pT > T0 ? F.cold : F.hot}
        label={pT > T0 ? "ostudź pierścień" : "podgrzej pierścień"}
        onClick={() => {
          set("opusc", false);
          set("pierscien", pT > T0 ? T0 : 420);
        }}
      />
      <Guzik x={b3.x} y={b3.y} w={b3.w} h={bh} fs={fsB} label={opusc ? "podnieś kulkę" : "opuść kulkę"} onClick={() => set("opusc", !opusc)} />
    </>
  );
}

/* ═══════════════════════════ tryb „bimetal” ═══════════════════════════ */

const A_MOS = 19e-6;
const A_STAL = 12e-6;
const L_BI = 100; // mm
const H_BI = 1; // mm
const LUZ_STYKU = 3; // mm – tyle styk nadąża za paskiem

const krzywizna = (dt: number) => (3 * (A_MOS - A_STAL) * dt) / (2 * H_BI); // 1/mm
function koniec(dt: number) {
  const k = krzywizna(dt);
  if (Math.abs(k) < 1e-12) return { x: L_BI, y: 0 };
  return { x: Math.sin(k * L_BI) / k, y: (1 - Math.cos(k * L_BI)) / k };
}
/** temperatura, przy której ugięcie końca osiąga luz styku (bisekcja) */
const T_ROZWARCIA = (() => {
  let a = 0;
  let b = 400;
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if (koniec(m).y < LUZ_STYKU) a = m;
    else b = m;
  }
  return T0 + (a + b) / 2;
})();

function Bimetal({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const temp = clamp(num(useSceneValue("temperatura", T0), T0), 20, 220);
  const termostat = tak(useSceneValue("termostat", false), false);
  const tw = useTween([temp], 3, motion)[0] ?? temp;
  const narrow = W < 560;

  const x0 = 56;
  const y0 = narrow ? 158 : 150;
  const Lpx = narrow ? W - 128 : Math.min(560, W - 300);
  const s = Lpx / L_BI; // px na mm
  const th = narrow ? 6 : 8; // grubość warstwy na rysunku (powiększona)
  const kRys = krzywizna(tw - T0);
  const N = 48;
  const pkt = (u: number, off: number) => {
    // u – długość łuku w mm, off – przesunięcie wzdłuż normalnej „w górę” w px
    const th0 = kRys * u;
    const xm = Math.abs(kRys) < 1e-12 ? u : Math.sin(th0) / kRys;
    const ym = Math.abs(kRys) < 1e-12 ? 0 : (1 - Math.cos(th0)) / kRys;
    const nx = Math.sin(th0);
    const ny = -Math.cos(th0);
    return [x0 + xm * s + nx * off, y0 + ym * s + ny * off] as const;
  };
  const warstwa = (o1: number, o2: number) => {
    const a: string[] = [];
    for (let i = 0; i <= N; i++) {
      const [x, y] = pkt((i / N) * L_BI, o1);
      a.push(`${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    for (let i = N; i >= 0; i--) {
      const [x, y] = pkt((i / N) * L_BI, o2);
      a.push(`L${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return a.join(" ") + " Z";
  };
  const kon = koniec(temp - T0); // dokładnie dla ustawionej temperatury
  const ugiecie = kon.y;
  const [, eyK] = pkt(L_BI, 0); // środek końca paska (rysunek)
  const ugRys = koniec(tw - T0).y;
  const zwarty = ugiecie <= LUZ_STYKU + 1e-9;
  const swieci = termostat && zwarty;

  const kolMos = mix("#e0b85a", F.hot, ((tw - T0) / 200) * 0.35);
  const kolStal = mix("#b9c0e6", F.hot, ((tw - T0) / 200) * 0.35);

  // styk: sprężysty, nadąża za paskiem do LUZ_STYKU
  const xEnd0 = x0 + L_BI * s;
  const yStyk = y0 - th + Math.min(ugRys, LUZ_STYKU) * s;
  const yBelka = y0 - 62;
  const xPion = xEnd0 + 34;
  const yDol = narrow ? 322 : 330;
  const lampX = x0 + (xPion - x0) * 0.68;
  const batX = x0 + (xPion - x0) * 0.3;

  const linie = narrow ? [24, 48, 68] : [28, 54, 76];
  return (
    <>
      <Tx x={16} y={linie[0]!} s={narrow ? 15 : 16} w={700}>{`t = ${Math.round(temp)} °C`}</Tx>
      <Tx x={16} y={linie[1]!} s={narrow ? 16 : 18} w={700} c={F.accent}>{`ugięcie końca: ${fmt(ugiecie, 1)} mm`}</Tx>
      <Tx x={16} y={linie[2]!} s={13} c={F.dim}>
        {narrow ? "grubość paska powiększona" : "długość i ugięcie w jednej skali, grubość paska powiększona"}
      </Tx>

      {/* palnik pod paskiem (dekoracja) */}
      <g pointerEvents="none" opacity={0.9}>
        <Palnik x={x0 + Lpx * (narrow ? 0.66 : 0.5)} yBase={termostat ? yDol - 36 : y0 + 150} yTop={y0 + 58} plomien={temp > T0 + 0.5} s={0.85} />
      </g>

      {/* obwód termostatu */}
      {termostat && (
        <>
          <g pointerEvents="none" stroke={F.dim} strokeWidth={2} fill="none">
            <polyline points={`40,${y0 + 26} 40,${yDol} ${batX - 14},${yDol}`} />
            <polyline points={`${batX + 14},${yDol} ${lampX - 16},${yDol}`} />
            <polyline points={`${lampX + 16},${yDol} ${xPion},${yDol} ${xPion},${yBelka} ${xEnd0 - 6},${yBelka}`} />
          </g>
          {/* bateria */}
          <g pointerEvents="none">
            <line x1={batX - 6} y1={yDol - 16} x2={batX - 6} y2={yDol + 16} stroke={F.text} strokeWidth={2.4} />
            <line x1={batX + 6} y1={yDol - 9} x2={batX + 6} y2={yDol + 9} stroke={F.text} strokeWidth={4} />
            <line x1={batX - 14} y1={yDol} x2={batX - 6} y2={yDol} stroke={F.dim} strokeWidth={2} />
            <line x1={batX + 6} y1={yDol} x2={batX + 14} y2={yDol} stroke={F.dim} strokeWidth={2} />
          </g>
          <SvgPart id="lampka" anchor={[lampX + 26, yDol - 26]}>
            <circle cx={lampX} cy={yDol} r={16} fill={swieci ? "#ffe2a6" : "#1a1930"} stroke={swieci ? F.light : F.dim} strokeWidth={2} />
            <path d={`M${lampX - 11},${yDol + 11} L${lampX + 11},${yDol - 11} M${lampX - 11},${yDol - 11} L${lampX + 11},${yDol + 11}`} stroke={swieci ? "#a8741e" : F.dim} strokeWidth={1.6} />
            <Tx x={lampX} y={yDol + 38} s={13} a="middle" w={600} c={swieci ? F.light : F.muted}>
              {swieci ? "styk zwarty – lampka świeci" : "styk rozwarty – lampka zgasła"}
            </Tx>
            <Tx x={lampX} y={yDol + 56} s={13} a="middle" c={F.dim}>
              {`styk rozwiera się przy ok. ${Math.round(T_ROZWARCIA)} °C`}
            </Tx>
          </SvgPart>
          <SvgPart id="styk" anchor={[xEnd0 + 22, yBelka - 18]}>
            <rect x={xEnd0 - 16} y={yBelka - 5} width={52} height={10} rx={3} fill="#2b2a42" stroke={F.dim} strokeWidth={1} />
            {/* sprężynka */}
            <path
              d={(() => {
                const top = yBelka + 5;
                const bot = yStyk - 8;
                const n = 6;
                let p = `M${xEnd0 - 4},${top}`;
                for (let i = 1; i <= n; i++) p += ` L${xEnd0 - 4 + (i % 2 ? -6 : 6)},${top + ((bot - top) * i) / (n + 1)}`;
                return p + ` L${xEnd0 - 4},${bot}`;
              })()}
              fill="none"
              stroke={F.metal}
              strokeWidth={1.6}
            />
            <rect x={xEnd0 - 10} y={yStyk - 8} width={12} height={8} rx={2} fill={F.light} stroke={F.ink} strokeWidth={0.8} />
            <rect x={xEnd0 - 24} y={yBelka} width={44} height={yStyk - yBelka + 4} fill="transparent" />
          </SvgPart>
        </>
      )}

      {/* uchwyt */}
      <SvgPart id="bimetal" anchor={[30, y0 - 46]}>
        <rect x={22} y={y0 - 30} width={36} height={60} rx={4} fill="#2b2a42" stroke={F.dim} strokeWidth={1.2} />
        <circle cx={40} cy={y0 - 17} r={3.5} fill={F.dim} />
        <circle cx={40} cy={y0 + 17} r={3.5} fill={F.dim} />
      </SvgPart>

      {/* warstwy paska */}
      <SvgPart id="mosiadz" anchor={[x0 + Lpx * 0.3, y0 - th - 26]}>
        <path d={warstwa(th, 0)} fill={kolMos} stroke={F.ink} strokeWidth={0.8} />
        <Tx x={x0 + 8} y={y0 - th - 10} s={13} c="#e0b85a" w={600}>
          {narrow ? "mosiądz · 19·10⁻⁶ 1/K" : "mosiądz · α = 19·10⁻⁶ 1/K"}
        </Tx>
      </SvgPart>
      <SvgPart id="stal" anchor={[x0 + Lpx * 0.3, y0 + th + 36]}>
        <path d={warstwa(0, -th)} fill={kolStal} stroke={F.ink} strokeWidth={0.8} />
        <Tx x={x0 + 8} y={y0 + th + 22} s={13} c={F.metal} w={600}>
          {narrow ? "stal · 12·10⁻⁶ 1/K" : "stal · α = 12·10⁻⁶ 1/K"}
        </Tx>
      </SvgPart>

      {/* położenie końca w 20 °C */}
      <line x1={xEnd0 - 4} y1={y0} x2={xEnd0 + 18} y2={y0} stroke={F.muted} strokeDasharray="3 3" strokeWidth={1} pointerEvents="none" />
      {ugRys * s > 6 && (
        <g pointerEvents="none">
          <line x1={xEnd0 + 14} y1={y0} x2={xEnd0 + 14} y2={eyK} stroke={F.accent} strokeWidth={1.6} />
          <line x1={xEnd0 + 9} y1={eyK} x2={xEnd0 + 19} y2={eyK} stroke={F.accent} strokeWidth={1.6} />
        </g>
      )}
    </>
  );
}

/* ═══════════════════════════ tryb „ciecz-gaz” ═══════════════════════════ */

const V0 = 50; // cm³
const PRZEKROJ = 0.2; // cm²
const BETA_ALK = 1.1e-3;
const RHO_WODY: [number, number][] = [
  [20, 998.21],
  [25, 997.05],
  [30, 995.65],
  [35, 994.03],
  [40, 992.22],
  [45, 990.21],
  [50, 988.04],
];
function rhoWody(t: number) {
  const tt = clamp(t, 20, 50);
  for (let i = 0; i < RHO_WODY.length - 1; i++) {
    const [ta, ra] = RHO_WODY[i]!;
    const [tb, rb] = RHO_WODY[i + 1]!;
    if (tt <= tb) return lerp(ra, rb, (tt - ta) / (tb - ta));
  }
  return RHO_WODY[RHO_WODY.length - 1]![1];
}
const dVWoda = (t: number) => V0 * (RHO_WODY[0]![1] / rhoWody(t) - 1);
const dVAlk = (t: number) => V0 * BETA_ALK * (t - T0);
const dVPow = (t: number) => (V0 * (t - T0)) / 293.15;
const PX_CM = 6;

function CieczGaz({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const temp = clamp(num(useSceneValue("temperatura", T0), T0), 20, 50);
  const tw = useTween([temp], 2, motion)[0] ?? temp;
  const narrow = W < 560;

  const bx0 = 16;
  const bx1 = W - 16;
  const termW = 28;
  const yWoda = 262; // powierzchnia kąpieli
  const yKap0 = 254;
  const yKap1 = 370;
  const yGrz = 384;
  const yL0 = 236; // poziom w rurkach w 20 °C
  const yTop = 64; // wylot rurek
  const rB = narrow ? 27 : 34;
  const yBanki = 322;
  const yRurka = 284; // początek rurki (koniec szyjki)

  const kolumny = [
    { id: "woda", nazwa: "woda", dV: dVWoda(temp), dVr: dVWoda(tw), kolor: F.minus, ciecz: true },
    { id: "alkohol", nazwa: "alkohol", dV: dVAlk(temp), dVr: dVAlk(tw), kolor: F.violet, ciecz: true },
    { id: "powietrze", nazwa: "powietrze", dV: dVPow(temp), dVr: dVPow(tw), kolor: F.mint, ciecz: false },
  ];
  const szer = (bx1 - bx0 - termW) / 3;
  const cxs = kolumny.map((_, i) => bx0 + szer * (i + 0.5));
  const ciepl = (tw - T0) / 30;
  const kolKap = mix("#4aa8ff", F.hot, ciepl * 0.45);
  const xT = bx1 - 14;

  return (
    <>
      <Tx x={16} y={narrow ? 24 : 28} s={narrow ? 15 : 16} w={700}>{`kąpiel wodna: ${Math.round(temp)} °C`}</Tx>
      <Tx x={16} y={narrow ? 46 : 50} s={13} c={F.muted}>
        każda kolba: 50 cm³ w 20 °C, rurka 0,2 cm²
      </Tx>

      {/* kąpiel – tył */}
      <SvgPart id="kapiel" anchor={[bx0 + 22, yKap1 - 18]}>
        <rect x={bx0} y={yKap0} width={bx1 - bx0} height={yKap1 - yKap0} rx={6} fill="#16152b" stroke={F.dim} strokeWidth={1.5} />
        <rect x={bx0 + 2} y={yWoda} width={bx1 - bx0 - 4} height={yKap1 - yWoda - 2} fill={kolKap} fillOpacity={0.12} />
        <rect x={bx0 - 4} y={yKap1} width={bx1 - bx0 + 8} height={yGrz - yKap1} rx={3} fill={mix("#33324c", F.hot, ciepl * 0.8)} stroke={F.dim} strokeWidth={1} />
        {/* termometr */}
        <rect x={xT - 4} y={150} width={8} height={208} rx={4} fill="#1f1e36" stroke={F.muted} strokeWidth={1} />
        <circle cx={xT} cy={360} r={7} fill={F.plus} />
        <rect x={xT - 2} y={358 - ((tw - 0) / 60) * 200} width={4} height={((tw - 0) / 60) * 200} fill={F.plus} />
        {[20, 30, 40, 50].map((v) => (
          <line key={v} x1={xT - 9} y1={358 - (v / 60) * 200} x2={xT - 4} y2={358 - (v / 60) * 200} stroke={F.muted} strokeWidth={1} />
        ))}
        <Tx x={xT + 2} y={142} s={13} a="end" c={F.muted}>{`${Math.round(tw)} °C`}</Tx>
      </SvgPart>

      {/* kolby */}
      {kolumny.map((k, i) => {
        const cx = cxs[i]!;
        const yL = yL0 - (k.dVr / PRZEKROJ) * PX_CM;
        return (
          <SvgPart key={k.id} id={k.id} anchor={[cx + rB + 4, yBanki - rB - 4]}>
            {/* bańka i szyjka */}
            <circle cx={cx} cy={yBanki} r={rB} fill={k.ciecz ? k.kolor : "#ffffff"} fillOpacity={k.ciecz ? 0.55 : 0.05} stroke={F.muted} strokeWidth={1.4} />
            <rect x={cx - 6} y={yRurka} width={12} height={yBanki - rB - yRurka + 4} fill={k.ciecz ? k.kolor : "#ffffff"} fillOpacity={k.ciecz ? 0.55 : 0.05} />
            {/* zawartość rurki */}
            {k.ciecz ? (
              <rect x={cx - 2.5} y={yL} width={5} height={yRurka - yL} fill={k.kolor} />
            ) : (
              <>
                <rect x={cx - 2.5} y={yL} width={5} height={yRurka - yL} fill="#ffffff" fillOpacity={0.06} />
                <rect x={cx - 2.5} y={yL - 9} width={5} height={9} rx={1.5} fill={k.kolor} />
              </>
            )}
            <rect x={cx - 14} y={yTop} width={28} height={yBanki + rB - yTop} fill="transparent" />
            <Tx x={cx} y={404} s={13} a="middle" w={600} c={k.ciecz ? k.kolor : F.text}>
              {k.nazwa}
            </Tx>
            <Tx x={cx} y={424} s={13} a="middle" c={k.dV > 0.0049 ? F.accent : F.muted} w={600}>{`ΔV = ${fmt(k.dV, 2)} cm³`}</Tx>
          </SvgPart>
        );
      })}

      {/* kąpiel – przód (woda przed kolbami) */}
      <rect x={bx0 + 2} y={yWoda} width={bx1 - bx0 - 4 - termW} height={yKap1 - yWoda - 2} fill={kolKap} fillOpacity={0.1} pointerEvents="none" />
      <line x1={bx0 + 2} y1={yWoda} x2={bx1 - 2} y2={yWoda} stroke={kolKap} strokeOpacity={0.6} strokeWidth={1.4} pointerEvents="none" />

      {/* rurki: szkło, poziom startowy, podziałka */}
      <SvgPart id="rurki" anchor={[cxs[2]! + 26, yTop + 24]}>
        {cxs.map((cx, i) => (
          <g key={i}>
            <rect x={cx - 4} y={yTop} width={8} height={yRurka - yTop} rx={2} fill="none" stroke={F.muted} strokeWidth={1.2} />
            <line x1={cx - 11} y1={yL0} x2={cx + 11} y2={yL0} stroke={F.muted} strokeWidth={1.2} strokeDasharray="3 2" />
          </g>
        ))}
        {Array.from({ length: 27 }, (_, j) => {
          const y = yL0 - j * PX_CM;
          if (y < yTop + 2) return null;
          const dl = j % 5 === 0 ? 8 : 4;
          const x = cxs[2]! - 9;
          return <line key={j} x1={x - dl} y1={y} x2={x} y2={y} stroke={F.dim} strokeWidth={1} />;
        })}
        {[5, 10, 15, 20, 25].map((j) => (
          <Tx key={j} x={cxs[2]! - 21} y={yL0 - j * PX_CM + 4.5} s={13} c={F.dim} a="end">
            {j === 25 ? "25 cm" : String(j)}
          </Tx>
        ))}
      </SvgPart>
    </>
  );
}

/* ═══════════════════════════ scena ═══════════════════════════ */

export default function RozszerzalnoscCieplna() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const tryb = String(useSceneValue("tryb", "pret"));
  const opis: Record<string, string> = {
    pret: "Pręt ogrzewany palnikiem wydłuża się i wciska trzpień czujnika zegarowego",
    kulka: "Kulka i pierścień: ogrzana kulka nie przechodzi przez pierścień, ogrzany pierścień przepuszcza kulkę",
    bimetal: "Pasek bimetaliczny wygina się przy ogrzewaniu w stronę metalu, który rozszerza się mniej",
    "ciecz-gaz": "Trzy kolby w ciepłej kąpieli: woda, alkohol i powietrze zwiększają objętość",
  };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[tryb] ?? opis.pret!}>
      {tryb === "kulka" ? <Kulka W={W} /> : tryb === "bimetal" ? <Bimetal W={W} /> : tryb === "ciecz-gaz" ? <CieczGaz W={W} /> : <Pret W={W} />}
    </SvgStage>
  );
}
