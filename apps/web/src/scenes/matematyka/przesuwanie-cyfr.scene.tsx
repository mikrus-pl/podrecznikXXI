/**
 * Przesuwanie cyfr w tabeli rzędów – mnożenie i dzielenie przez 10, 100, 1000 (SVG, kl. IV, liczby naturalne).
 *
 * Tryby (`tryb`):
 * - `przesun` (domyślny): tabela rzędów (jedności, dziesiątki, setki, tysiące…). Górny wiersz – liczba, dolny –
 *   wynik. Przy · 10 każda cyfra jedzie o jedną kolumnę w lewo i zmienia kolor na kolor nowego rzędu; w puste
 *   jedności wchodzi 0 (ramka – „zero pilnuje rzędu”). Przy : 10 cyfry jadą w prawo, a końcowe zera zostają
 *   skreślone. Gdy z końca wypadłaby cyfra różna od zera (np. 370 : 100), scena pokazuje, że bez reszty się nie da.
 *   `magazyn: true` – pod nazwami rzędów opakowania z lekcji: woreczki (1), paski (10), pudełka (100), skrzynie (1000).
 * - `iloczyn`: mnożenie pełnych dziesiątek i setek (30 · 400, 50 · 40). Zera z końca czynników odkładamy na bok,
 *   mnożymy same cyfry, potem dopisujemy wszystkie odłożone zera. Własne zero iloczynu cyfr (5 · 4 = 20) jest
 *   wyróżnione – pułapka ukrytego zera.
 * - `iloraz`: dzielenie liczb z zerami na końcu (2400 : 60, 35 000 : 700, 3600 : 90). Skreślamy po jednym zerze
 *   w dzielnej i w dzielniku naraz (łuk łączy parę); iloraz się nie zmienia. Skreślenie zera tylko w dzielnej
 *   (gdy dzielnik nie ma już zer) – błąd, zaznaczony na różowo.
 *
 * Elementy (id → YAML `parts`):
 *   przesun: "kolumny", "liczba", "wynik", "zera", "zapis";
 *   iloczyn: "czynniki", "odlozone", "cyfry", "wlasne-zero", "wynik", "zapis";
 *   iloraz: "dzielna", "dzielnik", "pary", "zapis".
 * Stan (`params` / `state` / `controls`):
 *   przesun: liczba (np. 24), ruch (0 = start, 1/2/3 = · 10/100/1000, −1/−2/−3 = : 10/100/1000), magazyn (bool);
 *   iloczyn: a, b (np. 50, 40) albo para ("50*40"), etap (0 – czynniki, 1 – zera na bok, 2 – iloczyn cyfr, 3 – dopisane zera);
 *   iloraz: a, b (np. 2400, 60) albo para ("2400:60"), skresl (ile par zer skreślono; więcej niż zer dzielnika = błąd).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { RZEDY, fmt, useTween } from "./wspolne-2d";

const H = 440;
const kolorRzedu = (q: number) => RZEDY[Math.max(0, Math.min(3, q))]!.kolor;
const NAZWY = ["jedności", "dziesiątki", "setki", "tysiące", "dz. tysięcy", "s. tysięcy", "miliony", "dz. milionów"];
const WART = ["1", "10", "100", "1000", "10 000", "100 000", "1 000 000", "10 000 000"];
const WART_K = ["1", "10", "100", "1 tys.", "10 tys.", "100 tys.", "1 mln", "10 mln"];
/** opakowania z magazynu klocków (lekcja kl. IV): [1, 2–4, 5+] */
const PACZKI: [string, string, string][] = [
  ["woreczek", "woreczki", "woreczków"],
  ["pasek", "paski", "pasków"],
  ["pudełko", "pudełka", "pudełek"],
  ["skrzynia", "skrzynie", "skrzyń"],
];
const forma = (n: number, f: [string, string, string]) => {
  if (n === 1) return f[0];
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? f[1] : f[2];
};
const razy = (n: number) => (n === 1 ? "10" : n === 2 ? "100" : "1000");
const miejsc = (n: number) => (n === 1 ? "jedno miejsce" : n === 2 ? "dwa miejsca" : "trzy miejsca");
const zer = (n: number) => (n === 1 ? "jedno zero" : n === 2 ? "dwa zera" : n === 3 ? "trzy zera" : n === 4 ? "cztery zera" : `${n} zer`);
const zeraKonca = (n: number) => {
  let k = 0;
  let x = Math.trunc(Math.abs(n));
  if (x === 0) return 0;
  while (x % 10 === 0) {
    k++;
    x /= 10;
  }
  return k;
};

export default function PrzesuwanieCyfr() {
  const tryb = String(useSceneValue("tryb", "przesun"));
  if (tryb === "iloczyn") return <Iloczyn />;
  if (tryb === "iloraz") return <Iloraz />;
  return <Przesun />;
}

/* ═════════════════════════ tryb: przesun ═════════════════════════ */

function Przesun() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const liczba = Math.max(0, Math.round(Number(useSceneValue("liczba", 24)) || 0));
  const ruch = Math.max(-3, Math.min(3, Math.round(Number(useSceneValue("ruch", 0)) || 0)));
  const magazyn = !!useSceneValue("magazyn", false);

  const s = String(liczba);
  const list = s.split("").map((ch, i) => ({ ch, p: s.length - 1 - i }));
  const n = Math.abs(ruch);
  const tz = zeraKonca(liczba);
  const dzielenie = ruch < 0;
  const mozna = !dzielenie || tz >= n || liczba === 0;
  const wynik = ruch >= 0 ? liczba * 10 ** ruch : mozna ? liczba / 10 ** n : NaN;
  const maxLen = Math.max(s.length, ruch > 0 ? s.length + ruch : 0);
  const N = Math.max(5, Math.min(8, maxLen));

  const [kA = 0] = useTween([mozna ? ruch : 0], 4, scene.motion > 0);
  const settled = Math.abs(kA - (mozna ? ruch : 0)) < 0.03;
  const prog = ruch === 0 ? 0 : Math.min(1, Math.abs(kA) / Math.max(1, n)); // 0 → 1 w trakcie ruchu

  /* ── geometria ── */
  const m = narrow ? 10 : 40;
  const cw = Math.min(112, (W - 2 * m) / N);
  const x0 = (W - N * cw) / 2;
  const colX = (q: number) => x0 + (N - 1 - q) * cw + cw / 2;
  const fsD = Math.min(50, cw * 0.66);
  const names = cw >= 90; // nazwy rzędów mieszczą się pod wartościami
  const top = names ? (magazyn ? 82 : 64) : magazyn ? 64 : 46;
  const yA = Math.max(140, top + 70);
  const yB = 262;
  const bottom = 316;
  const short = cw < 84;

  const header = (
    <SvgPart id="kolumny" anchor={[x0 + 12, 22]}>
      <rect x={x0} y={top} width={N * cw} height={bottom - top} fill={P.text} fillOpacity={0.025} />
      {Array.from({ length: N }, (_, i) => {
        const q = N - 1 - i;
        const pack = magazyn && q <= 3 ? PACZKI[q]![1] : "";
        return (
          <g key={q}>
            <text x={colX(q)} y={narrow ? 28 : 30} textAnchor="middle" fontSize={narrow ? 15 : 17} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {short ? WART_K[q] : WART[q]}
            </text>
            {names && (
              <text x={colX(q)} y={51} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
                {NAZWY[q]}
              </text>
            )}
            {pack && (
              <text x={colX(q)} y={names ? 70 : 50} textAnchor="middle" fontSize={14} fill={kolorRzedu(q)} fillOpacity={0.9} fontFamily={FONT}>
                {pack}
              </text>
            )}
            <rect x={colX(q) - cw / 2 + 3} y={top - 4} width={cw - 6} height={4} rx={2} fill={kolorRzedu(q)} fillOpacity={q <= 3 ? 0.8 : 0.4} />
            {i > 0 && <line x1={colX(q) + cw / 2} x2={colX(q) + cw / 2} y1={top} y2={bottom} stroke={P.faint} strokeWidth={1} />}
          </g>
        );
      })}
    </SvgPart>
  );

  const cyfra = (ch: string, x: number, y: number, col: string, op = 1, key?: string | number): ReactNode => (
    <text key={key} x={x} y={y + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={col} fillOpacity={op} fontFamily={FONT} pointerEvents="none">
      {ch}
    </text>
  );

  // które cyfry wypadają przy dzieleniu (n ostatnich)
  const wypada = (p: number) => dzielenie && p < n;

  /* zapis */
  const op = ruch > 0 ? "·" : ":";
  const zapisG = ruch === 0 ? fmt(liczba) : mozna ? `${fmt(liczba)} ${op} ${razy(n)} = ${fmt(wynik)}` : `${fmt(liczba)} : ${razy(n)} = ?`;
  let zapisP = "Wybierz działanie – cyfry pojadą w tabeli rzędów";
  if (ruch > 0) zapisP = `cyfry o ${miejsc(n)} w lewo – w puste miejsca ${n === 1 ? "wchodzi zero" : "wchodzą zera"}`;
  else if (ruch < 0 && mozna) zapisP = `cyfry o ${miejsc(n)} w prawo – ${n === 1 ? "znika jedno zero" : `znikają ${zer(n)}`} z końca`;
  else if (ruch < 0) {
    const bad = list.filter((c) => wypada(c.p) && c.ch !== "0").map((c) => c.ch);
    zapisP = `cyfra ${bad[0]} wypadłaby za jedności – ${fmt(liczba)} nie dzieli się przez ${razy(n)} bez reszty`;
  }
  let zapisM = "";
  if (magazyn && ruch > 0 && settled) {
    zapisM = list
      .filter((c) => c.ch !== "0")
      .map((c) => {
        const d = Number(c.ch);
        const from = PACZKI[Math.min(3, c.p)]!;
        const to = PACZKI[Math.min(3, c.p + ruch)]!;
        return c.p + ruch > 3 ? `${d} ${forma(d, from)} → ${d}0 skrzyń` : `${d} ${forma(d, from)} → ${d} ${forma(d, to)}`;
      })
      .join(" · ");
  }

  const dopisane = ruch > 0 ? Array.from({ length: ruch }, (_, i) => i) : [];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tabela rzędów: ${zapisG}`}>
      {header}

      {/* liczba (górny wiersz) */}
      <SvgPart id="liczba" anchor={[colX(list[0]!.p) - cw / 2 - 2, yA - fsD * 0.6]}>
        {!narrow && (
          <text x={x0 - 8} y={yA + 5} textAnchor="end" fontSize={14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            liczba
          </text>
        )}
        {list.map((c, i) => {
          const cross = settled && wypada(c.p) && mozna;
          const zle = !mozna && wypada(c.p) && c.ch !== "0";
          return (
            <g key={i}>
              {zle && <circle cx={colX(c.p)} cy={yA} r={fsD * 0.6} fill="none" stroke={P.warn} strokeWidth={2.5} />}
              {cyfra(c.ch, colX(c.p), yA, zle ? P.warn : kolorRzedu(c.p), cross ? 0.4 : 1)}
              {cross && <line x1={colX(c.p) - fsD * 0.32} x2={colX(c.p) + fsD * 0.32} y1={yA + fsD * 0.3} y2={yA - fsD * 0.34} stroke={P.warn} strokeWidth={3} strokeLinecap="round" />}
            </g>
          );
        })}
      </SvgPart>

      {/* strzałki: gdzie trafia każda cyfra */}
      {settled && ruch !== 0 && mozna && (
        <g pointerEvents="none">
          {list
            .filter((c) => !wypada(c.p))
            .map((c, i) => {
              const xa = colX(c.p);
              const xb = colX(c.p + ruch);
              const ya = yA + fsD * 0.62;
              const yb = yB - fsD * 0.8;
              const ang = Math.atan2(yb - ya, xb - xa);
              return (
                <g key={i}>
                  <line x1={xa} y1={ya} x2={xb} y2={yb} stroke={P.muted} strokeOpacity={0.55} strokeWidth={1.6} />
                  <path d={`M${xb},${yb} l${-9 * Math.cos(ang - 0.4)},${-9 * Math.sin(ang - 0.4)} M${xb},${yb} l${-9 * Math.cos(ang + 0.4)},${-9 * Math.sin(ang + 0.4)}`} stroke={P.muted} strokeOpacity={0.75} strokeWidth={1.6} fill="none" />
                </g>
              );
            })}
        </g>
      )}

      {/* wynik (dolny wiersz, cyfry jadą) */}
      <SvgPart id="wynik" anchor={[colX(Math.min(N - 1, list[0]!.p + Math.max(0, ruch))) - cw / 2 - 2, yB - fsD * 0.6]}>
        {!narrow && (
          <text x={x0 - 8} y={yB + 5} textAnchor="end" fontSize={14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {ruch === 0 ? "" : "wynik"}
          </text>
        )}
        {mozna &&
          list.map((c, i) => {
            const gone = wypada(c.p);
            const q = c.p + kA;
            const col = kolorRzedu(Math.round(q));
            if (gone && prog > 0.999) return null;
            return cyfra(c.ch, colX(q), yB, col, gone ? 1 - prog : 1, i);
          })}
        {!mozna && (
          <text x={W / 2} y={yB + 8} textAnchor="middle" fontSize={narrow ? 18 : 22} fill={P.warn} fontFamily={FONT} pointerEvents="none">
            bez reszty się nie da
          </text>
        )}
      </SvgPart>

      {/* dopisane zera */}
      <SvgPart id="zera" anchor={[colX(0) + cw / 2 - 6, yB + fsD * 0.72]}>
        {dopisane.map((q) => (
          <g key={q} opacity={settled ? 1 : 0} pointerEvents="none">
            <rect x={colX(q) - cw * 0.36} y={yB - fsD * 0.58} width={cw * 0.72} height={fsD * 1.16} rx={9} fill={kolorRzedu(q)} fillOpacity={0.1} stroke={P.accent} strokeWidth={2} strokeDasharray="5 4" />
            {cyfra("0", colX(q), yB, kolorRzedu(q))}
          </g>
        ))}
      </SvgPart>

      <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 130 : 200), 352]}>
        <text x={W / 2} y={362} textAnchor="middle" fontSize={narrow ? 26 : 32} fontWeight={700} fill={mozna ? P.accent : P.warn} fontFamily={FONT}>
          {zapisG}
        </text>
        <text x={W / 2} y={394} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={mozna ? P.muted : P.warn} fontFamily={FONT}>
          {zapisP}
        </text>
        {zapisM && (
          <text x={W / 2} y={422} textAnchor="middle" fontSize={narrow ? 14 : 15} fill={P.text} fontFamily={FONT}>
            {zapisM}
          </text>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ wspólne: wiersz znaków ═════════════════════════ */

interface Znak {
  ch: string;
  kind: "cyfra" | "zero" | "wlasne" | "op";
}

/** Środki znaków wiersza wyśrodkowanego w `cx`; operator zajmuje 1,5 szerokości cyfry. */
function rozstaw(znaki: Znak[], cx: number, chW: number): number[] {
  const ws = znaki.map((z) => (z.kind === "op" ? chW * 1.6 : chW));
  const total = ws.reduce((a, b) => a + b, 0);
  let x = cx - total / 2;
  return ws.map((w) => {
    const c = x + w / 2;
    x += w;
    return c;
  });
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Para liczb: `para` ("50*40", "2400:60") ma pierwszeństwo przed `a` i `b`. */
function usePara(da: number, db: number): [number, number] {
  const para = String(useSceneValue("para", ""));
  const pa = Math.max(1, Math.round(Number(useSceneValue("a", da)) || da));
  const pb = Math.max(1, Math.round(Number(useSceneValue("b", db)) || db));
  const m = para.replace(/\s/g, "").match(/^(\d+)\D+(\d+)$/);
  return m ? [Math.max(1, Number(m[1])), Math.max(1, Number(m[2]))] : [pa, pb];
}

/* ═════════════════════════ tryb: iloczyn ═════════════════════════ */

function Iloczyn() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const [a, b] = usePara(30, 400);
  const etap = Math.max(0, Math.min(3, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const [t = 0] = useTween([etap], 3.2, scene.motion > 0);

  const za = zeraKonca(a);
  const zb = zeraKonca(b);
  const ca = a / 10 ** za;
  const cb = b / 10 ** zb;
  const prod = ca * cb;
  const zp = zeraKonca(prod);
  const zall = za + zb;
  const res = a * b;

  const fs = Math.max(34, Math.min(52, W * 0.085));
  const chW = fs * 0.62;
  const yA = 96;
  const yB = 208;
  const yC = 312;

  /* rząd A: a · b */
  const sa = String(a);
  const sb = String(b);
  const rowA: Znak[] = [
    ...sa.split("").map((ch, i) => ({ ch, kind: (i >= sa.length - za ? "zero" : "cyfra") as Znak["kind"] })),
    { ch: "·", kind: "op" },
    ...sb.split("").map((ch, i) => ({ ch, kind: (i >= sb.length - zb ? "zero" : "cyfra") as Znak["kind"] })),
  ];
  const xA = rozstaw(rowA, W / 2, chW);

  /* rząd B: ca · cb = prod   |   odłożone zera */
  const sca = String(ca);
  const scb = String(cb);
  const sp = String(prod);
  const rowB: Znak[] = [
    ...sca.split("").map((ch) => ({ ch, kind: "cyfra" as const })),
    { ch: "·", kind: "op" },
    ...scb.split("").map((ch) => ({ ch, kind: "cyfra" as const })),
    { ch: "=", kind: "op" },
    ...sp.split("").map((ch, i) => ({ ch, kind: (i >= sp.length - zp ? "wlasne" : "cyfra") as Znak["kind"] })),
  ];
  const trayW = zall * chW * 1.1 + 16;
  const gapBT = narrow ? 22 : 56;
  const rowBW = rowB.reduce((s, z) => s + (z.kind === "op" ? chW * 1.6 : chW), 0);
  const blockW = rowBW + gapBT + trayW;
  const xB = rozstaw(rowB, W / 2 - blockW / 2 + rowBW / 2, chW);
  const trayX0 = W / 2 - blockW / 2 + rowBW + gapBT;
  const trayPos = (i: number) => trayX0 + 8 + chW * 1.1 * (i + 0.5);

  /* rząd C: prod + zera */
  const rowC: Znak[] = [...sp.split("").map((ch, i) => ({ ch, kind: (i >= sp.length - zp ? "wlasne" : "cyfra") as Znak["kind"] })), ...Array.from({ length: zall }, () => ({ ch: "0", kind: "zero" as const }))];
  const xC = rozstaw(rowC, W / 2, chW);

  // tokeny ruchome: cyfry czynników (A → B), zera czynników (A → taca → C), cyfry iloczynu (B → C)
  type Tok = { key: string; ch: string; col: string; pos: [number, number][]; from: number };
  const toks: Tok[] = [];
  let zi = 0;
  let ci = 0;
  rowA.forEach((z, i) => {
    if (z.kind === "op") return;
    if (z.kind === "zero") {
      const k = zi++;
      const pA: [number, number] = [xA[i]!, yA];
      const pT: [number, number] = [trayPos(k), yB];
      const pC: [number, number] = [xC[sp.length + k]!, yC];
      toks.push({ key: `z${i}`, ch: "0", col: P.x, pos: [pA, pT, pT, pC], from: 0 });
    } else {
      const k = ci++;
      // indeks w rzędzie B: cyfry ca, potem (po operatorze) cyfry cb
      const idxB = k < sca.length ? k : sca.length + 1 + (k - sca.length);
      const pA: [number, number] = [xA[i]!, yA];
      const pB: [number, number] = [xB[idxB]!, yB];
      toks.push({ key: `c${i}`, ch: z.ch, col: P.text, pos: [pA, pB, pB, pB], from: 0 });
    }
  });
  // cyfry iloczynu
  const prodStart = sca.length + 1 + scb.length + 1;
  sp.split("").forEach((ch, i) => {
    const wl = i >= sp.length - zp;
    const pB: [number, number] = [xB[prodStart + i]!, yB];
    const pC: [number, number] = [xC[i]!, yC];
    toks.push({ key: `p${i}`, ch, col: wl ? P.warn : P.accent, pos: [pB, pB, pB, pC], from: 2 });
  });

  const at = (pos: [number, number][]) => {
    const k = Math.max(0, Math.min(2, Math.floor(t)));
    const f = Math.max(0, Math.min(1, t - k));
    const p0 = pos[k]!;
    const p1 = pos[Math.min(3, k + 1)]!;
    return [lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f)] as const;
  };

  const zeroBox = (x: number, y: number, key: string, col: string = P.x) => (
    <rect key={key} x={x - chW * 0.44} y={y - fs * 0.78} width={chW * 0.88} height={fs * 1.06} rx={7} fill={col} fillOpacity={0.14} stroke={col} strokeOpacity={0.7} strokeWidth={1.5} pointerEvents="none" />
  );

  const opisy = [
    `Zera na końcu czynników są zaznaczone – ${a} ma ${zer(za)}, ${b} ma ${zer(zb)}`,
    `Odkładamy zera na bok i mnożymy same cyfry: ${ca} · ${cb}`,
    zp > 0 ? `${ca} · ${cb} = ${prod} – to zero jest własne, nie z czynników!` : `${ca} · ${cb} = ${prod}`,
    zp > 0 ? `Dopisujemy ${zer(zall)}: razem ${zp + zall} zera (${zp} z iloczynu + ${zall} dopisane)` : `Dopisujemy wszystkie odłożone zera: ${za} + ${zb} = ${zall}`,
  ];
  const zapisG = etap < 3 ? `${fmt(a)} · ${fmt(b)} = ?` : `${fmt(a)} · ${fmt(b)} = ${fmt(res)}`;
  const opT = Math.max(0, Math.min(1, t - 1)); // „=” w rzędzie B pojawia się przy etapie 2

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Mnożenie: ${zapisG}`}>
      {/* rząd A */}
      <SvgPart id="czynniki" anchor={[xA[0]! - chW, yA - fs * 0.8]}>
        <rect x={xA[0]! - chW} y={yA - fs * 0.95} width={xA[xA.length - 1]! - xA[0]! + 2 * chW} height={fs * 1.4} fill="transparent" />
        {rowA.map((z, i) => (z.kind === "zero" ? zeroBox(xA[i]!, yA, `zb${i}`) : null))}
        {rowA.map((z, i) =>
          z.kind === "op" ? (
            <text key={i} x={xA[i]!} y={yA} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.muted} fontFamily={FONT}>
              ·
            </text>
          ) : null,
        )}
        {/* ślad cyfr, gdy już odjechały */}
        {rowA.map((z, i) =>
          z.kind !== "op" && t > 0.5 ? (
            <text key={`g${i}`} x={xA[i]!} y={yA} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.dim} fillOpacity={0.5} fontFamily={FONT}>
              {z.ch}
            </text>
          ) : null,
        )}
      </SvgPart>

      {/* rząd B: operatory i taca */}
      <SvgPart id="cyfry" anchor={[xB[0]! - chW, yB - fs * 0.8]}>
        <g opacity={Math.max(0, Math.min(1, t))}>
          {rowB.map((z, i) =>
            z.kind === "op" ? (
              <text key={i} x={xB[i]!} y={yB} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.muted} fillOpacity={z.ch === "=" ? opT : 1} fontFamily={FONT}>
                {z.ch}
              </text>
            ) : null,
          )}
        </g>
      </SvgPart>
      <SvgPart id="odlozone" anchor={[trayX0 + trayW + 10, yB - fs * 0.7]}>
        <g opacity={Math.max(0, Math.min(1, t)) * (t > 2.6 ? Math.max(0, 3 - t) / 0.4 : 1)}>
          <rect x={trayX0} y={yB - fs * 0.95} width={trayW} height={fs * 1.4} rx={12} fill="none" stroke={P.x} strokeOpacity={0.6} strokeWidth={1.6} strokeDasharray="6 5" />
          <text x={trayX0 + trayW / 2} y={yB + fs * 0.8} textAnchor="middle" fontSize={14} fill={P.x} fontFamily={FONT}>
            {`zera: ${za} + ${zb}`}
          </text>
        </g>
      </SvgPart>

      {/* tokeny */}
      {toks.map((tk) => {
        if (t < tk.from - 0.98) return null;
        const [x, y] = at(tk.pos);
        const op = tk.from > 0 ? Math.max(0, Math.min(1, t - (tk.from - 1))) : 1;
        return (
          <g key={tk.key} opacity={op} pointerEvents="none">
            {tk.col === P.x && zeroBox(x, y, `${tk.key}b`)}
            {tk.col === P.warn && zeroBox(x, y, `${tk.key}w`, P.warn)}
            <text x={x} y={y} textAnchor="middle" fontSize={fs} fontWeight={700} fill={tk.col === P.x ? P.x : tk.col} fontFamily={FONT}>
              {tk.ch}
            </text>
          </g>
        );
      })}

      {/* ślad iloczynu cyfr w rzędzie B */}
      {t > 2.5 &&
        sp.split("").map((ch, i) => (
          <text key={`gp${i}`} x={xB[prodStart + i]!} y={yB} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.dim} fillOpacity={0.5} fontFamily={FONT} pointerEvents="none">
            {ch}
          </text>
        ))}

      {/* własne zero – element do kliknięcia */}
      {zp > 0 && (
        <SvgPart id="wlasne-zero" anchor={[xB[prodStart + sp.length - 1]! + chW * 0.8, yB - fs * 0.9]}>
          <rect x={xB[prodStart + sp.length - zp]! - chW * 0.5} y={yB - fs * 0.8} width={chW * zp} height={fs * 1.1} fill="transparent" />
          {etap === 2 && (
            <text x={xB[prodStart + sp.length - zp]!} y={yB - fs * 0.95} textAnchor="middle" fontSize={14} fill={P.warn} fontFamily={FONT} pointerEvents="none">
              własne zero
            </text>
          )}
        </SvgPart>
      )}

      {/* rząd C – miejsce na wynik */}
      <SvgPart id="wynik" anchor={[xC[0]! - chW, yC - fs * 0.8]}>
        <line x1={Math.min(xC[0]!, xB[0]!) - chW} x2={Math.max(xC[xC.length - 1]!, trayX0 + trayW - chW)} y1={yC - fs * 1.15} y2={yC - fs * 1.15} stroke={P.faint} strokeWidth={1.5} />
        <rect x={xC[0]! - chW} y={yC - fs * 0.9} width={xC[xC.length - 1]! - xC[0]! + 2 * chW} height={fs * 1.3} fill="transparent" />
      </SvgPart>

      <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 130 : 200), 362]}>
        <text x={W / 2} y={374} textAnchor="middle" fontSize={narrow ? 26 : 30} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {zapisG}
        </text>
        <text x={W / 2} y={408} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={etap === 2 && zp > 0 ? P.warn : P.muted} fontFamily={FONT}>
          {opisy[etap]}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb: iloraz ═════════════════════════ */

function Iloraz() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const [a, b] = usePara(2400, 60);
  const za = zeraKonca(a);
  const zb = zeraKonca(b);
  const skresl = Math.max(0, Math.min(za, Math.round(Number(useSceneValue("skresl", 0)) || 0)));
  const [t = 0] = useTween([skresl], 5, scene.motion > 0);

  const ok = skresl <= zb;
  const sPara = Math.min(skresl, zb);
  const a2 = a / 10 ** skresl;
  const b2 = b / 10 ** sPara;
  const q = a / b;
  const q2 = a2 / b2;

  const fs = Math.max(38, Math.min(56, W * 0.095));
  const chW = fs * 0.62;
  const yR = 140;
  const sa = String(a);
  const sb = String(b);
  const row: Znak[] = [...sa.split("").map((ch) => ({ ch, kind: "cyfra" as const })), { ch: ":", kind: "op" }, ...sb.split("").map((ch) => ({ ch, kind: "cyfra" as const }))];
  const xs = rozstaw(row, W / 2, chW);
  const xa = (k: number) => xs[sa.length - 1 - k]!; // k-te zero od końca dzielnej
  const xb = (k: number) => xs[sa.length + 1 + sb.length - 1 - k]!;

  const kreska = (x: number, k: number, col: string) => {
    const f = Math.max(0, Math.min(1, t - k));
    if (f <= 0) return null;
    const x1 = x - fs * 0.3;
    const y1 = yR + fs * 0.08;
    const x2 = x + fs * 0.3;
    const y2 = yR - fs * 0.72;
    return <line x1={x1} y1={y1} x2={lerp(x1, x2, f)} y2={lerp(y1, y2, f)} stroke={col} strokeWidth={3.5} strokeLinecap="round" />;
  };

  const zapisG = skresl === 0 ? `${fmt(a)} : ${fmt(b)} = ?` : ok ? `${fmt(a)} : ${fmt(b)} = ${fmt(a2)} : ${fmt(b2)} = ${fmt(q2)}` : `${fmt(a)} : ${fmt(b)} ≠ ${fmt(a2)} : ${fmt(b2)}`;
  const zapisP =
    skresl === 0
      ? `zera na końcu: dzielna ${zer(za)}, dzielnik ${zer(zb)} – skreślaj parami`
      : ok
        ? `obie liczby ${razy(Math.min(3, skresl))} razy mniejsze – iloraz się nie zmienia`
        : `dzielnik nie miał już zera – wyszło ${fmt(q2)} zamiast ${fmt(q)}`;
  const fsZ = narrow ? 22 : 28;
  const zapisG2 = zapisG.length * 0.6 * fsZ > W - 24 && skresl > 0 && ok ? `= ${fmt(a2)} : ${fmt(b2)} = ${fmt(q2)}` : "";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dzielenie: ${zapisG}`}>
      <text x={W / 2} y={narrow ? 40 : 46} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={P.muted} fontFamily={FONT}>
        {`ile razy ${fmt(b)} zł mieści się w ${fmt(a)} zł?`}
      </text>
      {/* łuki par */}
      <SvgPart id="pary" anchor={[W / 2, yR - fs * 1.55]}>
        {Array.from({ length: Math.min(skresl, zb) }, (_, k) => {
          const f = Math.max(0, Math.min(1, t - k));
          const x1 = xa(k);
          const x2 = xb(k);
          const hArc = 26 + k * 16;
          return (
            <path key={k} d={`M${x1},${yR - fs * 0.86} C${x1},${yR - fs * 0.86 - hArc} ${x2},${yR - fs * 0.86 - hArc} ${x2},${yR - fs * 0.86}`} fill="none" stroke={P.accent} strokeOpacity={0.7 * f} strokeWidth={1.8} />
          );
        })}
      </SvgPart>
      <SvgPart id="dzielna" anchor={[xs[0]! - chW * 0.8, yR - fs * 0.6]}>
        {sa.split("").map((ch, i) => {
          const k = sa.length - 1 - i;
          const crossed = k < skresl;
          const bad = crossed && k >= zb;
          return (
            <g key={i}>
              {k < za && <rect x={xs[i]! - chW * 0.43} y={yR - fs * 0.78} width={chW * 0.86} height={fs * 1.06} rx={7} fill={P.x} fillOpacity={0.12} />}
              <text x={xs[i]!} y={yR} textAnchor="middle" fontSize={fs} fontWeight={700} fill={k < za ? P.x : P.text} fillOpacity={crossed ? 0.4 : 1} fontFamily={FONT}>
                {ch}
              </text>
              {crossed && kreska(xs[i]!, k, bad ? P.warn : P.accent)}
            </g>
          );
        })}
      </SvgPart>
      <text x={xs[sa.length]!} y={yR} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.muted} fontFamily={FONT}>
        :
      </text>
      <SvgPart id="dzielnik" anchor={[xs[xs.length - 1]! + chW * 0.8, yR - fs * 0.6]}>
        {sb.split("").map((ch, i) => {
          const k = sb.length - 1 - i;
          const crossed = k < sPara;
          return (
            <g key={i}>
              {k < zb && <rect x={xs[sa.length + 1 + i]! - chW * 0.43} y={yR - fs * 0.78} width={chW * 0.86} height={fs * 1.06} rx={7} fill={P.x} fillOpacity={0.12} />}
              <text x={xs[sa.length + 1 + i]!} y={yR} textAnchor="middle" fontSize={fs} fontWeight={700} fill={k < zb ? P.x : P.text} fillOpacity={crossed ? 0.4 : 1} fontFamily={FONT}>
                {ch}
              </text>
              {crossed && kreska(xs[sa.length + 1 + i]!, k, P.accent)}
            </g>
          );
        })}
        {!ok && (
          <text x={xb(0) + chW * 0.2} y={yR + fs * 0.62} textAnchor="middle" fontSize={14} fill={P.warn} fontFamily={FONT}>
            brak zera
          </text>
        )}
      </SvgPart>

      {/* po skreśleniu: mniejsze dzielenie */}
      {skresl > 0 && (
        <g pointerEvents="none" opacity={Math.max(0, Math.min(1, t - skresl + 1))}>
          <text x={W / 2} y={252} textAnchor="middle" fontSize={narrow ? 34 : 44} fontWeight={700} fill={ok ? P.text : P.warn} fontFamily={FONT}>
            {`${fmt(a2)} : ${fmt(b2)}${ok ? ` = ${fmt(q2)}` : ` = ${fmt(q2)} ?`}`}
          </text>
          <text x={W / 2} y={282} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
            {ok ? `sprawdzenie: ${fmt(q2)} · ${fmt(b)} = ${fmt(a)} ✓` : `sprawdzenie: ${fmt(q2)} · ${fmt(b)} = ${fmt(q2 * b)}, a nie ${fmt(a)}`}
          </text>
        </g>
      )}

      <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 140 : 220), 352]}>
        <text x={W / 2} y={zapisG2 ? 346 : 364} textAnchor="middle" fontSize={fsZ} fontWeight={700} fill={ok ? P.accent : P.warn} fontFamily={FONT}>
          {zapisG2 ? `${fmt(a)} : ${fmt(b)}` : zapisG}
        </text>
        {zapisG2 && (
          <text x={W / 2} y={374} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {zapisG2}
          </text>
        )}
        <text x={W / 2} y={406} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={ok ? P.muted : P.warn} fontFamily={FONT}>
          {zapisP}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
