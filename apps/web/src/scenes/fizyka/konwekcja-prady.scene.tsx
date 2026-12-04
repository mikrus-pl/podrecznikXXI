/**
 * Prąd konwekcyjny w zlewce podgrzewanej od dołu (SVG, bez three.js). zespół: F7 – fizyka kl. VII SP, lekcja
 * „Konwekcja: dlaczego grzejnik stoi pod oknem…”, doświadczenie 1A (barwna pętla w podgrzewanej wodzie).
 *
 * Co widać: zlewka z zimną wodą na trójnogu z siatką, pod nią palnik spirytusowy ustawiony pod jedną ze ścianek.
 * Na dnie nad płomieniem leży kryształek barwnika (nadmanganian potasu). Śledzimy JEDNĄ porcję wody:
 *   0–6 s    porcja przy dnie ogrzewa się: rośnie (ta sama masa zajmuje większą objętość) i zmienia barwę na ciepłą,
 *   6–40 s   obiega pętlę: unosi się nad płomieniem, przy powierzchni płynie ku chłodniejszej ściance i oddaje ciepło
 *            (kurczy się), opada wzdłuż tej ścianki i dnem wraca nad płomień. Za porcją ciągnie się smuga barwnika.
 * Przy porcji strzałki sił: ciężkości F_g (stała – masa się nie zmienia) i wyporu F_w = F_g · ρ_otoczenia / ρ_porcji
 * (większa od F_g, gdy porcja jest cieplejsza od otoczenia, mniejsza – gdy chłodniejsza).
 * Po prawej „lupa”: te same 16 cząsteczek w kwadracie, którego bok rośnie razem z temperaturą porcji; linia przerywana
 * to objętość takiej samej masy wody z otoczenia.
 *
 * Umowność: rozszerzanie wody narysowane z ogromną przesadą (prawdziwa woda zwiększa objętość o ok. 0,02% na stopień;
 * tu bok kwadratu rośnie nawet o 22%), tempo umowne, pętla wygładzona (superelipsa), długości strzałek porównawcze.
 * Model: nadwyżka temperatury porcji nad otoczeniem e ∈ [−0,3; 1] – funkcja odcinkami liniowa położenia na pętli.
 *
 * Elementy (id → YAML `parts`): "zlewka", "palnik", "barwnik", "porcja", "sila-wyporu", "sila-ciezkosci", "lupa", "bilans".
 * Stan (`params` / `state` / `controls`):
 *   czas       – 0…40 (umowne sekundy od zapalenia palnika),
 *   odtwarzaj  – scena sama przesuwa `czas` do końca (przy ograniczeniu ruchu: od razu koniec),
 *   palnik     – "lewo" | "prawo": pod którą ścianką stoi palnik (pętla odbija się lustrzanie),
 *   sily       – bool (domyślnie true): strzałki sił przy porcji.
 */
import { useId } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { K, Napis, Strzalka, useFollow } from "./cisnienie-wspolne";
import { useAnimTime, useBurst } from "./krzywa-grzania-wspolne";
import { Czast, Palnik, Trojnog, Wiersze, Zlewka, barwaPorcji, odcinkami, useOdtwarzanie, usePlansza } from "./konwekcja-prady-wspolne";

const T_GRZ = 6;
const T_MAX = 40;
const BARWNIK = "#c466d8";
const N_SUP = 0.55;
/** nadwyżka temperatury porcji nad otoczeniem wzdłuż pętli (0 = nad płomieniem, 1 = pełne okrążenie) */
const PETLA = [
  [0, 1],
  [0.29, 0.9],
  [0.54, -0.3],
  [0.79, -0.3],
  [1, 0],
] as const;

const sup = (v: number) => Math.sign(v) * Math.abs(v) ** N_SUP;

const LUPA = (() => {
  const rnd = seeded(23);
  return Array.from({ length: 16 }, (_, k) => ({
    i: k % 4,
    j: Math.floor(k / 4),
    dx: (rnd() - 0.5) * 0.3,
    dy: (rnd() - 0.5) * 0.3,
    ph: rnd() * Math.PI * 2,
    ph2: rnd() * Math.PI * 2,
    w: 0.8 + rnd() * 0.5,
  }));
})();

export default function KonwekcjaPrady() {
  const scene = useScene();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { ref, W, H, fs, fsS } = usePlansza(430, 640);
  const czasIn = clamp(Number(useSceneValue("czas", 0)) || 0, 0, T_MAX);
  const lewy = String(useSceneValue("palnik", "lewo")) !== "prawo";
  const sily = useSceneValue<unknown>("sily", true) !== false;
  const ruch = scene.motion > 0;
  const gra = useOdtwarzanie("czas", czasIn, { min: 0, max: T_MAX, inc: 0.5, ms: 70 });
  const { v: czas } = useFollow(czasIn, 14, ruch, lewy ? 0 : 1);
  const burst = useBurst(`${czasIn}|${lewy}|${scene.step}`, 3, ruch);
  const t = useAnimTime((gra || burst) && ruch);

  /* ── geometria ── */
  const lw = Math.round(W * 0.55);
  const zx = 30;
  const zw = Math.min(lw - 42, 290);
  const zy = 66;
  const zh = 232;
  const yB = zy + zh;
  const yW = zy + 30;
  const yStol = H - 14;
  const xb = zx + zw * (lewy ? 0.24 : 0.76);
  const cx = zx + zw / 2;
  const cy = (yW + yB) / 2 + 2;
  const a = zw / 2 - 30;
  const b = (yB - yW) / 2 - 32;
  const pkt = (th: number) => ({ x: cx + a * sup(Math.cos(th)), y: cy + b * sup(Math.sin(th)) });
  const c0 = clamp((xb - cx) / a, -1, 1);
  const th0 = Math.acos(Math.sign(c0) * Math.abs(c0) ** (1 / N_SUP));
  const dir = lewy ? 1 : -1;
  const kat = (s: number) => th0 + dir * 2 * Math.PI * s;

  /* ── stan porcji ── */
  const grzanie = czas <= T_GRZ;
  const s = grzanie ? 0 : clamp((czas - T_GRZ) / (T_MAX - T_GRZ), 0, 1);
  const e = grzanie ? smooth(czas / T_GRZ) : odcinkami(s, PETLA);
  const P = pkt(kat(s));
  const rP = 15 * (1 + 0.22 * e);
  const Lg = 26;
  const Lw = Lg * (1 + 0.6 * e);
  const cieplejsza = e > 0.06;
  const chlodniejsza = e < -0.06;
  const zPrawej = P.x < cx + a * 0.35;

  let status = "zimna woda, barwnik leży na dnie";
  if (czas > 0.05 && grzanie) status = "porcja przy dnie się ogrzewa";
  else if (s > 0 && s < 0.29) status = "ogrzana porcja unosi się";
  else if (s >= 0.29 && s < 0.54) status = "porcja oddaje ciepło i stygnie";
  else if (s >= 0.54 && s < 0.79) status = "chłodna porcja opada";
  else if (s >= 0.79 && s < 1) status = "porcja wraca nad płomień";
  else if (s >= 1) status = "pętla zamknięta: prąd konwekcyjny";

  /* ── smuga barwnika ── */
  let smuga = "";
  if (s > 0) {
    const n = Math.max(2, Math.ceil(s * 72));
    for (let k = 0; k <= n; k++) {
      const p = pkt(kat((s * k) / n));
      smuga += `${k ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)} `;
    }
  }
  const groty = [0.165, 0.415, 0.665, 0.9].filter((g) => s > g + 0.03);
  const zabarwienie = 0.22 * smooth((czas - 22) / 18);
  const zar = smooth(czas / 3);

  /* ── lupa ── */
  const lx0 = lw + 6;
  const rw = W - lx0 - 14;
  const lcx = lx0 + rw / 2;
  const S0 = Math.min(rw - 44, 118);
  const S = S0 * (1 + 0.22 * e);
  const cyL = 184;
  const ramka = S0 * 1.22 + 14;
  const rM = S0 * 0.078;
  const drg = 0.5 + 0.5 * clamp(e, -0.3, 1);
  const yR = cyL + ramka / 2 + 30;
  const dR = Math.round(fsS * 1.55);
  const wiersz = (i: number, nazwa: string, wart: string, kol: string) => (
    <g key={i}>
      <Napis x={lx0 + 4} y={yR + i * dR} s={nazwa} fs={fsS} c={F.muted} />
      <Napis x={lx0 + rw - 2} y={yR + i * dR} s={wart} fs={fsS} c={kol} w={700} a="end" />
    </g>
  );
  const kolStan = cieplejsza ? F.hot : chlodniejsza ? F.cold : F.text;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Konwekcja w zlewce podgrzewanej od dołu: ${status}`}>
      <defs>
        <radialGradient id={`${uid}-zar`} cx="50%" cy="100%" r="50%">
          <stop offset="0" stopColor={F.hot} stopOpacity={0.55} />
          <stop offset="1" stopColor={F.hot} stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${uid}-woda`}>
          <rect x={zx + 3} y={yW} width={zw - 6} height={yB - yW - 3} rx={10} />
        </clipPath>
      </defs>
      <g fontFamily={FONT}>
        <Napis x={zx - 8} y={30} s={status} fs={fs} w={700} />

        <line x1={10} y1={yStol} x2={lw - 6} y2={yStol} stroke={F.line} strokeWidth={2} />
        <Trojnog x0={zx} x1={zx + zw} y={yB} yDna={yStol} />

        <SvgPart id="palnik" anchor={[xb + (lewy ? 62 : -62), yStol - 30]}>
          <Palnik x={xb} yDna={yStol} zapalony={czas > 0.05} wys={yStol - yB - 12} />
        </SvgPart>

        <SvgPart id="zlewka" anchor={[zx + zw - 4, zy + 2]}>
          <Zlewka x={zx} y={zy} w={zw} h={zh} yWody={yW}>
            {zabarwienie > 0 && <rect x={zx + 3} y={yW} width={zw - 6} height={yB - yW - 3} rx={10} fill={BARWNIK} fillOpacity={zabarwienie} pointerEvents="none" />}
            {zar > 0 && (
              <g clipPath={`url(#${uid}-woda)`} pointerEvents="none">
                <rect x={xb - zw * 0.32} y={yB - (yB - yW) * 1.5} width={zw * 0.64} height={(yB - yW) * 1.5} fill={`url(#${uid}-zar)`} opacity={zar * 0.85} />
              </g>
            )}
          </Zlewka>
        </SvgPart>

        <SvgPart id="barwnik" anchor={[xb + (lewy ? -24 : 24), yB - 34]}>
          {smuga && (
            <g pointerEvents="none" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={smuga} stroke={BARWNIK} strokeOpacity={0.28} strokeWidth={22} />
              <path d={smuga} stroke={BARWNIK} strokeOpacity={0.75} strokeWidth={9} />
            </g>
          )}
          {groty.map((g) => {
            const p = pkt(kat(g));
            const q = pkt(kat(g + 0.012));
            const L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
            const ux = (q.x - p.x) / L;
            const uy = (q.y - p.y) / L;
            return <path key={g} d={`M${p.x + ux * 8},${p.y + uy * 8} L${p.x - ux * 5 - uy * 6},${p.y - uy * 5 + ux * 6} L${p.x - ux * 5 + uy * 6},${p.y - uy * 5 - ux * 6} Z`} fill={F.text} fillOpacity={0.9} pointerEvents="none" />;
          })}
          {czas > 0.05 && czas < T_GRZ + 2 && <ellipse cx={xb} cy={yB - 9} rx={10 + 8 * smooth(czas / T_GRZ)} ry={5 + 5 * smooth(czas / T_GRZ)} fill={BARWNIK} fillOpacity={0.45} pointerEvents="none" />}
          <path d={`M${xb - 7},${yB - 4} l5,-6 l7,1 l3,5 Z`} fill="#5b2a6e" stroke={BARWNIK} strokeWidth={1.4} />
        </SvgPart>

        <line x1={P.x + (rP + 4)} y1={P.y - 6} x2={lcx - ramka / 2} y2={cyL} stroke={F.dim} strokeOpacity={0.7} strokeWidth={1.3} strokeDasharray="4 5" pointerEvents="none" />

        <SvgPart id="porcja" anchor={[P.x - (zPrawej ? 30 : -30), P.y + 24]}>
          <circle cx={P.x} cy={P.y} r={rP} fill={barwaPorcji(e)} fillOpacity={0.9} stroke={F.ink} strokeWidth={2} />
          <circle cx={P.x} cy={P.y} r={rP + 4} fill="none" stroke={F.text} strokeOpacity={0.55} strokeWidth={1.3} strokeDasharray="3 4" pointerEvents="none" />
        </SvgPart>
        {sily && (
          <>
            <SvgPart id="sila-ciezkosci">
              <Strzalka x1={P.x} y1={P.y} x2={P.x} y2={P.y + Lg} c={K.ciezar} w={4} head={10} />
              <Napis x={P.x + (zPrawej ? 9 : -9)} y={P.y + Lg + 3} s="F_g" fs={fs} c={K.ciezar} w={700} a={zPrawej ? "start" : "end"} halo />
            </SvgPart>
            <SvgPart id="sila-wyporu">
              <Strzalka x1={P.x} y1={P.y} x2={P.x} y2={P.y - Lw} c={K.wypor} w={4} head={10} />
              <Napis x={P.x + (zPrawej ? 9 : -9)} y={P.y - Lw + 9} s="F_w" fs={fs} c={K.wypor} w={700} a={zPrawej ? "start" : "end"} halo />
            </SvgPart>
          </>
        )}

        <SvgPart id="lupa" anchor={[lcx + ramka / 2 - 6, cyL - ramka / 2 + 6]}>
          <Wiersze x={lcx} y={62} linie={["porcja wody", "w powiększeniu"]} fs={fsS} c={F.muted} a="middle" />
          <rect x={lcx - ramka / 2} y={cyL - ramka / 2} width={ramka} height={ramka} rx={12} fill={F.panel} stroke={F.line} />
          <rect x={lcx - S0 / 2} y={cyL - S0 / 2} width={S0} height={S0} rx={4} fill="none" stroke={F.text} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="5 5" pointerEvents="none" />
          <rect x={lcx - S / 2} y={cyL - S / 2} width={S} height={S} rx={5} fill={barwaPorcji(e)} fillOpacity={0.14} stroke={barwaPorcji(e)} strokeWidth={2} pointerEvents="none" />
          {LUPA.map((m, k) => {
            const d = (S - 2 * rM - 20) / 3;
            const amp = d * (0.04 + 0.1 * drg);
            const om = (3.2 + 3.6 * drg) * m.w;
            const x = lcx + (m.i - 1.5 + m.dx * 0.5) * d + amp * Math.sin(om * t + m.ph);
            const y = cyL + (m.j - 1.5 + m.dy * 0.5) * d + amp * Math.cos(om * 1.13 * t + m.ph2);
            return <Czast key={k} x={x} y={y} r={rM} />;
          })}
        </SvgPart>

        <SvgPart id="bilans" anchor={[lx0 + rw - 12, yR + dR * 3 + 12]}>
          {wiersz(0, "masa", "ta sama", F.text)}
          {wiersz(1, "objętość", cieplejsza ? "większa" : chlodniejsza ? "mniejsza" : "taka sama", kolStan)}
          {wiersz(2, "gęstość", cieplejsza ? "mniejsza" : chlodniejsza ? "większa" : "taka sama", kolStan)}
          <Napis x={lx0 + 4} y={yR + 3 * dR + 8} s={cieplejsza ? "F_w > F_g" : chlodniejsza ? "F_w < F_g" : "F_w = F_g"} fs={fs} c={F.accent} w={700} />
          <Napis x={lx0 + rw - 2} y={yR + 3 * dR + 8} s={cieplejsza ? "w górę" : chlodniejsza ? "w dół" : "równowaga"} fs={fsS} c={F.accent} a="end" />
        </SvgPart>
      </g>
    </SvgStage>
  );
}
