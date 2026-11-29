/**
 * Scena SVG zespołu C8: alkany (metan, etan, propan, butan) i alkohole (metanol, etanol).
 *
 * Ta sama cząsteczka w dwóch zapisach, z płynnym przejściem: „wzor” – wzór strukturalny jak w lekcji (płasko,
 * wiązania pod kątem 90°, od C zawsze 4 kreski, od H jedna, od O dwie) i „model” – model kulkowo-pręcikowy
 * (czarne kulki C, białe H, czerwona O) w rzucie przestrzennym: wiązania wokół węgla co ok. 109,5°, łańcuch
 * węglowy to zygzak. Geometria modelu liczona z długości wiązań (C–C 1,54 Å, C–H 1,09 Å, C–O 1,43 Å, O–H 0,96 Å)
 * i kąta czworościanu. Suwak `n` dokłada kolejne grupy –CH₂– (szereg homologiczny), skala rysunku jest stała,
 * więc widać, jak łańcuch rośnie. Przełącznik `oh` zamienia skrajny atom H na grupę –OH (metan → metanol,
 * etan → etanol). Panel: wzór sumaryczny, półstrukturalny, wzór ogólny CₙH₂ₙ₊₂ z rachunkiem 2n + 2, liczba wiązań
 * (albo kulek i łączników w modelu), stan skupienia w 20 °C i temperatura wrzenia.
 *
 * Elementy (`parts`): "atom-c", "atom-h", "wiazania", "grupa-oh", "wzor-sumaryczny", "wzor-polstrukturalny",
 *   "wzor-ogolny", "licznik", "wlasciwosci".
 * Klucze stanu: n (1–4), oh (false; działa dla n = 1 i 2), widok ("wzor" | "model"),
 *   liczenie (false – w zapisie „wzor” wyróżnia 2n atomów H nad i pod węglami oraz 2 atomy H na końcach),
 *   zagadka (false – w modelu zamiast liczby kulek i łączników: „policz…”; gdy lekcja o to pyta w zadaniu).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, ciemnyTekst, clamp, kolorPierwiastka, lerp } from "./svg-wspolne";
import { Tx, useSzeroko } from "./wieza-destylacyjna-i-spalanie-wspolne";

type V3 = [number, number, number];
type Rola = "c" | "bok" | "koniec" | "o" | "ho";
interface At {
  el: "C" | "H" | "O";
  rola: Rola;
  /** płaski wzór strukturalny (jednostka = odstęp sąsiednich symboli) */
  f: [number, number];
  /** model przestrzenny (Å) */
  m: V3;
  /** skrajny H po prawej – to on ustępuje miejsca grupie –OH */
  prawy?: boolean;
}

const CC = 1.54;
const CH = 1.09;
const CO = 1.43;
const OH = 0.96;
const POL = (54.75 * Math.PI) / 180; // połowa kąta czworościanu
const DX = CC * Math.sin(POL);
const DY = CC * Math.cos(POL);
const par = (i: number) => ((i % 2) + 2) % 2;
const wezel = (i: number): V3 => [DX * i, par(i) * DY, 0];

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const unit = (a: V3): V3 => mul(a, 1 / (len(a) || 1));
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** obrót wektora v wokół osi k (jednostkowej) o kąt t – wzór Rodriguesa */
function obroc(v: V3, k: V3, t: number): V3 {
  const c = Math.cos(t);
  const s = Math.sin(t);
  return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c)));
}

/** Atomy i wiązania cząsteczki CₙH₂ₙ₊₂ albo CₙH₂ₙ₊₁OH. */
function budowa(n: number, oh: boolean): { at: At[]; wi: [number, number][] } {
  const at: At[] = [];
  const wi: [number, number][] = [];
  for (let i = 0; i < n; i++) at.push({ el: "C", rola: "c", f: [i, 0], m: wezel(i) });
  for (let i = 0; i < n - 1; i++) wi.push([i, i + 1]);
  const dodajH = (ci: number, d: V3, f: [number, number], rola: Rola, prawy = false) => {
    at.push({ el: "H", rola, f, m: add(at[ci]!.m, mul(unit(d), CH)), prawy });
    wi.push([ci, at.length - 1]);
  };
  /** para H poza płaszczyzną łańcucha: górny (na rysunku nad C) i dolny */
  const para = (ci: number, d1: V3, d2: V3) => {
    const [g, d] = d1[1] >= d2[1] ? [d1, d2] : [d2, d1];
    dodajH(ci, g, [ci, -1], "bok");
    dodajH(ci, d, [ci, 1], "bok");
  };
  const zew = (e: number, sasiad: V3): { wPl: V3; boki: [V3, V3] } => {
    // skrajny węgiel: jeden H w płaszczyźnie (przedłużenie zygzaka), dwa obrócone o ±120° wokół osi wiązania
    const C0 = at[e]!.m;
    const os = unit(sub(sasiad, C0));
    const ciag = e === 0 ? wezel(-1) : wezel(e + 1);
    const wPl = unit(sub(ciag, C0));
    return { wPl, boki: [obroc(wPl, os, (2 * Math.PI) / 3), obroc(wPl, os, (-2 * Math.PI) / 3)] };
  };
  if (n === 1) {
    // metan: „sąsiad” wirtualny po prawej – tam stoi prawy H (albo grupa –OH)
    const prawo = unit(sub(wezel(1), wezel(0)));
    const { wPl, boki } = zew(0, wezel(1));
    dodajH(0, wPl, [-1, 0], "koniec");
    para(0, boki[0], boki[1]);
    if (!oh) dodajH(0, prawo, [1, 0], "koniec", true);
    else dodajOH(0, prawo, 1);
  } else {
    const L = zew(0, wezel(1));
    dodajH(0, L.wPl, [-1, 0], "koniec");
    para(0, L.boki[0], L.boki[1]);
    for (let i = 1; i < n - 1; i++) {
      const u = unit(sub(wezel(i - 1), wezel(i)));
      const v = unit(sub(wezel(i + 1), wezel(i)));
      const b = unit(add(u, v));
      const z: V3 = [0, 0, 1];
      para(i, add(mul(b, -Math.cos(POL)), mul(z, Math.sin(POL))), add(mul(b, -Math.cos(POL)), mul(z, -Math.sin(POL))));
    }
    const P = zew(n - 1, wezel(n - 2));
    para(n - 1, P.boki[0], P.boki[1]);
    if (!oh) dodajH(n - 1, P.wPl, [n, 0], "koniec", true);
    else dodajOH(n - 1, P.wPl, n);
  }
  function dodajOH(ci: number, d: V3, fx: number) {
    const O = add(at[ci]!.m, mul(unit(d), CO));
    at.push({ el: "O", rola: "o", f: [fx, 0], m: O });
    wi.push([ci, at.length - 1]);
    // H przy tlenie: dalej zygzakiem (kąt C–O–H ok. 108°)
    const dH = unit(sub(wezel(fx + 1), wezel(fx)));
    at.push({ el: "H", rola: "ho", f: [fx + 1, 0], m: add(O, mul(dH, OH)) });
    wi.push([at.length - 2, at.length - 1]);
  }
  return { at, wi };
}

/** Rzut modelu: obrót wokół osi pionowej i poziomej (widać zygzak i atomy H przed i za płaszczyzną). */
const RY = (-26 * Math.PI) / 180;
const RX = (16 * Math.PI) / 180;
function rzut(p: V3): { x: number; y: number; z: number } {
  const x1 = p[0] * Math.cos(RY) + p[2] * Math.sin(RY);
  const z1 = -p[0] * Math.sin(RY) + p[2] * Math.cos(RY);
  const y2 = p[1] * Math.cos(RX) - z1 * Math.sin(RX);
  const z2 = p[1] * Math.sin(RX) + z1 * Math.cos(RX);
  return { x: x1, y: -y2, z: z2 };
}

const F_KROK = 1.35; // odstęp symboli we wzorze płaskim (w Å rysunku – podobna wielkość jak model)
const NAZWY = ["metan", "etan", "propan", "butan"];
const TWRZ = ["−162", "−89", "−42", "−0,5"];
const UWAGI = ["lżejszy od powietrza", "składnik gazu ziemnego", "łatwo skroplić pod ciśnieniem", "skrapla się już pod małym ciśnieniem"];
const R_KULI: Record<string, number> = { C: 0.42, O: 0.4, H: 0.27 };

function bbox(pts: { x: number; y: number }[]) {
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
}

function liczebnik(n: number, [jeden, dwa, piec]: [string, string, string]) {
  if (n === 1) return jeden;
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? dwa : piec;
}

export default function AlkanyIAlkohole() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const n = clamp(Math.round(Number(useSceneValue("n", 1)) || 1), 1, 4);
  const ohChce = !!useSceneValue("oh", false);
  const oh = ohChce && n <= 2;
  const model = String(useSceneValue("widok", "wzor")) === "model";
  const liczenie = !!useSceneValue("liczenie", false) && !oh;
  const zagadka = !!useSceneValue("zagadka", false);
  const anim = scene.motion > 0;
  const [kM, kOH] = useTween([model ? 1 : 0, oh ? 1 : 0], 6, anim);
  const k = kM ?? (model ? 1 : 0);
  const ko = kOH ?? (oh ? 1 : 0);

  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22;
  const area = wide ? { x: 16, y: 40, w: 524, h: 360 } : { x: 14, y: 14, w: 532, h: 244 };

  // obie wersje cząsteczki (z H i z –OH) – do płynnego przejścia; skala stała (dobrana do butanu)
  const bH = useMemo(() => budowa(n, false), [n]);
  const bO = useMemo(() => (n <= 2 ? budowa(n, true) : null), [n]);
  const sc = useMemo(() => {
    const b4 = budowa(4, false);
    const fl = bbox(b4.at.map((a) => ({ x: a.f[0] * F_KROK, y: a.f[1] * F_KROK })));
    const md = bbox(b4.at.map((a) => rzut(a.m)));
    const w = Math.max(fl.x1 - fl.x0, md.x1 - md.x0) + 1.2;
    const h = Math.max(fl.y1 - fl.y0, md.y1 - md.y0) + 1.0;
    return Math.min(area.w / w, area.h / h);
  }, [area.w, area.h]);

  // położenia na ekranie: wzór płaski ↔ model, wyśrodkowane w polu rysunku
  const ekran = (b: { at: At[] }) => {
    const fl = b.at.map((a) => ({ x: a.f[0] * F_KROK, y: a.f[1] * F_KROK }));
    const md = b.at.map((a) => rzut(a.m));
    const bf = bbox(fl);
    const bm = bbox(md);
    const cx = area.x + area.w / 2;
    const cy = area.y + area.h / 2;
    return b.at.map((a, i) => {
      const xf = cx + (fl[i]!.x - (bf.x0 + bf.x1) / 2) * sc;
      const yf = cy + (fl[i]!.y - (bf.y0 + bf.y1) / 2) * sc;
      const xm = cx + (md[i]!.x - (bm.x0 + bm.x1) / 2) * sc;
      const ym = cy + (md[i]!.y - (bm.y0 + bm.y1) / 2) * sc;
      return { x: lerp(xf, xm, k), y: lerp(yf, ym, k), z: md[i]!.z };
    });
  };
  const pH = ekran(bH);
  const pO = bO ? ekran(bO) : null;
  // przejście H → OH: atomy wspólne (C i boczne H) przesuwają się między położeniami obu wersji
  type Rys = { el: string; rola: Rola; x: number; y: number; z: number; op: number };
  const rys: Rys[] = [];
  const wiaz: { a: Rys; b: Rys; op: number }[] = [];
  // w wersji z –OH atomy mają te same numery co w wersji z H, tylko zamiast ostatniego (prawego H) są O i H
  const idxH: number[] = [];
  const prawyH = bH.at.findIndex((a) => a.prawy);
  bH.at.forEach((a, i) => {
    const p = pH[i]!;
    if (a.prawy) {
      idxH[i] = ko < 0.999 ? rys.push({ el: "H", rola: "koniec", ...p, op: 1 - ko }) - 1 : -1;
      return;
    }
    const q = pO ? pO[i]! : p;
    idxH[i] = rys.push({ el: a.el, rola: a.rola, x: lerp(p.x, q.x, ko), y: lerp(p.y, q.y, ko), z: p.z, op: 1 }) - 1;
  });
  bH.wi.forEach(([a, b]) => {
    const A = idxH[a] ?? -1;
    const B = idxH[b] ?? -1;
    if (A >= 0 && B >= 0) wiaz.push({ a: rys[A]!, b: rys[B]!, op: b === prawyH ? 1 - ko : 1 });
  });
  if (bO && pO && ko > 0.001) {
    const iO = bO.at.findIndex((a) => a.rola === "o");
    const iHO = bO.at.findIndex((a) => a.rola === "ho");
    const o = rys[rys.push({ el: "O", rola: "o", ...pO[iO]!, op: ko }) - 1]!;
    const ho = rys[rys.push({ el: "H", rola: "ho", ...pO[iHO]!, op: ko }) - 1]!;
    const cOst = rys[idxH[n - 1]!]!;
    wiaz.push({ a: cOst, b: o, op: ko });
    wiaz.push({ a: o, b: ho, op: ko });
  }

  // ── rysunek ──
  const fsL = clamp(sc * 0.5, 22, wide ? 40 : 34); // litery wzoru płaskiego
  const przerwa = fsL * 0.5 * (1 - k); // kreska nie wchodzi na literę
  const szer = clamp(sc * 0.09, 2.5, 6);

  const kolorLitery = (r: Rys) => (liczenie && r.rola === "koniec" ? C.accent : r.el === "O" || r.rola === "ho" ? kolorPierwiastka("O") : C.text);
  const kula = (r: Rys, i: number) => {
    const rr = (R_KULI[r.el] ?? 0.3) * sc;
    const fill = kolorPierwiastka(r.el);
    return (
      <g key={i} opacity={r.op}>
        {k > 0.02 && (
          <g opacity={k}>
            <circle cx={r.x} cy={r.y} r={rr} fill={fill} stroke={r.el === "C" ? "rgba(255,255,255,0.6)" : "rgba(13,12,24,0.55)"} strokeWidth={1.4} />
            {rr > 11 && (
              <text x={r.x} y={r.y} dy="0.35em" textAnchor="middle" fontSize={clamp(rr * 0.95, 11, 24)} fontWeight={700} fill={ciemnyTekst(fill) ? C.ink : C.text} fontFamily={FONT}>
                {r.el}
              </text>
            )}
          </g>
        )}
        {k < 0.98 && (
          <text x={r.x} y={r.y} dy="0.36em" textAnchor="middle" fontSize={fsL} fontWeight={r.el === "C" ? 750 : 600} fill={kolorLitery(r)} fontFamily={FONT} opacity={1 - k}>
            {r.el}
          </text>
        )}
        {liczenie && k < 0.5 && r.rola === "koniec" && <circle cx={r.x} cy={r.y} r={fsL * 0.62} fill="none" stroke={C.accent} strokeWidth={2} opacity={1 - 2 * k} />}
      </g>
    );
  };
  const kreska = (w: { a: Rys; b: Rys; op: number }, i: number) => {
    const dx = w.b.x - w.a.x;
    const dy = w.b.y - w.a.y;
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L;
    const uy = dy / L;
    const g = Math.min(przerwa, L * 0.35);
    return <line key={i} x1={w.a.x + ux * g} y1={w.a.y + uy * g} x2={w.b.x - ux * g} y2={w.b.y - uy * g} stroke={k > 0.5 ? "rgba(235,238,255,0.72)" : C.muted} strokeWidth={lerp(2.2, szer, k)} strokeLinecap="round" opacity={w.op} />;
  };

  const hs = rys.map((r, i) => ({ r, i })).filter(({ r }) => r.el === "H" && r.rola !== "ho");
  const cs = rys.map((r, i) => ({ r, i })).filter(({ r }) => r.el === "C");
  const ohs = rys.map((r, i) => ({ r, i })).filter(({ r }) => r.rola === "o" || r.rola === "ho");
  const pozaPrzod = (a: { r: Rys }, b: { r: Rys }) => a.r.z - b.r.z;

  // ── liczby i nazwy ──
  const nH = oh ? 2 * n + 2 : 2 * n + 2; // alkohol też ma 2n + 2 atomów H (jeden w grupie –OH)
  const nazwa = oh ? (n === 1 ? "metanol" : "etanol") : NAZWY[n - 1]!;
  const sum = oh ? (n === 1 ? "CH_{3}OH" : "C_{2}H_{5}OH") : n === 1 ? "CH_{4}" : `C_{${n}}H_{${2 * n + 2}}`;
  const pol = oh ? (n === 1 ? "CH_{3}–OH" : "CH_{3}–CH_{2}–OH") : n === 1 ? "CH_{4}" : ["CH_{3}", ...Array.from({ length: n - 2 }, () => "CH_{2}"), "CH_{3}"].join("–");
  const nCC = n - 1;
  const nCH = oh ? 2 * n + 1 : 2 * n + 2;
  const lacz = nCC + nCH + (oh ? 2 : 0);
  const stan = oh ? "ciecz" : "gaz";
  const tw = oh ? (n === 1 ? "65" : "78") : TWRZ[n - 1]!;
  const uwaga = oh ? "miesza się z wodą w każdym stosunku" : UWAGI[n - 1]!;

  // panel
  const P = wide ? { x: 566, y: 40, w: 360 } : { x: 14, y: 328, w: 532 };
  const big = wide ? 46 : 40;
  const dyL = fs * (wide ? 1.75 : 1.4);
  const y1 = P.y + big * 0.85;
  const yPol = y1 + dyL * (wide ? 1.15 : 1.05);
  const yOg = yPol + dyL;
  const yLicz = yOg + dyL;
  const yWl = yLicz + fs * 1.3 + dyL * (wide ? 1.1 : 1.0);

  const notka = model ? (n >= 3 ? "w przestrzeni łańcuch C to zygzak" : "wiązania wokół C co ok. 109,5°") : liczenie ? `2 · ${n} (nad i pod C) + 2 (końce) = ${nH}` : oh ? "grupa –OH zamiast jednego atomu H" : "od C zawsze 4 kreski, od H – 1";

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${nazwa}: ${model ? "model kulkowo-pręcikowy" : "wzór strukturalny"}.`}>
      <rect x={area.x - 6} y={area.y - 8} width={area.w + 12} height={area.h + 16} rx={16} fill={C.panel} stroke={C.line} />
      <text x={area.x + 6} y={area.y + fs * 0.9} fontSize={fs} fill={C.muted} fontFamily={FONT}>
        {model ? "model kulkowo-pręcikowy" : "wzór strukturalny"}
      </text>
      <SvgPart id="wiazania">{wiaz.map(kreska)}</SvgPart>
      <SvgPart id="atom-h" anchor={hs.length ? [hs[0]!.r.x - 26, hs[0]!.r.y - 22] : undefined}>
        {[...hs].sort(pozaPrzod).map(({ r, i }) => kula(r, i))}
      </SvgPart>
      <SvgPart id="atom-c" anchor={cs.length ? [cs[0]!.r.x + 22, cs[0]!.r.y + 30] : undefined}>
        {[...cs].sort(pozaPrzod).map(({ r, i }) => kula(r, i))}
      </SvgPart>
      {ohs.length > 0 && (
        <SvgPart id="grupa-oh" anchor={[ohs[0]!.r.x + 10, ohs[0]!.r.y - 40]}>
          {ohs.map(({ r, i }) => kula(r, i))}
          {ko > 0.5 && (() => {
            const xs = ohs.map(({ r }) => r.x);
            const ys = ohs.map(({ r }) => r.y);
            const m = fsL * 0.75;
            return <rect x={Math.min(...xs) - m} y={Math.min(...ys) - m} width={Math.max(...xs) - Math.min(...xs) + 2 * m} height={Math.max(...ys) - Math.min(...ys) + 2 * m} rx={m} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="6 5" opacity={(ko - 0.5) * 2} />;
          })()}
        </SvgPart>
      )}
      <text x={area.x + area.w / 2} y={area.y + area.h + fs * (wide ? 2.4 : 1.9)} textAnchor="middle" fontSize={fs} fill={liczenie && !model ? C.accent : C.muted} fontFamily={FONT}>
        {notka}
      </text>

      {/* ── panel ── */}
      <SvgPart id="wzor-sumaryczny" anchor={[P.x + P.w - 24, P.y + 6]}>
        <rect x={P.x} y={P.y - 8} width={P.w} height={big + 8} fill="transparent" />
        <Tx x={P.x} y={y1} s={sum} size={big} weight={750} />
        <text x={P.x + P.w} y={y1} textAnchor="end" fontSize={fs * 1.25} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {nazwa}
        </text>
      </SvgPart>
      <SvgPart id="wzor-polstrukturalny" anchor={[P.x + P.w - 24, yPol - fs * 1.2]}>
        <text x={P.x} y={yPol} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {wide ? "półstrukturalny:" : "półstr.:"}
        </text>
        <Tx x={P.x + (wide ? fs * 7.6 : fs * 4.4)} y={yPol} s={pol} size={fs * 1.05} weight={650} />
      </SvgPart>
      <SvgPart id="wzor-ogolny" anchor={[P.x + P.w - 24, yOg - fs * 1.2]}>
        {oh ? (
          <Tx x={P.x} y={yOg} s={`${n === 1 ? "metan" : "etan"}, w którym H → –OH`} size={fs} color={C.text} />
        ) : (
          <Tx x={P.x} y={yOg} s={`C_{n}H_{2n+2}:  2 · ${n} + 2 = ${2 * n + 2} atomów H`} size={fs} color={C.text} />
        )}
      </SvgPart>
      <SvgPart id="licznik" anchor={[P.x + P.w - 24, yLicz - fs * 1.2]}>
        {model && zagadka ? (
          <>
            <text x={P.x} y={yLicz} fontSize={fs} fill={C.text} fontFamily={FONT}>
              policz kulki każdego koloru
            </text>
            <text x={P.x} y={yLicz + fs * 1.3} fontSize={fs} fill={C.muted} fontFamily={FONT}>
              i łączniki między nimi
            </text>
          </>
        ) : model ? (
          <>
            <text x={P.x} y={yLicz} fontSize={fs} fill={C.text} fontFamily={FONT}>
              kulki: {n} {liczebnik(n, ["czarna", "czarne", "czarnych"])}
              {oh ? ", 1 czerwona" : ""}, {nCH + (oh ? 1 : 0)} {liczebnik(nCH + (oh ? 1 : 0), ["biała", "białe", "białych"])}
            </text>
            <text x={P.x} y={yLicz + fs * 1.3} fontSize={fs} fill={C.muted} fontFamily={FONT}>
              łączniki (wiązania): {lacz}
            </text>
          </>
        ) : (
          <>
            <Tx x={P.x} y={yLicz} s={oh ? `C–C: ${nCC} · C–H: ${nCH}` : `wiązania C–C: ${nCC}`} size={fs} color={C.text} />
            <Tx x={P.x} y={yLicz + fs * 1.3} s={oh ? "C–O: 1 · O–H: 1" : `wiązania C–H: ${nCH}`} size={fs} color={C.text} />
          </>
        )}
      </SvgPart>
      <SvgPart id="wlasciwosci" anchor={[P.x + P.w - 24, yWl - fs * 1.2]}>
        <text x={P.x} y={yWl} fontSize={fs} fill={C.text} fontFamily={FONT}>
          w 20 °C: <tspan fontWeight={700}>{stan}</tspan>
          <tspan fill={C.muted}> · wrze w ok. {tw} °C</tspan>
        </text>
        <text x={P.x} y={yWl + fs * 1.3} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {uwaga}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
