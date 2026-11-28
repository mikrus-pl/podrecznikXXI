/**
 * Cykl menstruacyjny (2D, SVG): cztery zsynchronizowane pasma na wspólnej osi dni 1–35.
 *   1. przysadka – FSH i LH,
 *   2. jajnik – estrogeny i progesteron (między pasmami 1 i 2: pasek sprzężenia zwrotnego),
 *   3. jajnik – pęcherzyki → pęcherzyk dominujący → owulacja → ciałko żółte → zanik,
 *   4. macica – grubość błony śluzowej (endometrium); dni krwawienia na czerwono.
 * Pionowa limonkowa linia = wybrany dzień. Faza lutealna ma stałą długość 14 dni, więc owulacja wypada
 * w dniu (długość cyklu − 14); przy zmianie długości przesuwa się tylko faza przed owulacją.
 * Krzywe są schematyczne (bez jednostek), ale kolejność szczytów zgodna z lekcją: szczyt estrogenów →
 * wyrzut LH (i mniejszy FSH) → owulacja → progesteron z ciałka żółtego → spadek → menstruacja.
 *
 * Elementy (id → YAML `parts`): fazy, owulacja, fsh-lh, sprzezenie, estrogeny-progesteron, jajnik, endometrium.
 * Stan (`state` / `controls`):
 *   dzien        (1)     – dzień cyklu 1…35 (większy niż długość cyklu = ostatni dzień),
 *   dlugosc      (28)    – długość cyklu 21…35 dni,
 *   sprzezenie   (false) – pokaż, jakie sprzężenie zwrotne działa w danym dniu (ujemne / dodatnie),
 *   odtwarzaj    (false) – scena sama przesuwa dzień po dniu do końca cyklu.
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix, useAutoplay } from "./svg-wspolne";
import { useStageFrame } from "./cykl-menstruacyjny-wspolne";

const MAX_DAY = 35;
const LUTEAL = 14;

const C_FSH = B.cyan;
const C_LH = B.violet;
const C_E = B.mint;
const C_P = B.sun;
const C_INH = B.pink;
const TISSUE = "#e0a08a";
const BLOOD = "#e0505f";

/** asymetryczny „dzwon” (szczyt w mu, szerokość z lewej sl i z prawej sr) */
function bell(t: number, mu: number, sl: number, sr = sl) {
  const s = t < mu ? sl : sr;
  return Math.exp(-((t - mu) ** 2) / (2 * s * s));
}

/** Schematyczne poziomy (0…1) w dniu t cyklu o długości L. */
export function cycleModel(t: number, L: number) {
  const ov = L - LUTEAL;
  const fol = ov - 1;
  const sE = clamp(fol * 0.3, 1.6, 4);
  const E = 0.12 + 0.84 * bell(t, ov - 1.5, sE, 1.1) + 0.34 * bell(t, ov + 7, 2.6, 3);
  const P = 0.04 + 0.9 * bell(t, ov + 7, 2.8, 3.2);
  const LH = 0.1 + 0.88 * bell(t, ov - 0.5, 0.75);
  const FSH = 0.13 + 0.2 * bell(t, 4, 2.4) + 0.3 * bell(t, ov - 0.5, 0.85) + 0.2 * bell(t, L + 3, 2.4);
  let Th: number;
  if (t <= 5) Th = 0.2 + 0.64 * (1 - smooth((t - 0.5) / 5));
  else if (t <= ov) Th = 0.2 + 0.52 * smooth((t - 5) / (ov - 5));
  else Th = 0.72 + 0.16 * smooth((t - ov) / 7);
  return { E, P, LH, FSH, Th };
}

type Phase = "menstruacja" | "folikularna" | "owulacja" | "lutealna";
function phaseOf(d: number, ov: number): Phase {
  if (d === ov) return "owulacja";
  if (d <= 5) return "menstruacja";
  if (d < ov) return "folikularna";
  return "lutealna";
}
const PHASE_NAME: Record<Phase, string> = {
  menstruacja: "menstruacja",
  folikularna: "faza folikularna",
  owulacja: "owulacja",
  lutealna: "faza lutealna",
};

function ovaryText(d: number, ov: number) {
  const f = (d - 1) / (ov - 1);
  if (d < ov) return f < 0.4 ? "rośnie grupa pęcherzyków" : "pęcherzyk dominujący dojrzewa";
  if (d === ov) return "owulacja – pęcherzyk pęka";
  if (d <= ov + 9) return "ciałko żółte wydziela progesteron";
  return "ciałko żółte zanika";
}
function endoText(d: number, ov: number, L: number) {
  if (d <= 5) return "złuszcza się – krwawienie";
  if (d < ov) return "odbudowuje się i grubieje";
  if (d === ov) return "grube, kończy wzrost";
  if (d <= L - 2) return "pulchne, gotowe na zarodek";
  return "progesteron spada";
}
type Fb = { kind: "neg" | "pos"; text: string; weak?: boolean };
function feedbackOf(d: number, ov: number): Fb {
  if (d >= ov - 2 && d <= ov) return { kind: "pos", text: d === ov ? "dodatnie: wyrzut LH" : "dodatnie: estrogeny → LH" };
  if (d <= 5) return { kind: "neg", weak: true, text: "ujemne, słabe: FSH rośnie" };
  if (d < ov) return { kind: "neg", text: "ujemne: estrogeny hamują FSH" };
  return { kind: "neg", text: "ujemne: hamowanie FSH i LH" };
}

const tw = (s: string, fs: number) => s.length * fs * 0.54;

export default function CyklMenstruacyjny() {
  const scene = useScene();
  const L = clamp(Math.round(Number(useSceneValue<number>("dlugosc", 28))), 21, 35);
  const dRaw = clamp(Math.round(Number(useSceneValue<number>("dzien", 1))), 1, MAX_DAY);
  const d = Math.min(dRaw, L);
  const showFb = !!useSceneValue("sprzezenie", false);
  useAutoplay("odtwarzaj", "dzien", d, { min: 1, max: L, inc: 1, ms: 550 });
  const ov = L - LUTEAL;

  // krótszy cykl: dzień poza cyklem przesuwamy na ostatni dzień (efekt zależy tylko od długości)
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const dRef = useRef(dRaw);
  dRef.current = dRaw;
  useEffect(() => {
    if (dRef.current > L) setValue.current("dzien", L);
  }, [L]);

  const { ref, aspect, W, wide } = useStageFrame<SVGSVGElement>();
  const H = Math.round(clamp(W / aspect, wide ? 540 : 560, wide ? 760 : 900));
  const fs = wide ? 19 : 22;
  const big = wide ? 24 : 26;
  const pad = 14;
  const x0 = 20;
  const x1 = W - 20;
  const dayW = (x1 - x0) / MAX_DAY;
  const X = (t: number) => x0 + (t - 0.5) * dayW;

  /* ───── pionowy układ ───── */
  const yHead = pad + big;
  const yBr = yHead + 14;
  const hBr = fs + 14;
  const yPh = yBr + hBr + 4;
  const hPh = fs + 16;
  const yBands = yPh + hPh + 12;
  const hAxis = fs + 30;
  const hFb = fs + 18;
  const gap = 10;
  const avail = H - yBands - hAxis - pad - hFb - gap * 4;
  const w = [0.27, 0.27, 0.2, 0.26];
  const hb = w.map((k) => Math.max(60, avail * k));
  const y1 = yBands;
  const yFb = y1 + hb[0]! + gap;
  const y2 = yFb + hFb + gap;
  const y3 = y2 + hb[1]! + gap;
  const y4 = y3 + hb[2]! + gap;
  const yAx = y4 + hb[3]! + 8;
  const labH = fs + 10;

  const m = cycleModel(d, L);
  const phase = phaseOf(d, ov);
  const fb = feedbackOf(d, ov);

  /* ───── krzywe ───── */
  const samples: number[] = [];
  for (let t = 0.5; t <= L + 0.5 + 1e-9; t += 0.1) samples.push(Math.round(t * 10) / 10);
  const curve = (key: "E" | "P" | "LH" | "FSH", top: number, h: number) => {
    const Y = (v: number) => top + h - v * h;
    return samples.map((t, i) => `${i ? "L" : "M"}${X(t).toFixed(1)},${Y(cycleModel(t, L)[key]).toFixed(1)}`).join(" ");
  };
  const curveTop1 = y1 + labH + 6;
  const curveH1 = hb[0]! - labH - 10;
  const curveTop2 = y2 + labH + 6;
  const curveH2 = hb[1]! - labH - 10;
  const dot = (key: "E" | "P" | "LH" | "FSH", top: number, h: number, color: string) => (
    <circle cx={X(d)} cy={top + h - m[key] * h} r={wide ? 6 : 7} fill={color} stroke="#16151f" strokeWidth={2} />
  );

  /* endometrium: warstwa podstawna + warstwa czynnościowa o grubości Th */
  const endoBase = y4 + hb[3]! - 6;
  const endoH = hb[3]! - labH - 14;
  const endoY = (v: number) => endoBase - 8 - v * endoH;
  const endoPath = (from: number, to: number) => {
    const pts = samples.filter((t) => t >= from - 1e-9 && t <= to + 1e-9);
    if (!pts.length) return "";
    const top = pts.map((t, i) => `${i ? "L" : "M"}${X(t).toFixed(1)},${endoY(cycleModel(t, L).Th).toFixed(1)}`).join(" ");
    return `${top} L${X(pts[pts.length - 1]!).toFixed(1)},${endoBase - 8} L${X(pts[0]!).toFixed(1)},${endoBase - 8} Z`;
  };

  /* jajnik: piktogramy co 2 dni (zawsze w dniu owulacji) + wybrany dzień */
  const R = Math.min(dayW * 0.95, (hb[2]! - labH - 10) / 2);
  const ovCy = y3 + labH + 4 + (hb[2]! - labH - 4) / 2;
  const glyphDays: number[] = [];
  for (let t = 1; t <= L; t++) if ((t - ov) % 2 === 0 && Math.abs(t - d) > 1) glyphDays.push(t);
  glyphDays.push(d);
  const glyph = (t: number, sel: boolean) => {
    const cx = X(t);
    const cy = ovCy;
    const op = sel ? 1 : 0.42;
    const k = `g${t}`;
    if (t < ov) {
      const f = (t - 1) / (ov - 1);
      if (f < 0.4) {
        const r = R * 0.3;
        return (
          <g key={k} opacity={op}>
            {[
              [-0.5, 0.25],
              [0.45, 0.35],
              [0, -0.45],
            ].map(([a, b], i) => (
              <circle key={i} cx={cx + a! * R} cy={cy + b! * R} r={r} fill={C_E} fillOpacity={0.22} stroke={C_E} strokeWidth={1.6} />
            ))}
          </g>
        );
      }
      const r = R * (0.45 + (0.55 * (f - 0.4)) / 0.6);
      return (
        <g key={k} opacity={op}>
          <circle cx={cx} cy={cy} r={r} fill={C_E} fillOpacity={0.22} stroke={C_E} strokeWidth={2} />
          <circle cx={cx + r * 0.1} cy={cy + r * 0.12} r={r * 0.55} fill="#16151f" fillOpacity={0.55} />
          <circle cx={cx - r * 0.48} cy={cy - r * 0.38} r={Math.max(2.5, r * 0.2)} fill={B.text} />
        </g>
      );
    }
    if (t === ov) {
      const r = R * 0.95;
      return (
        <g key={k} opacity={op}>
          <path
            d={`M${cx + r * Math.cos(-0.9)} ${cy + r * Math.sin(-0.9)} A${r} ${r} 0 1 1 ${cx + r * Math.cos(-0.25)} ${cy + r * Math.sin(-0.25)}`}
            fill="none"
            stroke={C_E}
            strokeWidth={2.2}
          />
          <circle cx={cx + r * 1.05} cy={cy - r * 0.95} r={Math.max(3, r * 0.22)} fill={B.text} />
        </g>
      );
    }
    const u = t - ov;
    const life = bell(u, 7, 4, 4.5);
    const fade = smooth((u - 9) / 5);
    const r = R * (0.5 + 0.42 * life);
    const col = mix(C_P, B.dim, fade);
    return (
      <g key={k} opacity={op}>
        <circle cx={cx} cy={cy} r={r} fill={col} fillOpacity={0.3 + 0.55 * (1 - fade)} stroke={col} strokeWidth={1.8} />
      </g>
    );
  };

  /* fazy */
  const phases: { from: number; to: number; ph: Phase; names: string[] }[] = [
    { from: 0.5, to: 5.5, ph: "menstruacja", names: ["menstruacja", "mens."] },
    { from: 5.5, to: ov - 0.5, ph: "folikularna", names: ["faza folikularna", "folikularna", "fol."] },
    { from: ov - 0.5, to: ov + 0.5, ph: "owulacja", names: [] },
    { from: ov + 0.5, to: L + 0.5, ph: "lutealna", names: ["faza lutealna", "lutealna"] },
  ];
  const fitName = (names: string[], wpx: number) => names.find((n) => tw(n, fs - 1) <= wpx - 10) ?? "";

  const bracket = (from: number, to: number, names: string[]) => {
    const a = X(from) + 2;
    const b = X(to) - 2;
    const label = fitName(names, b - a);
    const yb = yBr + hBr - 4;
    return (
      <g>
        <path d={`M${a} ${yb} V${yb - 7} H${b} V${yb}`} fill="none" stroke={B.muted} strokeWidth={1.5} />
        {label && (
          <>
            <rect x={(a + b) / 2 - tw(label, fs - 1) / 2 - 6} y={yb - 7 - fs * 0.75} width={tw(label, fs - 1) + 12} height={fs * 0.9} fill="#16151f" />
            <text x={(a + b) / 2} y={yb - 10} textAnchor="middle" fontSize={fs - 1} fill={B.text} fontFamily={FONT}>
              {label}
            </text>
          </>
        )}
      </g>
    );
  };

  const fbStrip = (() => {
    type Seg = { a: number; b: number; kind: "neg" | "pos"; weak?: boolean };
    const all: Seg[] = [
      { a: 0.5, b: Math.min(5.5, ov - 2.5), kind: "neg", weak: true },
      { a: 5.5, b: ov - 2.5, kind: "neg" },
      { a: ov - 2.5, b: ov + 0.5, kind: "pos" },
      { a: ov + 0.5, b: L + 0.5, kind: "neg" },
    ];
    const segs = all.filter((s) => s.b > s.a);
    const yc = yFb + hFb / 2;
    return segs.map((s, i) => (
      <line
        key={i}
        x1={X(s.a) + 2}
        x2={X(s.b) - 2}
        y1={yc}
        y2={yc}
        stroke={s.kind === "pos" ? C_E : C_INH}
        strokeWidth={s.kind === "pos" ? 5 : 3}
        strokeDasharray={s.kind === "pos" ? undefined : "8 6"}
        strokeLinecap="round"
        opacity={s.weak ? 0.4 : 0.9}
      />
    ));
  })();

  const xd = X(d);
  const fbTextW = tw(fb.text, fs - 1);
  const fbRight = xd + 18 + fbTextW < x1;
  const fbBoxX = fbRight ? xd + 18 : Math.max(x0 - 6, xd - fbTextW - 16);
  const head = `Dzień ${d} z ${L} · ${PHASE_NAME[phase]}`;
  const ovText = wide ? `owulacja: ${ov}. dzień cyklu` : `owulacja: ${ov}. dzień`;
  const bandLabel = (y: number, parts: [string, string][]) => (
    <text x={x0 + 4} y={y + fs + 2} fontSize={fs} fontFamily={FONT} fill={B.muted}>
      {parts.map(([s, c], i) => (
        <tspan key={i} fill={c} fontWeight={c === B.muted ? 400 : 700}>
          {s}
        </tspan>
      ))}
    </text>
  );
  const bandBg = (y: number, h: number) => <rect x={x0 - 8} y={y} width={x1 - x0 + 16} height={h} rx={12} fill={B.panel} stroke={B.line} />;

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Cykl ${L}-dniowy, dzień ${d}: ${PHASE_NAME[phase]}. Owulacja w ${ov}. dniu. Jajnik: ${ovaryText(d, ov)}. Endometrium: ${endoText(d, ov, L)}.`}
    >
      {/* nagłówek */}
      <text x={x0} y={yHead} fontSize={big} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {head}
      </text>
      <text x={x1} y={yHead} textAnchor="end" fontSize={fs} fill={B.muted} fontFamily={FONT}>
        {tw(head, big) + tw(ovText, fs) + 30 < x1 - x0 ? ovText : ""}
      </text>

      {/* poza cyklem: kolejny cykl */}
      {L < MAX_DAY && (
        <g>
          <rect x={X(L + 0.5)} y={yBands} width={x1 + 8 - X(L + 0.5)} height={yAx - yBands} fill="#16151f" opacity={0.72} />
          {X(MAX_DAY + 0.5) - X(L + 0.5) > tw("nowy cykl", fs - 2) + 8 && (
            <text x={(X(L + 0.5) + x1) / 2} y={y2 + hb[1]! / 2} textAnchor="middle" fontSize={fs - 2} fill={B.dim} fontFamily={FONT}>
              nowy cykl
            </text>
          )}
        </g>
      )}

      {/* fazy cyklu i nawiasy „przed owulacją / po owulacji” */}
      <SvgPart id="fazy" anchor={[X(3), yPh + hPh / 2]}>
        {bracket(0.5, ov - 0.5, [`przed owulacją: ${ov - 1} dni`, `${ov - 1} dni`])}
        {bracket(ov + 0.5, L + 0.5, [`po owulacji: ${LUTEAL} dni`, `${LUTEAL} dni`])}
        {phases.map((p) => {
          if (p.to <= p.from) return null;
          const a = X(p.from) + 1;
          const b = X(p.to) - 1;
          const cur = p.ph === phase;
          const name = fitName(p.names, b - a);
          const col = p.ph === "menstruacja" ? BLOOD : p.ph === "lutealna" ? C_P : p.ph === "owulacja" ? B.text : C_E;
          return (
            <g key={p.ph}>
              <rect x={a} y={yPh} width={b - a} height={hPh} rx={8} fill={col} fillOpacity={cur ? 0.32 : 0.12} stroke={cur ? col : "none"} strokeWidth={1.5} />
              {name && (
                <text x={(a + b) / 2} y={yPh + hPh / 2 + fs * 0.35} textAnchor="middle" fontSize={fs - 1} fill={B.text} fontFamily={FONT}>
                  {name}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* dzień owulacji – przerywana linia przez wszystkie pasma */}
      <SvgPart id="owulacja" anchor={[X(ov), yPh - 2]}>
        <line x1={X(ov)} x2={X(ov)} y1={yPh} y2={yAx} stroke={B.text} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.55} />
        <circle cx={X(ov)} cy={yPh + hPh / 2} r={Math.max(5, dayW * 0.32)} fill={B.text} />
      </SvgPart>

      {/* 1. przysadka */}
      <SvgPart id="fsh-lh" anchor={[x1 - 22, y1 + 20]}>
        {bandBg(y1, hb[0]!)}
        {bandLabel(y1, [
          ["przysadka: ", B.muted],
          ["FSH", C_FSH],
          [" i ", B.muted],
          ["LH", C_LH],
        ])}
        <path d={curve("FSH", curveTop1, curveH1)} fill="none" stroke={C_FSH} strokeWidth={3} />
        <path d={curve("LH", curveTop1, curveH1)} fill="none" stroke={C_LH} strokeWidth={3} />
        {dot("FSH", curveTop1, curveH1, C_FSH)}
        {dot("LH", curveTop1, curveH1, C_LH)}
      </SvgPart>

      {/* pasek sprzężenia zwrotnego */}
      <SvgPart id="sprzezenie" anchor={[x0 + 16, yFb + hFb / 2]}>
        <rect x={x0 - 8} y={yFb} width={x1 - x0 + 16} height={hFb} rx={10} fill="transparent" />
        {fbStrip}
        {showFb && (
          <g>
            {/* strzałka od hormonów jajnika (pasmo 2) do przysadki (pasmo 1) */}
            <line
              x1={xd + 9}
              x2={xd + 9}
              y1={y2 + 4}
              y2={y1 + hb[0]! - 8}
              stroke={fb.kind === "pos" ? C_E : C_INH}
              strokeWidth={3}
              strokeDasharray={fb.kind === "pos" ? undefined : "6 5"}
              opacity={fb.weak ? 0.5 : 1}
            />
            {fb.kind === "pos" ? (
              <path d={`M${xd + 1} ${y1 + hb[0]! + 2} L${xd + 9} ${y1 + hb[0]! - 10} L${xd + 17} ${y1 + hb[0]! + 2}`} fill="none" stroke={C_E} strokeWidth={3} strokeLinecap="round" />
            ) : (
              <line x1={xd - 1} x2={xd + 19} y1={y1 + hb[0]! - 8} y2={y1 + hb[0]! - 8} stroke={C_INH} strokeWidth={4} strokeLinecap="round" opacity={fb.weak ? 0.5 : 1} />
            )}
            <rect
              x={fbBoxX}
              y={yFb + 3}
              width={fbTextW + 8}
              height={hFb - 6}
              rx={6}
              fill="#16151f"
            />
            <text
              x={fbBoxX + 4}
              y={yFb + hFb / 2 + fs * 0.34}
              fontSize={fs - 1}
              fontWeight={700}
              fill={fb.kind === "pos" ? C_E : C_INH}
              fontFamily={FONT}
            >
              {fb.text}
            </text>
          </g>
        )}
      </SvgPart>

      {/* 2. hormony jajnika */}
      <SvgPart id="estrogeny-progesteron" anchor={[x1 - 22, y2 + 20]}>
        {bandBg(y2, hb[1]!)}
        {bandLabel(y2, [
          ["jajnik: ", B.muted],
          ["estrogeny", C_E],
          [" i ", B.muted],
          ["progesteron", C_P],
        ])}
        <path d={curve("E", curveTop2, curveH2)} fill="none" stroke={C_E} strokeWidth={3} />
        <path d={curve("P", curveTop2, curveH2)} fill="none" stroke={C_P} strokeWidth={3} />
        {dot("E", curveTop2, curveH2, C_E)}
        {dot("P", curveTop2, curveH2, C_P)}
      </SvgPart>

      {/* 3. jajnik – pęcherzyk i ciałko żółte */}
      <SvgPart id="jajnik" anchor={[x1 - 22, y3 + 20]}>
        {bandBg(y3, hb[2]!)}
        {bandLabel(y3, [
          ["jajnik: ", B.muted],
          [ovaryText(d, ov), d < ov ? C_E : d === ov ? B.text : C_P],
        ])}
        {glyphDays.sort((a, b) => a - b).map((t) => glyph(t, t === d))}
      </SvgPart>

      {/* 4. endometrium */}
      <SvgPart id="endometrium" anchor={[x1 - 22, y4 + 20]}>
        {bandBg(y4, hb[3]!)}
        {bandLabel(y4, [
          ["endometrium: ", B.muted],
          [endoText(d, ov, L), d <= 5 ? BLOOD : TISSUE],
        ])}
        <path d={endoPath(0.5, L + 0.5)} fill={TISSUE} fillOpacity={0.5} stroke={TISSUE} strokeWidth={2} />
        <path d={endoPath(0.5, 5.5)} fill={BLOOD} fillOpacity={0.55} />
        <rect x={X(0.5)} y={endoBase - 8} width={X(L + 0.5) - X(0.5)} height={8} rx={3} fill={mix(TISSUE, "#000000", 0.35)} />
        {/* krople krwi w dniach miesiączki */}
        {[1, 2, 3, 4, 5].map((t) => (
          <circle key={t} cx={X(t)} cy={endoBase + 3} r={3} fill={BLOOD} />
        ))}
      </SvgPart>

      {/* oś dni */}
      <g>
        <line x1={x0} x2={x1} y1={yAx} y2={yAx} stroke={B.line} strokeWidth={1.5} />
        {Array.from({ length: MAX_DAY }, (_, i) => i + 1).map((t) => (
          <line key={t} x1={X(t)} x2={X(t)} y1={yAx} y2={yAx + (t % 7 === 0 || t === 1 ? 9 : 5)} stroke={t <= L ? B.muted : B.dim} strokeWidth={1.2} />
        ))}
        {[1, 7, 14, 21, 28, 35].map((t) =>
          Math.abs(t - d) < (wide ? 1.6 : 2.4) ? null : (
            <text key={t} x={X(t)} y={yAx + fs + 10} textAnchor="middle" fontSize={fs - 1} fill={t <= L ? B.muted : B.dim} fontFamily={FONT}>
              {t}
            </text>
          ),
        )}
      </g>

      {/* wybrany dzień */}
      <g pointerEvents="none">
        <line x1={xd} x2={xd} y1={yBands - 4} y2={yAx} stroke={B.accent} strokeWidth={2.2} />
        <rect x={xd - 22} y={yAx + 4} width={44} height={fs + 10} rx={(fs + 10) / 2} fill={B.accent} />
        <text x={xd} y={yAx + 4 + (fs + 10) / 2 + fs * 0.35} textAnchor="middle" fontSize={fs - 1} fontWeight={700} fill="#16151f" fontFamily={FONT}>
          {d}
        </text>
      </g>
    </SvgStage>
  );
}
