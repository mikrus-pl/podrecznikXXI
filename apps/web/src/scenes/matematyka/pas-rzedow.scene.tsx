/**
 * Ruchomy pas rzędów (SVG).
 *
 * Stałe kolumny rzędów: tysiące, setki, dziesiątki, jedności, przecinek, dziesiąte, setne, tysięczne.
 * Nad kolumnami – wartość rzędu (1000, 100, 10, 1, 0,1, 0,01, 0,001): każda kolumna na lewo jest 10 razy większa.
 *
 * Tryby (`tryb`):
 * - `przesun` (domyślny): pas z cyframi liczby przesuwa się w lewo przy ·10, ·100, ·1000 i w prawo przy :10, :100, :1000.
 *   Przecinek stoi w miejscu. Puste miejsca między cyframi a przecinkiem wypełniają się zerami (niebieskie),
 *   zbędne zera z przodu i na końcu po przecinku zostają skreślone. Pod tabelą – zapis rachunku.
 * - `dzielenie`: dzielna i dzielnik przesuwają się RAZEM (obie liczby · 10, · 100…), a iloraz się nie zmienia
 *   (4,5 : 0,5 = 45 : 5 = 9).
 * - `slupek`: dodawanie i odejmowanie w słupku – przecinek pod przecinkiem, dopisane zera, liczenie kolumna po kolumnie
 *   od prawej z przeniesieniami albo pożyczaniem; wariant „do prawej” pokazuje błąd złego ustawienia.
 *
 * Elementy (id → YAML `parts`): kolumny, przecinek, liczba (liczba startowa; w słupku – górna), pas, zera, zapis,
 * dzielna, dzielnik, iloraz, druga (dolna liczba słupka), przeniesienie, wynik, kolumna.
 * Stan:
 * - przesun: liczba (np. 3.45), ruch (0 = start, 1/2/3 = · 10/100/1000, −1/−2/−3 = : 10/100/1000),
 * - dzielenie: para (np. "4.5:0.5"), przesun (0–3: o ile miejsc przesuwamy obie liczby),
 * - slupek: a, b (liczby), dzialanie ("+" albo "-"), krok (ile kolumn od prawej już policzono),
 *   zera (pokaż dopisane zera), uklad ("przecinek" albo "prawo" – błędne wyrównanie do prawej).
 */
import type { ReactNode, RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const PLACES = [3, 2, 1, 0, -1, -2, -3];
const WARTOSC = ["1000", "100", "10", "1", "0,1", "0,01", "0,001"];
const NAZWA = ["tysiące", "setki", "dziesiątki", "jedności", "dziesiąte", "setne", "tysięczne"];
const MIAN = ["jedności", "dziesiąte", "setne", "tysięczne"];
const NARZ = ["jednościami", "dziesiątymi", "setnymi", "tysięcznymi"];
const NAZWA_D = ["tysiące", "setki", "dziesiątki", "jedności", "dziesiąte", "setne", "tysięczne"]; // do opisu kolumny

interface Cyfra {
  p: number; // rząd: 0 = jedności, −1 = dziesiąte…
  ch: string;
}

/** Cyfry liczby z rzędami (zapis jak w zeszycie – bez zbędnych zer). */
function cyfry(x: number): { list: Cyfra[]; dec: number } {
  const s = String(Number(x.toFixed(6)));
  const [ip = "0", fp = ""] = s.split(".");
  const list: Cyfra[] = [];
  for (let i = 0; i < ip.length; i++) list.push({ p: ip.length - 1 - i, ch: ip[i]! });
  for (let i = 0; i < fp.length; i++) list.push({ p: -1 - i, ch: fp[i]! });
  return { list, dec: fp.length };
}

const miejsc = (n: number) => (n === 1 ? "miejsce" : n >= 2 && n <= 4 ? "miejsca" : "miejsc");
const razy = (n: number) => (n === 1 ? "10" : n === 2 ? "100" : "1000");
const L = (v: number) => liczba(Number(v.toFixed(6)), 6);

/** Po przesunięciu o k: które zera dopisać, które skreślić. */
function poPrzesunieciu(list: Cyfra[], k: number) {
  const moved = list.map((c) => ({ q: c.p + k, ch: c.ch }));
  const qs = moved.map((m) => m.q);
  const qmax = Math.max(...qs);
  const qmin = Math.min(...qs);
  const nz = moved.filter((m) => m.ch !== "0").map((m) => m.q);
  const hiNz = nz.length ? Math.max(...nz) : 0;
  const loNz = nz.length ? Math.min(...nz) : 0;
  const skreslone = new Set<number>();
  for (const m of moved) {
    if (m.ch !== "0") continue;
    if (m.q > Math.max(hiNz, 0)) skreslone.add(m.q); // zera z przodu
    if (m.q < 0 && m.q < loNz) skreslone.add(m.q); // zera na końcu po przecinku
  }
  const dopisane: number[] = [];
  if (qmin > 0) for (let q = 0; q < qmin; q++) dopisane.push(q);
  if (qmax < 0) for (let q = qmax + 1; q <= 0; q++) dopisane.push(q);
  return { moved, qmax, qmin, skreslone, dopisane };
}

export default function PasRzedow() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "przesun"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const sel = scene.active ?? scene.focus;
  const dim = (id: string) => (sel && sel !== id ? 0.3 : 1);

  /* ── geometria kolumn ── */
  const m = narrow ? 10 : 36;
  const commaW = narrow ? 14 : 24;
  const cw = Math.min(104, (W - 2 * m - commaW) / 7);
  const x0 = (W - (7 * cw + commaW)) / 2;
  /** środek kolumny rzędu q (także ułamkowego – w trakcie ruchu) */
  const colX = (q: number) => x0 + (3 - q) * cw + cw / 2 + commaW * Math.min(1, Math.max(0, -q));
  const commaX = x0 + 4 * cw + commaW / 2;
  const fsD = Math.min(46, cw * 0.66);
  const top = narrow ? 64 : 72;
  const bottom = 330;

  /* ── wartości trybów ── */
  const liczbaV = Number(useSceneValue("liczba", 3.45)) || 0;
  const ruch = Math.max(-3, Math.min(3, Math.round(Number(useSceneValue("ruch", 0)) || 0)));
  const paraS = String(useSceneValue("para", "4.5:0.5"));
  const przes = Math.max(0, Math.min(3, Math.round(Number(useSceneValue("przesun", 0)) || 0)));
  const k = tryb === "dzielenie" ? przes : tryb === "przesun" ? ruch : 0;
  const [kA = 0] = useTween([k], 5, scene.motion > 0);
  const settled = Math.abs(kA - k) < 0.03;

  /* ── wspólne rysunki ── */
  const header = (
    <SvgPart id="kolumny" anchor={[colX(3) - cw / 2 + 4, 20]}>
      <g opacity={dim("kolumny")}>
        <rect x={colX(-1) - cw / 2} y={top} width={3 * cw} height={bottom - top} fill={P.x} fillOpacity={0.045} />
        {PLACES.map((p, i) => (
          <g key={p}>
            <text x={colX(p)} y={narrow ? 30 : 32} textAnchor="middle" fontSize={narrow ? 16 : 17} fontWeight={700} fill={p < 0 ? P.x : P.text} fontFamily={FONT}>
              {WARTOSC[i]}
            </text>
            {!narrow && (
              <text x={colX(p)} y={54} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
                {NAZWA[i]}
              </text>
            )}
            {i > 0 && i !== 4 && <line x1={colX(p) + cw / 2} x2={colX(p) + cw / 2} y1={top} y2={bottom} stroke={P.faint} strokeWidth={1} />}
          </g>
        ))}
        {narrow && (
          <text x={W / 2} y={52} textAnchor="middle" fontSize={12} fill={P.muted} fontFamily={FONT}>
            każda kolumna na lewo – 10 razy więcej
          </text>
        )}
        <line x1={x0} x2={x0 + 7 * cw + commaW} y1={top} y2={top} stroke={P.faint} strokeWidth={1.5} />
      </g>
    </SvgPart>
  );

  /** Przecinek w wierszu (stoi zawsze w tej samej kolumnie). */
  const przecinek = (y: number, faint: boolean, key: string, color: string = P.accent) => (
    <text key={key} x={commaX} y={y + fsD * 0.34} textAnchor="middle" fontSize={fsD} fontWeight={800} fill={color} fillOpacity={faint ? 0.35 : 1} fontFamily={FONT} pointerEvents="none">
      ,
    </text>
  );

  /** Wiersz z liczbą przesuniętą o `kk` (animowane `ka`). */
  const wiersz = (list: Cyfra[], kk: number, ka: number, y: number, partId: string, label: string, opts: { pas?: boolean } = {}) => {
    const info = poPrzesunieciu(list, kk);
    const qs = list.map((c) => c.p + ka);
    const left = colX(Math.max(...qs)) - cw / 2 + 4;
    const right = colX(Math.min(...qs)) + cw / 2 - 4;
    const showFix = settled;
    const hasFrac = info.moved.some((c) => c.q < 0 && !info.skreslone.has(c.q)) || (showFix && info.dopisane.some((q) => q < 0));
    return (
      <g>
        {(!narrow || tryb === "dzielenie") && (
          <text x={m} y={y - fsD * 0.75} fontSize={14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {label}
          </text>
        )}
        <SvgPart id={partId} anchor={[left - 6, y - fsD * 0.55]}>
          <g opacity={dim(partId)}>
            {opts.pas !== false && (
              <rect x={left} y={y - fsD * 0.62} width={Math.max(0, right - left)} height={fsD * 1.24} rx={12} fill={P.accent} fillOpacity={0.07} stroke={P.accent} strokeOpacity={0.6} strokeWidth={2} />
            )}
            {list.map((c, i) => {
              const q = c.p + kk;
              const cross = showFix && info.skreslone.has(q);
              const cx = colX(c.p + ka);
              return (
                <g key={i} pointerEvents="none">
                  <text x={cx} y={y + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={P.text} fillOpacity={cross ? 0.35 : 1} fontFamily={FONT}>
                    {c.ch}
                  </text>
                  {cross && <line x1={cx - fsD * 0.32} x2={cx + fsD * 0.32} y1={y + fsD * 0.3} y2={y - fsD * 0.34} stroke={P.warn} strokeWidth={3} strokeLinecap="round" />}
                </g>
              );
            })}
          </g>
        </SvgPart>
        {przecinek(y, !hasFrac, `c${partId}`)}
        {showFix && info.dopisane.length > 0 && (
          <SvgPart id={partId === "pas" || partId === "dzielna" ? "zera" : `${partId}-zera`} anchor={[colX(info.dopisane[0]!) + 18, y + fsD * 0.7]}>
            <g opacity={dim("zera")} pointerEvents="none">
              {info.dopisane.map((q) => (
                <g key={q}>
                  <rect x={colX(q) - cw * 0.36} y={y - fsD * 0.55} width={cw * 0.72} height={fsD * 1.1} rx={8} fill={P.x} fillOpacity={0.14} />
                  <text x={colX(q)} y={y + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={P.x} fontFamily={FONT}>
                    0
                  </text>
                </g>
              ))}
            </g>
          </SvgPart>
        )}
      </g>
    );
  };

  /* ═════════ tryb: przesun ═════════ */
  if (tryb === "przesun") {
    const { list } = cyfry(liczbaV);
    const yA = 158;
    const yB = 272;
    const n = Math.abs(ruch);
    const wynik = liczbaV * 10 ** ruch;
    const op = ruch > 0 ? "·" : ":";
    const zapisG = ruch === 0 ? L(liczbaV) : `${L(liczbaV)} ${op} ${razy(n)} = ${L(wynik)}`;
    const zapisP =
      ruch === 0
        ? "Wybierz działanie – cyfry pojadą, przecinek zostanie na miejscu"
        : ruch > 0
          ? `cyfry o ${n} ${miejsc(n)} w lewo – liczba ${razy(n)} razy większa`
          : `cyfry o ${n} ${miejsc(n)} w prawo – liczba ${razy(n)} razy mniejsza`;
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tabela rzędów: ${zapisG}`}>
        {header}
        {wiersz(list, 0, 0, yA, "liczba", "liczba", { pas: false })}
        {/* strzałki: gdzie trafia każda cyfra */}
        {settled && ruch !== 0 && (
          <g pointerEvents="none" opacity={sel ? 0.3 : 1}>
            {list.map((c, i) => {
              const xa = colX(c.p);
              const xb = colX(c.p + ruch);
              const ya = yA + fsD * 0.6;
              const yb = yB - fsD * 0.78;
              const ang = Math.atan2(yb - ya, xb - xa);
              return (
                <g key={i}>
                  <line x1={xa} y1={ya} x2={xb} y2={yb} stroke={P.muted} strokeOpacity={0.55} strokeWidth={1.6} />
                  <path d={`M${xb},${yb} l${-9 * Math.cos(ang - 0.4)},${-9 * Math.sin(ang - 0.4)} M${xb},${yb} l${-9 * Math.cos(ang + 0.4)},${-9 * Math.sin(ang + 0.4)}`} stroke={P.muted} strokeOpacity={0.7} strokeWidth={1.6} fill="none" />
                </g>
              );
            })}
          </g>
        )}
        {wiersz(list, ruch, kA, yB, "pas", ruch === 0 ? "pas z cyframi" : "wynik")}
        <SvgPart id="przecinek" anchor={[commaX + 16, yB - fsD * 0.9]}>
          <rect x={commaX - commaW / 2} y={top} width={commaW} height={bottom - top} fill={P.accent} fillOpacity={0.05} />
        </SvgPart>
        <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 120 : 170), 372]}>
          <g opacity={dim("zapis")} pointerEvents="none">
            <text x={W / 2} y={380} textAnchor="middle" fontSize={narrow ? 26 : 32} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {zapisG}
            </text>
            <text x={W / 2} y={412} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={P.muted} fontFamily={FONT}>
              {zapisP}
            </text>
          </g>
        </SvgPart>
      </SvgStage>
    );
  }

  /* ═════════ tryb: dzielenie ═════════ */
  if (tryb === "dzielenie") {
    const [aS = "4.5", bS = "0.5"] = paraS.split(":");
    const a = Number(aS) || 0;
    const b = Number(bS) || 1;
    const A = cyfry(a);
    const Bc = cyfry(b);
    const yA = 158;
    const yB = 262;
    const q = a / b;
    const bNat = przes >= Bc.dec;
    const chain: string[] = [];
    for (let i = 0; i <= przes; i++) chain.push(`${L(a * 10 ** i)} : ${L(b * 10 ** i)}`);
    const zapisG = `${chain.slice(-2).join(" = ")}${bNat ? ` = ${L(q)}` : ""}`;
    const zapisP =
      przes === 0
        ? `dzielnik ${L(b)} ma ${Bc.dec} ${Bc.dec === 1 ? "cyfrę" : "cyfry"} po przecinku – przesuń obie liczby`
        : bNat
          ? `obie liczby · ${razy(przes)} – iloraz się nie zmienia: ${L(q)}`
          : `obie liczby · ${razy(przes)}, ale dzielnik ${L(b * 10 ** przes)} ma jeszcze przecinek`;
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dzielenie: ${zapisG}`}>
        {header}
        {wiersz(A.list, przes, kA, yA, "dzielna", "dzielna")}
        <text x={colX(3)} y={(yA + yB) / 2 + 8} textAnchor="middle" fontSize={narrow ? 22 : 26} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          :
        </text>
        {wiersz(Bc.list, przes, kA, yB, "dzielnik", "dzielnik")}
        <SvgPart id="przecinek" anchor={[commaX + 16, yA - fsD * 0.9]}>
          <rect x={commaX - commaW / 2} y={top} width={commaW} height={bottom - top} fill={P.accent} fillOpacity={0.05} />
        </SvgPart>
        <SvgPart id="iloraz" anchor={[W / 2 - (narrow ? 130 : 190), 372]}>
          <g opacity={dim("iloraz")} pointerEvents="none">
            <text x={W / 2} y={380} textAnchor="middle" fontSize={narrow ? 22 : 30} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {zapisG}
            </text>
            <text x={W / 2} y={412} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={bNat || przes === 0 ? P.muted : P.warn} fontFamily={FONT}>
              {zapisP}
            </text>
          </g>
        </SvgPart>
      </SvgStage>
    );
  }

  /* ═════════ tryb: slupek ═════════ */
  return <Slupek svgRef={svgRef} W={W} narrow={narrow} colX={colX} commaX={commaX} cw={cw} fsD={fsD} header={header} przecinek={przecinek} dim={dim} m={m} top={top} />;
}

/* ───────────────────────── słupek: dodawanie i odejmowanie ───────────────────────── */

interface SlupekProps {
  svgRef: RefObject<SVGSVGElement | null>;
  W: number;
  narrow: boolean;
  colX: (q: number) => number;
  commaX: number;
  cw: number;
  fsD: number;
  header: ReactNode;
  przecinek: (y: number, faint: boolean, key: string, color?: string) => ReactNode;
  dim: (id: string) => number;
  m: number;
  top: number;
}

function Slupek({ svgRef, W, narrow, colX, commaX, cw, fsD, header, przecinek, dim, m }: SlupekProps) {
  const a = Number(useSceneValue("a", 4.35)) || 0;
  const b = Number(useSceneValue("b", 3.875)) || 0;
  const minus = String(useSceneValue("dzialanie", "+")) === "-";
  const prawo = String(useSceneValue("uklad", "przecinek")) === "prawo";
  const krokRaw = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const zeraOn = !!useSceneValue("zera", false) || krokRaw > 0;

  const A = cyfry(a);
  const B = cyfry(b);
  const D = Math.max(A.dec, B.dec);
  const pTop = Math.max(A.list[0]!.p, B.list[0]!.p);
  const dig = (list: Cyfra[], p: number) => Number(list.find((c) => c.p === p)?.ch ?? 0);

  /* rachunek kolumna po kolumnie */
  type Krok = { p: number; res: number; carry: number; tops: Map<number, number>; opis: string };
  const kroki: Krok[] = [];
  const topNow = new Map<number, number>();
  for (let p = -D; p <= pTop; p++) topNow.set(p, dig(A.list, p));
  let carry = 0;
  for (let p = -D; p <= pTop; p++) {
    const nazwa = NAZWA_D[3 - p] ?? "";
    if (!minus) {
      const s = dig(A.list, p) + dig(B.list, p) + carry;
      const c = Math.floor(s / 10);
      const sk = carry ? `${carry} + ` : "";
      const opis = `${nazwa}: ${sk}${dig(A.list, p)} + ${dig(B.list, p)} = ${s}${c ? ` – piszemy ${s % 10}, ${c} dalej` : ""}`;
      carry = c;
      kroki.push({ p, res: s % 10, carry: c, tops: new Map(), opis });
    } else {
      let t = topNow.get(p)!;
      const bd = dig(B.list, p);
      let pozycz = false;
      if (t < bd) {
        let qq = p + 1;
        while (qq <= pTop && topNow.get(qq)! === 0) qq++;
        if (qq <= pTop) {
          topNow.set(qq, topNow.get(qq)! - 1);
          for (let r = qq - 1; r > p; r--) topNow.set(r, 9);
          t += 10;
          topNow.set(p, t);
          pozycz = true;
        }
      }
      const opis = `${nazwa}: ${t} − ${bd} = ${t - bd}${pozycz ? " (po pożyczeniu)" : ""}`;
      kroki.push({ p, res: t - bd, carry: 0, tops: new Map(topNow), opis });
    }
  }
  const finalCarry = !minus && carry ? carry : 0;
  const krok = Math.min(kroki.length, krokRaw);
  const done = krok === kroki.length;

  const yC = 112;
  const yA = 162;
  const yB = 224;
  const yLine = 256;
  const yR = 298;
  const shiftB = prawo ? B.dec - A.dec : 0; // błędne wyrównanie: cyfry b przesunięte

  const wynikV = minus ? a - b : a + b;
  const sign = minus ? "−" : "+";
  const tops = minus && krok > 0 ? kroki[krok - 1]!.tops : new Map<number, number>();

  /* cyfry jednej liczby (z dopisanymi zerami) */
  const rzad = (list: Cyfra[], dec: number, y: number, partId: string, shift = 0, color: string = P.text) => (
    <SvgPart id={partId} anchor={[colX(list[0]!.p + shift) - cw / 2 - 4, y - fsD * 0.5]}>
      <g opacity={dim(partId)} pointerEvents="none">
        {list.map((c, i) => {
          const changed = partId === "liczba" && tops.has(c.p) && tops.get(c.p) !== Number(c.ch);
          return (
            <g key={i}>
              <text x={colX(c.p + shift)} y={y + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={color} fillOpacity={changed ? 0.4 : 1} fontFamily={FONT}>
                {c.ch}
              </text>
              {changed && <line x1={colX(c.p) - fsD * 0.3} x2={colX(c.p) + fsD * 0.3} y1={y + fsD * 0.3} y2={y - fsD * 0.32} stroke={P.y} strokeWidth={2.5} />}
            </g>
          );
        })}
        {!prawo &&
          zeraOn &&
          Array.from({ length: D - dec }, (_, i) => -dec - 1 - i).map((p) => {
            const changed = partId === "liczba" && tops.has(p) && tops.get(p) !== 0;
            return (
              <g key={`z${p}`}>
                <rect x={colX(p) - cw * 0.36} y={y - fsD * 0.55} width={cw * 0.72} height={fsD * 1.1} rx={8} fill={P.x} fillOpacity={0.14} />
                <text x={colX(p)} y={y + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={P.x} fillOpacity={changed ? 0.45 : 1} fontFamily={FONT}>
                  0
                </text>
                {changed && <line x1={colX(p) - fsD * 0.3} x2={colX(p) + fsD * 0.3} y1={y + fsD * 0.3} y2={y - fsD * 0.32} stroke={P.y} strokeWidth={2.5} />}
              </g>
            );
          })}
      </g>
    </SvgPart>
  );

  const cur = krok > 0 && krok <= kroki.length ? kroki[krok - 1]! : null;
  const nextCol = !done && !prawo ? kroki[krok]!.p : null;

  let zapisG = `${L(a)} ${sign} ${L(b)} = ?`;
  let zapisP = "Przecinek pod przecinkiem – każda cyfra stoi w swojej kolumnie";
  if (prawo) {
    zapisG = `${L(a)} ${sign} ${L(b)}`;
    zapisP = `Źle! Do prawej: ${MIAN[B.dec]} stoją pod ${NARZ[A.dec]} – różne rzędy`;
  } else if (done) {
    zapisG = `${L(a)} ${sign} ${L(b)} = ${L(wynikV)}`;
    zapisP = cur?.opis ?? "";
  } else if (cur) {
    zapisP = cur.opis;
  } else if (zeraOn && A.dec !== B.dec) {
    zapisP = "Dopisane zera nie zmieniają liczby – teraz obie mają tyle samo cyfr po przecinku";
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Słupek: ${zapisG}`}>
      {header}
      {/* bieżąca kolumna */}
      <SvgPart id="kolumna" anchor={[colX(nextCol ?? cur?.p ?? -D) + cw / 2 - 4, 84]}>
        {(nextCol !== null || cur) && !prawo && (
          <rect x={colX(nextCol ?? cur!.p) - cw / 2 + 2} y={84} width={cw - 4} height={yR + fsD * 0.6 - 84} rx={10} fill="none" stroke={P.accent} strokeOpacity={0.5} strokeWidth={2} strokeDasharray="6 5" />
        )}
      </SvgPart>

      {/* przeniesienia albo pożyczone wartości */}
      <SvgPart id="przeniesienie" anchor={[colX(pTop + 1) - 4, yC - 16]}>
        <g opacity={dim("przeniesienie")} pointerEvents="none">
          {!prawo &&
            !minus &&
            kroki.slice(0, krok).map(
              (s) =>
                s.carry > 0 && (
                  <text key={s.p} x={colX(s.p + 1)} y={yC} textAnchor="middle" fontSize={narrow ? 16 : 20} fontWeight={700} fill={P.y} fontFamily={FONT}>
                    +{s.carry}
                  </text>
                ),
            )}
          {!prawo &&
            minus &&
            [...tops.entries()].map(([p, v]) =>
              v !== dig(A.list, p) ? (
                <text key={p} x={colX(p)} y={yC} textAnchor="middle" fontSize={narrow ? 16 : 20} fontWeight={700} fill={P.y} fontFamily={FONT}>
                  {v}
                </text>
              ) : null,
            )}
        </g>
      </SvgPart>

      {rzad(A.list, A.dec, yA, "liczba")}
      {przecinek(yA, false, "ca")}
      <text x={Math.max(m + 8, colX(pTop + 1))} y={yB + fsD * 0.34} textAnchor="middle" fontSize={fsD} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        {sign}
      </text>
      {rzad(B.list, B.dec, yB, "druga", shiftB, prawo ? P.warn : P.text)}
      {prawo ? (
        <text x={shiftB === 0 ? commaX : (colX(shiftB) + colX(shiftB - 1)) / 2} y={yB + fsD * 0.34} textAnchor="middle" fontSize={fsD} fontWeight={800} fill={P.warn} fontFamily={FONT} pointerEvents="none">
          ,
        </text>
      ) : (
        przecinek(yB, false, "cb")
      )}
      <line x1={colX(pTop + 1) - cw / 2} x2={colX(-3) + cw / 2} y1={yLine} y2={yLine} stroke={P.line} strokeWidth={2.5} pointerEvents="none" />

      {/* wynik */}
      <SvgPart id="wynik" anchor={[colX(pTop + 1) - cw / 2, yR - fsD * 0.5]}>
        <g opacity={dim("wynik")} pointerEvents="none">
          {!prawo &&
            kroki.slice(0, krok).map((s) => (
              <text key={s.p} x={colX(s.p)} y={yR + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={800} fill={P.accent} fontFamily={FONT}>
                {s.res}
              </text>
            ))}
          {!prawo && done && finalCarry > 0 && (
            <text x={colX(pTop + 1)} y={yR + fsD * 0.36} textAnchor="middle" fontSize={fsD} fontWeight={800} fill={P.accent} fontFamily={FONT}>
              {finalCarry}
            </text>
          )}
        </g>
      </SvgPart>
      {!prawo && krok > 0 && przecinek(yR, !kroki.slice(0, krok).some((s) => s.p >= 0), "cr")}

      <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 120 : 170), 372]}>
        <g opacity={dim("zapis")} pointerEvents="none">
          <text x={W / 2} y={380} textAnchor="middle" fontSize={narrow ? 24 : 30} fontWeight={700} fill={prawo ? P.warn : P.accent} fontFamily={FONT}>
            {zapisG}
          </text>
          <text x={W / 2} y={412} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={prawo ? P.warn : P.muted} fontFamily={FONT}>
            {zapisP}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
