/**
 * Działo Newtona i stan nieważkości (SVG, bez three.js).
 *
 * Tryby (`tryb`):
 *   "dzialo" – Ziemia, góra z działem ponad atmosferą, kula wystrzelona poziomo z prędkością `v` (2–12 km/s).
 *              Tor liczony numerycznie z prawa ciążenia (`tor` w `dzialo-newtona-wspolne.tsx`): kula spada coraz
 *              dalej, przy 7,9 km/s okrąża Ziemię po okręgu, szybciej – po elipsie, od 11,2 km/s ucieka.
 *              Kadr dopasowuje się do toru: krótki strzał – przybliżenie na górę i łuk lotu, daleki – cała Ziemia,
 *              elipsa i ucieczka – kadr się oddala (kula wylatująca poza kadr staje na jego brzegu).
 *              `bezgrawitacji` – w połowie lotu (najwyżej po ćwierci okrążenia) grawitacja znika i kula leci
 *              po stycznej. Poprzednie strzały zostają jako kropkowane ślady. Przycisk: strzał / pauza / dalej.
 *              Model: góra ma ok. 320 km (5% promienia Ziemi), przyciąganie dobrane tak, by prędkości graniczne
 *              były podręcznikowe (7,9 i 11,2 km/s).
 *   "iss"    – po lewej Ziemia i orbita na wysokości `h` w prawdziwej skali, z porównaniem przyciągania
 *              (9,8 N/kg · (R/(R+h))²; dla 400 km – 8,7 N/kg, ok. 89%). Po prawej kabina z jabłkiem 0,1 kg
 *              i wagą: `miejsce` = "pokoj" (jabłko leży na wadze: 0,98 N), "winda" (winda spada swobodnie:
 *              waga 0 N), "iss" (kabina stacji: grawitacja 0,87 N, waga 0 N). Przycisk: puść windę / okrążenie.
 *
 * Elementy (id → YAML `parts`):
 *   dzialo: "ziemia", "gora", "kula", "tor", "predkosc", "grawitacja", "styczna", "skala-predkosci"
 *   iss:    "ziemia", "orbita", "stacja", "g-powierzchnia", "g-orbita", "kabina", "jablko", "waga",
 *           "sila-grawitacji", "sila-reakcji"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("dzialo" | "iss"), domyślnie "dzialo"
 *   v – prędkość początkowa kuli 2–12 km/s, domyślnie 5
 *   bezgrawitacji (bool, domyślnie false) – wyłącz grawitację w locie
 *   wektory (bool, domyślnie true) – strzałki prędkości i siły grawitacji przy kuli
 *   slady (bool, domyślnie true) – blade tory poprzednich strzałów
 *   h – wysokość orbity nad Ziemią 0–2000 km, domyślnie 400 (tryb iss)
 *   miejsce ("pokoj" | "winda" | "iss"), domyślnie "iss" (tryb iss)
 */
import { useEffect, useId, useMemo, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, fmt, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import { Btn, GM, Lines, R0, RZ, Strzalka, V1, czas, punktToru, runLabel, tor, useRun, type Linia, type Pt, type Tor } from "./dzialo-newtona-wspolne";

const H = 460;
const C_ZIEMIA = "#17324d";
/** brzeg Ziemi – przygaszony błękit, żeby nie mylił się z niebieską strzałką prędkości */
const C_BRZEG = "#3d6f96";
const C_V = F.minus; // prędkość
const C_G = F.violet; // siła grawitacji
const C_JABLKO = "#e8574f";

const V_MIN = 2;
const V_MAX = 12;
/** największa część orbity, jaką kadr jeszcze obejmuje (w promieniach startu) */
const KADR = 4.2;

function zaokr(km: number) {
  const k = km < 1000 ? 10 : 100;
  return (Math.round(km / k) * k).toLocaleString("pl-PL");
}

/* ───────────────────────── tryb „działo” ───────────────────────── */

function sciezka(T: Tor, doI: number, ostatni: Pt | null, P: (x: number, y: number) => Pt, odI = 0) {
  let d = "";
  for (let i = odI; i <= doI; i++) {
    const p = P(T.pts[i]!.x, T.pts[i]!.y);
    d += `${i === odI ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)} `;
  }
  if (ostatni) d += `L${ostatni.x.toFixed(1)},${ostatni.y.toFixed(1)}`;
  return d;
}

function Dzialo({ W }: { W: number }) {
  const scene = useScene();
  const v = clamp(Math.round((Number(useSceneValue("v", 5)) || 5) * 10) / 10, V_MIN, V_MAX);
  const bezG = !!useSceneValue("bezgrawitacji", false);
  const wektory = !!useSceneValue("wektory", true);
  const slady = !!useSceneValue("slady", true);
  const motion = scene.motion > 0;

  // tor z grawitacją i (jeśli trzeba) tor z grawitacją wyłączoną w locie
  const T0 = useMemo(() => tor(v), [v]);
  const T = useMemo(() => {
    if (!bezG) return T0;
    const katC = Math.min(Math.PI / 2, (T0.koniec === "ucieczka" ? Math.PI / 2 : T0.kat) * 0.5);
    return tor(v, katC);
  }, [T0, bezG, v]);

  // kadr docelowy (px/km i położenie środka Ziemi na rysunku):
  //  - krótki strzał: przybliżenie na górę i łuk lotu (bez tego 500 km łuku to kilka pikseli),
  //  - daleki strzał i orbita kołowa: cała Ziemia; orbita eliptyczna i ucieczka: kadr się oddala.
  const yT = 66;
  const yB = H - 66;
  const xL = 14;
  const xR = W - 14;
  const kadr = useMemo(() => {
    const far = Math.max(clamp(T0.rMax / R0, 1, KADR), bezG ? 2.4 : 1);
    const pol = Math.max(1.06, Math.sqrt(far) * 1.03);
    const sF = Math.min((yB - yT) / ((1.1 + far * 1.03) * R0), (xR - xL) / (2 * pol * R0));
    const cyF = yT + 1.1 * R0 * sF + (yB - yT - (1.1 + far * 1.03) * R0 * sF) / 2;
    const caly = { s: sF, cx: (xL + xR) / 2, cy: cyF };
    if (T0.koniec !== "ziemia") return caly;
    // ramka wokół toru: od kawałka za górą do kawałka za miejscem upadku, z pasem gruntu pod spodem
    const a = T0.kat;
    const xs: number[] = [];
    const ys: number[] = [];
    for (let i = 0; i <= 16; i++) {
      const th = -0.22 * a + (i / 16) * 1.37 * a;
      xs.push(RZ * Math.sin(th));
      ys.push(RZ * Math.cos(th));
    }
    for (const p of T0.pts) {
      xs.push(p.x);
      ys.push(p.y);
    }
    const x0 = Math.min(...xs);
    const x1 = Math.max(...xs);
    const span = Math.max(x1 - x0, 1);
    const y1 = R0 + 0.1 * span;
    const y0 = Math.min(...ys) - 0.12 * span;
    const sZ = Math.min((xR - xL) / (x1 - x0), (yB - yT) / (y1 - y0));
    if (sZ < sF * 1.25) return caly;
    return { s: sZ, cx: (xL + xR) / 2 - ((x0 + x1) / 2) * sZ, cy: (yT + yB) / 2 + ((y0 + y1) / 2) * sZ };
  }, [T0, bezG, W]);
  // skala w tweenie mnożona przez 1e4, żeby próg „doszło do celu” był ten sam dla wszystkich liczb
  const [s, cx, cy] = useTween([kadr.s * 1e4, kadr.cx, kadr.cy], 5, motion) as [number, number, number];
  const sk = s / 1e4;
  const P = (x: number, y: number): Pt => ({ x: cx + x * sk, y: cy - y * sk });

  // ile toru pokazuje animacja: cały albo – gdy kula wylatuje poza kadr (ucieczka, wielka elipsa,
  // lot bez grawitacji) – do chwili, w której dochodzi do brzegu rysunku
  const { tEnd, caly } = useMemo(() => {
    if (T.koniec === "ziemia") return { tEnd: T.czas, caly: true };
    const wKadrze = (p: { x: number; y: number }) => {
      const X = kadr.cx + p.x * kadr.s;
      const Y = kadr.cy - p.y * kadr.s;
      return X > xL && X < xR && Y > yT - 6 && Y < yB + 6;
    };
    const i = T.pts.findIndex((p) => !wKadrze(p));
    if (i < 0) return { tEnd: T.czas, caly: T.koniec === "orbita" };
    return { tEnd: T.pts[Math.max(1, i - 1)]!.t, caly: false };
  }, [T, kadr, xR]);
  const dur = T.koniec === "ziemia" ? 1.5 + (3.5 * T.kat) / Math.PI : caly ? clamp(6 + 1.5 * Math.log2(T.czas / 5320), 6, 10) : 6;
  const klucz = `${v}|${bezG}|${scene.step}`;
  const run = useRun(klucz, dur, motion);
  const tSym = (run.t / dur) * tEnd;
  const { p: kula, i: idx } = punktToru(T, tSym);
  const koniec = run.t >= dur;
  const btn = runLabel(run, dur, "strzał");

  // ślady poprzednich strzałów (tylko takich, które zdążyły polecieć)
  // `tMax` – najdłuższy czas lotu przy danej prędkości (wejście w nowy krok na chwilę zeruje przebieg, zanim
  // przewodnik przestawi suwak, więc sam bieżący czas nie wystarcza)
  const [hist, setHist] = useState<number[]>([]);
  const lot = useRef({ v, bezG, tMax: 0 });
  useEffect(() => {
    const o = lot.current;
    if (o.v !== v || o.bezG !== bezG) {
      if (!o.bezG && (o.tMax > 0.6 || !motion)) setHist((h) => [...h.filter((x) => x !== o.v), o.v].slice(-4));
      lot.current = { v, bezG, tMax: run.t };
    } else if (run.t > o.tMax) o.tMax = run.t;
  });
  useEffect(() => {
    if (scene.step === 0) setHist([]);
  }, [scene.step]);
  const stare = useMemo(() => hist.filter((x) => x !== v).map((x) => tor(x)), [hist, v]);

  const K = P(kula.x, kula.y);
  const rK = Math.hypot(kula.x, kula.y);
  const vK = Math.hypot(kula.vx, kula.vy);
  const naZiemi = T.koniec === "ziemia" && koniec;
  const wLocie = !naZiemi;

  // napisy
  let linie: Linia[];
  if (!koniec) {
    linie = [
      { t: run.t <= 0 ? "Działo gotowe do strzału" : kula.g ? "Kula leci i cały czas spada…" : "Grawitacja wyłączona!", b: true, c: kula.g ? F.text : F.accent },
      { t: `teraz ${fmt(vK, 1)} km/s · lot trwa ${czas(tSym)}`, c: F.muted },
    ];
  } else if (T.koniec === "ziemia" && bezG) {
    linie = [
      { t: "Bez grawitacji: lot po prostej", b: true, c: F.accent },
      { t: "kula leciała już w dół, więc trafiła w Ziemię", c: F.muted },
    ];
  } else if (T.koniec === "ziemia") {
    linie = [
      { t: "Kula spadła na Ziemię", b: true },
      { t: `zasięg ok. ${zaokr(T.zasieg)} km · lot trwał ${czas(T.czas)}`, c: F.muted },
    ];
  } else if (T.koniec === "prosta") {
    linie = [
      { t: "Bez grawitacji: lot po prostej", b: true, c: F.accent },
      { t: `po stycznej do toru, stale ${fmt(vK, 1)} km/s`, c: F.muted },
    ];
  } else if (T.koniec === "ucieczka") {
    linie = [
      { t: "Kula ucieka od Ziemi", b: true, c: F.accent },
      { t: "zwalnia, ale już nie zawróci", c: F.muted },
    ];
  } else if (T.rMax / R0 < 1.02) {
    linie = [
      { t: "Orbita kołowa: spada i nie trafia!", b: true, c: F.accent },
      { t: `pełne okrążenie w ${czas(T.czas)}`, c: F.muted },
    ];
  } else if (caly) {
    linie = [
      { t: "Orbita eliptyczna", b: true, c: F.accent },
      { t: `okrążenie w ${czas(T.czas)} · najdalej ${zaokr(T.rMax - RZ)} km nad Ziemią`, c: F.muted },
    ];
  } else {
    linie = [
      { t: "Bardzo wydłużona elipsa", b: true, c: F.accent },
      { t: `kula wróci dopiero po ${czas(T.czas)}`, c: F.muted },
    ];
  }
  if (W < 460 && linie[1]!.t.length > 44) linie[1] = { ...linie[1]!, t: linie[1]!.t.split(" · ")[0]! };

  // skala prędkości
  const gx0 = 18;
  const gx1 = W - 16 - 124 - 18;
  const gy = H - 30;
  const gx = (val: number) => gx0 + ((val - V_MIN) / (V_MAX - V_MIN)) * (gx1 - gx0);
  const ustaw = (e: RPointerEvent<SVGGElement>) => {
    const p = svgPoint(e.currentTarget.ownerSVGElement, e.clientX, e.clientY);
    if (!p) return;
    const nv = clamp(Math.round((V_MIN + ((p.x - gx0) / (gx1 - gx0)) * (V_MAX - V_MIN)) * 10) / 10, V_MIN, V_MAX);
    if (nv !== v) scene.setValue("v", nv);
  };

  const Rpx = RZ * sk;
  const szczyt = P(0, R0);
  // góra: zbocza od powierzchni do szczytu (u podstawy szeroka na ok. 2 × 130 km, na małym rysunku – co najmniej 2 × 7 px)
  const alfa = Math.max(0.02, 7 / Math.max(1, Rpx));
  const gora = [-alfa, 0, alfa]
    .map((th, i) => {
      const r = i === 1 ? R0 : RZ * 0.997;
      const p = P(r * Math.sin(th), r * Math.cos(th));
      return `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ") + " Z";
  // napis „Ziemia”: w środku tarczy, a przy przybliżeniu – przy dolnym brzegu kadru, wewnątrz Ziemi
  const ziemiaNapis = cy + 6 < yB - 24 ? { x: cx, y: cy + 6 } : { x: 54, y: yB - 24 };
  const ziemiaKotwica: [number, number] = [clamp(cx + 0.45 * Rpx, 40, W - 40), Math.min(cy + 0.62 * Rpx, yB - 30)];
  const clip = `dn-clip-${useId().replace(/:/g, "")}`;
  const jv = { x: kula.vx / Math.max(1e-9, vK), y: -kula.vy / Math.max(1e-9, vK) };
  const jg = { x: -kula.x / rK, y: kula.y / rK };
  const dlV = 14 + (vK / V_MAX) * 46;
  const dlG = 46 * (GM / (rK * rK)) / (GM / (R0 * R0));
  const kotwica = (p: Pt, dx: number, dy: number): [number, number] => [clamp(p.x + dx, 24, W - 24), clamp(p.y + dy, yT, yB)];
  const ciecie = T.ciecie >= 0 ? T.pts[T.ciecie]! : null;
  const poCieciu = ciecie !== null && tSym >= ciecie.t;

  return (
    <>
      <defs>
        <clipPath id={clip}>
          <rect x={0} y={yT - 12} width={W} height={yB - yT + 24} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {/* ślady poprzednich strzałów */}
        {slady &&
          stare.map((S, i) => <path key={i} d={sciezka(S, S.pts.length - 1, null, P)} fill="none" stroke={F.muted} strokeOpacity={0.75} strokeWidth={2.2} strokeDasharray="0.1 6" strokeLinecap="round" />)}

        <SvgPart id="ziemia" anchor={ziemiaKotwica}>
          {/* cienka warstwa atmosfery (ok. 100 km) */}
          <circle cx={cx} cy={cy} r={Rpx + 50 * sk} fill="none" stroke={F.cold} strokeOpacity={0.28} strokeWidth={Math.max(1, 100 * sk)} />
          <circle cx={cx} cy={cy} r={Rpx} fill={C_ZIEMIA} stroke={C_BRZEG} strokeWidth={2} />
          {Rpx > 34 && (
            <text x={ziemiaNapis.x} y={ziemiaNapis.y} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.muted} fontFamily={FONT}>
              Ziemia
            </text>
          )}
        </SvgPart>
        <SvgPart id="gora" anchor={kotwica(szczyt, -40, 16)}>
          <path d={gora} fill={F.metal} fillOpacity={0.55} stroke={F.metal} strokeWidth={1.2} strokeLinejoin="round" />
          {/* działo: lufa pozioma, w prawo */}
          <rect x={szczyt.x - 7} y={szczyt.y - 4} width={15} height={5} rx={2} fill={F.text} />
          <rect x={szczyt.x - 12} y={szczyt.y - 16} width={24} height={30} fill="transparent" />
        </SvgPart>

        {/* tor z grawitacją – dla porównania, gdy ją wyłączamy */}
        {bezG && <path d={sciezka(T0, T0.pts.length - 1, null, P)} fill="none" stroke={F.muted} strokeOpacity={0.55} strokeWidth={1.8} strokeDasharray="6 6" />}

        <SvgPart id="tor" anchor={kotwica(P(T.pts[Math.min(T.pts.length - 1, Math.max(1, Math.floor(T.pts.length * 0.22)))]!.x, T.pts[Math.min(T.pts.length - 1, Math.max(1, Math.floor(T.pts.length * 0.22)))]!.y), 16, -18)}>
          <path d={sciezka(T, poCieciu ? T.ciecie : idx, poCieciu ? null : K, P)} fill="none" stroke={F.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d={sciezka(T, poCieciu ? T.ciecie : idx, poCieciu ? null : K, P)} fill="none" stroke="transparent" strokeWidth={16} />
        </SvgPart>
        {poCieciu && ciecie && (
          <SvgPart id="styczna" anchor={kotwica({ x: (P(ciecie.x, ciecie.y).x + K.x) / 2, y: (P(ciecie.x, ciecie.y).y + K.y) / 2 }, 22, 0)}>
            <path d={sciezka(T, idx, K, P, T.ciecie)} fill="none" stroke={F.accent} strokeWidth={2.6} strokeDasharray="9 6" strokeLinecap="round" />
            <path d={sciezka(T, idx, K, P, T.ciecie)} fill="none" stroke="transparent" strokeWidth={16} />
            <circle cx={P(ciecie.x, ciecie.y).x} cy={P(ciecie.x, ciecie.y).y} r={7} fill="none" stroke={F.text} strokeWidth={1.8} />
          </SvgPart>
        )}

        {wektory && wLocie && kula.g && (
          <SvgPart id="grawitacja" anchor={kotwica(K, jg.x * dlG * 0.55 + jg.y * 24, jg.y * dlG * 0.55 - jg.x * 24)}>
            <Strzalka from={K} to={{ x: K.x + jg.x * dlG, y: K.y + jg.y * dlG }} color={C_G} width={3.2} />
          </SvgPart>
        )}
        {wektory && wLocie && (
          <SvgPart id="predkosc" anchor={kotwica(K, jv.x * (dlV + 20), jv.y * (dlV + 20))}>
            <Strzalka from={K} to={{ x: K.x + jv.x * dlV, y: K.y + jv.y * dlV }} color={C_V} width={3.2} />
          </SvgPart>
        )}
        <SvgPart id="kula" anchor={kotwica(K, 0, -28)}>
          <circle cx={K.x} cy={K.y} r={14} fill="transparent" />
          <circle cx={K.x} cy={K.y} r={6} fill={F.text} stroke={F.ink} strokeWidth={1.5} />
          {naZiemi && <path d={`M${K.x - 9},${K.y - 9} L${K.x + 9},${K.y + 9} M${K.x + 9},${K.y - 9} L${K.x - 9},${K.y + 9}`} stroke={F.plus} strokeWidth={2.5} strokeLinecap="round" />}
        </SvgPart>
      </g>

      <Lines x={16} y={28} lines={linie} size={W < 460 ? 15 : 16} />
      {wektory && W >= 560 && (
        <Lines
          x={W - 16}
          y={28}
          anchor="end"
          size={14}
          lines={[
            { t: "→ prędkość kuli", c: C_V, b: true },
            { t: "→ siła grawitacji", c: C_G, b: true },
          ]}
        />
      )}

      <SvgPart id="skala-predkosci" anchor={[gx0 + 8, gy - 30]}>
        <g onPointerDown={ustaw} onPointerMove={(e) => e.buttons === 1 && ustaw(e)} style={{ cursor: "pointer", touchAction: "none" }}>
          <rect x={gx0 - 8} y={gy - 26} width={gx1 - gx0 + 16} height={54} fill="transparent" />
          <rect x={gx0} y={gy - 4} width={gx1 - gx0} height={8} rx={4} fill={F.line} />
          <rect x={gx(V1)} y={gy - 4} width={gx(11.2) - gx(V1)} height={8} fill={F.accent} fillOpacity={0.35} />
          <rect x={gx(11.2)} y={gy - 4} width={gx1 - gx(11.2)} height={8} rx={4} fill={F.accent} fillOpacity={0.75} />
          {[V1, 11.2].map((m) => (
            <g key={m}>
              <line x1={gx(m)} y1={gy - 9} x2={gx(m)} y2={gy + 9} stroke={F.text} strokeWidth={2} />
              <text x={gx(m)} y={gy + 24} textAnchor="middle" fontSize={13} fontWeight={600} fill={F.text} fontFamily={FONT}>
                {fmt(m, 1)}
              </text>
            </g>
          ))}
          <text x={gx0} y={gy + 24} textAnchor="start" fontSize={13} fill={F.muted} fontFamily={FONT}>
            2 km/s
          </text>
          <path d={`M${gx(v)},${gy - 6} l-7,-10 h14 Z`} fill={F.accent} />
          <text x={clamp(gx(v), gx0 + 44, gx1 - 44)} y={gy - 21} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
            {`v₀ = ${fmt(v, 1)} km/s`}
          </text>
        </g>
      </SvgPart>
      {motion && <Btn x={W - 16 - 124} y={H - 54} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ───────────────────────── tryb „ISS”: grawitacja na orbicie i kabina ───────────────────────── */

const G0 = 9.8; // N/kg przy powierzchni
const M_JABLKA = 0.1; // kg

interface Ramka {
  x: number;
  y: number;
  w: number;
  h: number;
}

function Iss({ W }: { W: number }) {
  const scene = useScene();
  const h = clamp(Number(useSceneValue("h", 400)) || 0, 0, 2000);
  const miejsceRaw = String(useSceneValue("miejsce", "iss"));
  const miejsce = miejsceRaw === "pokoj" || miejsceRaw === "winda" ? miejsceRaw : "iss";
  const motion = scene.motion > 0;
  const szeroko = W >= 620;

  const gOrb = G0 * (RZ / (RZ + h)) ** 2;
  const proc = Math.round((gOrb / G0) * 100);
  const vOrb = Math.sqrt((gOrb / 1000) * (RZ + h)); // km/s
  const okres = (2 * Math.PI * (RZ + h)) / vOrb; // s
  const gTu = miejsce === "iss" ? gOrb : G0;
  const Fg = M_JABLKA * gTu;

  // przebieg: okrążenie stacji (8 s) albo spadek windy (1,5 s wisi + 2,6 s spada)
  const WISI = 1.5;
  const dur = miejsce === "iss" ? 8 : miejsce === "winda" ? WISI + 2.6 : 1;
  const run = useRun(`${miejsce}|${scene.step}`, dur, motion && miejsce !== "pokoj");
  const btn = runLabel(run, dur, miejsce === "iss" ? "okrążenie" : "puść windę");
  const spada = miejsce === "winda" && run.t > WISI;
  const tau = Math.max(0, run.t - WISI); // czas spadania windy, s
  const niewazkosc = miejsce === "iss" || spada;
  const nacisk = niewazkosc ? 0 : Fg;

  // ── panel Ziemi ──
  const A: Ramka = szeroko ? { x: 0, y: 64, w: W * 0.5, h: H - 64 - 8 } : { x: 0, y: 62, w: W, h: 178 };
  const Rpx = szeroko ? 78 : 54;
  const ex = szeroko ? A.x + A.w / 2 : 16 + Rpx * 1.32 + 8;
  const ey = szeroko ? A.y + Rpx * 1.35 + 14 : A.y + A.h / 2 + 4;
  const rOrb = Rpx * ((RZ + h) / RZ);
  // stacja: start u góry po prawej, obieg zgodnie z ruchem wskazówek zegara
  const fi = -Math.PI / 4 + (miejsce === "iss" ? (run.t / dur) * 2 * Math.PI : 0);
  const St = { x: ex + rOrb * Math.sin(fi), y: ey - rOrb * Math.cos(fi) };
  const doSrodka = (p: Pt) => {
    const d = Math.hypot(ex - p.x, ey - p.y) || 1;
    return { x: (ex - p.x) / d, y: (ey - p.y) / d };
  };
  const Pw = { x: ex + Rpx * Math.sin(-2.2), y: ey - Rpx * Math.cos(-2.2) }; // punkt na powierzchni (po lewej u dołu)
  const DL = Rpx * 0.62; // długość strzałki dla 100%
  const dS = doSrodka(St);
  const dP = doSrodka(Pw);
  const tx = szeroko ? ex - 110 : ex + Rpx * 1.32 + 18;
  const ty = szeroko ? ey + Rpx * 1.35 + 30 : A.y + 34;
  const bw = szeroko ? 220 : W - 16 - tx;
  const tu = miejsce === "iss" ? St : Pw;

  // ── panel kabiny ──
  const B: Ramka = szeroko ? { x: W * 0.5 + 8, y: 70, w: W * 0.5 - 24, h: H - 70 - 62 } : { x: 16, y: 250, w: W - 32, h: H - 250 - 10 };
  const kw = Math.min(szeroko ? 230 : 156, B.w - 150);
  const kx = B.x + 26;
  const ky = B.y + 6;
  const kh = B.h - 12;
  const podloga = ky + kh - 12;
  // waga na podłodze
  const wx = kx + kw * 0.5;
  const wagaW = Math.min(110, kw * 0.66);
  const talerz = podloga - 30 - (niewazkosc ? 4 : 0); // bez nacisku sprężyna wagi się rozpręża
  // jabłko: leży na wadze albo unosi się
  const rj = 13;
  const unosi = miejsce === "iss" ? 1 : spada ? Math.min(1, tau / 2.2) : 0;
  // na wadze jabłko leży na lewej części szalki – strzałka siły grawitacji mija wtedy odczyt wagi
  const jx = miejsce === "iss" ? wx - kw * 0.2 + (motion ? 3 * Math.sin(run.t * 1.6) : 0) : wx - wagaW * 0.24;
  const jy = miejsce === "iss" ? ky + kh * 0.4 + (motion ? 3 * Math.cos(run.t * 1.1) : 0) : talerz - rj - unosi * Math.min(34, kh * 0.22);
  const dlF = 44 * (Fg / (M_JABLKA * G0));
  const opadanie = spada ? 0.5 * G0 * tau * tau : 0; // m
  const przesuw = (opadanie * 9) % 36;
  const nazwa = miejsce === "pokoj" ? "Pokój na Ziemi" : miejsce === "winda" ? (spada ? "Winda spada swobodnie" : "Winda wisi na linie") : `Kabina stacji, ${Math.round(h)} km nad Ziemią`;

  const naglowek: Linia[] = [
    { t: nazwa, b: true },
    { t: `grawitacja ciągnie jabłko: ${fmt(Fg, 2)} N · waga: ${fmt(nacisk, 2)} N`, c: niewazkosc ? F.accent : F.muted, b: niewazkosc },
  ];
  if (W < 460) naglowek[1] = { ...naglowek[1]!, t: `grawitacja: ${fmt(Fg, 2)} N · waga: ${fmt(nacisk, 2)} N` };

  return (
    <>
      <Lines x={16} y={28} lines={naglowek} size={W < 460 ? 15 : 16} />

      {/* ── Ziemia i orbita w prawdziwej skali ── */}
      <SvgPart id="ziemia" anchor={[ex + Rpx * 0.3, ey + Rpx * 0.5]}>
        <circle cx={ex} cy={ey} r={Rpx} fill={C_ZIEMIA} stroke={C_BRZEG} strokeWidth={2} />
        <text x={ex} y={ey + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          Ziemia
        </text>
      </SvgPart>
      <SvgPart id="orbita" anchor={[ex + rOrb * Math.sin(1.9) + 14, ey - rOrb * Math.cos(1.9) + 12]}>
        <circle cx={ex} cy={ey} r={rOrb} fill="none" stroke={F.text} strokeOpacity={0.75} strokeWidth={1.4} strokeDasharray="4 4" />
        <circle cx={ex} cy={ey} r={rOrb} fill="none" stroke="transparent" strokeWidth={12} />
      </SvgPart>
      <SvgPart id="g-powierzchnia" anchor={[Pw.x - dP.x * 24, Pw.y - dP.y * 24]}>
        <Strzalka from={Pw} to={{ x: Pw.x + dP.x * DL, y: Pw.y + dP.y * DL }} color={C_G} width={3.2} />
        <circle cx={Pw.x} cy={Pw.y} r={4} fill={F.text} />
      </SvgPart>
      <SvgPart id="g-orbita" anchor={[St.x + dS.x * DL * 0.3 + dS.y * 26, St.y + dS.y * DL * 0.3 - dS.x * 26]}>
        <Strzalka from={St} to={{ x: St.x + dS.x * DL * (gOrb / G0), y: St.y + dS.y * DL * (gOrb / G0) }} color={C_G} width={3.2} />
      </SvgPart>
      <SvgPart id="stacja" anchor={[St.x - dS.x * 26 - dS.y * 14, St.y - dS.y * 26 + dS.x * 14]}>
        <circle cx={St.x} cy={St.y} r={13} fill="transparent" />
        {/* prędkość stacji – styczna do orbity (ten sam kolor co prędkość kuli z działa) */}
        <Strzalka from={St} to={{ x: St.x + Math.cos(fi) * 34, y: St.y + Math.sin(fi) * 34 }} color={C_V} width={3} />
        <rect x={St.x - 9} y={St.y - 2.5} width={18} height={5} rx={1.5} fill={F.light} transform={`rotate(${(fi * 180) / Math.PI} ${St.x} ${St.y})`} />
        <circle cx={St.x} cy={St.y} r={4} fill={F.text} stroke={F.ink} strokeWidth={1} />
      </SvgPart>
      {/* „tu jesteś”: miejsce, w którym stoi kabina z prawej strony */}
      <circle cx={tu.x} cy={tu.y} r={10} fill="none" stroke={F.accent} strokeWidth={2} />

      {/* porównanie przyciągania: dwa paski */}
      <g fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        <text x={tx} y={ty} fontSize={14} fontWeight={600} fill={F.text}>
          {`powierzchnia: ${fmt(G0, 1)} N/kg`}
        </text>
        <rect x={tx} y={ty + 8} width={bw} height={9} rx={3} fill={C_G} />
        <text x={tx} y={ty + 44} fontSize={14} fontWeight={600} fill={F.text}>
          {`${Math.round(h)} km wyżej: ${fmt(gOrb, 1)} N/kg`}
        </text>
        <rect x={tx} y={ty + 52} width={bw} height={9} rx={3} fill={F.line} />
        <rect x={tx} y={ty + 52} width={bw * (gOrb / G0)} height={9} rx={3} fill={C_G} />
        <text x={tx} y={ty + 86} fontSize={15} fontWeight={700} fill={F.accent}>
          {`to wciąż ok. ${proc}%`}
        </text>
        {(szeroko || miejsce === "iss") && (
          <text x={tx} y={ty + 108} fontSize={13} fill={F.muted}>
            {`${fmt(vOrb, 1)} km/s · obieg ${czas(okres)}`}
          </text>
        )}
      </g>

      {/* ── kabina ── */}
      {/* szyb windy: znaczniki ścian uciekają w górę, gdy winda spada */}
      {miejsce === "winda" && (
        <g>
          {Array.from({ length: Math.ceil(kh / 36) + 2 }, (_, i) => {
            const y = ky + kh + 30 - i * 36 - przesuw;
            if (y < B.y - 6 || y > ky + kh + 6) return null;
            return (
              <g key={i}>
                <line x1={kx - 22} y1={y} x2={kx - 8} y2={y} stroke={F.dim} strokeWidth={2.5} />
                <line x1={kx + kw + 8} y1={y} x2={kx + kw + 22} y2={y} stroke={F.dim} strokeWidth={2.5} />
              </g>
            );
          })}
          {!spada && <line x1={kx + kw / 2} y1={B.y - 6} x2={kx + kw / 2} y2={ky} stroke={F.metal} strokeWidth={2.5} />}
        </g>
      )}
      <SvgPart id="kabina" anchor={[kx + kw / 2 + 8, ky + 22]}>
        <rect x={kx} y={ky} width={kw} height={kh} rx={miejsce === "iss" ? 26 : 6} fill={F.panel} stroke={F.metal} strokeWidth={2.5} />
        {miejsce !== "iss" && <line x1={kx} y1={podloga} x2={kx + kw} y2={podloga} stroke={F.metal} strokeWidth={2} />}
        {miejsce === "iss" && (
          <>
            {/* okno z widokiem na Ziemię */}
            <circle cx={kx + kw - 34} cy={ky + 36} r={17} fill={C_ZIEMIA} stroke={F.metal} strokeWidth={2} />
            <path d={`M${kx + kw - 49},${ky + 42} q15,-12 30,0`} fill="none" stroke={F.cold} strokeWidth={2} />
          </>
        )}
        {miejsce === "pokoj" && (
          <>
            <rect x={kx + kw - 50} y={ky + 18} width={32} height={38} rx={2} fill="none" stroke={F.metal} strokeWidth={1.6} />
            <line x1={kx + kw - 34} y1={ky + 18} x2={kx + kw - 34} y2={ky + 56} stroke={F.metal} strokeWidth={1.2} />
          </>
        )}
      </SvgPart>
      <SvgPart id="waga" anchor={[wx + wagaW / 2 + 14, podloga - 14]}>
        <rect x={wx - wagaW / 2} y={talerz} width={wagaW} height={5} rx={2} fill={F.metal} />
        <line x1={wx} y1={talerz + 5} x2={wx} y2={podloga - 22} stroke={F.metal} strokeWidth={3} />
        <rect x={wx - wagaW / 2 + 6} y={podloga - 22} width={wagaW - 12} height={22} rx={4} fill={F.ink} stroke={F.metal} strokeWidth={1.6} />
        <text x={wx + wagaW * 0.16} y={podloga - 6} textAnchor="middle" fontSize={14} fontWeight={700} fill={niewazkosc ? F.accent : F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${fmt(nacisk, 2)} N`}
        </text>
      </SvgPart>
      {!niewazkosc && (
        <SvgPart id="sila-reakcji" anchor={[jx + 30, jy - dlF - 8]}>
          <Strzalka from={{ x: jx + 7, y: jy }} to={{ x: jx + 7, y: jy - dlF }} color={F.accent} width={3.2} />
        </SvgPart>
      )}
      <SvgPart id="sila-grawitacji" anchor={niewazkosc ? [jx + 28, jy + dlF * 0.75] : [jx - 31, jy + dlF * 0.75]}>
        <Strzalka from={{ x: jx - (niewazkosc ? 0 : 7), y: jy }} to={{ x: jx - (niewazkosc ? 0 : 7), y: jy + dlF }} color={C_G} width={3.2} />
      </SvgPart>
      <SvgPart id="jablko" anchor={[jx - 20, jy - 26]}>
        <circle cx={jx} cy={jy} r={rj} fill={C_JABLKO} fillOpacity={0.92} stroke={F.ink} strokeWidth={1.2} />
        <path d={`M${jx},${jy - rj + 2} q2,-7 7,-8`} fill="none" stroke={F.mint} strokeWidth={2.2} strokeLinecap="round" />
      </SvgPart>

      {/* objaśnienie strzałek przy kabinie */}
      <Lines
        x={kx + kw + 34}
        y={szeroko ? ky + kh * 0.5 : ky + 22}
        size={13}
        gap={19}
        lines={[
          { t: "↓ grawitacja", c: C_G, b: true },
          { t: `${fmt(Fg, 2)} N`, c: C_G },
          ...(niewazkosc ? [{ t: "nic nie naciska", c: F.accent, b: true }, { t: "na wagę", c: F.accent, b: true }] : [{ t: "↑ waga pcha", c: F.accent, b: true }, { t: `${fmt(nacisk, 2)} N`, c: F.accent }]),
          ...(miejsce === "winda" && spada ? [{ t: `spadła ${fmt(opadanie, 0)} m`, c: F.muted }] : []),
        ]}
      />

      {motion && miejsce !== "pokoj" && <Btn x={W - 16 - 140} y={H - 52} w={140} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function DzialoNewtona() {
  const tryb = String(useSceneValue("tryb", "dzialo"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "iss" ? "Grawitacja na orbicie i kabina w stanie nieważkości" : "Działo Newtona: tor kuli wystrzelonej ze szczytu góry"}>
      {tryb === "iss" ? <Iss W={W} /> : <Dzialo W={W} />}
    </SvgStage>
  );
}
