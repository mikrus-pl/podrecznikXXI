/**
 * Skala zwykła a skala logarytmiczna (SVG) – natężenie dźwięku z lekcji o logarytmach.
 *
 * Te same źródła dźwięku (od progu słyszalności 10⁰ do odrzutowca 10¹²) na dwóch osiach:
 * - zwykłej (liniowej): odległość ∝ samej liczbie – wszystko poza odrzutowcem zlewa się przy zerze,
 * - logarytmicznej: każda działka to ×10, więc położenie liczby to jej wykładnik, czyli logarytm.
 * Przejście między osiami jest płynne (punkty przesuwają się). Suwak `w` przesuwa liczbę b = 10^w;
 * pod osią widać, między którymi potęgami dziesiątki leży i ile wynosi log b.
 *
 * Elementy (id → YAML `parts`): os, szept, rozmowa, odrzutowiec, dzialka, liczba-b.
 * Stan: skala ("liniowa" | "logarytmiczna"), w (wykładnik liczby b, 0–12), b (pokaż liczbę b).
 *
 * Opcjonalny parametr `tryb` (dopisany przez zespół R2a, LO 2 rozsz. „logarytmy-i-zamiana-podstawy”):
 * - "dzwiek" (domyślnie) – wszystko jak wyżej, bez zmian;
 * - "zamiana" – miarka logarytmiczna do wzoru na zamianę podstawy. Oś, na której położenie liczby x to ln x
 *   (mnożenie = przesunięcie o stały krok). Tor „×c” (nowa podstawa, błękit): ile skoków ×c od 1 do b – to log_c b;
 *   tor „×a” (stara podstawa, akcent): ile skoków ×a od 1 do b – to log_a b (ostatni skok bywa ułamkowy – przerywany);
 *   tor pod osią (fiolet): jeden skok ×a zmierzony skokami ×c – to log_c a. Stąd log_a b = log_c b / log_c a:
 *   zmiana „jednostki” c zmienia licznik i mianownik, ale nie ich iloraz. Ujemny logarytm (a < 1 albo b < 1) = skoki
 *   w przeciwną stronę. Pod osią przy potęgach c ich wykładniki (współrzędna mierzona w skokach ×c).
 *   Elementy: "tor-c", "tor-a", "skok-a", "os-log", "wzor-zamiany". Stan: stara (a: 2, 3, 4, 8, 9, 10, 0,5, 0,25…),
 *   liczba (b > 0), nowa (c: 2, 3, 10 albo "e").
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const MAXE = 12;

const ZRODLA: { id: string; nazwa: string; e: number }[] = [
  { id: "prog", nazwa: "próg słyszalności", e: 0 },
  { id: "szept", nazwa: "szept", e: 2 },
  { id: "rozmowa", nazwa: "rozmowa", e: 6 },
  { id: "ulica", nazwa: "ruchliwa ulica", e: 8 },
  { id: "odrzutowiec", nazwa: "odrzutowiec", e: 12 },
];

/** Liczba słownie-skrótowo: 50 000, 3,2 mln, 4 mld, 1 bln. */
function duza(v: number): string {
  if (v < 1e4) return liczba(v, v < 10 ? 1 : 0);
  if (v < 1e6) return liczba(Math.round(v / 100) * 100, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  if (v < 1e9) return `${liczba(v / 1e6, 1)} mln`;
  if (v < 1e12) return `${liczba(v / 1e9, 1)} mld`;
  return `${liczba(v / 1e12, 1)} bln`;
}

function SkalaDzwieku() {
  const scene = useScene();
  const log = String(useSceneValue("skala", "liniowa")) === "logarytmiczna";
  const w = Math.min(MAXE, Math.max(0, Number(useSceneValue("w", 4.7))));
  const pokazB = !!useSceneValue("b", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 470, 940);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;
  const [t] = useTween([log ? 1 : 0], 3.2, scene.motion > 0);
  const tt = t!;

  const L = narrow ? 34 : 56;
  const R = W - (narrow ? 34 : 56);
  const Y0 = 236;
  const Xlin = (e: number) => L + (10 ** e / 10 ** MAXE) * (R - L);
  const Xlog = (e: number) => L + (e / MAXE) * (R - L);
  const X = (e: number) => Xlin(e) + (Xlog(e) - Xlin(e)) * tt;

  // podpisy źródeł: na osi liniowej ułożone w słupek po lewej (wszystkie są przy zerze), na logarytmicznej – nad punktami
  const labels = ZRODLA.map((z, i) => {
    const xl = X(z.e);
    const stackY = 58 + i * 30;
    const spreadY = i % 2 === 0 ? Y0 - 46 : Y0 - 92;
    const y = stackY + (spreadY - stackY) * tt;
    const lx = (z.e === MAXE ? Math.min(xl, R - 6) : Math.max(L + 2, xl)) * tt + (z.e === MAXE ? R - 6 : L + 26) * (1 - tt);
    const anchor: "start" | "end" | "middle" = z.e === MAXE ? "end" : tt > 0.5 && z.e > 0 ? "middle" : "start";
    return { ...z, xl, y, lx, anchor };
  });

  const ticksLog = Array.from({ length: MAXE + 1 }, (_, e) => e);
  const showEvery = narrow ? 2 : 1;
  const bX = X(w);
  const bVal = 10 ** w;
  const lo = Math.floor(w + 1e-9);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Natężenie dźwięku na skali ${log ? "logarytmicznej" : "zwykłej"}`}>
      {/* nagłówek */}
      <text x={W / 2} y={30} textAnchor="middle" fontSize={narrow ? 17 : 19} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {log ? "skala logarytmiczna: każda działka to ×10" : "zwykła skala: równe działki to równe dodawanie"}
      </text>

      {/* ── oś ── */}
      <SvgPart id="os" anchor={[R + 2, Y0 + 30]}>
        <line x1={L - 10} x2={R + 14} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <path d={`M${R + 20},${Y0} l-14,-7 v14 Z`} fill={P.line} />
        <rect x={L} y={Y0 - 12} width={R - L} height={24} fill="transparent" />
      </SvgPart>

      {/* podziałka liniowa (zanika) */}
      <g opacity={1 - tt} pointerEvents="none">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={L + f * (R - L)} x2={L + f * (R - L)} y1={Y0 - 8} y2={Y0 + 8} stroke={P.line} strokeWidth={2} />
            <text x={L + f * (R - L)} y={Y0 + 32} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
              {f === 0 ? "0" : f === 1 ? `10${sup(12)}` : `${liczba(f, 2)}·10${sup(12)}`}
            </text>
          </g>
        ))}
      </g>

      {/* podziałka logarytmiczna (pojawia się) */}
      <g opacity={tt} pointerEvents="none">
        {ticksLog.map((e) => (
          <g key={e}>
            <line x1={Xlog(e)} x2={Xlog(e)} y1={Y0 - 8} y2={Y0 + 8} stroke={P.line} strokeWidth={2} />
            {e % showEvery === 0 && (
              <>
                <text x={Xlog(e)} y={Y0 + 32} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
                  10{sup(e)}
                </text>
                <text x={Xlog(e)} y={Y0 + 58} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.x} fontFamily={FONT}>
                  {e}
                </text>
              </>
            )}
          </g>
        ))}
        <text x={L - (narrow ? 6 : 12)} y={Y0 + 58} textAnchor="end" fontSize={14} fill={P.x} fontFamily={FONT}>
          log
        </text>
      </g>

      {/* działka ×10 */}
      <SvgPart id="dzialka" anchor={[(Xlog(3) + Xlog(4)) / 2, Y0 + 92]}>
        <g opacity={tt}>
          <path d={`M${Xlog(3)},${Y0 + 70} Q${(Xlog(3) + Xlog(4)) / 2},${Y0 + 92} ${Xlog(4)},${Y0 + 70}`} fill="none" stroke={P.accent} strokeWidth={2.5} />
          <text x={(Xlog(3) + Xlog(4)) / 2} y={Y0 + 104} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            ×10
          </text>
          <rect x={Xlog(3)} y={Y0 + 64} width={Xlog(4) - Xlog(3)} height={44} fill="transparent" />
        </g>
      </SvgPart>

      {/* ── źródła dźwięku ── */}
      {labels.map((z) => {
        const content = (
          <g>
            <line x1={z.xl} x2={z.lx + (z.anchor === "start" ? -6 : z.anchor === "end" ? 6 : 0)} y1={Y0 - 6} y2={z.y + 8} stroke={P.faint} strokeWidth={1.5} />
            <circle cx={z.xl} cy={Y0} r={7} fill={z.e === MAXE ? P.accent : P.text} />
            <text x={z.lx} y={z.y} textAnchor={z.anchor} fontSize={narrow ? 14 : 16} fontWeight={600} fill={P.text} fontFamily={FONT}>
              {z.nazwa}
              <tspan fill={P.muted} fontWeight={400}>
                {" "}
                10{sup(z.e)}
              </tspan>
            </text>
          </g>
        );
        return (
          <SvgPart key={z.id} id={z.id} anchor={[z.lx + (z.anchor === "end" ? -20 : 20), z.y - 26]}>
            {content}
          </SvgPart>
        );
      })}

      {/* lupa na osi liniowej: szept i rozmowa w jednej kresce */}
      <g opacity={(1 - tt) * (sel === "szept" || sel === "rozmowa" || scene.focus === "szept" ? 1 : 0.85)} pointerEvents="none">
        <text x={L} y={Y0 + 70} fontSize={15} fill={P.warn} fontFamily={FONT}>
          ↑ tu leży wszystko oprócz odrzutowca
        </text>
        <text x={L} y={Y0 + 92} fontSize={14} fill={P.muted} fontFamily={FONT}>
          rozmowa to dopiero milionowa część drogi do odrzutowca
        </text>
      </g>

      {/* ── liczba b ── */}
      <SvgPart id="liczba-b" anchor={[bX, Y0 - 40]}>
        <g opacity={pokazB ? 1 : 0} style={{ transition: "opacity .35s" }}>
          <line x1={bX} x2={bX} y1={Y0 - 22} y2={Y0 + 22} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
          <circle cx={bX} cy={Y0} r={9} fill={P.accent} stroke="#0b0a17" strokeWidth={3} />
          {tt > 0.5 && lo < MAXE && (
            <rect x={Xlog(lo)} y={Y0 - 5} width={Xlog(lo + 1) - Xlog(lo)} height={10} rx={5} fill={P.accent} fillOpacity={0.25} />
          )}
          <text x={W / 2} y={H - 46} textAnchor="middle" fontSize={narrow ? 17 : 19} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            b ≈ {duza(bVal)}
            <tspan dx={18} fill={P.x}>{`log b ≈ ${liczba(w, 1)}`}</tspan>
          </text>
          <text x={W / 2} y={H - 18} textAnchor="middle" fontSize={narrow ? 15 : 16} fill={P.muted} fontFamily={FONT}>
            {lo < MAXE && Math.abs(w - lo) > 1e-9 ? `między 10${sup(lo)} a 10${sup(lo + 1)}, więc ${lo} < log b < ${lo + 1}` : `b = 10${sup(lo)}, więc log b = ${lo}`}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „zamiana”: miarka do zamiany podstawy logarytmu ═════════════════════════ */

const ZH = 440;
const isE = (v: number) => Math.abs(v - Math.E) < 1e-9;
/** zapis liczby: e, ułamki 1/2, 1/4, liczby całkowite i dziesiętne po polsku */
function zapisLiczby(v: number): string {
  if (isE(v)) return "e";
  for (const d of [2, 3, 4, 5, 8, 10]) if (Math.abs(v * d - 1) < 1e-9) return `1/${d}`;
  return Math.abs(v) >= 1e4 ? liczba(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : liczba(v, 3);
}
/** „log_a x” jako fragmenty tekstu SVG (podstawa w indeksie dolnym; 10 → log, e → ln) */
function Log({ base, arg, fs }: { base: number; arg: string; fs: number }) {
  if (isE(base)) return <tspan>{`ln ${arg}`}</tspan>;
  if (Math.abs(base - 10) < 1e-9) return <tspan>{`log ${arg}`}</tspan>;
  return (
    <>
      <tspan>log</tspan>
      <tspan baselineShift="sub" fontSize={fs * 0.68}>
        {zapisLiczby(base)}
      </tspan>
      <tspan>{` ${arg}`}</tspan>
    </>
  );
}
const logLen = (base: number, arg: string) => (isE(base) || Math.abs(base - 10) < 1e-9 ? 4 : 3 + zapisLiczby(base).length * 0.68) + arg.length + 1;
const wynik = (v: number) => {
  if (Math.abs(v - Math.round(v)) < 1e-9) return liczba(Math.round(v), 0);
  for (const d of [2, 3, 4]) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return `${v < 0 ? "−" : ""}${Math.abs(Math.round(v * d))}/${d}`;
  return `≈ ${liczba(v, 3)}`;
};

function ZamianaPodstawy() {
  const aRaw = useSceneValue("stara", 4);
  const bRaw = useSceneValue("liczba", 8);
  const cRaw = useSceneValue("nowa", 2);
  const num = (v: unknown, d: number) => {
    if (v === "e") return Math.E;
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : d;
  };
  let a = num(aRaw, 4);
  if (Math.abs(a - 1) < 1e-9) a = 2;
  const b = num(bRaw, 8);
  let c = num(cRaw, 2);
  if (Math.abs(c - 1) < 1e-9) c = 2;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, ZH, 360, 940);
  const narrow = W < 640;

  const la = Math.log(a);
  const lb = Math.log(b);
  const lc = Math.log(c);
  const nA = lb / la; // log_a b
  const nC = lb / lc; // log_c b
  const nAC = la / lc; // log_c a
  const lo = Math.min(0, lb, la) - 0.25 * Math.max(1, Math.abs(lb), Math.abs(la));
  const hi = Math.max(0, lb, la) + 0.25 * Math.max(1, Math.abs(lb), Math.abs(la));
  const L = narrow ? 22 : 44;
  const R = W - (narrow ? 22 : 44);
  const X = (u: number) => L + ((u - lo) / (hi - lo)) * (R - L);

  const yC = 128;
  const yA = 206;
  const Y0 = 270;
  const yD = 344;
  const fs = narrow ? 15 : 16;

  /** skoki o długości `step` (logarytm mnożnika) od 0 do `cel`; ostatni ułamkowy – przerywany */
  const skoki = (step: number, cel: number, y: number, kolor: string, mnoznik: string): ReactNode => {
    const n = cel / step; // ze znakiem
    const etykieta = `${n < 0 ? "÷" : "×"}${mnoznik}`; // ujemny logarytm: skoki „wstecz” (dzielenie przez podstawę)
    const dir = Math.sign(n) * Math.sign(step);
    const k = Math.floor(Math.abs(n) + 1e-9);
    const f = Math.abs(n) - k;
    const len = Math.abs(step);
    const out: ReactNode[] = [];
    const arc = (u0: number, u1: number, dashed: boolean, key: string, label: string) => {
      const x0 = X(u0);
      const x1 = X(u1);
      const h = Math.min(40, Math.abs(x1 - x0) * 0.5 + 6);
      const mx = (x0 + x1) / 2;
      out.push(
        <g key={key}>
          <path d={`M${x0},${y} Q${mx},${y - h * 2} ${x1},${y}`} fill="none" stroke={kolor} strokeWidth={dashed ? 2.2 : 2.8} strokeDasharray={dashed ? "5 5" : undefined} />
          {(() => {
            const th = Math.atan2(2 * h, x1 - mx);
            const bx = x1 - 9 * Math.cos(th);
            const by = y - 9 * Math.sin(th);
            const nx = -Math.sin(th) * 4.5;
            const ny = Math.cos(th) * 4.5;
            return <path d={`M${x1},${y} L${bx + nx},${by + ny} L${bx - nx},${by - ny} Z`} fill={kolor} />;
          })()}
          {label && Math.abs(x1 - x0) > 26 && (
            <text x={mx} y={y - h - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={kolor} fontFamily={FONT}>
              {label}
            </text>
          )}
        </g>,
      );
    };
    const maxPelnych = 24;
    for (let i = 0; i < Math.min(k, maxPelnych); i++) arc(dir * i * len, dir * (i + 1) * len, false, `p${i}`, i === 0 || Math.abs(X(len) - X(0)) > 44 ? etykieta : "");
    if (f > 1e-6) arc(dir * k * len, dir * (k + f) * len, true, "f", liczba(f, 2) === "0,5" ? "½" : "");
    return <g pointerEvents="none">{out}</g>;
  };

  // podziałka: potęgi nowej podstawy c (wykładnik pod osią) + liczby 1, a, b
  const ticks: { u: number; t: string; k?: number }[] = [];
  const kMin = Math.ceil(lo / Math.abs(lc));
  const kMax = Math.floor(hi / Math.abs(lc));
  const krok = kMax - kMin > 14 ? 2 : 1;
  for (let k = kMin; k <= kMax; k += 1) {
    const u = k * Math.abs(lc);
    const base = lc > 0 ? c : 1 / c;
    const val = base ** k;
    const t = isE(c) ? (k === 0 ? "1" : k === 1 ? "e" : `e${sup(k)}`) : zapisLiczby(val);
    if ((k - kMin) % krok === 0 || k === 0) ticks.push({ u, t, k: lc > 0 ? k : -k });
  }
  const bliskoTicka = (u: number) => ticks.some((t) => Math.abs(X(t.u) - X(u)) < 22);
  const coIle = Math.abs(X(Math.abs(lc) * krok) - X(0)) < 34 ? 2 : 1;
  const rown = (v: number) => (wynik(v).startsWith("≈") ? ` ${wynik(v)}` : ` = ${wynik(v)}`);
  const ladny = (v: number) => !wynik(v).startsWith("≈");
  const przybl = !(ladny(nC) && ladny(nAC));

  const ta = zapisLiczby(a);
  const tb = zapisLiczby(b);
  const tc = zapisLiczby(c);
  const fsF = narrow ? 16 : 20;

  // wzór: log_a b = log_c b / log_c a = nC / nAC = nA
  const w1 = logLen(a, tb) * fsF * 0.56;
  const wFr = Math.max(logLen(c, tb), logLen(c, ta)) * fsF * 0.56;
  const wR = Math.max(wynik(nC).replace("≈ ", "").length, wynik(nAC).replace("≈ ", "").length) * fsF * 0.56 + 10;
  const wEnd = (wynik(nA).length + 2) * fsF * 0.56;
  const G = 18;
  const total = w1 + G + wFr + G + wR + G + wEnd;
  let fx0 = Math.max(6, W / 2 - total / 2);
  const fy = ZH - 46;
  const frac = (x: number, w: number, top: ReactNode, bot: ReactNode, kolorG: string, kolorD: string) => (
    <g>
      <text x={x + w / 2} y={fy - 8} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={kolorG} fontFamily={FONT}>
        {top}
      </text>
      <line x1={x} x2={x + w} y1={fy} y2={fy} stroke={P.text} strokeWidth={1.6} />
      <text x={x + w / 2} y={fy + fsF + 4} textAnchor="middle" fontSize={fsF} fontWeight={700} fill={kolorD} fontFamily={FONT}>
        {bot}
      </text>
    </g>
  );
  const xEq1 = fx0 + w1 + G / 2;
  const xFr = fx0 + w1 + G;
  const xEq2 = xFr + wFr + G / 2;
  const xR = xFr + wFr + G;
  const xEq3 = xR + wR + G / 2;
  fx0 = Math.max(6, fx0);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${ZH}`} role="img" aria-label={`Zamiana podstawy: logarytm ${ta} z ${tb} to log ${tc} z ${tb} podzielony przez log ${tc} z ${ta}`}>
      <text x={W / 2} y={34} textAnchor="middle" fontSize={narrow ? 16 : 19} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {`Ile skoków ×${ta} prowadzi od 1 do ${tb}?`}
      </text>
      <text x={W / 2} y={58} textAnchor="middle" fontSize={narrow ? 13 : 14} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        miarka logarytmiczna: każdy skok ×{ta} ma tę samą długość
      </text>

      {/* prowadnice przez wszystkie tory: 1 i b */}
      {[0, lb].map((u, i) => (
        <line key={i} x1={X(u)} x2={X(u)} y1={yC - 50} y2={yD + 8} stroke={P.faint} strokeWidth={1} strokeDasharray="3 5" pointerEvents="none" />
      ))}

      {/* tor c */}
      <SvgPart id="tor-c" anchor={[R - 8, yC - 52]}>
        <line x1={L} x2={R} y1={yC} y2={yC} stroke={P.x} strokeOpacity={0.35} strokeWidth={1.5} pointerEvents="none" />
        {skoki(lc, lb, yC, P.x, tc)}
        <text x={narrow ? L : L} y={yC + 22} fontSize={fs} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
          <Log base={c} arg={tb} fs={fs} />
          {rown(nC)}
          <tspan fill={P.muted} fontWeight={400}>{`  (skoków ×${tc})`}</tspan>
        </text>
      </SvgPart>

      {/* tor a */}
      <SvgPart id="tor-a" anchor={[R - 8, yA - 52]}>
        <line x1={L} x2={R} y1={yA} y2={yA} stroke={P.accent} strokeOpacity={0.35} strokeWidth={1.5} pointerEvents="none" />
        {skoki(la, lb, yA, P.accent, ta)}
        <text x={L} y={yA + 22} fontSize={fs} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
          <Log base={a} arg={tb} fs={fs} />
          {rown(nA)}
          <tspan fill={P.muted} fontWeight={400}>{nA < 0 ? "  (skoki w przeciwną stronę)" : `  (skoków ×${ta})`}</tspan>
        </text>
      </SvgPart>

      {/* oś */}
      <SvgPart id="os-log" anchor={[L + 14, Y0 - 30]}>
        <g pointerEvents="none">
          <line x1={L - 8} x2={R + 8} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={2.5} />
          {ticks.map((t) => (
            <g key={t.u}>
              <line x1={X(t.u)} x2={X(t.u)} y1={Y0 - 7} y2={Y0 + 7} stroke={P.line} strokeWidth={1.8} />
              {(t.k ?? 0) % coIle === 0 && (
                <>
                  <text x={X(t.u)} y={Y0 - 12} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
                    {t.t}
                  </text>
                  <text x={X(t.u)} y={Y0 + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.x} fontFamily={FONT}>
                    {liczba(t.k ?? 0, 0)}
                  </text>
                </>
              )}
            </g>
          ))}
          <circle cx={X(lb)} cy={Y0} r={7} fill={P.accent} stroke="#0b0a17" strokeWidth={2} />
          {!bliskoTicka(lb) && (
            <text x={X(lb)} y={Y0 - 12} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {tb}
            </text>
          )}
          <circle cx={X(0)} cy={Y0} r={5} fill={P.text} />
        </g>
      </SvgPart>

      {/* jeden skok ×a zmierzony skokami ×c */}
      <SvgPart id="skok-a" anchor={[R - 8, yD + 26]}>
        <line x1={X(0)} x2={X(la)} y1={yD} y2={yD} stroke={P.y} strokeWidth={5} strokeLinecap="round" opacity={0.5} pointerEvents="none" />
        {skoki(lc, la, yD, P.y, tc)}
        <text x={L} y={yD + 26} fontSize={fs} fontWeight={700} fill={P.y} fontFamily={FONT} pointerEvents="none">
          {`skok ×${ta}: `}
          <Log base={c} arg={ta} fs={fs} />
          {rown(nAC)}
          <tspan fill={P.muted} fontWeight={400}>{`  (skoków ×${tc})`}</tspan>
        </text>
      </SvgPart>

      {/* wzór */}
      <SvgPart id="wzor-zamiany" anchor={[Math.min(W - 24, fx0 + total + 18), fy - 30]}>
        <g pointerEvents="none">
          <text x={fx0} y={fy + 6} fontSize={fsF} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            <Log base={a} arg={tb} fs={fsF} />
          </text>
          <text x={xEq1} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
            =
          </text>
          {frac(xFr, wFr, <Log base={c} arg={tb} fs={fsF} />, <Log base={c} arg={ta} fs={fsF} />, P.x, P.y)}
          <text x={xEq2} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
            {przybl ? "≈" : "="}
          </text>
          {frac(xR, wR, wynik(nC).replace("≈ ", ""), wynik(nAC).replace("≈ ", ""), P.x, P.y)}
          <text x={xEq3} y={fy + 6} textAnchor="middle" fontSize={fsF} fill={P.text} fontFamily={FONT}>
            {przybl || Math.abs(nA * 1000 - Math.round(nA * 1000)) > 1e-6 ? "≈" : "="}
          </text>
          <text x={xEq3 + 14} y={fy + 6} fontSize={fsF} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {liczba(nA, 3)}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}

export default function SkalaLogarytmiczna() {
  const tryb = String(useSceneValue("tryb", "dzwiek"));
  return tryb === "zamiana" ? <ZamianaPodstawy /> : <SkalaDzwieku />;
}
