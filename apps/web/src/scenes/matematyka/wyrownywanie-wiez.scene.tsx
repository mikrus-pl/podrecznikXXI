/**
 * Wyrównywanie wież – średnia arytmetyczna (SVG, kl. V).
 *
 * Wieże z jednakowych klocków mają różne wysokości. Suwak postępu przenosi klocki po jednym z wyższych wież
 * na niższe, aż wszystkie staną na jednym poziomie – to średnia arytmetyczna. Nad wieżami suma, która się
 * nie zmienia (klocków nie dokładamy ani nie wyrzucamy). Przełącznik wartości odstającej zamienia jedną wieżę
 * w bardzo wysoką (różowe klocki) – poziom średniej wyraźnie idzie w górę. Przełącznik „środkowa” ustawia wieże
 * od najniższej do najwyższej i zaznacza wieżę (wieże) w środku, żeby porównać ją ze średnią.
 * Kolory: klocki fioletowe, wartość odstająca różowa, poziom średniej – akcent, środkowa wartość – niebieski.
 *
 * Zestawy (`zestaw`): "wieze" (Antek 2, Maja 5, Kacper 3, Oliwia 6; odstająca: Oliwia 14),
 *   "oliwia" (wydatki Pon–Pt po 5 zł, klocek = 5 zł; odstająca: piątek 80 zł),
 *   "woda1" / "woda2" (zużycie wody rodziny Stasia, klocek = 10 l; tydzień zwykły i EKO).
 *
 * Elementy (id → YAML `parts`): wieze, klocek, poziom, suma, odstajaca, srodkowa.
 * Stan: zestaw, postep (0–100%: jaka część klocków już przeniesiona), odstajaca, srodkowa.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;

interface Zestaw {
  nazwy: string[];
  w: number[]; // wysokości w klockach
  odst?: [number, number]; // [indeks, wysokość odstająca]
  klocek: number; // ile znaczy jeden klocek
  jedn: string; // jednostka (puste = klocki)
}

const ZESTAWY: Record<string, Zestaw> = {
  wieze: { nazwy: ["Antek", "Maja", "Kacper", "Oliwia"], w: [2, 5, 3, 6], odst: [3, 14], klocek: 1, jedn: "" },
  oliwia: { nazwy: ["Pon", "Wt", "Śr", "Czw", "Pt"], w: [1, 1, 1, 1, 1], odst: [4, 16], klocek: 5, jedn: "zł" },
  woda1: { nazwy: ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Ndz"], w: [48, 45, 51, 46, 49, 62, 56], klocek: 10, jedn: "l" },
  woda2: { nazwy: ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Ndz"], w: [39, 37, 41, 38, 40, 51, 48], klocek: 10, jedn: "l" },
};

/** 1 klocek, 2–4 klocki, 5 klocków. */
const klockow = (n: number) => {
  if (!Number.isInteger(n)) return "klocka";
  if (n === 1) return "klocek";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "klocki" : "klocków";
};
const ease = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
};
const fit = (text: string, maxW: number, fs: number) => Math.min(fs, maxW / (text.length * 0.55));

export default function WyrownywanieWiez() {
  const scene = useScene();
  const z = ZESTAWY[String(useSceneValue("zestaw", "wieze"))] ?? ZESTAWY.wieze!;
  const postep = Math.min(1, Math.max(0, (Number(useSceneValue("postep", 0)) || 0) / 100));
  const odstajaca = !!useSceneValue("odstajaca", false) && !!z.odst;
  const srodkowa = !!useSceneValue("srodkowa", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  const sel = scene.active ?? scene.focus;

  const h = z.w.map((v, i) => (odstajaca && z.odst && z.odst[0] === i ? z.odst[1] : v));
  const n = h.length;
  const suma = h.reduce((a, b) => a + b, 0);
  const sr = suma / n;
  const lvl = Math.floor(sr + 1e-9);
  const iOdst = odstajaca && z.odst ? z.odst[0] : -1;

  /* ── plan przenosin: górne klocki z wysokich wież → wolne miejsca w niskich ── */
  const zrodla: { i: number; l: number }[] = [];
  const cele: { i: number; l: number }[] = [];
  h.forEach((v, i) => {
    for (let l = v - 1; l >= lvl; l--) if (v > lvl) zrodla.push({ i, l });
    for (let l = v; l < lvl; l++) cele.push({ i, l });
  });
  zrodla.sort((a, b) => b.l - a.l || a.i - b.i);
  cele.sort((a, b) => a.l - b.l || a.i - b.i);
  const ruchy = cele.map((c, k) => ({ z: zrodla[k]!, c }));
  const N = ruchy.length;
  const ruchOd = new Map<string, number>(); // klocek źródłowy → numer ruchu
  ruchy.forEach((r, k) => ruchOd.set(`${r.z.i}:${r.z.l}`, k));
  const q = (k: number) => Math.min(1, Math.max(0, postep * N - k));
  const done = ruchy.filter((_, k) => q(k) >= 1).length;
  const teraz = h.slice();
  ruchy.forEach((r, k) => {
    if (q(k) >= 0.5) {
      teraz[r.z.i]!--;
      teraz[r.c.i]!++;
    }
  });

  /* ── mediana (środkowa wartość) ── */
  const kolej = h.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i);
  const srodek = n % 2 ? [kolej[(n - 1) / 2]!.i] : [kolej[n / 2 - 1]!.i, kolej[n / 2]!.i];
  const med = n % 2 ? kolej[(n - 1) / 2]!.v : (kolej[n / 2 - 1]!.v + kolej[n / 2]!.v) / 2;
  const miejsce = h.map((_, i) => (srodkowa ? kolej.findIndex((k) => k.i === i) : i));

  /* ── układ ── */
  const top = 74;
  const base = H - 112;
  const x0 = 20;
  const colW = (W - 2 * x0) / n;
  const maxH = Math.max(...h, lvl + 1);
  const bsT = Math.min(colW * 0.62, (base - top) / maxH, 54);
  const [bs, ...xs] = useTween([bsT, ...miejsce.map((m) => x0 + colW * (m + 0.5))], 6, scene.motion > 0);
  const gap = bs! >= 9 ? 2 : 0;
  const bw = Math.min(colW * 0.62, 54);
  const yL = (l: number) => base - (l + 1) * bs!;
  const fmt = (blocks: number) => (z.jedn ? `${liczba(blocks * z.klocek)} ${z.jedn}` : `${liczba(blocks)}`);

  const kolor = (i: number) => (i === iOdst ? P.warn : P.y);
  const blok = (key: string, x: number, y: number, c: string, extra?: number) => (
    <rect key={key} x={x - bw / 2} y={y + gap / 2} width={bw} height={Math.max(0.8, bs! - gap)} rx={Math.min(5, bs! * 0.2)} fill={c} fillOpacity={extra ?? 0.88} />
  );

  // klocki stojące + klocki w drodze
  const stoja: React.ReactNode[] = [];
  const leca: React.ReactNode[] = [];
  h.forEach((v, i) => {
    for (let l = 0; l < v; l++) {
      const k = ruchOd.get(`${i}:${l}`);
      if (k !== undefined && q(k) > 0) continue;
      stoja.push(blok(`s${i}:${l}`, xs[i]!, yL(l), kolor(i)));
    }
  });
  ruchy.forEach((r, k) => {
    const t = q(k);
    if (t <= 0) return;
    const e = ease(t);
    const xa = xs[r.z.i]!;
    const xb = xs[r.c.i]!;
    const ya = yL(r.z.l);
    const yb = yL(r.c.l);
    const lift = 30 + Math.abs(xb - xa) * 0.15;
    const x = xa + (xb - xa) * e;
    const y = ya + (yb - ya) * e - lift * Math.sin(Math.PI * e);
    leca.push(blok(`m${k}`, x, y, kolor(r.z.i)));
  });
  const ostatni = ruchy.findIndex((_, k) => q(k) > 0 && q(k) < 1);
  const kTrack = ostatni >= 0 ? ostatni : Math.max(0, done - 1);
  const rT = ruchy[kTrack];

  const sumaPelna = `suma: ${h.map((v) => (z.jedn ? liczba(v * z.klocek) : liczba(v))).join(" + ")} = ${fmt(suma)}${z.jedn ? "" : ` ${klockow(suma)}`}`;
  const sumaTxt = fit(sumaPelna, W - 30, 20) >= 16 ? sumaPelna : `suma z ${n} dni: ${fmt(suma)}`;
  const srTxt = `średnia: ${z.jedn ? liczba(suma * z.klocek) : liczba(suma)} : ${n} = ${fmt(sr)}${z.jedn ? "" : ` ${klockow(sr)}`}`;
  const medTxt =
    n % 2
      ? `środkowa wartość: ${fmt(med)}`
      : `dwie środkowe: ${fmt(kolej[n / 2 - 1]!.v)} i ${fmt(kolej[n / 2]!.v)}`;
  const pokazPoziom = postep > 0 || sel === "poziom" || srodkowa;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wieże: ${h.join(", ")}; średnia ${liczba(sr)}`}>
      {/* suma się nie zmienia */}
      <SvgPart id="suma" anchor={[W - 30, 18]}>
        <text x={W / 2} y={30} textAnchor="middle" fontSize={fit(sumaTxt, W - 30, 20)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {sumaTxt}
        </text>
        <text x={W / 2} y={56} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          przeniesiono {done} z {N} · suma wciąż {fmt(suma)}
        </text>
      </SvgPart>

      {/* podłoga */}
      <line x1={x0 - 6} x2={W - x0 + 6} y1={base + 1} y2={base + 1} stroke={P.line} strokeWidth={2} />

      <SvgPart id="wieze" anchor={[xs[0]! - bw / 2 - 4, base - h[0]! * bs! - 16]}>
        {stoja}
        {h.map((_, i) => (
          <g key={i}>
            <text x={xs[i]!} y={base + 24} textAnchor="middle" fontSize={fit(z.nazwy[i]!, colW - 4, 17)} fontWeight={600} fill={i === iOdst ? P.warn : P.muted} fontFamily={FONT}>
              {z.nazwy[i]}
            </text>
            <text x={xs[i]!} y={base + 46} textAnchor="middle" fontSize={fit(fmt(h[i]!), colW - 4, 17)} fill={P.dim} fontFamily={FONT}>
              {fmt(h[i]!)}
            </text>
            <text x={xs[i]!} y={base - teraz[i]! * bs! - 8} textAnchor="middle" fontSize={fit(fmt(teraz[i]!), colW - 2, 17)} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {fmt(teraz[i]!)}
            </text>
          </g>
        ))}
      </SvgPart>

      <SvgPart id="odstajaca" anchor={[iOdst >= 0 ? xs[iOdst]! + bw / 2 + 4 : W - 30, iOdst >= 0 ? base - h[iOdst]! * bs! + 4 : base - 20]}>
        {iOdst >= 0 && sel === "odstajaca" && (
          <rect x={xs[iOdst]! - bw / 2 - 5} y={base - h[iOdst]! * bs! - 5} width={bw + 10} height={h[iOdst]! * bs! + 8} rx={6} fill="none" stroke={P.warn} strokeWidth={2.5} />
        )}
      </SvgPart>

      <SvgPart id="srodkowa" anchor={[xs[srodek[0]!]! - bw / 2 - 6, base - 12]}>
        {srodkowa && (
          <g pointerEvents="none">
            {srodek.map((i) => (
              <rect key={i} x={xs[i]! - bw / 2 - 5} y={base - h[i]! * bs! - 5} width={bw + 10} height={h[i]! * bs! + 8} rx={6} fill="none" stroke={P.x} strokeWidth={2.5} strokeDasharray="6 4" />
            ))}
            {n % 2 === 1 && <line x1={x0} x2={W - x0} y1={base - med * bs!} y2={base - med * bs!} stroke={P.x} strokeWidth={2} strokeDasharray="3 6" />}
          </g>
        )}
      </SvgPart>

      {/* klocki w drodze */}
      <SvgPart id="klocek" anchor={rT ? [xs[rT.c.i]! + bw / 2 + 6, yL(rT.c.l) + bs! / 2] : [W / 2, base - 20]}>
        {leca}
      </SvgPart>

      {/* poziom średniej */}
      <SvgPart id="poziom" anchor={[W - x0 - 4, base - sr * bs! - 14]}>
        {pokazPoziom && (
          <g pointerEvents="none">
            <line x1={x0 - 6} x2={W - x0 + 6} y1={base - sr * bs!} y2={base - sr * bs!} stroke={P.accent} strokeWidth={2.5} strokeDasharray="8 6" opacity={srodkowa ? 1 : 0.4 + 0.6 * postep} />
          </g>
        )}
        <text x={W / 2} y={H - 30} textAnchor="middle" fontSize={fit(srTxt, W - 30, 22)} fontWeight={700} fill={P.accent} fontFamily={FONT} opacity={postep >= 1 || sel === "poziom" || srodkowa ? 1 : 0.35}>
          {srTxt}
        </text>
      </SvgPart>
      {srodkowa && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={fit(medTxt, W - 30, 18)} fontWeight={700} fill={P.x} fontFamily={FONT}>
          {medTxt}
        </text>
      )}
    </SvgStage>
  );
}
