/**
 * Prawo Archimedesa (SVG, bez three.js) – fizyka kl. VIII, lekcja t-3-p1-1.
 *
 * Tryby (`tryb`):
 *   "lab"      – doświadczenie z naczyniem przelewowym. Kamień wisi na siłomierzu zawieszonym na statywie; suwak
 *                `zanurzenie` opuszcza ramię statywu (0 – kamień nad naczyniem, 100 – cały pod wodą, nie dotyka dna).
 *                Naczynie jest pełne po dzióbek: każda objętość wody wyparta przez kamień przelewa się do zlewki
 *                na wadze (waga wyzerowana z pustą zlewką). Liczone, nie wpisane:
 *                  F_w = ρ_cieczy · g · V_zanurzone, wskazanie siłomierza = F_g − F_w,
 *                  masa wody w zlewce = ρ · V_wylane, jej ciężar = m · g.
 *                Sprężyna siłomierza skraca się, gdy wskazanie maleje (kamień lekko się podnosi) – położenie liczymy
 *                kilkoma przybliżeniami. Gdy kamień podniesiemy po przelaniu, woda w naczyniu opada poniżej dzióbka,
 *                a w zlewce zostaje – wtedy pojawia się przycisk „od nowa” (dolewamy wodę, opróżniamy zlewkę).
 *                Domyślnie kamień: F_g = 5 N, V = 200 cm³ (gęstość 2500 kg/m³) → w wodzie 3 N, F_w = 2 N.
 *   "plywanie" – zbiornik z cieczą i ciało o objętości 1 dm³ (ten sam rozmiar dla wszystkich, więc całkiem zanurzone
 *                dostaje zawsze tę samą siłę wyporu: 10 N w wodzie słodkiej, 12,4 N w Morzu Martwym). Ciało
 *                puszczamy całe pod wodą w połowie głębokości; przebieg (z przyciskiem puść / pauza / dalej) pokazuje,
 *                czy wypływa (aż F_w = F_g), unosi się w miejscu, czy opada na dno. Strzałki F_g i F_w w skali 5 px/N
 *                (F_g żelaza – 78 N – skrócona, z przerwą). Wynik wynika wyłącznie z porównania gęstości:
 *                  korek 240, lód 920, żelazo (stal) 7800 kg/m³,
 *                  statek: stalowy kadłub z powietrzem 300 kg/m³ + 100 kg/m³ na każdy kontener (`ladunek` 0–5),
 *                  okręt podwodny: 900 kg/m³ z pustymi zbiornikami balastowymi, +2 kg/m³ na każdy procent `balast`
 *                  (50 % → 1000 kg/m³ = woda słodka: unosi się w głębi).
 *                Na dnie: dno podpiera brakującą część ciężaru (F_g − F_w) – zapisane w opisie.
 *
 * Elementy (id → YAML `parts`):
 *   lab:      "silomierz", "cialo", "naczynie", "zlewka", "waga", "odczyty",
 *             przy `sily`: "sila-ciezkosci", "sila-wyporu", "sila-nici"
 *   plywanie: "cialo", "ciecz", "sila-ciezkosci", "sila-wyporu", "gestosci",
 *             statek: "ladunek"; okręt: "balast"
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb       ("lab")   – "lab" | "plywanie",
 *   ciecz      ("woda")  – "woda" (1000 kg/m³) | "morze-martwe" (1240 kg/m³),
 *   lab:       zanurzenie (0) 0–100 %, sily (false) – strzałki sił na kamieniu,
 *              ciezar (5) – ciężar kamienia w powietrzu [N], objetosc (200) – objętość kamienia [cm³],
 *   plywanie:  cialo ("korek") – "korek" | "lod" | "zelazo" | "statek" | "okret",
 *              ladunek (0) – kontenery na statku 0–5, balast (0) – woda w zbiornikach balastowych okrętu 0–100 %.
 */
import { useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import { Btn, G, K, Napis, Strzalka, pl, runLabel, smoothstep, useFollow, useRun } from "./cisnienie-wspolne";

const H = 460;

const CIECZE: Record<string, { nazwa: string; krotko: string; rho: number }> = {
  woda: { nazwa: "woda słodka", krotko: "woda", rho: 1000 },
  "morze-martwe": { nazwa: "Morze Martwe", krotko: "Morze Martwe", rho: 1240 },
};

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

/* ───────────────────────── tryb „lab”: naczynie przelewowe ───────────────────────── */

const HH = 74; // wysokość obudowy siłomierza
const SC0 = 10; // zero skali od góry obudowy
const SCL = 50; // długość skali (pełny zakres)
const STR = 18; // nić od haczyka do kamienia

function Lab({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const ciezar = clamp(num(useSceneValue("ciezar", 5), 5), 0.5, 20);
  const objetosc = clamp(num(useSceneValue("objetosc", 200), 200), 50, 400);
  const ciecz = CIECZE[String(useSceneValue("ciecz", "woda"))] ?? CIECZE.woda!;
  const z = clamp(num(useSceneValue("zanurzenie", 0), 0), 0, 100) / 100;
  const sily = !!useSceneValue("sily", false);

  const rmax = ciezar <= 5 ? 5 : ciezar <= 10 ? 10 : 20;
  const V = objetosc * 1e-6; // m³
  const FwPelna = ciecz.rho * G * V;
  const s = clamp(64 * Math.sqrt(objetosc / 200), 48, 84); // bok kamienia na rysunku

  // ── geometria ──
  const floorY = H - 20;
  const vTop = 316; // brzeg naczynia
  const ys = 332; // poziom dzióbka = poziom wody w pełnym naczyniu
  const vBot = floorY - 6; // dno naczynia (wewnątrz)
  const inW = 132; // szerokość naczynia (wewnątrz)
  const span = 290; // od statywu do prawej krawędzi wagi
  const vx = Math.round(clamp((W - span) / 2 + 106, 112, W - 184));
  const vL = vx - inW / 2;
  const vR = vx + inW / 2;
  const spoutEnd = vR + 5 + 38;
  const bx = spoutEnd + 22; // środek zlewki
  const bTop = 340;
  const bBot = floorY - 30;
  const bIn = 30; // pół szerokości zlewki (wewnątrz)
  const rodX = vx - 100;

  // ramię statywu: z = 0 → kamień nad brzegiem naczynia; z = 1 → wierzch kamienia 12 jednostek pod wodą
  const hookOf = (arm: number, r: number) => arm + 8 + HH + 6 + (SCL * r) / rmax;
  const arm0 = vTop - 8 - s - (8 + HH + 6 + SCL * (ciezar / rmax) + STR);
  const arm1 = ys + 12 - (8 + HH + 6 + (SCL * (ciezar - FwPelna)) / rmax + STR);

  /** Układ przy danym położeniu ramienia: wskazanie, położenie kamienia, poziom wody, zanurzona część. */
  const uklad = (zz: number, maxSub: number | null) => {
    const arm = lerp(arm0, arm1, zz);
    let r = ciezar;
    let out = { arm, r, bt: 0, lvl: ys, sub: 0, subYs: 0, mx: maxSub ?? 0 };
    for (let i = 0; i < 8; i++) {
      const bt = hookOf(arm, r) + STR;
      const bb = bt + s;
      const subYs = clamp((bb - ys) / s, 0, 1);
      let lvl = ys;
      let sub = subYs;
      let mx = maxSub ?? subYs;
      if (subYs >= mx) {
        mx = subYs; // woda przelewa się przez dzióbek
      } else {
        // część wody już wylała się wcześniej – poziom poniżej dzióbka (bilans pól przekroju)
        const Wp = inW * (vBot - ys) - mx * s * s;
        let a = ys;
        let b = vBot;
        for (let k = 0; k < 30; k++) {
          const m = (a + b) / 2;
          const f = inW * (vBot - m) - s * clamp(bb - m, 0, s) - Wp;
          if (f > 0) a = m;
          else b = m;
        }
        lvl = (a + b) / 2;
        sub = clamp((bb - lvl) / s, 0, 1);
      }
      r = ciezar - ciecz.rho * G * V * sub;
      out = { arm, r, bt, lvl, sub, subYs, mx };
    }
    return out;
  };

  // ── „od nowa” i skoki: wejście w krok wstecz, zmiana cieczy/kamienia → świeży stan (zlewka = wyparta woda) ──
  const sig = `${ciezar}|${objetosc}|${ciecz.rho}`;
  const cur = useRef(z);
  const [snap, setSnap] = useState({ n: 0, step: scene.step, sig });
  let snapN = snap.n;
  if (snap.step !== scene.step || snap.sig !== sig) {
    const back = z < cur.current - 1e-3;
    snapN = back || snap.sig !== sig ? snap.n + 1 : snap.n;
    setSnap({ n: snapN, step: scene.step, sig });
  }
  const zt = useFollow(z, 3.2, motion, snapN);
  cur.current = zt.v;

  const [mxSt, setMx] = useState<{ n: number; v: number }>({ n: -1, v: 0 });
  const prevMax = mxSt.n === snapN ? mxSt.v : uklad(z, null).mx;
  const u = uklad(zt.v, prevMax);
  if (mxSt.n !== snapN || Math.abs(u.mx - mxSt.v) > 1e-6) setMx({ n: snapN, v: u.mx });
  const leje = zt.moving && z > zt.v && u.subYs >= prevMax - 1e-9 && u.subYs > 0.001;
  const opadla = u.mx - u.sub > 0.02;

  const reset = () => {
    setSnap((p) => ({ ...p, n: p.n + 1 }));
    setMx({ n: -2, v: 0 });
    if (z > 0) scene.setValue("zanurzenie", 0);
  };
  // po „od nowa” stan świeży liczymy dla z = 0 (mxSt.n = −2 → nie pasuje do żadnego snapN, więc liczymy od zera)

  const Fw = ciecz.rho * G * V * u.sub;
  const odczyt = u.r;
  const mlWylane = u.mx * objetosc;
  const gramy = (ciecz.rho / 1000) * mlWylane;
  const ciezarWody = (gramy / 1000) * G;
  const zgodne = !opadla && u.mx > 0.001;

  const housingTop = u.arm + 8;
  const pointerY = housingTop + SC0 + (SCL * clamp(odczyt, 0, rmax)) / rmax;
  const hook = hookOf(u.arm, odczyt);
  const bt = hook + STR;
  const bl = vx - s / 2;
  const lvl = u.lvl;

  // zlewka: pojemność rysunku 250 ml (albo więcej dla dużego kamienia)
  const capMl = Math.max(250, Math.ceil((objetosc * 1.25) / 50) * 50);
  const bWaterTop = bBot - 3 - ((bBot - 3 - (bTop + 6)) * mlWylane) / capMl;

  // tekst u góry
  const l1 = `w powietrzu: ${pl(ciezar, 2)} N · teraz: ${pl(odczyt, 2)} N`;
  const ubytek = ciezar - odczyt;
  const l2 = u.sub < 0.001 ? "kamień jeszcze nad wodą: ubytek 0 N" : `ubytek: ${pl(ubytek, 2)} N = siła wyporu F_w`;
  const l3 =
    u.mx < 0.001 ? "zlewka pusta" : `woda w zlewce: ${pl(gramy, 0)} g → ${pl(ciezarWody, 2)} N${zgodne ? " ✓" : ""}`;

  const kSil = 10; // px na 1 N
  const cx = vx;
  const cy = bt + s / 2;
  // napis siły nici: przy grocie strzałki, ale zawsze nad brzegiem naczynia (inaczej wchodzi na ściankę i dzióbek)
  // i pod okienkiem odczytu siłomierza
  const yNici = Math.max(Math.min(bt - odczyt * kSil + 12, vTop - 10), pointerY + 13 + 18);

  return (
    <>
      <SvgPart id="odczyty" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={76} fill="transparent" />
        <Napis x={14} y={24} s={l1} c={F.text} w={600} />
        <Napis x={14} y={47} s={l2} c={u.sub < 0.001 ? F.muted : K.wypor} w={600} />
        <Napis x={14} y={70} s={l3} c={u.mx < 0.001 ? F.muted : F.cold} w={600} />
      </SvgPart>

      {/* stół */}
      <line x1={0} y1={floorY} x2={W} y2={floorY} stroke={F.line} strokeWidth={2} />

      {/* statyw */}
      <g>
        <rect x={rodX - 24} y={floorY - 8} width={48} height={8} rx={3} fill="#2a2940" stroke={F.dim} />
        <line x1={rodX} y1={floorY - 8} x2={rodX} y2={Math.min(u.arm - 30, arm0 - 10)} stroke={F.dim} strokeWidth={5} strokeLinecap="round" />
        <rect x={rodX - 8} y={u.arm - 7} width={16} height={14} rx={3} fill="#2a2940" stroke={F.dim} />
        <line x1={rodX} y1={u.arm} x2={vx} y2={u.arm} stroke={F.dim} strokeWidth={4} strokeLinecap="round" />
        <line x1={vx} y1={u.arm} x2={vx} y2={housingTop} stroke={F.dim} strokeWidth={2} />
      </g>

      {/* naczynie przelewowe + woda */}
      <SvgPart id="naczynie" anchor={[vL - 20, vTop + 40]}>
        <rect x={vL} y={lvl} width={inW} height={vBot - lvl} fill={K.ciecz} fillOpacity={0.2} />
        <line x1={vL} y1={lvl} x2={vR} y2={lvl} stroke={K.ciecz} strokeWidth={2.2} />
        {opadla && <line x1={vL} y1={ys} x2={vR} y2={ys} stroke={K.ciecz} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.6} />}
        {/* ścianki: po prawej otwór dzióbka na wysokości ys */}
        <g fill="none" stroke={K.szklo} strokeWidth={2} strokeLinejoin="round">
          <path d={`M${vL - 5},${vTop} L${vL - 5},${vBot + 6} L${vR + 5},${vBot + 6} L${vR + 5},${ys + 3} L${spoutEnd},${ys + 11} L${spoutEnd},${ys + 8} L${vR},${ys} L${vR},${vBot} L${vL},${vBot} L${vL},${vTop} Z`} />
          <path d={`M${vR},${vTop} L${vR},${ys - 9} L${spoutEnd},${ys - 2} M${vR},${vTop} L${vR + 5},${vTop} L${vR + 5},${ys - 7}`} />
        </g>
        {leje && <path d={`M${vR + 1},${ys - 1} L${spoutEnd},${ys + 6}`} stroke={K.ciecz} strokeWidth={4} strokeLinecap="round" />}
        <rect x={vL - 8} y={vTop - 10} width={inW + 16} height={vBot - vTop + 24} fill="transparent" />
      </SvgPart>

      {/* strumień do zlewki */}
      {leje && <path d={`M${spoutEnd},${ys + 9} Q${spoutEnd + 5},${ys + 14} ${spoutEnd + 5},${bWaterTop}`} stroke={K.ciecz} strokeWidth={3.5} fill="none" strokeLinecap="round" />}

      {/* zlewka */}
      <SvgPart id="zlewka" anchor={[bx + bIn + 20, bTop + 10]}>
        {mlWylane > 0.05 && <rect x={bx - bIn} y={bWaterTop} width={bIn * 2} height={bBot - 3 - bWaterTop} fill={K.ciecz} fillOpacity={0.45} />}
        <path d={`M${bx - bIn - 3},${bTop} L${bx - bIn},${bTop + 3} L${bx - bIn},${bBot - 3} Q${bx - bIn},${bBot} ${bx - bIn + 3},${bBot} L${bx + bIn - 3},${bBot} Q${bx + bIn},${bBot} ${bx + bIn},${bBot - 3} L${bx + bIn},${bTop}`} fill="none" stroke={K.szklo} strokeWidth={2} />
        {[1, 2].map((k) => {
          const yy = bBot - 3 - ((bBot - 3 - (bTop + 6)) * (k * 100)) / capMl;
          return <line key={k} x1={bx + bIn - 9} y1={yy} x2={bx + bIn} y2={yy} stroke={K.szklo} strokeWidth={1.4} opacity={0.7} />;
        })}
        <rect x={bx - bIn - 6} y={bTop - 6} width={bIn * 2 + 12} height={bBot - bTop + 8} fill="transparent" />
      </SvgPart>

      {/* waga */}
      <SvgPart id="waga" anchor={[bx + 58, floorY - 16]}>
        <rect x={bx - 44} y={floorY - 30} width={88} height={30} rx={6} fill="#24233a" stroke={F.dim} strokeWidth={1.5} />
        <rect x={bx - 38} y={floorY - 33} width={76} height={4} rx={2} fill={F.dim} />
        <rect x={bx - 36} y={floorY - 25} width={72} height={21} rx={3} fill={F.ink} stroke={F.line} />
        <text x={bx + 33} y={floorY - 9} textAnchor="end" fontSize={16} fontWeight={600} fill={F.cold} fontFamily={MONO} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${pl(gramy, 0)} g`}
        </text>
      </SvgPart>

      {/* kamień + nić */}
      <line x1={vx} y1={hook + 2} x2={vx} y2={bt} stroke={F.text} strokeWidth={1.5} />
      <SvgPart id="cialo" anchor={[bl - 16, bt + s / 2]}>
        <rect x={bl} y={bt} width={s} height={s} rx={11} fill="#77728a" stroke="#a9a4bd" strokeWidth={1.5} />
        <circle cx={bl + s * 0.3} cy={bt + s * 0.35} r={3} fill="#5d5970" />
        <circle cx={bl + s * 0.66} cy={bt + s * 0.6} r={4} fill="#5d5970" />
        <circle cx={bl + s * 0.45} cy={bt + s * 0.78} r={2.5} fill="#8d88a2" />
        <circle cx={bl + s * 0.75} cy={bt + s * 0.25} r={2.5} fill="#8d88a2" />
      </SvgPart>
      {/* woda przed kamieniem (zanurzona część wygląda na mokrą) */}
      {u.sub > 0 && <rect x={bl} y={Math.max(lvl, bt)} width={s} height={Math.min(bt + s, vBot) - Math.max(lvl, bt)} fill={K.ciecz} fillOpacity={0.28} pointerEvents="none" />}

      {/* siłomierz */}
      <SvgPart id="silomierz" anchor={[vx - 34, housingTop + HH / 2]}>
        <rect x={vx - 13} y={housingTop} width={26} height={HH} rx={6} fill="#24233a" stroke={F.metal} strokeWidth={1.8} />
        {Array.from({ length: rmax * 2 + 1 }, (_, i) => {
          const yy = housingTop + SC0 + (SCL * i) / (rmax * 2);
          const big = i % 2 === 0;
          return <line key={i} x1={vx - 11} y1={yy} x2={vx - (big ? 3 : 6)} y2={yy} stroke={F.muted} strokeWidth={big ? 1.4 : 1} />;
        })}
        <text x={vx - 17} y={housingTop + SC0 + 5} textAnchor="end" fontSize={15} fill={F.muted} fontFamily={FONT}>
          0
        </text>
        <text x={vx - 17} y={housingTop + SC0 + SCL + 5} textAnchor="end" fontSize={15} fill={F.muted} fontFamily={FONT}>
          {`${rmax} N`}
        </text>
        {/* sprężyna */}
        <path
          d={(() => {
            const y0 = housingTop + 4;
            const y1 = pointerY - 2;
            const n = 9;
            let d = `M${vx + 4},${y0}`;
            for (let i = 1; i <= n; i++) d += ` L${vx + (i % 2 ? 9 : -1)},${y0 + ((y1 - y0) * i) / n}`;
            return d;
          })()}
          fill="none"
          stroke={F.metal}
          strokeWidth={1.5}
        />
        <line x1={vx - 10} y1={pointerY} x2={vx + 10} y2={pointerY} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
        <line x1={vx + 4} y1={pointerY} x2={vx + 4} y2={hook} stroke={F.metal} strokeWidth={2} />
        <path d={`M${vx + 4},${hook - 2} Q${vx + 4},${hook + 6} ${vx},${hook + 6} Q${vx - 5},${hook + 6} ${vx - 4},${hook + 1}`} fill="none" stroke={F.metal} strokeWidth={2} />
        {/* odczyt obok obudowy */}
        <rect x={vx + 18} y={pointerY - 13} width={62} height={26} rx={6} fill={F.ink} fillOpacity={0.85} stroke={F.accent} strokeWidth={1.2} />
        <text x={vx + 49} y={pointerY + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${pl(odczyt, 2)} N`}
        </text>
        <rect x={vx - 40} y={housingTop - 4} width={130} height={HH + 12} fill="transparent" />
      </SvgPart>

      {/* siły na kamieniu */}
      {sily && (
        <>
          <SvgPart id="sila-ciezkosci" anchor={[cx - 60, cy + ciezar * kSil + 14]}>
            <Strzalka x1={cx + 8} y1={cy} x2={cx + 8} y2={cy + ciezar * kSil} c={K.ciezar} w={4} />
            <Napis x={cx - 2} y={cy + ciezar * kSil + 2} s={`F_g = ${pl(ciezar, 2)} N`} c={K.ciezar} w={700} a="end" halo />
          </SvgPart>
          {Fw > 0.02 && (
            <SvgPart id="sila-wyporu" anchor={[cx - 8 - 50, cy - Fw * kSil + 4]}>
              <Strzalka x1={cx - 8} y1={cy} x2={cx - 8} y2={cy - Fw * kSil} c={K.wypor} w={4} />
              <Napis x={cx - 16} y={cy - Fw * kSil + 12} s={`F_w = ${pl(Fw, 2)} N`} c={K.wypor} w={700} a="end" halo />
            </SvgPart>
          )}
          <SvgPart id="sila-nici" anchor={[cx + 50, yNici - 4]}>
            <Strzalka x1={cx + 8} y1={bt} x2={cx + 8} y2={bt - odczyt * kSil} c={K.sila} w={3} />
            <Napis x={cx + 16} y={yNici} s={`nić: ${pl(odczyt, 2)} N`} c={K.sila} w={600} halo />
          </SvgPart>
        </>
      )}

      {opadla && <Btn x={W - 14 - 128} y={150} w={128} label="od nowa" icon="reset" on={reset} />}
    </>
  );
}

/* ───────────────────────── tryb „pływanie” ───────────────────────── */

interface Cialo {
  nazwa: string;
  kolor: string;
  /** szerokość × wysokość rysunku (pole ≈ 4096 = ta sama objętość 1 dm³) */
  w: number;
  h: number;
}

const CIALA: Record<string, Cialo> = {
  korek: { nazwa: "korek", kolor: "#c49a6c", w: 64, h: 64 },
  lod: { nazwa: "lód", kolor: "#cfeaf7", w: 64, h: 64 },
  zelazo: { nazwa: "żelazo (stal)", kolor: "#a3a9c2", w: 64, h: 64 },
  statek: { nazwa: "statek", kolor: F.metal, w: 128, h: 32 },
  okret: { nazwa: "okręt podwodny", kolor: F.metal, w: 150, h: 28 },
};

const V_CIALA = 0.001; // m³ = 1 dm³
const K_SIL = 5; // px na 1 N
const MAX_STRZ = 70; // dłuższe strzałki skracamy (z przerwą)

function Plywanie({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const klucz = String(useSceneValue("cialo", "korek"));
  const cialo = CIALA[klucz] ?? CIALA.korek!;
  const ciecz = CIECZE[String(useSceneValue("ciecz", "woda"))] ?? CIECZE.woda!;
  const ladunek = Math.round(clamp(num(useSceneValue("ladunek", 0), 0), 0, 5));
  const balast = clamp(num(useSceneValue("balast", 0), 0), 0, 100);

  const rhoC =
    klucz === "korek" ? 240 : klucz === "lod" ? 920 : klucz === "zelazo" ? 7800 : klucz === "statek" ? 300 + 100 * ladunek : 900 + 2 * balast;
  const srednia = klucz === "statek" || klucz === "okret";
  const Fg = rhoC * G * V_CIALA;
  const FwPelna = ciecz.rho * G * V_CIALA;
  const los: "plywa" | "unosi" | "tonie" = Math.abs(rhoC - ciecz.rho) < 0.5 ? "unosi" : rhoC < ciecz.rho ? "plywa" : "tonie";

  // ── zbiornik ──
  const tL = 14;
  const tR = W - 14;
  const surf = 170;
  const bottom = 380;
  const cx = W / 2;
  const { w, h } = cialo;
  const y0 = (surf + bottom) / 2; // środek ciała w chwili puszczenia (całe pod wodą)
  const yEnd = los === "plywa" ? surf + ((rhoC / ciecz.rho) - 0.5) * h : los === "tonie" ? bottom - h / 2 : y0;
  const hold = 0.8;
  const travel = los === "unosi" ? 1.2 : Math.max(0.9, Math.abs(yEnd - y0) / 95);
  const dur = hold + travel;
  const run = useRun(`${klucz}|${ciecz.rho}|${ladunek}|${balast}|${scene.step}`, dur, motion);
  const p = smoothstep((run.t - hold) / travel);
  const yc = y0 + (yEnd - y0) * p;
  const sub = clamp((yc + h / 2 - surf) / h, 0, 1);
  const Fw = ciecz.rho * G * V_CIALA * sub;
  const koniec = run.t >= dur - 1e-6;
  const btn = runLabel(run, dur, "puść");

  // ── opis ──
  const nazwaRho = srednia ? "ρ średnia" : "ρ";
  const l1 = `${cialo.nazwa}: ${nazwaRho} = ${pl(rhoC, 0)} kg/m^3`;
  const l2 = `${ciecz.nazwa}: ρ = ${pl(ciecz.rho, 0)} kg/m^3`;
  const l3 =
    los === "plywa" ? "ρ ciała < ρ cieczy → wypływa i pływa" : los === "unosi" ? "ρ ciała = ρ cieczy → unosi się w głębi" : "ρ ciała > ρ cieczy → tonie";
  let l4: string;
  if (run.t < hold) l4 = `całe pod wodą: F_w = ${pl(FwPelna, 1)} N, F_g = ${pl(Fg, 1)} N`;
  else if (!koniec) l4 = los === "plywa" ? `F_w > F_g – ciało wypływa` : los === "tonie" ? `F_g > F_w – ciało opada` : `F_w = F_g – ciało stoi w miejscu`;
  else if (los === "plywa") l4 = `pływa: F_w = F_g, pod wodą ${pl(sub * 100, 0)}% ciała`;
  else if (los === "tonie") l4 = `na dnie: dno podpiera ${pl(Fg - Fw, 1)} N (F_g − F_w)`;
  else l4 = `F_w = F_g = ${pl(Fg, 1)} N – wisi w miejscu`;

  // ── strzałki (od środka ciała) ──
  const lenFg = Fg * K_SIL;
  const lenFw = Fw * K_SIL;
  const cutFg = lenFg > MAX_STRZ;
  const dFg = Math.min(lenFg, MAX_STRZ);
  const lx = cx + w / 2 + 10; // podpisy po prawej stronie ciała
  const top = yc - h / 2;

  // ── rysunek ciała ──
  const bodyX = cx - w / 2;
  let body: ReactNode;
  if (klucz === "statek") {
    const nk = ladunek;
    body = (
      <g>
        <path d={`M${bodyX},${top} L${bodyX + w},${top} L${bodyX + w - 10},${top + h - 4} Q${bodyX + w - 12},${top + h} ${bodyX + w - 18},${top + h} L${bodyX + 6},${top + h} Q${bodyX},${top + h} ${bodyX},${top + h - 6} Z`} fill="#3a3f5c" stroke={F.metal} strokeWidth={1.8} />
        <line x1={bodyX + 4} y1={top + 9} x2={bodyX + w - 4} y2={top + 9} stroke={F.metal} strokeOpacity={0.45} />
        {/* mostek */}
        <rect x={bodyX + 6} y={top - 16} width={18} height={16} rx={2} fill="#3a3f5c" stroke={F.metal} strokeWidth={1.4} />
        <rect x={bodyX + 9} y={top - 12} width={12} height={4} fill={F.metal} opacity={0.6} />
        {nk > 0 && (
          <SvgPart id="ladunek" anchor={[bodyX + 30 + (nk * 19) / 2, top - 30]}>
            {Array.from({ length: nk }, (_, i) => (
              <rect key={i} x={bodyX + 30 + i * 19} y={top - 14} width={17} height={14} rx={1.5} fill={F.copper} fillOpacity={0.85} stroke={F.ink} strokeWidth={1} />
            ))}
          </SvgPart>
        )}
      </g>
    );
  } else if (klucz === "okret") {
    const tankW = 30;
    const tankH = 11;
    const ty = top + h - tankH - 3;
    const fillH = (tankH * balast) / 100;
    body = (
      <g>
        <rect x={cx - 22} y={top - 11} width={30} height={13} rx={4} fill="#3a3f5c" stroke={F.metal} strokeWidth={1.4} />
        <rect x={bodyX} y={top} width={w} height={h} rx={h / 2} fill="#3a3f5c" stroke={F.metal} strokeWidth={1.8} />
        <SvgPart id="balast" anchor={[bodyX + 20, top + h + 16]}>
          {[bodyX + 14, bodyX + w - 14 - tankW].map((x, i) => (
            <g key={i}>
              <rect x={x} y={ty} width={tankW} height={tankH} rx={2} fill={F.ink} stroke={F.muted} strokeWidth={1} />
              {fillH > 0.2 && <rect x={x + 1} y={ty + tankH - fillH} width={tankW - 2} height={fillH} fill={K.ciecz} />}
            </g>
          ))}
        </SvgPart>
      </g>
    );
  } else {
    body = (
      <g>
        <rect x={bodyX} y={top} width={w} height={h} rx={klucz === "lod" ? 4 : 6} fill={cialo.kolor} fillOpacity={klucz === "lod" ? 0.82 : 1} stroke={F.ink} strokeWidth={1.2} />
        {klucz === "korek" &&
          [
            [0.25, 0.3],
            [0.6, 0.22],
            [0.42, 0.55],
            [0.75, 0.62],
            [0.3, 0.8],
            [0.68, 0.85],
          ].map(([a, b], i) => <circle key={i} cx={bodyX + w * a!} cy={top + h * b!} r={2.4} fill="#8e6a44" />)}
        {klucz === "lod" && <path d={`M${bodyX + 8},${top + 12} L${bodyX + 22},${top + 6} M${bodyX + 8},${top + 22} L${bodyX + 30},${top + 10}`} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" opacity={0.8} />}
        {klucz === "zelazo" && <path d={`M${bodyX + 6},${top + 10} L${bodyX + w - 6},${top + 10}`} stroke="#d6dbef" strokeWidth={2} opacity={0.6} />}
      </g>
    );
  }

  return (
    <>
      <SvgPart id="gestosci" anchor={[W - 30, 24]}>
        <rect x={6} y={4} width={W - 12} height={100} fill="transparent" />
        <Napis x={14} y={26} s={l1} c={klucz === "korek" ? "#d9b58c" : klucz === "lod" ? "#cfeaf7" : F.metal} w={700} />
        <Napis x={14} y={50} s={l2} c={F.cold} w={600} />
        <Napis x={14} y={74} s={l3} c={F.accent} w={700} />
        <Napis x={14} y={98} s={l4} c={F.muted} w={500} />
      </SvgPart>

      {/* zbiornik i ciecz */}
      <SvgPart id="ciecz" anchor={[tL + 26, bottom - 22]}>
        <rect x={tL} y={surf} width={tR - tL} height={bottom - surf} fill={K.ciecz} fillOpacity={ciecz.rho > 1000 ? 0.28 : 0.2} />
        <line x1={tL} y1={surf} x2={tR} y2={surf} stroke={K.ciecz} strokeWidth={2.2} />
      </SvgPart>
      <path d={`M${tL - 3},${surf - 40} L${tL - 3},${bottom + 3} L${tR + 3},${bottom + 3} L${tR + 3},${surf - 40}`} fill="none" stroke={K.szklo} strokeWidth={2.2} opacity={0.8} />

      <SvgPart id="cialo" anchor={[bodyX - 16, yc]}>
        {body}
      </SvgPart>
      {/* zanurzona część ciała pod taflą (lekko „przez wodę”) */}
      {sub > 0 && (
        <rect x={bodyX} y={Math.max(surf, top)} width={w} height={top + h - Math.max(surf, top)} fill={K.ciecz} fillOpacity={0.22} pointerEvents="none" rx={klucz === "okret" ? Math.min(h / 2, top + h - Math.max(surf, top)) / 2 : 4} />
      )}

      {/* siły */}
      <SvgPart id="sila-wyporu" anchor={[cx - 24, yc - lenFw + 6]}>
        {lenFw > 1 && <Strzalka x1={cx - 6} y1={yc} x2={cx - 6} y2={yc - lenFw} c={K.wypor} w={5} head={12} />}
        <Napis x={lx} y={Math.min(yc - Math.max(lenFw, 14) + 14, yc - 6)} s={`F_w = ${pl(Fw, 1)} N`} c={K.wypor} w={700} halo />
      </SvgPart>
      <SvgPart id="sila-ciezkosci" anchor={[cx - 24, yc + dFg - 6]}>
        <Strzalka x1={cx + 6} y1={yc} x2={cx + 6} y2={yc + dFg} c={K.ciezar} w={5} head={12} cut={cutFg} />
        <Napis x={lx} y={yc + Math.max(dFg, 16)} s={`F_g = ${pl(Fg, 1)} N`} c={K.ciezar} w={700} halo />
        {cutFg && <Napis x={lx} y={yc + dFg + 20} s="(strzałka skrócona)" c={F.muted} fs={16} halo />}
      </SvgPart>
      <circle cx={cx} cy={yc} r={3.5} fill={F.text} stroke={F.ink} strokeWidth={1.2} pointerEvents="none" />

      {motion && <Btn x={14} y={H - 50} w={120} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

export default function Archimedes() {
  const tryb = String(useSceneValue("tryb", "lab"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "plywanie" ? "Ciało puszczone pod wodą: pływa, unosi się albo tonie" : "Kamień na siłomierzu zanurzany w naczyniu przelewowym"}
    >
      <style>{`
        .cis-btn:hover .cis-btn-bg { fill-opacity: .26; }
      `}</style>
      {tryb === "plywanie" ? <Plywanie W={W} /> : <Lab W={W} />}
    </SvgStage>
  );
}
