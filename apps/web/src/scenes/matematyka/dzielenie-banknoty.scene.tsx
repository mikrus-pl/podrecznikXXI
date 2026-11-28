/**
 * Dzielenie pisemne jako sprawiedliwy podział pieniędzy (SVG).
 *
 * Po lewej pieniądze: u góry koperta (banknoty 100 zł, 10 zł i monety 1 zł w kolorach rzędów), niżej kupki osób.
 * Po prawej ten sam podział zapisany sposobem kreskowym – cyfry ilorazu nad kreską, pod dzielną kolejne odejmowania.
 * Zaczynamy od największych banknotów: rozdajemy po równo, a to, czego nie da się rozdać, rozmieniamy
 * (1 banknot 100 zł → 10 banknotów 10 zł, 1 banknot 10 zł → 10 monet 1 zł) i dokładamy do następnego rzędu.
 * Gdy w rzędzie nie wystarcza na jedną sztukę dla każdego, w ilorazie staje zero (albo – na samym początku – nic).
 *
 * Elementy (id → YAML `parts`): koperta, osoby, zapis, iloraz, reszta.
 * Stan (`params` / `state` / `controls`):
 *   zadanie – "738:3" (dzielna do 4 cyfr, dzielnik jednocyfrowy),
 *   krok    – ile zdarzeń już wykonano; zdarzenia idą na przemian: rozdaj rząd, rozmień resztę (i spisz następną cyfrę).
 * Kliknięcie koperty albo przycisku wykonuje następne zdarzenie (przestawia suwak `krok`).
 */
import { useEffect, useMemo, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { RZAD, ease, lerp, odmiana, seg, useKrok } from "./slupek-z-klockami-wspolne";

const H = 440;
const POOL_Y = 34;
const POOL_H = 136;
const PILE_Y = 194;
const PILE_H = 136;

type Formy = readonly [string, string, string];
const RZAD_FORMY: Formy[] = [
  ["jedność", "jedności", "jedności"],
  ["dziesiątka", "dziesiątki", "dziesiątek"],
  ["setka", "setki", "setek"],
  ["tysiąc", "tysiące", "tysięcy"],
];
const RZAD_BIERNIK: Formy[] = [
  ["jedność", "jedności", "jedności"],
  ["dziesiątkę", "dziesiątki", "dziesiątek"],
  ["setkę", "setki", "setek"],
  ["tysiąc", "tysiące", "tysięcy"],
];
const RZAD_NAD = ["jednościami", "dziesiątkami", "setkami", "tysiącami"];

/* ───────────────────────── model rachunku ───────────────────────── */

interface Komorka {
  col: number;
  ch: string;
  t0: number;
}
interface Wiersz {
  cells: Komorka[];
  minus: boolean;
  t0: number;
}
interface Model {
  dzielna: number;
  n: number;
  m: number;
  D: number[];
  q: number[];
  cur: number[];
  rozdane: number[];
  reszta: number[];
  pisz: boolean[];
  /** w którym wierszu drabinki (−1 = sama dzielna) stoi liczba dzielona w rzędzie k */
  gdzie: number[];
  wiersze: Wiersz[];
  iloraz: number;
  N: number;
}

function buduj(zadanie: string): Model {
  const mm = /^\s*(\d{1,4})\s*[:÷/]\s*([2-9])\s*$/.exec(zadanie);
  const dzielna = mm ? Number(mm[1]) : 738;
  const n = mm ? Number(mm[2]) : 3;
  const D = String(dzielna)
    .split("")
    .map((c) => Number(c));
  const m = D.length;
  const q: number[] = [];
  const cur: number[] = [];
  const rozdane: number[] = [];
  const reszta: number[] = [];
  const pisz: boolean[] = [];
  const gdzie: number[] = [];
  const wiersze: Wiersz[] = [];
  let r = 0;
  let zaczete = false;
  let wiersz = -1;
  for (let k = 0; k < m; k++) {
    cur[k] = r * 10 + D[k]!;
    q[k] = Math.floor(cur[k]! / n);
    rozdane[k] = q[k]! * n;
    if (q[k]! > 0 || zaczete || k === m - 1) {
      pisz[k] = true;
      zaczete = true;
    } else pisz[k] = false;
    gdzie[k] = wiersz;
    r = cur[k]! - rozdane[k]!;
    reszta[k] = r;
    if (q[k]! > 0) {
      const s = String(rozdane[k]);
      wiersze.push({ minus: true, t0: 2 * k + 0.86, cells: s.split("").map((ch, i) => ({ col: k - (s.length - 1) + i, ch, t0: 2 * k + 0.86 })) });
      wiersze.push({ minus: false, t0: 2 * k + 0.93, cells: [{ col: k, ch: String(r), t0: 2 * k + 0.93 }] });
      wiersz = wiersze.length - 1;
    }
    if (k < m - 1 && wiersz >= 0) wiersze[wiersz]!.cells.push({ col: k + 1, ch: String(D[k + 1]), t0: 2 * k + 1 + 0.55 });
  }
  return { dzielna, n, m, D, q, cur, rozdane, reszta, pisz, gdzie, wiersze, iloraz: Math.floor(dzielna / n), N: 2 * m - 1 };
}

/* ───────────────────────── pieniądze: kształty i miejsca ───────────────────────── */

/** Rozmiar podstawowy sztuki danego rzędu (0 = moneta 1 zł). */
const rozmiar = (rzad: number): [number, number] => (rzad === 0 ? [10, 10] : rzad === 1 ? [22, 12] : rzad === 2 ? [30, 16] : [34, 18]);

interface Siatka {
  x: number;
  y: number;
  cols: number;
  s: number;
  pw: number;
  ph: number;
}
/** Siatka, która mieści `cap` sztuk w prostokącie i daje jak największą skalę (najwyżej 1). */
function siatka(cap: number, rzad: number, x: number, y: number, w: number, h: number): Siatka {
  const [iw, ih] = rozmiar(rzad);
  const gap = 2.5;
  let best = { cols: 1, s: 0 };
  for (let cols = 1; cols <= Math.max(1, cap); cols++) {
    const rows = Math.ceil(Math.max(1, cap) / cols);
    const s = Math.min(1, (w - 6) / (cols * (iw + gap)), (h - 4) / (rows * (ih + gap)));
    if (s > best.s + 1e-6) best = { cols, s };
  }
  const rows = Math.ceil(Math.max(1, cap) / best.cols);
  const pw = (iw + gap) * best.s;
  const ph = (ih + gap) * best.s;
  return { x: x + (w - best.cols * pw) / 2, y: y + (h - rows * ph) / 2, cols: best.cols, s: best.s, pw, ph };
}
const wSiatce = (g: Siatka, idx: number): [number, number] => [g.x + (idx % g.cols) * g.pw, g.y + Math.floor(idx / g.cols) * g.ph];

interface Sztuka {
  key: string;
  rzad: number;
  x: number;
  y: number;
  s: number;
  o: number;
  ring?: boolean;
}

function RysujSztuke({ k }: { k: Sztuka }) {
  const kolor = RZAD[Math.min(k.rzad, 3)]!.kolor;
  const [w, h] = rozmiar(k.rzad);
  return (
    <g transform={`translate(${k.x.toFixed(2)} ${k.y.toFixed(2)}) scale(${k.s.toFixed(3)})`} opacity={k.o} pointerEvents="none">
      {k.rzad === 0 ? (
        <circle cx={5} cy={5} r={4.6} fill={kolor} stroke="rgba(10,9,26,0.6)" strokeWidth={0.8} />
      ) : (
        <>
          <rect width={w} height={h} rx={2.2} fill={kolor} stroke="rgba(10,9,26,0.6)" strokeWidth={0.8} />
          <rect x={2} y={2} width={w - 4} height={h - 4} rx={1.2} fill="none" stroke="rgba(10,9,26,0.28)" strokeWidth={0.6} />
          <text x={w / 2} y={h / 2 + 3} textAnchor="middle" fontSize={k.rzad === 1 ? 8 : 9} fontWeight={800} fill="rgba(10,9,26,0.78)" fontFamily={FONT}>
            {10 ** k.rzad}
          </text>
        </>
      )}
      {k.ring && <rect x={-2} y={-2} width={w + 4} height={h + 4} rx={k.rzad === 0 ? 7 : 3.5} fill="none" stroke={P.accent} strokeWidth={1.5} />}
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function DzielenieBanknoty() {
  const scene = useScene();
  const zadanie = String(useSceneValue("zadanie", "738:3"));
  const krokZadany = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 620);

  const mdl = useMemo(() => buduj(zadanie), [zadanie]);
  const { n, m, D, q, cur, rozdane, reszta, N } = mdl;
  const krok = Math.min(N, krokZadany);
  const t = useKrok(krok, scene.motion > 0, zadanie);

  const poprzednie = useRef(zadanie);
  const { step, setValue } = scene;
  useEffect(() => {
    if (poprzednie.current === zadanie) return;
    poprzednie.current = zadanie;
    if (step < 0) setValue("krok", 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zadanie]);

  const rzad = (k: number) => m - 1 - k; // rząd dziesiętny nominału k (0 = jedności)
  const wTrakcie = t < krok;
  const biezace = Math.min(N - 1, Math.floor(t + 1e-6));
  const koniec = !wTrakcie && krok >= N;
  const sel = scene.active;

  /* ── układ ── */
  const RW = W < 500 ? 138 : 176;
  const MX = 8;
  const MW = W - RW - 20;
  const wagi = Array.from({ length: m }, (_, k) => (k === 0 && m > 1 ? 2 : 3));
  const sumaWag = wagi.reduce((a, b) => a + b, 0);
  const strefy = wagi.map((w, k) => {
    const x = MX + (MW * wagi.slice(0, k).reduce((a, b) => a + b, 0)) / sumaWag;
    return { x, w: (MW * w) / sumaWag };
  });
  const siatki = strefy.map((z, k) => siatka(Math.max(cur[k]!, 1), rzad(k), z.x, POOL_Y + 20, z.w, POOL_H - 24));
  const pw = MW / n;
  // kupka jednej osoby: stosy setek, dziesiątek i monet obok siebie, a gdy kupki są wąskie (telefon, 4 osoby) – jeden pod drugim
  const ile = [0, 0, 0];
  q.forEach((qq, k) => {
    const r = Math.min(rzad(k), 2);
    ile[r] = ile[r]! + qq;
  });
  const hS = ile[2]! > 0 ? 16 + (ile[2]! - 1) * 7.6 : 0;
  const hD = ile[1]! > 0 ? 12 + (ile[1]! - 1) * 6.4 : 0;
  const hJ = ile[0]! > 0 ? Math.ceil(ile[0]! / 3) * 10.6 : 0;
  const stosy = [hS, hD, hJ].filter((h) => h > 0).length;
  const sumaH = hS + hD + hJ + 6 * Math.max(0, stosy - 1);
  const psObok = Math.min(1.35, (pw - 10) / 91, (PILE_H - 16) / Math.max(hS, hD, hJ, 16));
  const psPion = Math.min(1.35, (pw - 10) / 36, (PILE_H - 16) / Math.max(sumaH, 16));
  const pion = psPion > psObok * 1.2;
  const ps = pion ? psPion : psObok;
  /** Miejsce sztuki nominału k na kupce osoby j, poziom `lvl` (lewy górny róg). */
  const naKupce = (k: number, j: number, lvl: number): [number, number] => {
    const r = Math.min(rzad(k), 2);
    if (pion) {
      const sx = MX + j * pw + pw / 2;
      let y = PILE_Y + (PILE_H - sumaH * ps) / 2;
      const dolS = y + hS * ps;
      if (hS > 0) y = dolS + 6 * ps;
      const dolD = y + hD * ps;
      if (hD > 0) y = dolD + 6 * ps;
      const dolJ = y + hJ * ps;
      if (r === 0) return [sx + (-15.9 + (lvl % 3) * 10.6) * ps, dolJ - (10.6 + Math.floor(lvl / 3) * 10.6) * ps];
      if (r === 1) return [sx - 11 * ps, dolD - (12 + lvl * 6.4) * ps];
      return [sx - 15 * ps, dolS - (16 + lvl * 7.6) * ps];
    }
    const bx = MX + j * pw + (pw - 91 * ps) / 2;
    const dol = PILE_Y + PILE_H - 10;
    if (r === 0) return [bx + (59 + (lvl % 3) * 10.6) * ps, dol - (10 + Math.floor(lvl / 3) * 10.6) * ps];
    if (r === 1) return [bx + 34 * ps, dol - (12 + lvl * 6.4) * ps];
    return [bx, dol - (16 + lvl * 7.6) * ps];
  };

  /* ── sztuki w chwili t ── */
  const sztuki: Sztuka[] = [];
  for (let k = 0; k < m; k++) {
    const g = siatki[k]!;
    const er = 2 * k; // rozdawanie nominału k
    const ex = 2 * k + 1; // rozmienianie reszty nominału k
    for (let s = 0; s < cur[k]!; s++) {
      const zRozmiany = s >= D[k]!;
      let [x, y] = wSiatce(g, s);
      let sc = g.s;
      let o = 1;
      let ring = false;
      if (zRozmiany) {
        // sztuka powstała z rozmienienia reszty wyższego nominału
        const qq = t - (2 * (k - 1) + 1);
        if (qq < 0.38) continue;
        const j = s - D[k]!;
        const rodzic = Math.floor(j / 10);
        const sx = strefy[k]!.x + 10 + (j % 10) * 1.6;
        const sy = POOL_Y + 26 + rodzic * 22 + (j % 10) * 0.9;
        const ruch = ease(seg(qq, 0.5 + (j % 10) * 0.012, 0.9 + (j % 10) * 0.008));
        x = lerp(sx, x, ruch);
        y = lerp(sy, y, ruch);
        o = seg(qq, 0.38, 0.5);
      }
      const qr = t - er;
      if (s < rozdane[k]!) {
        if (qr > 0) {
          const [tx, ty] = naKupce(k, s % n, Math.floor(s / n));
          const start = 0.08 + 0.48 * (s / Math.max(1, rozdane[k]!));
          const ruch = ease(seg(qr, start, start + 0.3));
          x = lerp(x, tx, ruch);
          y = lerp(y, ty, ruch);
          sc = lerp(sc, ps, ruch);
        }
      } else {
        // reszta: zostaje w kopercie, a potem idzie do rozmienienia
        ring = qr >= 0.8;
        if (k < m - 1) {
          const qx = t - ex;
          if (qx >= 0.5) continue;
          if (qx > 0) {
            const i = s - rozdane[k]!;
            const tx = strefy[k + 1]!.x + 10;
            const ty = POOL_Y + 26 + i * 22;
            const ruch = ease(seg(qx, 0.05, 0.38));
            x = lerp(x, tx, ruch);
            y = lerp(y, ty, ruch);
            o = 1 - seg(qx, 0.38, 0.5);
          }
        }
      }
      if (o > 0.01) sztuki.push({ key: `${k}_${s}`, rzad: rzad(k), x, y, s: sc, o, ring });
    }
  }

  /* ── kwota na jednej kupce ── */
  let kwota = 0;
  for (let k = 0; k < m; k++) if (t >= 2 * k + 0.9) kwota += q[k]! * 10 ** rzad(k);

  /* ── opis ── */
  const bk = Math.floor(biezace / 2);
  const opis = (e: number): [string, string] => {
    const k = Math.floor(e / 2);
    const r = rzad(k);
    if (e % 2 === 0) {
      const c = cur[k]!;
      const l1 = `${c} ${odmiana(c, RZAD_FORMY[r]!)} dla ${n} osób:`;
      if (q[k] === 0) {
        if (!mdl.pisz[k]) return [`${l1} nie wystarczy.`, `Nad ${RZAD_NAD[r]} nic nie piszemy.`];
        return [`${l1} po 0 dla każdej.`, "To zero trzeba zapisać w wyniku!"];
      }
      const l2 = reszta[k]! > 0 ? (k === m - 1 ? `Zostaje reszta ${reszta[k]}.` : `Zostaje ${reszta[k]} ${odmiana(reszta[k]!, RZAD_FORMY[r]!)}.`) : "Nic nie zostaje.";
      return [`${l1} po ${q[k]} (${q[k]} · ${n} = ${rozdane[k]}).`, l2];
    }
    const rr = reszta[k]!;
    const nast = D[k + 1]!;
    if (rr === 0) return ["Nic nie zostało do rozmienienia.", `Spisujemy ${nast} ${odmiana(nast, RZAD_BIERNIK[r - 1]!)}.`];
    return [
      `Rozmieniamy ${rr} ${odmiana(rr, RZAD_BIERNIK[r]!)} na ${10 * rr} ${odmiana(10 * rr, RZAD_FORMY[r - 1]!)}.`,
      `${10 * rr} + ${nast} = ${cur[k + 1]} ${odmiana(cur[k + 1]!, RZAD_FORMY[r - 1]!)}.`,
    ];
  };
  let linia1: string;
  let linia2: string;
  const rk = reszta[m - 1]!;
  if (koniec) {
    linia1 = `${mdl.dzielna} : ${n} = ${mdl.iloraz}${rk ? ` reszta ${rk}` : ""}`;
    linia2 = `Sprawdzenie: ${mdl.iloraz} · ${n}${rk ? ` + ${rk}` : ""} = ${mdl.dzielna}.`;
  } else if (krok === 0 && !wTrakcie) {
    linia1 = `${mdl.dzielna} zł dla ${n} osób – po równo.`;
    linia2 = "Zaczynamy od największych banknotów.";
  } else {
    [linia1, linia2] = opis(wTrakcie ? biezace : krok - 1);
  }
  const nk = Math.floor(Math.min(krok, N - 1) / 2);
  const przycisk = koniec ? "Od nowa" : krok % 2 === 0 ? `Rozdaj ${RZAD[Math.min(rzad(nk), 3)]!.nazwa}` : reszta[nk]! > 0 ? "Rozmień resztę" : "Spisz następną cyfrę";
  const dalej = () => setValue("krok", koniec ? 0 : Math.min(N, krok + 1));
  const szerPrzycisku = przycisk.length * 8.4 + 44;

  /* ── zapis kreskowy ── */
  const px0 = W - RW - 2;
  const DX = 22;
  const kx = (col: number) => px0 + 34 + col * DX;
  const Y_Q = 58;
  const Y_D = 90;
  const wy = (i: number) => Y_D + 25 * (i + 1);
  const cyfra = (key: string, x: number, y: number, tekst: string, o = 1, kolor: string = P.text, waga = 600) => (
    <text key={key} x={x} y={y} textAnchor="middle" fontSize={21} fontWeight={waga} fill={kolor} opacity={o} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {tekst}
    </text>
  );
  // liczba, którą teraz dzielimy: w ostatnim wierszu reszty albo w samej dzielnej
  const dzielimy = !koniec && biezace % 2 === 0;
  const gdzie = mdl.gdzie[bk]!;
  const ramka = (() => {
    if (!dzielimy) return null;
    if (gdzie < 0) {
      // początek: cyfry dzielnej od pierwszej do bieżącej
      return { x1: kx(0) - 10, x2: kx(bk) + 10, y: Y_D };
    }
    let cells = mdl.wiersze[gdzie]!.cells.filter((c) => c.t0 <= t + 1e-6);
    if (!cells.length) return null;
    // zera na początku (reszta 0 przed spisaną cyfrą) nie należą do dzielonej liczby
    const znaczace = cells.findIndex((c) => c.ch !== "0");
    cells = cells.slice(znaczace < 0 ? cells.length - 1 : znaczace);
    return { x1: kx(Math.min(...cells.map((c) => c.col))) - 10, x2: kx(Math.max(...cells.map((c) => c.col))) + 10, y: wy(gdzie) };
  })();
  const ostatniWiersz = mdl.wiersze.length - 1;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Dzielenie pisemne ${mdl.dzielna} przez ${n} jako podział pieniędzy, wykonane kroki: ${krok} z ${N}`}
    >
      {/* ── koperta: pieniądze do podziału ── */}
      <SvgPart id="koperta" anchor={[MX + 18, POOL_Y + POOL_H - 16]}>
        <rect
          x={MX}
          y={POOL_Y}
          width={MW}
          height={POOL_H}
          rx={12}
          fill="rgba(242,241,248,0.035)"
          stroke={!koniec && !wTrakcie ? P.accent : P.faint}
          strokeOpacity={!koniec && !wTrakcie ? 0.55 : 1}
          strokeWidth={sel === "koperta" ? 2.2 : 1.2}
          strokeDasharray={!koniec && !wTrakcie ? "5 5" : undefined}
        />
        <text x={MX + 4} y={POOL_Y - 10} fontSize={14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          do podziału
        </text>
        {strefy.map((z, k) => (
          <text key={k} x={z.x + z.w / 2} y={POOL_Y + 15} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={RZAD[Math.min(rzad(k), 3)]!.kolor} fontFamily={FONT}>
            {10 ** rzad(k)} zł
          </text>
        ))}
        {strefy.slice(1).map((z, k) => (
          <line key={k} x1={z.x} y1={POOL_Y + 8} x2={z.x} y2={POOL_Y + POOL_H - 8} stroke={P.faint} strokeWidth={1} strokeDasharray="2 5" />
        ))}
      </SvgPart>

      {/* ── kupki osób ── */}
      <SvgPart id="osoby" anchor={[MX + 18, PILE_Y + 16]}>
        {Array.from({ length: n }, (_, j) => (
          <g key={j}>
            <rect x={MX + j * pw + 3} y={PILE_Y} width={pw - 6} height={PILE_H} rx={12} fill="rgba(242,241,248,0.035)" stroke={P.faint} strokeWidth={1} />
            <text x={MX + j * pw + pw / 2} y={PILE_Y + PILE_H + 17} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={kwota > 0 ? P.text : P.dim} fontFamily={FONT}>
              {kwota} zł
            </text>
          </g>
        ))}
        <text x={MX + 4} y={PILE_Y - 7} fontSize={14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          {n} {odmiana(n, ["osoba", "osoby", "osób"])}
        </text>
      </SvgPart>

      {/* reszta: sztuki, których nie dało się rozdać po równo */}
      <SvgPart id="reszta">
        {sztuki
          .filter((s) => s.ring)
          .map((s) => (
            <RysujSztuke key={s.key} k={s} />
          ))}
      </SvgPart>
      {sztuki
        .filter((s) => !s.ring)
        .map((s) => (
          <RysujSztuke key={s.key} k={s} />
        ))}

      {/* ── zapis kreskowy ── */}
      <SvgPart id="zapis" anchor={[W - 18, Y_D + 60]}>
        <text x={px0 + 4} y={24} fontSize={14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
          zapis w zeszycie
        </text>
        {D.map((_, k) => (
          <circle key={k} cx={kx(k)} cy={36} r={3} fill={RZAD[Math.min(rzad(k), 3)]!.kolor} />
        ))}
        <line x1={kx(0) - 12} y1={Y_Q + 8} x2={kx(m - 1) + 12} y2={Y_Q + 8} stroke={P.line} strokeWidth={2} strokeLinecap="round" />
        {D.map((d, k) => cyfra(`d${k}`, kx(k), Y_D, String(d)))}
        {cyfra("dz", kx(m - 1) + 32, Y_D, `: ${n}`, 1, P.muted)}
        {ramka && (
          <rect x={ramka.x1} y={ramka.y - 19} width={ramka.x2 - ramka.x1} height={24} rx={6} fill={P.accent} fillOpacity={0.1} stroke={P.accent} strokeOpacity={0.7} strokeWidth={1.2} />
        )}
        {mdl.wiersze.map((w, i) => {
          const widoczne = w.cells.filter((c) => c.t0 <= t + 1e-6);
          if (!widoczne.length) return null;
          const x1 = kx(Math.min(...w.cells.map((c) => c.col)));
          const x2 = kx(Math.max(...widoczne.map((c) => c.col)));
          // zero na początku liczby (np. 0 i spisane 3) piszemy blado – liczy się „3”
          const pierwszaZnaczaca = widoczne.findIndex((c) => c.ch !== "0");
          return (
            <g key={i}>
              {w.minus && cyfra(`m${i}`, x1 - 15, wy(i), "−", 1, P.muted)}
              {widoczne.map((c, j) => {
                const blade = !w.minus && widoczne.length > 1 && (pierwszaZnaczaca < 0 ? j < widoczne.length - 1 : j < pierwszaZnaczaca);
                return cyfra(`c${i}_${c.col}`, kx(c.col), wy(i), c.ch, seg(t - c.t0, 0, 0.06) || 1, blade ? P.dim : P.text);
              })}
              {w.minus && <line x1={x1 - 22} y1={wy(i) + 6} x2={x2 + 11} y2={wy(i) + 6} stroke={P.line} strokeWidth={1.4} strokeLinecap="round" />}
              {koniec && i === ostatniWiersz && !w.minus && (
                <text x={x2 + 13} y={wy(i) - 2} fontSize={12} fill={P.muted} fontFamily={FONT}>
                  reszta
                </text>
              )}
            </g>
          );
        })}
        {/* spisywanie: kreska od cyfry dzielnej do wiersza, w którym ją dopisujemy */}
        {wTrakcie && biezace % 2 === 1 && mdl.gdzie[bk + 1]! >= 0 && (
          <line
            x1={kx(bk + 1)}
            y1={Y_D + 6}
            x2={kx(bk + 1)}
            y2={wy(mdl.gdzie[bk + 1]!) - 20}
            stroke={P.accent}
            strokeWidth={1.4}
            strokeDasharray="3 4"
            opacity={seg(t - biezace, 0.3, 0.5) * (1 - seg(t - biezace, 0.85, 1))}
          />
        )}
      </SvgPart>

      <SvgPart id="iloraz" anchor={[W - 18, Y_Q - 8]}>
        {q.map((qq, k) => {
          if (!mdl.pisz[k]) return null;
          const o = seg(t - 2 * k, 0.8, 0.88);
          const swiezy = t - 2 * k < 1.001 && !koniec;
          return o > 0 ? cyfra(`q${k}`, kx(k), Y_Q, String(qq), o, swiezy ? P.accent : P.text, 700) : null;
        })}
      </SvgPart>

      {/* klik w kopertę wykonuje następny krok */}
      {!koniec && !wTrakcie && (
        <rect
          x={MX}
          y={POOL_Y}
          width={MW}
          height={POOL_H}
          fill="transparent"
          cursor="pointer"
          onClick={(e) => {
            e.stopPropagation();
            dalej();
          }}
        />
      )}

      {/* ── opis i przycisk ── */}
      <text x={W / 2} y={PILE_Y + PILE_H + 48} textAnchor="middle" fontSize={16} fontWeight={700} fill={koniec ? P.accent : P.text} fontFamily={FONT}>
        {linia1}
      </text>
      <text x={W / 2} y={PILE_Y + PILE_H + 68} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
        {linia2}
      </text>
      <g
        transform={`translate(${W / 2 - szerPrzycisku / 2} ${H - 27})`}
        cursor="pointer"
        opacity={wTrakcie ? 0.45 : 1}
        onClick={(e) => {
          e.stopPropagation();
          if (!wTrakcie) dalej();
        }}
        role="button"
        tabIndex={0}
        aria-label={przycisk}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !wTrakcie) {
            e.preventDefault();
            dalej();
          }
        }}
      >
        <rect width={szerPrzycisku} height={24} rx={12} fill={koniec ? "rgba(242,241,248,0.08)" : P.accent} stroke={koniec ? P.faint : "none"} />
        <text x={szerPrzycisku / 2} y={17} textAnchor="middle" fontSize={15} fontWeight={700} fill={koniec ? P.text : "#12121c"} fontFamily={FONT}>
          {przycisk} {koniec ? "↺" : "▸"}
        </text>
      </g>
    </SvgStage>
  );
}
