/**
 * Zakręt i siła dośrodkowa (SVG, bez three.js). zespół: F2
 *
 * Widok z góry: ciało jedzie po okręgu ze stałą szybkością. Wektor prędkości jest styczny do okręgu, siła
 * dośrodkowa celuje w środek; jej wartość liczy się z F_d = m·v²/r dla ustawionych liczb.
 *  - obiekt "auto": samochód na płaskim zakręcie. Rolę siły dośrodkowej pełni tarcie; nawierzchnia ustala
 *    największe możliwe tarcie T_max = μ·m·g (μ: sucha 0,82, mokra 0,40, lód 0,10). Gdy potrzeba więcej, niż
 *    tarcie może dać, auto jedzie po najciaśniejszym łuku, na jaki tarcie pozwala (promień v²/(μ·g) > r) – im
 *    mniej tarcia, tym bliżej prostej stycznej. Uproszczenie: w poślizgu tarcie nie hamuje auta.
 *  - obiekt "ciezarek": ciężarek na lince na gładkim stole. Linkę można przeciąć – siła znika i ciężarek
 *    leci po prostej stycznej ze stałą prędkością (I zasada dynamiki).
 * Film jest przeskalowany w czasie (auto 6 razy szybciej, ciężarek 3 razy wolniej), liczby są prawdziwe.
 *
 * Elementy (id → YAML `parts`): "cialo", "predkosc", "sila-dosrodkowa", "tor", "srodek", "promien", "styczna",
 *   "bilans", "drugie-cialo"
 * Klucze stanu (`controls` / `state` / `params`):
 *   obiekt – "auto" | "ciezarek" (domyślnie "auto")
 *   v – szybkość w m/s (auto 5–25, domyślnie 10; ciężarek 1–6, domyślnie 4)
 *   r – promień w m (auto 25–75, domyślnie 50; ciężarek 0,4–1,2, domyślnie 0,8)
 *   m – masa w kg (auto domyślnie 1200, ciężarek 0,5)
 *   nawierzchnia – "sucha" | "mokra" | "lod" (tylko auto)
 *   przecieta – true: linka zostaje przecięta po 1¼ okrążenia (tylko ciężarek)
 *   pokaz – "sily" (wzór na siłę dośrodkową i bilans) | "okres" (okres, częstotliwość, prędkość liniowa)
 *   sila – false: bez strzałki siły (sama prędkość styczna), domyślnie true
 *   rmax – największy promień mieszczący się w kadrze, m (domyślnie auto 75, ciężarek 1,2) – ustala skalę rysunku
 *   drugi – true: drugie ciało w połowie promienia na tej samej „karuzeli” (ten sam okres, połowa prędkości)
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Napisy, Pasek, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const H = 480;
const G = 9.81;
const MU: Record<string, { mu: number; nazwa: string }> = {
  sucha: { mu: 0.82, nazwa: "suchy asfalt" },
  mokra: { mu: 0.4, nazwa: "mokry asfalt" },
  lod: { mu: 0.1, nazwa: "lód" },
};
/** kąt (rad), po którym przecinamy linkę: 1¼ okrążenia od startu u dołu – ciężarek jest wtedy z prawej i leci w górę */
const FI_CIECIA = 2.5 * Math.PI;

const calk = (x: number) => Math.round(x).toLocaleString("pl-PL");
const lb = (x: number, d = 1) => (Number.isInteger(x) ? String(x) : fmt(x, d));

export default function ZakretISilaDosrodkowa() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;
  const clipId = `zakret-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const auto = String(useSceneValue("obiekt", "auto")) !== "ciezarek";
  const vIn = Number(useSceneValue("v", 0));
  const rIn = Number(useSceneValue("r", 0));
  const mIn = Number(useSceneValue("m", 0));
  const naw = String(useSceneValue("nawierzchnia", "sucha"));
  const przecietaIn = !!useSceneValue("przecieta", false);
  const okres = String(useSceneValue("pokaz", "sily")) === "okres";
  const pokazSile = !!useSceneValue("sila", true);
  const drugi = !!useSceneValue("drugi", false);

  const rMax = Number(useSceneValue("rmax", 0)) || (auto ? 75 : 1.2);
  const v = auto ? clamp(vIn || 10, 5, 25) : clamp(vIn || 4, 1, 6);
  const r = auto ? clamp(rIn || 50, 25, rMax) : clamp(rIn || 0.8, 0.4, rMax);
  const m = mIn > 0 ? mIn : auto ? 1200 : 0.5;
  const przecieta = !auto && przecietaIn;
  const nawierzchnia = MU[naw] ?? MU.sucha!;

  const Fd = (m * v * v) / r;
  const Tmax = nawierzchnia.mu * m * G;
  const trzyma = !auto || Fd <= Tmax;
  /** promień najciaśniejszego łuku, na jaki pozwala tarcie */
  const rPoslizg = (v * v) / (nawierzchnia.mu * G);
  const T = (2 * Math.PI * r) / v;

  // ── układ rysunku ──
  const wide = W >= 680;
  const cx = wide ? W * 0.3 : W / 2;
  const cy = wide ? 228 : 142;
  const RmaxPx = wide ? 150 : 112;
  const s = RmaxPx / rMax; // px na metr
  const R = r * s;
  const clipR = wide ? W * 0.58 : W;
  const px0 = wide ? W * 0.61 : 16;
  const pw = wide ? W * 0.39 - 22 : W - 32;
  const py0 = wide ? 64 : 290;
  const P = (x: number, y: number): Pt => ({ x: cx + x * s, y: cy - y * s });

  // ── ruch: położenie i prędkość w chwili t (sekundy prawdziwe), układ: środek okręgu, y w górę ──
  // start u dołu okręgu, ruch w prawo (przeciwnie do wskazówek zegara)
  const tCiecia = (FI_CIECIA * r) / v;
  const stan = (t: number) => {
    if (auto && !trzyma) {
      const th = (v * t) / rPoslizg;
      return { x: rPoslizg * Math.sin(th), y: -r + rPoslizg - rPoslizg * Math.cos(th), ux: Math.cos(th), uy: Math.sin(th), naOkregu: false, wolny: false };
    }
    if (przecieta && t > tCiecia) {
      // po przecięciu: prosto w górę (styczna w prawym skrajnym punkcie), stała szybkość
      return { x: r, y: v * (t - tCiecia), ux: 0, uy: 1, naOkregu: false, wolny: true };
    }
    const fi = (v * t) / r;
    return { x: r * Math.sin(fi), y: -r * Math.cos(fi), ux: Math.cos(fi), uy: Math.sin(fi), naOkregu: true, wolny: false };
  };
  // czas trwania przebiegu (prawdziwe sekundy): okrążenie albo do wyjazdu z kadru
  let tEnd = T;
  if (auto && !trzyma) {
    tEnd = 0;
    for (let i = 0; i < 4000; i++) {
      tEnd += (0.01 * r) / v;
      const p = stan(tEnd);
      const q = P(p.x, p.y);
      if (q.x > clipR - 34 || q.y < 30 || q.y > H || q.x < 30) break;
    }
  } else if (przecieta) {
    tEnd = tCiecia + Math.max(20, cy - 36) / s / v;
  }
  const tempo = auto ? 6 : 1 / 3; // ile prawdziwych sekund mija w sekundzie filmu
  const dur = Math.max(0.8, tEnd / tempo);
  const run = useRun(`${auto}|${v}|${r}|${naw}|${przecieta}|${scene.step}`, dur, motion);
  const akcja = auto ? "jedź" : "kręć";
  const btn = runLabel(run, dur, akcja);
  // przy ograniczeniu ruchu pokazujemy ciało na okręgu (nie poza kadrem)
  const t = motion ? (run.t / dur) * tEnd : auto && !trzyma ? tEnd * 0.55 : przecieta ? tCiecia + (0.6 * R) / s / v : 0.125 * T;
  const st = stan(t);
  const B = P(st.x, st.y);
  const C = { x: cx, y: cy };

  // ślad przebytej drogi
  let slad = "";
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const p = stan((t * i) / N);
    const q = P(p.x, p.y);
    slad += `${i ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)} `;
  }

  // wektory
  const vMax = auto ? 25 : 6;
  const Lv = 22 + (v / vMax) * 62;
  const Fref = auto ? 10000 : 20;
  const sila = auto && !trzyma ? Tmax : st.wolny ? 0 : Fd;
  const Lf = Math.min(150, (90 * sila) / Fref);
  // kierunek siły: do środka okręgu (albo do środka szerszego łuku w poślizgu)
  const fx = -st.uy;
  const fy = st.ux;
  const vTo = { x: B.x + st.ux * Lv, y: B.y - st.uy * Lv };
  const fTo = { x: B.x + fx * Lf, y: B.y - fy * Lf };
  const katDeg = (-Math.atan2(st.uy, st.ux) * 180) / Math.PI;

  // drugie ciało w połowie promienia (tylko na okręgu)
  const B2 = P(st.x / 2, st.y / 2);
  const v2To = { x: B2.x + (st.ux * Lv) / 2, y: B2.y - (st.uy * Lv) / 2 };

  // ── napisy ──
  const jv = auto ? ` (${calk(v * 3.6)} km/h)` : "";
  const linie: Napis[] = okres
    ? [
        { t: `v = ${lb(v)} m/s${jv},  r = ${lb(r)} m`, c: F.muted },
        { t: `T = 2πr / v = 2π · ${lb(r)} / ${lb(v)}` },
        { t: `= ${fmt(T, T < 10 ? 2 : 1)} s`, c: F.accent, b: true },
        { t: `f = 1 / T = ${fmt(1 / T, 1 / T < 0.1 ? 3 : 2)} Hz` },
        ...(drugi ? [{ t: `w połowie promienia: ten sam T, v_2 = ${fmt(v / 2, 1)} m/s`, c: F.violet }] : []),
      ]
    : [
        { t: `v = ${lb(v)} m/s${jv},  r = ${lb(r)} m`, c: F.muted },
        { t: `F_d = m·v² / r = ${lb(m)} · ${lb(v)}² / ${lb(r)}` },
        { t: `= ${Fd >= 100 ? calk(Fd) : fmt(Fd, 1)} N`, c: F.plus, b: true },
      ];
  let status: Napis | null = null;
  if (!okres) {
    if (auto && wide) status = trzyma ? { t: "Tarcie wystarcza – auto trzyma łuk.", c: F.mint } : { t: "Za mało tarcia – auto wyjeżdża z łuku.", c: F.hot, b: true };
    else if (auto) status = trzyma ? { t: "Tarcie wystarcza.", c: F.mint } : { t: "Za mało tarcia: poślizg!", c: F.hot, b: true };
    else if (przecieta) status = st.wolny ? { t: "Linka przecięta: siła = 0, lot po stycznej.", c: F.hot, b: true } : { t: "Za chwilę nożyczki przetną linkę…", c: F.muted };
    else status = { t: `Siłę dośrodkową daje naciąg linki.`, c: F.mint };
  }
  const yPo = py0 + linie.length * 22 + 14;

  const tor = auto ? "#2b2a40" : "transparent";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={0} y={0} width={clipR} height={wide ? H : 270} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="tor" anchor={[cx - R * 0.71 - 18, cy - R * 0.71 - 18]}>
          {auto && <line x1={-10} y1={cy + R} x2={cx} y2={cy + R} stroke={tor} strokeWidth={26} />}
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={tor} strokeWidth={26} />
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={auto ? "rgba(255,255,255,0.35)" : F.dim} strokeWidth={1.4} strokeDasharray="7 7" />
          {auto && <line x1={-10} y1={cy + R} x2={cx} y2={cy + R} stroke="rgba(255,255,255,0.35)" strokeWidth={1.4} strokeDasharray="7 7" />}
        </SvgPart>

        {/* prosta styczna: tor po zniknięciu siły */}
        {(przecieta || (auto && !trzyma)) && (
          <SvgPart id="styczna">
            {przecieta ? (
              <line x1={cx + R} y1={cy} x2={cx + R} y2={-10} stroke={F.light} strokeWidth={1.6} strokeDasharray="3 6" />
            ) : (
              <line x1={cx} y1={cy + R} x2={clipR + 10} y2={cy + R} stroke={F.light} strokeWidth={1.6} strokeDasharray="3 6" />
            )}
            <text x={przecieta ? cx + R + 10 : Math.min(clipR - 8, cx + R + 70)} y={przecieta ? 24 : cy + R + 22} textAnchor={przecieta ? "start" : "end"} fontSize={14} fill={F.light} fontWeight={600}>
              styczna
            </text>
          </SvgPart>
        )}

        {/* ślad przebytej drogi */}
        <path d={slad} fill="none" stroke={F.accent} strokeWidth={2.4} strokeLinecap="round" opacity={0.55} />

        <SvgPart id="srodek" anchor={[cx - 24, cy + 24]}>
          <circle cx={cx} cy={cy} r={auto ? 4 : 6} fill={auto ? F.dim : F.metal} />
        </SvgPart>

        {/* promień albo linka */}
        {st.naOkregu && (
          <SvgPart id="promien">
            <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={auto ? F.dim : F.metal} strokeWidth={auto ? 1.3 : 2.2} strokeDasharray={auto ? "4 5" : undefined} />
            <text x={C.x + (B.x - C.x) * 0.3 - st.ux * 13} y={C.y + (B.y - C.y) * 0.3 + st.uy * 13 + 5} textAnchor="middle" fontSize={14} fill={F.muted} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              r
            </text>
          </SvgPart>
        )}
        {!st.naOkregu && przecieta && (
          // kawałek przeciętej linki zostaje przy kołku
          <line x1={C.x} y1={C.y} x2={C.x + R * 0.55} y2={C.y + 10} stroke={F.metal} strokeWidth={2.2} opacity={0.6} />
        )}

        {drugi && st.naOkregu && (
          <SvgPart id="drugie-cialo" anchor={[B2.x - fx * 22, B2.y + fy * 22]}>
            <circle cx={B2.x} cy={B2.y} r={8} fill={F.violet} />
            <Wektor from={B2} to={v2To} color={F.violet} label="v_2" />
          </SvgPart>
        )}

        {pokazSile && Lf >= 5 && (
          <SvgPart id="sila-dosrodkowa">
            <Wektor from={B} to={fTo} color={F.plus} label={auto && !trzyma ? "T_{max}" : "F_d"} width={4} dx={st.ux * 16 - fx * 16} dy={-st.uy * 16 + fy * 16} />
          </SvgPart>
        )}

        <SvgPart id="predkosc">
          <Wektor from={B} to={vTo} color={F.minus} label="v" width={4} />
        </SvgPart>

        <SvgPart id="cialo" anchor={[clamp(B.x + fx * -26, 24, clipR - 24), clamp(B.y - fy * -26, 24, H - 24)]}>
          {auto ? (
            <g transform={`translate(${B.x.toFixed(1)} ${B.y.toFixed(1)}) rotate(${katDeg.toFixed(1)})`}>
              <rect x={-13} y={-7.5} width={26} height={15} rx={4} fill={F.accent} />
              <rect x={1} y={-5.5} width={6} height={11} rx={1.5} fill={F.ink} opacity={0.55} />
            </g>
          ) : (
            <circle cx={B.x} cy={B.y} r={10} fill={F.accent} />
          )}
        </SvgPart>
      </g>

      {/* ── liczby ── */}
      <SvgPart id="bilans" anchor={[px0 + pw - 20, py0 - 26]}>
        <Napisy x={px0} y={py0} lines={linie} gap={22} />
        {!okres && auto && (
          <>
            <Pasek x={px0} y={yPo + 14} w={pw} v={Fd} max={Math.max(12000, Fd, Tmax)} color={F.plus} label="potrzebna siła dośrodkowa" value={`${calk(Fd)} N`} />
            <Pasek x={px0} y={yPo + 50} w={pw} v={Tmax} max={Math.max(12000, Fd, Tmax)} color={F.cold} label={`największe tarcie (${nawierzchnia.nazwa})`} value={`${calk(Tmax)} N`} />
          </>
        )}
        {status && <Napisy x={auto && !wide ? 158 : px0} y={auto ? (wide ? yPo + 88 : H - 20) : yPo + 6} lines={[status]} size={14.5} />}
      </SvgPart>

      {/* ── przyciski ── */}
      <Btn x={wide ? px0 : 16} y={H - 46} w={128} label={btn.label} icon={btn.icon} on={run.toggle} />
      {!auto && (
        <Btn
          x={(wide ? px0 : 16) + 140}
          y={H - 46}
          w={wide ? Math.min(190, pw - 140) : Math.min(196, W - 172)}
          label={przecieta ? "zwiąż linkę" : "przetnij linkę"}
          on={() => scene.setValue("przecieta", !przecieta)}
        />
      )}
    </SvgStage>
  );
}
