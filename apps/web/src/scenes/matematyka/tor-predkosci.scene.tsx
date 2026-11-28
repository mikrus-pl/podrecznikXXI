/**
 * Tor prędkości – prędkość, droga i czas (SVG, kl. V).
 *
 * Prędkość = droga pokonana w jednej jednostce czasu. Trzy tryby (`tryb`):
 * - "jednostki" – ta sama prędkość w dwóch jednostkach: 5 m/s → w minutę 300 m → w godzinę 18 000 m = 18 km/h.
 *   Oś czasu i oś drogi rozciągają się krok po kroku: odcinek „1 s – 5 m” kurczy się do jednej z 60 kratek
 *   minuty, minuta – do jednej z 60 kratek godziny. Stan: skala (0 = 1 s, 1 = 1 min, 2 = 1 h, 3 = km/h), v (m/s).
 * - "trojkat" – trójkąt zależności s = v · t: dwie wielkości ustawiasz, trzecia się liczy (`szukane`: s | v | t).
 *   Tor to droga s pocięta na odcinki „1 h – v km”: s = v · t to t odcinków po v, v = s : t to jeden z t równych
 *   odcinków, t = s : v to liczba odcinków po v w drodze s. Scena sama przesuwa suwak szukanej wielkości.
 *   Stan: szukane, v (km/h), t (h), s (km), ikona.
 * - "porownaj" – dwa pojazdy naraz: pierwszy z prędkością w m/s, drugi w km/h. Kreski na torze co 1 sekundę
 *   pokazują drogę z każdej sekundy. „jedz” uruchamia wyścig (czas 0 → 10 s, potem stop).
 *   Stan: v1 (m/s), v2 (km/h), jedz, nazwa1, nazwa2, ikona1, ikona2, czas (s, domyślnie 10).
 *
 * Elementy (id → YAML `parts`): os-czasu, os-drogi, odcinek, pojazd, lancuch, wynik (jednostki);
 *   tor, odcinek, pojazd, trojkat, wzor (trojkat); pas-1, pas-2, sekunda, werdykt (porownaj).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const DARK = "#0b0a17";

/** Liczba z odstępami tysięcy (18 000), przecinek dziesiętny. */
export const tys = (v: number, d = 2) => (Number.isFinite(v) ? v.toLocaleString("pl-PL", { maximumFractionDigits: d }) : "—");
const fit = (text: string, maxW: number, fs: number) => Math.min(fs, maxW / (text.length * 0.56));

function T({ x, y, fs, c = P.text, w = 600, a = "start", children }: { x: number; y: number; fs: number; c?: string; w?: number; a?: "start" | "middle" | "end"; children: React.ReactNode }) {
  return (
    <text x={x} y={y} fontSize={fs} fill={c} fontWeight={w} textAnchor={a} fontFamily={FONT}>
      {children}
    </text>
  );
}

/* ───────────────────────── tryb „jednostki” ───────────────────────── */

function Jednostki({ W }: { W: number }) {
  const scene = useScene();
  const v = Number(useSceneValue("v", 5)) || 5;
  const skala = Math.round(Math.min(3, Math.max(0, Number(useSceneValue("skala", 0)) || 0)));
  const sel = scene.active ?? scene.focus;
  const [z] = useTween([Math.min(2, skala)], 2.6, scene.motion > 0);
  const x0 = 28;
  const x1 = W - 28;
  const Wt = x1 - x0;

  // z ∈ [0, 1]: odcinki to sekundy (f = 60^z sztuk); z ∈ (1, 2]: odcinki to minuty, a pierwsza minuta
  // ma w środku swoje 60 sekund
  const zz = z!;
  const k = zz > 1 + 1e-3 ? 1 : 0;
  const f = 60 ** (k === 0 ? zz : zz - 1);
  const cw = Wt / f;
  const n = Math.min(60, Math.ceil(f - 1e-6));
  const chunkT = k === 0 ? "1 s" : "1 min";
  const chunkS = k === 0 ? `${tys(v)} m` : `${tys(60 * v)} m`;
  const alfa = k === 1 ? Math.min(1, (zz - 1) * 1.6) : 0; // jak mocno pierwsza minuta jest już „jednym kawałkiem”

  const endT = ["1 s", "60 s = 1 min", "60 min = 1 h", "1 h"][skala]!;
  const endS = [`${tys(v)} m`, `${tys(60 * v)} m`, `${tys(3600 * v)} m`, `${tys(3.6 * v)} km`][skala]!;
  const lancuch = [
    `w 1 s → ${tys(v)} m`,
    `w 1 min = 60 s → 60 · ${tys(v)} m = ${tys(60 * v)} m`,
    `w 1 h = 60 min → 60 · ${tys(60 * v)} m = ${tys(3600 * v)} m`,
    `${tys(3600 * v)} m = ${tys(3.6 * v)} km`,
  ];
  const yT = 88;
  const lane = [104, 156];
  const yS = 172;

  return (
    <g>
      <SvgPart id="os-czasu" anchor={[x0 + 10, yT - 30]}>
        <line x1={x0} x2={x1} y1={yT} y2={yT} stroke={P.x} strokeWidth={2.5} />
        <line x1={x0} x2={x0} y1={yT - 8} y2={yT + 8} stroke={P.x} strokeWidth={2.5} />
        <line x1={x1} x2={x1} y1={yT - 8} y2={yT + 8} stroke={P.x} strokeWidth={2.5} />
        <T x={x1} y={yT - 14} fs={18} c={P.x} w={700} a="end">
          czas: {endT}
        </T>
        {f > 1.5 && (
          <T x={x0} y={yT - 14} fs={17} c={P.accent} w={700}>
            {chunkT}
          </T>
        )}
      </SvgPart>

      <SvgPart id="odcinek" anchor={[x0 + Math.max(cw, 10) / 2, lane[0]! - 4]}>
        <rect x={x0} y={lane[0]} width={Wt} height={lane[1]! - lane[0]!} rx={8} fill="rgba(242,241,248,0.05)" stroke={P.faint} />
        {Array.from({ length: n }, (_, i) =>
          k === 1 && i === 0 ? null : (
            <rect
              key={i}
              x={x0 + i * cw}
              y={lane[0]! + 1}
              width={Math.max(0.6, Math.min(cw, x1 - (x0 + i * cw)) - (cw > 6 ? 1 : 0))}
              height={lane[1]! - lane[0]! - 2}
              fill={i === 0 ? P.accent : P.y}
              fillOpacity={i === 0 ? 0.9 : i % 2 ? 0.32 : 0.5}
            />
          ),
        )}
        {k === 1 && (
          <g>
            {cw / 60 > 0.8 &&
              Array.from({ length: 60 }, (_, i) => (
                <rect key={i} x={x0 + (i * cw) / 60} y={lane[0]! + 1} width={Math.max(0.5, cw / 60 - (cw / 60 > 6 ? 1 : 0))} height={lane[1]! - lane[0]! - 2} fill={i === 0 ? P.accent : P.y} fillOpacity={(i === 0 ? 0.9 : i % 2 ? 0.32 : 0.5) * (1 - alfa)} />
              ))}
            <rect x={x0} y={lane[0]! + 1} width={Math.max(1, cw - 1)} height={lane[1]! - lane[0]! - 2} fill={P.accent} fillOpacity={0.88 * alfa} stroke={P.accent} strokeWidth={1.5} />
          </g>
        )}
        {sel === "odcinek" && <rect x={x0 - 3} y={lane[0]! - 3} width={Math.max(cw, 4) + 6} height={lane[1]! - lane[0]! + 6} rx={5} fill="none" stroke={P.text} strokeWidth={2.5} />}
      </SvgPart>

      <SvgPart id="pojazd" anchor={[x1 - 20, lane[0]! - 2]}>
        <text x={x1 - 6} y={lane[1]! - 12} textAnchor="end" fontSize={32}>
          🏃
        </text>
      </SvgPart>

      <SvgPart id="os-drogi" anchor={[x0 + 10, yS + 34]}>
        <line x1={x0} x2={x1} y1={yS} y2={yS} stroke={P.y} strokeWidth={2.5} />
        <line x1={x0} x2={x0} y1={yS - 8} y2={yS + 8} stroke={P.y} strokeWidth={2.5} />
        <line x1={x1} x2={x1} y1={yS - 8} y2={yS + 8} stroke={P.y} strokeWidth={2.5} />
        <T x={x1} y={yS + 28} fs={18} c={P.y} w={700} a="end">
          droga: {endS}
        </T>
        {f > 1.5 && (
          <T x={x0} y={yS + 28} fs={17} c={P.accent} w={700}>
            {chunkS}
          </T>
        )}
      </SvgPart>

      <SvgPart id="lancuch" anchor={[x0 + 4, 228]}>
        {lancuch.map((s, i) =>
          i <= skala ? (
            <T key={i} x={W / 2} y={250 + i * 34} fs={fit(s, Wt + 10, 21)} c={i === skala ? P.text : P.muted} w={i === skala ? 700 : 500} a="middle">
              {s}
            </T>
          ) : null,
        )}
      </SvgPart>

      <SvgPart id="wynik" anchor={[W / 2 + 120, 396]}>
        {skala === 3 && (
          <T x={W / 2} y={408} fs={28} c={P.accent} w={700} a="middle">
            {tys(v)} m/s = {tys(3.6 * v)} km/h
          </T>
        )}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „trójkąt” ───────────────────────── */

function Trojkat({ W }: { W: number }) {
  const scene = useScene();
  const szukane = String(useSceneValue("szukane", "s"));
  const v = Number(useSceneValue("v", 90)) || 0;
  const t = Number(useSceneValue("t", 3)) || 0;
  const s = Number(useSceneValue("s", 270)) || 0;
  const ikona = String(useSceneValue("ikona", "🚆"));
  const sel = scene.active ?? scene.focus;

  const S = szukane === "s" ? v * t : s;
  const V = szukane === "v" ? (t > 0 ? s / t : NaN) : v;
  const Tm = szukane === "t" ? (v > 0 ? s / v : NaN) : t;
  const wynik = szukane === "s" ? S : szukane === "v" ? V : Tm;

  // scena sama ustawia suwak szukanej wielkości (porównanie chroni przed pętlą)
  const { setValue } = scene;
  useEffect(() => {
    if (!Number.isFinite(wynik)) return;
    const r = Math.round(wynik * 100) / 100;
    const cur = szukane === "s" ? s : szukane === "v" ? v : t;
    if (Math.abs(cur - r) > 1e-6) setValue(szukane, r);
  }, [szukane, wynik, s, v, t, setValue]);

  const x0 = 28;
  const x1 = W - 34;
  const Wt = x1 - x0;
  const ok = S > 0 && V > 0 && Number.isFinite(V) && Number.isFinite(Tm);
  // tor sięga do końca ostatniej rozpoczętej godziny – niepełny odcinek widać na tle pełnego
  const Ltot = ok ? Math.max(S, Math.ceil(Tm - 1e-9) * V) : 1;
  const cw = ok ? (Wt * V) / Ltot : 0;
  const xsEnd = ok ? x0 + (Wt * S) / Ltot : x1;
  const full = ok ? Math.floor(Tm + 1e-9) : 0;
  const part = ok ? Tm - full : 0;
  const nOd = Math.min(200, full + (part > 1e-6 ? 1 : 0));
  const ly = [72, 126];

  const fmtT = (h: number) => {
    if (!Number.isFinite(h)) return "—";
    const min = Math.round(h * 60);
    return Number.isInteger(h) ? `${tys(h)} h` : `${tys(h)} h = ${tys(min, 0)} min`;
  };
  const kol = (q: string) => (q === szukane ? P.accent : P.muted);

  /* trójkąt */
  const narrow = W < 640;
  const tx = x0 + 86;
  const tyTop = 178;
  const tyBot = 318;
  const tyMid = 258;
  const half = 86;
  const fx = tx + half + 26; // panel wzoru
  const fW = W - fx - 20;
  const wz =
    szukane === "s"
      ? ["s = v · t", `s = ${tys(V)} · ${tys(Tm)}`, `s = ${tys(S)} km`]
      : szukane === "v"
        ? ["v = s : t", `v = ${tys(S)} : ${tys(Tm)}`, `v = ${tys(V)} km/h`]
        : ["t = s : v", `t = ${tys(S)} : ${tys(V)}`, `t = ${fmtT(Tm)}`];
  const opis =
    !ok
      ? "Ustaw liczby większe od zera."
      : szukane === "s"
        ? `${tys(Tm)} × odcinek „1 h → ${tys(V)} km”`
        : szukane === "v"
          ? `${tys(S)} km podzielone na ${tys(Tm)} ${Tm >= 2 && Tm <= 4 && Number.isInteger(Tm) ? "równe części" : "równych części"}`
          : `ile odcinków po ${tys(V)} km mieści się w ${tys(S)} km?`;

  return (
    <g>
      <SvgPart id="tor" anchor={[x0 + 10, ly[0]! - 6]}>
        <rect x={x0} y={ly[0]} width={Wt} height={ly[1]! - ly[0]!} rx={8} fill="rgba(242,241,248,0.05)" stroke={P.faint} />
        <line x1={x0} x2={xsEnd} y1={ly[1]! + 14} y2={ly[1]! + 14} stroke={P.y} strokeWidth={2.5} />
        <line x1={xsEnd} x2={xsEnd} y1={ly[1]! + 6} y2={ly[1]! + 22} stroke={P.y} strokeWidth={2.5} />
        {xsEnd >= x0 + 160 && (
          <T x={x0} y={ly[1]! + 40} fs={17} c={P.y}>
            0
          </T>
        )}
        <T x={xsEnd >= x0 + 160 ? Math.min(x1, xsEnd) : x0} y={ly[1]! + 40} fs={18} c={kol("s")} w={700} a={xsEnd >= x0 + 160 ? "end" : "start"}>
          droga s = {tys(S)} km
        </T>
      </SvgPart>

      <SvgPart id="odcinek" anchor={[x0 + Math.max(cw, 20) / 2, ly[0]! - 6]}>
        {Array.from({ length: nOd }, (_, i) => {
          const last = i === full;
          const w = last ? cw * part : cw;
          return (
            <g key={i}>
              {last && <rect x={x0 + i * cw + 1} y={ly[0]! + 1} width={Math.max(0.8, cw - 2)} height={ly[1]! - ly[0]! - 2} rx={5} fill="none" stroke={P.x} strokeOpacity={0.6} strokeDasharray="5 4" />}
              <rect x={x0 + i * cw + 1} y={ly[0]! + 1} width={Math.max(0.8, w - 2)} height={ly[1]! - ly[0]! - 2} rx={5} fill={i === 0 ? P.accent : P.x} fillOpacity={i === 0 ? 0.85 : i % 2 ? 0.35 : 0.5} />
              {cw >= 44 && (
                <T x={x0 + i * cw + (last ? Math.max(w, 30) : cw) / 2} y={ly[0]! + 20} fs={14} c={i === 0 ? DARK : P.text} w={600} a="middle">
                  {last ? `${tys(part)} h` : "1 h"}
                </T>
              )}
              {cw >= 70 && !last && (
                <T x={x0 + i * cw + cw / 2} y={ly[0]! + 42} fs={16} c={i === 0 ? DARK : P.text} w={700} a="middle">
                  {tys(V)} km
                </T>
              )}
            </g>
          );
        })}
        {cw < 70 && ok && (
          <T x={x0} y={ly[0]! - 10} fs={15} c={P.accent} w={700}>
            1 h → {tys(V)} km
          </T>
        )}
        {sel === "odcinek" && ok && <rect x={x0 - 3} y={ly[0]! - 3} width={Math.min(cw, Wt) + 6} height={ly[1]! - ly[0]! + 6} rx={7} fill="none" stroke={P.text} strokeWidth={2.5} />}
      </SvgPart>

      <SvgPart id="pojazd" anchor={[xsEnd + 14, ly[0]! - 30]}>
        <text x={xsEnd} y={ly[0]! - 6} textAnchor="middle" fontSize={28}>
          {ikona}
        </text>
      </SvgPart>

      <SvgPart id="trojkat" anchor={[tx, tyTop - 16]}>
        <path d={`M${tx},${tyTop} L${tx + half},${tyBot} L${tx - half},${tyBot} Z`} fill="rgba(242,241,248,0.05)" stroke={P.line} strokeWidth={2.5} strokeLinejoin="round" />
        <line x1={tx - half * ((tyMid - tyTop) / (tyBot - tyTop))} x2={tx + half * ((tyMid - tyTop) / (tyBot - tyTop))} y1={tyMid} y2={tyMid} stroke={P.line} strokeWidth={2} />
        <line x1={tx} x2={tx} y1={tyMid} y2={tyBot} stroke={P.line} strokeWidth={2} />
        {(["s", "v", "t"] as const).map((q) => {
          const pos = q === "s" ? [tx, tyMid - 18] : q === "v" ? [tx - 26, tyBot - 18] : [tx + 26, tyBot - 18];
          const on = q === szukane;
          return (
            <g key={q} style={{ cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); scene.setValue("szukane", q); }}>
              {on && <circle cx={pos[0]} cy={pos[1]! - 8} r={19} fill={P.accent} fillOpacity={0.9} />}
              <T x={pos[0]!} y={pos[1]!} fs={on ? 28 : 24} c={on ? DARK : P.text} w={700} a="middle">
                {q}
              </T>
            </g>
          );
        })}
        <T x={tx} y={tyBot + 26} fs={15} c={P.muted} a="middle">
          kliknij szukaną literę
        </T>
      </SvgPart>

      <SvgPart id="wzor" anchor={[fx + Math.min(fW, 220) - 10, tyTop + 2]}>
        {wz.map((s, i) => (
          <T key={i} x={fx} y={tyTop + 30 + i * 42} fs={fit(s, fW, i === 2 ? 26 : 22)} c={i === 2 ? P.accent : i === 0 ? P.muted : P.text} w={700}>
            {s}
          </T>
        ))}
        {!narrow && szukane !== "t" && (
          <T x={fx} y={tyTop + 152} fs={17} c={P.muted}>
            czas: {fmtT(Tm)}
          </T>
        )}
      </SvgPart>

      <T x={W / 2} y={H - 30} fs={fit(opis, W - 40, 18)} c={P.muted} a="middle">
        {opis}
      </T>
    </g>
  );
}

/* ───────────────────────── tryb „porównaj” ───────────────────────── */

function Porownaj({ W }: { W: number }) {
  const scene = useScene();
  const v1 = Number(useSceneValue("v1", 5)) || 0; // m/s
  const v2 = Number(useSceneValue("v2", 18)) || 0; // km/h
  const jedz = !!useSceneValue("jedz", false);
  const czas = Math.max(1, Number(useSceneValue("czas", 10)) || 10);
  const n1 = String(useSceneValue("nazwa1", "Igor"));
  const n2 = String(useSceneValue("nazwa2", "Pola"));
  const i1 = String(useSceneValue("ikona1", "🏃"));
  const i2 = String(useSceneValue("ikona2", "🚲"));
  const sel = scene.active ?? scene.focus;
  const motion = scene.motion;

  const [time, setTime] = useState(czas);
  useEffect(() => {
    if (!jedz || motion === 0) {
      setTime(czas);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const tt = Math.min(czas, (Math.max(0, now - t0) / 1000) * 2);
      setTime(tt);
      if (tt < czas) raf = requestAnimationFrame(tick);
    };
    setTime(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [jedz, motion, czas, v1, v2]);

  const m1 = v1; // m/s
  const m2 = v2 / 3.6;
  const x0 = 28;
  const x1 = W - 40;
  const Wt = x1 - x0;
  const maxD = Math.max(m1 * czas, m2 * czas, 1);
  const sc = Wt / maxD;
  const ok2 = Math.abs(m2 * 100 - Math.round(m2 * 100)) < 1e-6;

  const pasy = [
    { id: "pas-1", y: 74, v: m1, ikona: i1, opis: `${n1}: ${tys(v1)} m/s = ${tys(v1 * 3.6)} km/h`, kol: P.x },
    { id: "pas-2", y: 196, v: m2, ikona: i2, opis: `${n2}: ${tys(v2)} km/h ${ok2 ? "=" : "≈"} ${tys(m2)} m/s`, kol: P.y },
  ];
  const k1 = v1 * 3.6;
  const roz = Math.abs(k1 - v2);
  const werdykt =
    roz < 1e-6 ? "Tyle samo – ta sama prędkość!" : k1 > v2 ? `Szybciej: ${n1} (o ${tys(roz)} km/h)` : `Szybciej: ${n2} (o ${tys(roz)} km/h)`;
  const lh = 52;

  return (
    <g>
      {pasy.map((p, idx) => {
        const d = p.v * time;
        const xp = x0 + d * sc;
        const sek = Math.floor(time + 1e-6);
        return (
          <SvgPart key={p.id} id={p.id} anchor={[x0 + 10, p.y - 32]}>
            <T x={x0} y={p.y - 14} fs={fit(p.opis, Wt, 18)} c={p.kol} w={700}>
              {p.opis}
            </T>
            <rect x={x0} y={p.y} width={Wt} height={lh} rx={8} fill="rgba(242,241,248,0.05)" stroke={P.faint} />
            {/* drogi z kolejnych sekund */}
            {Array.from({ length: sek }, (_, i) => (
              <rect key={i} x={x0 + i * p.v * sc} y={p.y + 1} width={Math.max(0.5, p.v * sc - 1)} height={lh - 2} fill={i === 0 && idx === 0 ? P.accent : p.kol} fillOpacity={i === 0 && idx === 0 ? 0.85 : i % 2 ? 0.28 : 0.45} />
            ))}
            {time - sek > 1e-3 && <rect x={x0 + sek * p.v * sc} y={p.y + 1} width={Math.max(0, (time - sek) * p.v * sc)} height={lh - 2} fill={p.kol} fillOpacity={0.2} />}
            <text x={Math.max(x0 + 16, xp) + 4} y={p.y + lh - 12} textAnchor="end" fontSize={30}>
              {p.ikona}
            </text>
            <T x={x1 + 34} y={p.y + lh + 22} fs={17} c={P.text} w={700} a="end">
              {tys(d, 1)} m
            </T>
          </SvgPart>
        );
      })}

      <SvgPart id="sekunda" anchor={[x0 + m1 * sc + 8, 74 + lh + 24]}>
        <T x={x0} y={74 + lh + 22} fs={16} c={P.accent} w={700}>
          ← 1 s: {tys(m1)} m
        </T>
        {sel === "sekunda" && <rect x={x0 - 3} y={71} width={m1 * sc + 6} height={lh + 6} rx={6} fill="none" stroke={P.text} strokeWidth={2.5} />}
      </SvgPart>

      <T x={W / 2} y={310} fs={22} c={P.text} w={700} a="middle">
        czas: {tys(time, 1)} s
      </T>
      <SvgPart id="werdykt" anchor={[W / 2 + 150, 340]}>
        {time >= czas - 1e-6 && (
          <T x={W / 2} y={360} fs={fit(werdykt, W - 40, 23)} c={P.accent} w={700} a="middle">
            {werdykt}
          </T>
        )}
        <T x={W / 2} y={398} fs={fit("1 m/s = 3,6 km/h, bo 1 h = 3600 s, a 1 km = 1000 m", W - 40, 16)} c={P.muted} a="middle">
          1 m/s = 3,6 km/h, bo 1 h = 3600 s, a 1 km = 1000 m
        </T>
      </SvgPart>
    </g>
  );
}

export default function TorPredkosci() {
  const tryb = String(useSceneValue("tryb", "jednostki"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Prędkość, droga i czas na torze">
      {tryb === "trojkat" ? <Trojkat W={W} /> : tryb === "porownaj" ? <Porownaj W={W} /> : <Jednostki W={W} />}
    </SvgStage>
  );
}
