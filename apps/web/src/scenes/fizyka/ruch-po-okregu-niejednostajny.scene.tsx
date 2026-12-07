/**
 * Przyspieszenie w ruchu po okręgu (SVG, bez three.js). zespół: F1a – fizyka LO kl. 1, zakres rozszerzony,
 * lekcja „Ruch jednostajny i niejednostajny po okręgu”. Widok z góry, środek okręgu po lewej.
 *
 * Tryby (`tryb`):
 *   "niejednostajny" (domyślny) – pociąg na łuku o promieniu r zmienia szybkość równomiernie od v₁ do v₂ w czasie
 *       `czas`. Przy pociągu: prędkość v (styczna), przyspieszenie styczne a_s = (v₂ − v₁)/czas (wzdłuż v albo
 *       przeciwnie, gdy hamuje), dośrodkowe a_d = v²/r (do środka) i całkowite a = a_s + a_d (suma wektorowa),
 *       kąt β między a a promieniem. Ślady co 4 s pokazują, jak wektor a obraca się w stronę środka, gdy rośnie v
 *       (a_d rośnie z kwadratem szybkości, a_s jest stałe). Umowność: przebyty łuk jest na rysunku rozciągnięty do
 *       ok. 100°, żeby kolejne położenia się nie nakładały. `ruch`: "przyspiesza" (v₁ → v₂), "hamuje" (v₂ → v₁),
 *       "jednostajny" (stała szybkość v₂, a_s = 0, a = a_d).
 *   "dv" – ruch jednostajny z szybkością `v`: dwa położenia oddalone o kąt Δφ (`kat`), styczne prędkości v₁ i v₂ tej
 *       samej długości, a obok trójkąt prędkości: v₁ i v₂ ze wspólnego początku i Δv = v₂ − v₁ (od grota v₁ do grota
 *       v₂). Δv jest równoległe do promienia w połowie łuku i celuje w środek; |Δv|/Δt dąży do v²/r, gdy Δφ maleje.
 *
 * Elementy (id → YAML `parts`): "okrag", "srodek", "pociag", "predkosc", "styczne", "dosrodkowe", "calkowite",
 *   "kat-beta", "slady", "liczby", "predkosci", "trojkat", "zmiana".
 * Klucze stanu (`params` / `state` / `controls`):
 *   tryb ("niejednostajny" | "dv"), r (500, m),
 *   niejednostajny: v1 (8), v2 (20) – szybkość na początku i na końcu, m/s; czas (20, s); ruch ("przyspiesza");
 *       do (0) – zatrzymaj ruch w tej chwili, s (0 = do końca); slady (true); tempo (4 – sekund ruchu na sekundę filmu),
 *   dv: v (20, m/s), kat (30 – kąt Δφ w stopniach, 4–120).
 * Przycisk w scenie (tryb niejednostajny): „jedź” – ruch, w trakcie „pauza”, po pauzie „dalej”.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt } from "./svg-wspolne";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";
import { useStage } from "./wozek-sily-wspolne";

const C_V = F.minus; // prędkość
const C_D = F.plus; // przyspieszenie dośrodkowe, zmiana prędkości
const C_S = F.light; // przyspieszenie styczne
const C_A = F.accent; // przyspieszenie całkowite

const n = (x: number, d = 1) => fmt(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d).replace("-", "−");
const deg = (r: number) => (r * 180) / Math.PI;

export default function RuchPoOkreguNiejednostajny() {
  const scene = useScene();
  const { ref, W, H } = useStage(300, 320, 820);
  const motion = scene.motion > 0;

  const tryb = String(useSceneValue("tryb", "niejednostajny")) === "dv" ? "dv" : "niejednostajny";
  const r = clamp(Number(useSceneValue("r", 500)) || 500, 1, 1e6);
  const v1In = Math.max(0, Number(useSceneValue("v1", 8)));
  const v2In = Math.max(0, Number(useSceneValue("v2", 20)));
  const czas = clamp(Number(useSceneValue("czas", 20)) || 20, 1, 600);
  const ruch = String(useSceneValue("ruch", "przyspiesza"));
  const doT = Math.max(0, Number(useSceneValue("do", 0)) || 0);
  const slady = !!useSceneValue("slady", true);
  const tempo = clamp(Number(useSceneValue("tempo", 4)) || 4, 0.2, 100);
  const vDv = clamp(Number(useSceneValue("v", 20)) || 20, 0.5, 1e4);
  const katDv = clamp(Number(useSceneValue("kat", 30)) || 30, 4, 120);

  // ruch niejednostajny
  const vA = ruch === "jednostajny" ? v2In : ruch === "hamuje" ? Math.max(v1In, v2In) : Math.min(v1In, v2In);
  const vB = ruch === "jednostajny" ? v2In : ruch === "hamuje" ? Math.min(v1In, v2In) : Math.max(v1In, v2In);
  const as = (vB - vA) / czas;
  const tEnd = tryb === "dv" ? 0 : doT > 0 ? Math.min(doT, czas) : czas;
  const dur = Math.max(0.6, tEnd / tempo);
  const run = useRun(`${tryb}|${vA}|${vB}|${czas}|${r}|${tEnd}|${scene.step}`, dur, motion && tryb !== "dv");
  const btn = runLabel(run, dur, "jedź");
  const t = tryb === "dv" ? 0 : Math.min(tEnd, run.t * tempo);

  // ── układ ──
  const wide = W >= 480;
  const fs = wide ? 14.5 : 13.5;
  const top = wide ? 52 : 50;
  const dolPanel = wide ? 96 : 66;
  const R = Math.max(60, Math.min(wide ? W * 0.31 : W * 0.33, (H - top - dolPanel - 10) / 2));
  const cx = R + (wide ? 22 : 12);
  const cy = top + R + 4;
  const C: Pt = { x: cx, y: cy };
  const Pa = (fi: number, rr = R): Pt => ({ x: cx + rr * Math.cos(fi), y: cy - rr * Math.sin(fi) });
  /** kierunek styczny (ruch przeciwnie do wskazówek zegara) w układzie ekranu */
  const styczna = (fi: number): Pt => ({ x: -Math.sin(fi), y: -Math.cos(fi) });
  /** kierunek do środka w układzie ekranu */
  const doSrodka = (fi: number): Pt => ({ x: -Math.cos(fi), y: Math.sin(fi) });
  const py0 = H - dolPanel + (wide ? 22 : 18);

  if (tryb === "dv") {
    const dfi = (katDv * Math.PI) / 180;
    const f1 = -dfi / 2;
    const f2 = dfi / 2;
    const P1 = Pa(f1);
    const P2 = Pa(f2);
    const Lv = wide ? 92 : 62;
    const s1 = styczna(f1);
    const s2 = styczna(f2);
    // trójkąt prędkości obok okręgu
    const O: Pt = wide ? { x: Math.max(cx + R + 130, W - 76), y: cy + 74 } : { x: W - 50, y: cy + 62 };
    const T1 = { x: O.x + s1.x * Lv, y: O.y + s1.y * Lv };
    const T2 = { x: O.x + s2.x * Lv, y: O.y + s2.y * Lv };
    const dvLen = 2 * vDv * Math.sin(dfi / 2);
    const dt = (r * dfi) / vDv;
    const aSr = dvLen / dt;
    const aD = (vDv * vDv) / r;
    const linie: Napis[] = [
      { t: `Δφ = ${n(katDv, 0)}°,  Δt = rΔφ / v = ${n(dt, dt < 10 ? 2 : 1)} s`, c: F.muted },
      { t: `|Δv| = 2v · sin(Δφ/2) = ${n(dvLen, 2)} m/s`, c: C_D, b: true },
      { t: `|Δv| / Δt = ${n(aSr, 3)} m/s²   (v²/r = ${n(aD, 3)} m/s²)`, c: F.text, b: true },
    ];
    const waskie: Napis[] = [
      { t: `Δφ = ${n(katDv, 0)}°,  |Δv| = ${n(dvLen, 1)} m/s`, c: C_D, b: true },
      { t: `|Δv|/Δt = ${n(aSr, 3)},  v²/r = ${n(aD, 3)} m/s²` },
    ];
    // kierunek do środka z połowy łuku – do porównania z Δv
    const M = Pa(0);
    return (
      <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zmiana wektora prędkości w ruchu jednostajnym po okręgu">
        <SvgPart id="okrag" anchor={[cx - R * 0.7, cy - R * 0.72]}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={F.dim} strokeWidth={1.4} strokeDasharray="6 6" />
          <path d={`M${P1.x},${P1.y} A${R},${R} 0 0 0 ${P2.x},${P2.y}`} fill="none" stroke={F.accent} strokeWidth={3} opacity={0.75} />
          <line x1={cx} y1={cy} x2={P1.x} y2={P1.y} stroke={F.muted} strokeWidth={1.2} />
          <line x1={cx} y1={cy} x2={P2.x} y2={P2.y} stroke={F.muted} strokeWidth={1.2} />
          <line x1={cx} y1={cy} x2={M.x} y2={M.y} stroke={C_D} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.8} />
          <path d={`M${cx + 30 * Math.cos(f1)},${cy - 30 * Math.sin(f1)} A30,30 0 0 0 ${cx + 30 * Math.cos(f2)},${cy - 30 * Math.sin(f2)}`} fill="none" stroke={F.text} strokeWidth={1.4} />
          <text x={cx + 44} y={cy + 5} fontSize={14} fontWeight={700} fill={F.text} fontFamily={FONT}>
            Δφ
          </text>
        </SvgPart>
        <SvgPart id="srodek" anchor={[cx - 20, cy + 22]}>
          <circle cx={cx} cy={cy} r={5} fill={F.metal} />
        </SvgPart>
        <SvgPart id="predkosci" anchor={[P2.x + s2.x * Lv - 20, P2.y + s2.y * Lv - 10]}>
          <circle cx={P1.x} cy={P1.y} r={6} fill={F.text} />
          <circle cx={P2.x} cy={P2.y} r={6} fill={F.text} />
          <Wektor from={P1} to={{ x: P1.x + s1.x * Lv, y: P1.y + s1.y * Lv }} color={C_V} label="v_1" width={3.4} />
          <Wektor from={P2} to={{ x: P2.x + s2.x * Lv, y: P2.y + s2.y * Lv }} color={C_V} label="v_2" width={3.4} />
        </SvgPart>
        <SvgPart id="trojkat" anchor={[O.x + 22, O.y + 16]}>
          <circle cx={O.x} cy={O.y} r={3.5} fill={F.text} />
          <Wektor from={O} to={T1} color={C_V} width={3} />
          <Wektor from={O} to={T2} color={C_V} width={3} />
          <Napisy x={(O.x + T1.x) / 2 + 10} y={(O.y + T1.y) / 2 + 5} lines={[{ t: "v_1", c: C_V, b: true }]} size={15} />
          <Napisy x={(O.x + T2.x) / 2 - 10} y={(O.y + T2.y) / 2 + 5} lines={[{ t: "v_2", c: C_V, b: true }]} size={15} anchor="end" />
        </SvgPart>
        <SvgPart id="zmiana" anchor={[(T1.x + T2.x) / 2, (T1.y + T2.y) / 2 - 22]}>
          <Wektor from={T1} to={T2} color={C_D} width={3.4} />
          <text x={(T1.x + T2.x) / 2} y={(T1.y + T2.y) / 2 - 12} textAnchor="middle" fontSize={15} fontWeight={700} fill={C_D} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            Δv
          </text>
        </SvgPart>
        <SvgPart id="liczby" anchor={[W - 24, py0 - 8]}>
          <Napisy x={wide ? 16 : 10} y={py0} lines={wide ? linie : waskie} size={fs} gap={wide ? 23 : 20} />
        </SvgPart>
      </SvgStage>
    );
  }

  // ── tryb niejednostajny ──
  const droga = (tt: number) => vA * tt + 0.5 * as * tt * tt;
  const fi0 = wide ? (-70 * Math.PI) / 180 : (-62 * Math.PI) / 180;
  // Umowność: przebyty łuk jest na rysunku rozciągnięty do ok. 100° (80° na telefonie), żeby położenia co 4 s
  // i strzałki w nich się nie nakładały. Kolejność i proporcje odległości wzdłuż toru są zachowane.
  const dCala = Math.max(1e-6, droga(czas));
  const skalaKata = (((wide ? 100 : 80) * Math.PI) / 180) / (dCala / r);
  const fiOf = (tt: number) => fi0 + (droga(tt) / r) * skalaKata;
  const v = vA + as * t;
  const aD = (v * v) / r;
  const aC = Math.hypot(aD, as);
  const beta = deg(Math.atan2(Math.abs(as), aD));
  const fi = fiOf(t);
  const P = Pa(fi);
  const st = styczna(fi);
  const ds = doSrodka(fi);
  const kv = wide ? 4 : 2.8; // px na 1 m/s
  const aMax = Math.max(0.2, Math.hypot(Math.abs(as), (Math.max(vA, vB) ** 2) / r));
  const ka = (wide ? 120 : 80) / aMax; // px na 1 m/s² (stała w ruchu)
  // prędkość rysujemy tuż obok pociągu (na zewnątrz łuku), żeby nie zakrywała współliniowego a_s
  const vFrom = { x: P.x - ds.x * 16, y: P.y - ds.y * 16 };
  const vTo = { x: vFrom.x + st.x * v * kv, y: vFrom.y + st.y * v * kv };
  const sTo = { x: P.x + st.x * as * ka, y: P.y + st.y * as * ka };
  const dTo = { x: P.x + ds.x * aD * ka, y: P.y + ds.y * aD * ka };
  const aTo = { x: P.x + (st.x * as + ds.x * aD) * ka, y: P.y + (st.y * as + ds.y * aD) * ka };

  // ślady co 4 s (albo co 1/5 czasu)
  const co = czas >= 10 ? 4 : czas / 5;
  const chwile: number[] = [];
  for (let k = 0; k * co < t - 1e-6; k++) chwile.push(k * co);

  // łuk kąta β między promieniem (do środka) a wektorem a
  const kD = Math.atan2(ds.y, ds.x);
  const kA = Math.atan2(aTo.y - P.y, aTo.x - P.x);
  let dk = kA - kD;
  while (dk > Math.PI) dk -= 2 * Math.PI;
  while (dk < -Math.PI) dk += 2 * Math.PI;
  const rb = 30;
  const b1 = { x: P.x + rb * Math.cos(kD), y: P.y + rb * Math.sin(kD) };
  const b2 = { x: P.x + rb * Math.cos(kA), y: P.y + rb * Math.sin(kA) };
  const bm = kD + dk / 2;

  const pociagKat = deg(Math.atan2(st.y, st.x));
  const linie: Napis[] = [
    { t: `t = ${n(t, 1)} s,  v = v_1 + a_s t = ${n(v, 1)} m/s`, c: C_V, b: true },
    { t: `a_s = ${n(as, 2)} m/s²,  a_d = v²/r = ${n(aD, 2)} m/s²`, c: F.text },
    { t: `a = √(a_d² + a_s²) = ${n(aC, 2)} m/s²,  β = ${n(beta, 1)}°`, c: C_A, b: true },
  ];
  const waskie: Napis[] = [
    { t: `t = ${n(t, 1)} s,  v = ${n(v, 1)} m/s`, c: C_V, b: true },
    { t: `a_s = ${n(as, 2)}, a_d = ${n(aD, 2)}, a = ${n(aC, 2)} m/s²`, c: F.text },
  ];
  const legenda: { c: string; t: string }[] = [
    { c: C_V, t: "v – prędkość" },
    { c: C_S, t: "a_s – styczne" },
    { c: C_D, t: "a_d – dośrodkowe" },
    { c: C_A, t: "a – całkowite" },
  ];

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pociąg na łuku: przyspieszenie styczne, dośrodkowe i całkowite">
      <SvgPart id="okrag" anchor={[cx - R * 0.7, cy - R * 0.72]}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#2b2a40" strokeWidth={wide ? 20 : 14} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth={1.3} strokeDasharray="7 7" />
        <text x={cx - 12} y={cy - 10} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
          {`r = ${n(r, 0)} m`}
        </text>
      </SvgPart>
      <SvgPart id="srodek" anchor={[cx - 20, cy + 22]}>
        <circle cx={cx} cy={cy} r={5} fill={F.metal} />
      </SvgPart>
      <line x1={cx} y1={cy} x2={P.x} y2={P.y} stroke={F.dim} strokeWidth={1.2} strokeDasharray="4 5" pointerEvents="none" />

      {slady && (
        <SvgPart id="slady">
          {chwile.map((tk) => {
            const f = fiOf(tk);
            const q = Pa(f);
            const s2 = styczna(f);
            const d2 = doSrodka(f);
            const vk = vA + as * tk;
            const ad = (vk * vk) / r;
            const to = { x: q.x + (s2.x * as + d2.x * ad) * ka, y: q.y + (s2.y * as + d2.y * ad) * ka };
            return (
              <g key={tk} opacity={0.45}>
                <circle cx={q.x} cy={q.y} r={3.5} fill={F.text} />
                <Wektor from={q} to={to} color={C_A} width={2} />
              </g>
            );
          })}
        </SvgPart>
      )}

      <SvgPart id="pociag" anchor={[P.x + ds.x * -26, P.y + ds.y * -26]}>
        <g transform={`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)}) rotate(${pociagKat.toFixed(1)})`}>
          <rect x={-15} y={-6} width={30} height={12} rx={4} fill={F.metal} />
          <rect x={6} y={-4} width={6} height={8} rx={1.5} fill={F.ink} opacity={0.5} />
        </g>
      </SvgPart>

      <SvgPart id="predkosc">
        <Wektor from={vFrom} to={vTo} color={C_V} label="v" width={3.4} dx={-ds.x * 8} dy={-ds.y * 8} />
      </SvgPart>
      {Math.abs(as) * ka >= 5 && (
        <SvgPart id="styczne">
          <Wektor from={P} to={sTo} color={C_S} label="a_s" width={3} dx={-ds.x * 12} dy={-ds.y * 12} />
        </SvgPart>
      )}
      <SvgPart id="dosrodkowe">
        <Wektor from={P} to={dTo} color={C_D} label="a_d" width={3} />
      </SvgPart>
      <SvgPart id="calkowite">
        <path d={`M${sTo.x},${sTo.y} L${aTo.x},${aTo.y} L${dTo.x},${dTo.y}`} fill="none" stroke={F.muted} strokeWidth={1} strokeDasharray="4 4" />
        <Wektor from={P} to={aTo} color={C_A} label="a" width={3.6} size={16} dx={ds.x * 12} dy={ds.y * 12} />
      </SvgPart>
      {Math.abs(as) * ka >= 5 && (
        <SvgPart id="kat-beta">
          <path d={`M${b1.x},${b1.y} A${rb},${rb} 0 0 ${dk > 0 ? 1 : 0} ${b2.x},${b2.y}`} fill="none" stroke={F.text} strokeWidth={1.4} />
          <text x={P.x + (rb + 12) * Math.cos(bm)} y={P.y + (rb + 12) * Math.sin(bm) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.text} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            β
          </text>
        </SvgPart>
      )}

      {wide && (
        <g fontFamily={FONT} pointerEvents="none">
          {legenda.map((l, i) => (
            <g key={i} transform={`translate(${W - 150} ${top + 8 + i * 24})`}>
              <line x1={0} y1={0} x2={22} y2={0} stroke={l.c} strokeWidth={3.4} strokeLinecap="round" />
              <Napisy x={30} y={5} lines={[{ t: l.t, c: F.text }]} size={14} />
            </g>
          ))}
        </g>
      )}

      <SvgPart id="liczby" anchor={[W - 24, py0 - 8]}>
        <Napisy x={wide ? 16 : 10} y={py0} lines={wide ? linie : waskie} size={fs} gap={wide ? 23 : 20} />
      </SvgPart>
      <Btn x={W - (wide ? 132 : 116)} y={wide ? H - dolPanel - 46 : 6} w={wide ? 120 : 108} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
