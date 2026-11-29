/**
 * Test dyskryminacji dwupunktowej (2D, SVG) – wirtualne laboratorium z lekcji „Gdzie dotyk jest najczulszy?”.
 * U góry kończyna górna z czterema miejscami badania (klik wybiera miejsce). Pod nią wycinek skóry w przekroju
 * (okno 60 mm, stała skala) i cyrkiel z dwoma tępymi ostrzami. Przycisk „Dotknij” przykłada cyrkiel: ostrza
 * dotykają skóry, a gdy widać pola receptorów (`pola`), zapalają się pola, w które trafiły ostrza, ich receptory
 * i włókna nerwowe. Ile pól (receptorów) – tyle sygnałów do mózgu: jedno pole = „jeden”, dwa pola = „dwa”.
 * Tabela pod spodem zapisuje wyniki dla rozstawów z lekcji (40, 20, 10, 5, 2 mm) i podaje przedział progu.
 *
 * Model (prosty, jak w lekcji: „każdy receptor pilnuje swojego kawałka skóry”): pola receptorów to odcinki
 * o szerokości D, cyrkiel zawsze stoi środkiem nad środkiem jednego pola; ostrza w ±s/2. Ten sam receptor ⇔ s < D.
 *   opuszka palca D = 1,75 mm, wnętrze dłoni 9,25 mm, przedramię 29,75 mm, ramię 44,75 mm
 * – wartości dobrane tak, by suwak co 0,5 mm dawał progi 2 / 9,5 / 30 / 45 mm (lekcja: ok. 2–4, 8–12, 25–35,
 * 40–50 mm), a rozstawy z tabeli lekcji dawały jej wyniki (dłoń: 10 mm – dwa, 5 mm – jeden; przedramię: 40 – dwa,
 * 20 – jeden; ramię: 40 – jeden; opuszka: zawsze dwa; Braille 2,5 mm na opuszce – dwa).
 * Próba kontrolna (`kontrola`): skóry dotyka tylko jedno ostrze – zawsze „jeden”.
 *
 * Elementy (id → YAML `parts`): "konczyna", "cyrkiel", "pola", "receptory", "wlokna", "wynik", "tabela".
 * Stan (`params` / `state` / `controls`):
 *   miejsce  ("opuszka") – "opuszka" | "dlon" | "przedramie" | "ramie",
 *   rozstaw  (40)        – odległość ostrzy w mm (1…50),
 *   kontrola (false)     – próba kontrolna: jedno ostrze,
 *   pola     (true)      – pokaż pola receptorów, receptory i włókna (false = „czarna skrzynka” – sam wynik),
 *   dotyk    (false)     – krok przewodnika: cyrkiel przyłożony bez klikania (wynik od razu),
 *   tabela   ("pomiary") – "pomiary" (tylko wykonane próby) | "pelna" (wszystkie wyniki z modelu).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { C, F, H, SceneBtn, Txt, pl, useBurst, useStageWidth } from "./skora-termostat-wspolne";

type Site = "opuszka" | "dlon" | "przedramie" | "ramie";
const SITES: { id: Site; name: string; D: number; pos: number }[] = [
  { id: "ramie", name: "ramię", D: 44.75, pos: 0.2 },
  { id: "przedramie", name: "przedramię", D: 29.75, pos: 0.52 },
  { id: "dlon", name: "dłoń", D: 9.25, pos: 0.745 },
  { id: "opuszka", name: "opuszka", D: 1.75, pos: 0.95 },
];
/** rozstawy z tabeli w lekcji */
const STD = [40, 20, 10, 5, 2] as const;
const WIN = 30; // pół okna w mm

/** Ile różnych pól (receptorów) dotykają ostrza: 1 albo 2. */
export function signals(D: number, s: number, control: boolean) {
  if (control) return 1;
  return Math.round(s / 2 / D) === Math.round(-s / 2 / D) ? 1 : 2;
}

const fieldTone = (i: number) => (Math.abs(i) % 2 ? "#5a5180" : "#7a6fa4");
const SURF = 268; // powierzchnia skóry
const REC_Y = 306; // receptory
const BUNDLE_Y = 370; // zbieg włókien

export default function DotykDwaPunkty() {
  const scene = useScene();
  const { ref, W } = useStageWidth<SVGSVGElement>();
  const anim = scene.motion > 0;

  const siteRaw = String(useSceneValue("miejsce", "opuszka"));
  const site = SITES.find((x) => x.id === siteRaw) ?? SITES[3]!;
  const s = clamp(Number(useSceneValue("rozstaw", 40)), 1, 50);
  const control = !!useSceneValue("kontrola", false);
  const showFields = useSceneValue<boolean>("pola", true) !== false;
  const forced = !!useSceneValue("dotyk", false);
  const fullTable = String(useSceneValue("tabela", "pomiary")) === "pelna";

  const curKey = `${site.id}|${s}|${control}`;
  const [press, setPress] = useState<{ key: string; n: number }>({ key: "", n: 0 });
  const touched = forced || press.key === curKey;
  // animacja przyłożenia: po kliknięciu „Dotknij” i po wejściu w krok; w kroku z `dotyk` suwak zmienia wynik od razu
  const t = useBurst(forced ? `${press.n}|${scene.step}` : `${curKey}|${touched}|${press.n}|${scene.step}`, 1.6, anim && touched);
  const phase = !touched ? 0 : t === null ? 9 : t; // 9 = stan końcowy

  const n = signals(site.D, s, control);
  const down = clamp(phase / 0.3, 0, 1); // ostrza schodzą na skórę
  const lit = phase >= 0.3;
  const imp = clamp((phase - 0.3) / 0.6, 0, 1); // impulsy biegną włóknami
  const done = phase >= 0.9;

  /* zapis w tabeli */
  const [rec, setRec] = useState<Record<string, number>>({});
  useEffect(() => {
    if (!touched || control || !(STD as readonly number[]).includes(s)) return;
    const k = `${site.id}|${s}`;
    setRec((r) => (r[k] === n ? r : { ...r, [k]: n }));
  }, [touched, control, s, site.id, n]);

  /* układ */
  const x0 = 20;
  const x1 = W - 20;
  const cx = (x0 + x1) / 2;
  const k = (x1 - x0) / (2 * WIN); // jednostek na mm
  const X = (u: number) => cx + u * k;
  const hinge: [number, number] = [cx, 122];
  const lift = 24 * (1 - down);
  const tipL: [number, number] = [X(-s / 2), SURF - lift];
  const tipR: [number, number] = [X(s / 2), control ? SURF - 26 : SURF - lift];

  /* pola receptorów w oknie */
  const D = site.D;
  const fields: { i: number; a: number; b: number; c: number }[] = [];
  for (let i = Math.ceil((-WIN - D / 2) / D); i <= Math.floor((WIN + D / 2) / D); i++) {
    const a = Math.max(-WIN, i * D - D / 2);
    const b = Math.min(WIN, i * D + D / 2);
    if (b > a) fields.push({ i, a, b, c: i * D });
  }
  const hitL = Math.round(-s / 2 / D);
  const hitR = control ? null : Math.round(s / 2 / D);
  const isHit = (i: number) => touched && lit && (i === hitL || i === hitR);

  const press1 = () => {
    setPress((p) => ({ key: curKey, n: p.n + 1 }));
  };

  /* tabela */
  const nameW = Math.round(W * 0.25);
  const progW = Math.round(W * 0.27);
  const colW = (W - 16 - nameW - progW) / 5;
  const tY = 432;
  const rowH = 34;
  const cell = (id: Site, sp: number): number | undefined => (fullTable ? signals(SITES.find((x) => x.id === id)!.D, sp, false) : rec[`${id}|${sp}`]);
  const prog = (id: Site): string | null => {
    const vals = STD.map((sp) => cell(id, sp));
    // najmniejszy rozstaw z „dwa” i następny mniejszy z „jeden”
    let a = -1;
    for (let j = 0; j < STD.length; j++) if (vals[j] === 2) a = j;
    if (a === STD.length - 1) return `≤ ${STD[a]} mm`;
    if (a >= 0 && vals[a + 1] === 1) return `${STD[a + 1]}–${STD[a]} mm`;
    if (a < 0 && vals[0] === 1) return "> 40 mm";
    return null;
  };

  const verdict = n === 2 ? "„dwa”" : "„jeden”";
  const label = `Cyrkiel na skórze (${site.name}), rozstaw ${pl(s, s % 1 ? 1 : 0)} mm.${touched ? ` Wynik: ${verdict}.` : ""}`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ fontSize: F }}>
      {/* ───── kończyna górna i miejsca badania ───── */}
      <SvgPart id="konczyna" anchor={[W * 0.36, 70]}>
        {/* sylwetka: ramię – łokieć – przedramię – nadgarstek – dłoń – wyprostowany palec wskazujący */}
        <path
          d={`M22,40 C22,22 34,17 52,17 L${W * 0.36},${21} L${W * 0.66},${26} C${W * 0.69},${26} ${W * 0.7},${21} ${W * 0.73},${20} L${W * 0.85},${19} C${W * 0.87},${19} ${W * 0.88},${27} ${W * 0.89},${27} L${W - 26},${27} C${W - 16},${27} ${W - 16},${41} ${W - 26},${41} L${W * 0.89},${41} C${W * 0.88},${41} ${W * 0.88},${50} ${W * 0.86},${55} C${W * 0.84},${60} ${W * 0.8},${63} ${W * 0.76},${62} L${W * 0.7},${58} C${W * 0.68},${55} ${W * 0.67},${54} ${W * 0.65},${54} L${W * 0.36},${60} L52,63 C34,63 22,58 22,40 Z`}
          fill="#3a3552"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth={2}
          strokeLinejoin="round"
          pointerEvents="none"
        />
        {SITES.map((st) => {
          const on = st.id === site.id;
          const x = st.id === "opuszka" ? W - 30 : W * st.pos;
          const last = st.id === "opuszka";
          return (
            <g
              key={st.id}
              role="button"
              tabIndex={0}
              aria-label={`Miejsce: ${st.name}`}
              aria-pressed={on}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                scene.setValue("miejsce", st.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  scene.setValue("miejsce", st.id);
                }
              }}
            >
              <rect x={x - 56} y={4} width={112} height={96} fill="transparent" />
              <circle cx={x} cy={st.id === "opuszka" ? 34 : 40} r={on ? 11 : 8} fill={on ? B.accent : "rgba(255,255,255,0.35)"} stroke={on ? "#141226" : "none"} strokeWidth={3} />
              <Txt x={last ? W - 8 : x} y={92} anchor={last ? "end" : "middle"} weight={on ? 700 : 400} color={on ? B.accent : B.muted}>
                {st.name}
              </Txt>
            </g>
          );
        })}
      </SvgPart>

      {/* ───── przycisk ───── */}
      <SceneBtn x={10} y={108} w={170} h={72} label="Dotknij" onPress={press1} />

      {/* ───── wycinek skóry ───── */}
      <g pointerEvents="none">
        <rect x={x0} y={SURF} width={x1 - x0} height={14} fill="#5d4a60" />
        <rect x={x0} y={SURF + 14} width={x1 - x0} height={BUNDLE_Y - SURF + 6} fill="#352c43" />
        {/* skala */}
        <line x1={x0 + 12} x2={x0 + 12 + 10 * k} y1={BUNDLE_Y - 6} y2={BUNDLE_Y - 6} stroke={B.text} strokeWidth={3} />
        <line x1={x0 + 12} x2={x0 + 12} y1={BUNDLE_Y - 13} y2={BUNDLE_Y + 1} stroke={B.text} strokeWidth={2} />
        <line x1={x0 + 12 + 10 * k} x2={x0 + 12 + 10 * k} y1={BUNDLE_Y - 13} y2={BUNDLE_Y + 1} stroke={B.text} strokeWidth={2} />
        <Txt x={x0 + 12 + 5 * k} y={BUNDLE_Y - 16} anchor="middle" halo>
          1 cm
        </Txt>
      </g>

      {!showFields && (
        <Txt x={cx} y={SURF + 56} anchor="middle" color={B.dim}>
          receptory zobaczysz niżej w lekcji
        </Txt>
      )}

      {showFields && (
        <>
          <SvgPart id="pola" anchor={[X(fields[0]!.c > -WIN ? fields[0]!.c : (fields[0]!.a + fields[0]!.b) / 2) + 6, SURF - 30]}>
            {fields.map((f) => (
              <rect key={f.i} x={X(f.a) + 0.6} y={SURF} width={Math.max(1, (f.b - f.a) * k - 1.2)} height={9} fill={isHit(f.i) ? C.spike : fieldTone(f.i)} />
            ))}
          </SvgPart>
          <SvgPart id="receptory" anchor={[X(0) + Math.min(60, (D * k) / 2 + 26), REC_Y + 4]}>
            {fields
              .filter((f) => Math.abs(f.c) <= WIN)
              .map((f) => {
                const xr = X(f.c);
                const on = isHit(f.i);
                const col = on ? C.spike : C.nerve;
                const wL = X(f.a + (f.b - f.a) * 0.15);
                const wR = X(f.b - (f.b - f.a) * 0.15);
                return (
                  <g key={f.i}>
                    <path d={`M${xr},${REC_Y} L${wL},${SURF + 10} M${xr},${REC_Y} L${xr},${SURF + 10} M${xr},${REC_Y} L${wR},${SURF + 10}`} stroke={col} strokeWidth={on ? 2 : 1.2} opacity={on ? 1 : 0.6} fill="none" />
                    <ellipse cx={xr} cy={REC_Y} rx={Math.min(6, D * k * 0.28)} ry={Math.min(8, D * k * 0.4)} fill={on ? C.spike : "#2b2540"} stroke={col} strokeWidth={1.6} />
                  </g>
                );
              })}
          </SvgPart>
          <SvgPart id="wlokna" anchor={[cx + 40, BUNDLE_Y + 2]}>
            {fields
              .filter((f) => Math.abs(f.c) <= WIN)
              .map((f) => {
                const xr = X(f.c);
                const on = isHit(f.i);
                const d = `M${xr},${REC_Y + 7} Q${xr},${BUNDLE_Y - 10} ${cx},${BUNDLE_Y}`;
                return <path key={f.i} d={d} fill="none" stroke={on ? C.spike : C.nerve} strokeWidth={on ? 3 : 1.1} opacity={on ? 1 : 0.4} />;
              })}
            {touched &&
              lit &&
              imp < 1 &&
              fields
                .filter((f) => isHit(f.i) && Math.abs(f.c) <= WIN)
                .map((f) => {
                  const xr = X(f.c);
                  // punkt na krzywej Béziera (2. stopnia) dla parametru imp
                  const u = imp;
                  const px = (1 - u) * (1 - u) * xr + 2 * (1 - u) * u * xr + u * u * cx;
                  const py = (1 - u) * (1 - u) * (REC_Y + 7) + 2 * (1 - u) * u * (BUNDLE_Y - 10) + u * u * BUNDLE_Y;
                  return <circle key={f.i} cx={px} cy={py} r={6} fill={C.spike} />;
                })}
            <line x1={cx} x2={cx} y1={BUNDLE_Y} y2={BUNDLE_Y + 8} stroke={done && touched ? C.spike : C.nerve} strokeWidth={4} />
          </SvgPart>
        </>
      )}

      {/* ───── cyrkiel ───── */}
      <SvgPart id="cyrkiel" anchor={[cx + 34, hinge[1] + 8]}>
        {/* wymiar między ostrzami */}
        <g pointerEvents="none" stroke={B.muted} strokeWidth={1.6}>
          <line x1={tipL[0]} x2={X(s / 2)} y1={SURF - 34} y2={SURF - 34} strokeDasharray="4 4" />
          <line x1={tipL[0]} x2={tipL[0]} y1={SURF - 40} y2={SURF - 28} />
          <line x1={X(s / 2)} x2={X(s / 2)} y1={SURF - 40} y2={SURF - 28} />
        </g>
        <rect x={cx - 6} y={hinge[1] - 22} width={12} height={20} rx={4} fill="#a9a6bd" />
        {[tipL, tipR].map((tp, i) => (
          <g key={i}>
            <line x1={hinge[0]} y1={hinge[1]} x2={lerp(hinge[0], tp[0], 0.9)} y2={lerp(hinge[1], tp[1], 0.9)} stroke="#c9c6da" strokeWidth={5} strokeLinecap="round" />
            <line x1={lerp(hinge[0], tp[0], 0.9)} y1={lerp(hinge[1], tp[1], 0.9)} x2={tp[0]} y2={tp[1]} stroke="#c9c6da" strokeWidth={2.5} strokeLinecap="round" />
            {touched && (i === 0 || !control) && down >= 1 && <circle cx={tp[0]} cy={SURF + 1} r={4.5} fill={lit && showFields ? C.spike : B.text} />}
          </g>
        ))}
        <circle cx={hinge[0]} cy={hinge[1]} r={8} fill="#c9c6da" stroke="#141226" strokeWidth={2} />
      </SvgPart>

      {/* ───── wynik ───── */}
      <SvgPart id="wynik" anchor={[cx + 190, 400]}>
        <rect x={cx - 200} y={BUNDLE_Y + 12} width={400} height={44} fill="transparent" />
        <Txt x={cx} y={BUNDLE_Y + 42} anchor="middle" weight={touched && done ? 700 : 400} color={touched && done ? B.text : B.dim}>
          {!touched
            ? "ustaw rozstaw i dotknij"
            : !done
              ? "…"
              : showFields
                ? `${n === 2 ? "2 sygnały" : "1 sygnał"} → ${verdict}${control ? " (kontrola)" : ""}`
                : `osoba badana: ${verdict}${control ? " (kontrola)" : ""}`}
        </Txt>
      </SvgPart>

      {/* ───── tabela wyników ───── */}
      <SvgPart id="tabela" anchor={[W - 30, tY + 4]}>
        <rect x={6} y={tY - 6} width={W - 12} height={H - tY + 2} rx={14} fill={B.panel} stroke={B.line} />
        <Txt x={8 + nameW - 8} y={tY + 22} anchor="end" color={B.dim}>
          mm:
        </Txt>
        {STD.map((sp, j) => (
          <Txt key={sp} x={8 + nameW + colW * (j + 0.5)} y={tY + 22} anchor="middle" color={sp === s ? B.accent : B.muted} weight={sp === s ? 700 : 400}>
            {String(sp)}
          </Txt>
        ))}
        <Txt x={8 + nameW + colW * 5 + progW / 2} y={tY + 22} anchor="middle" color={B.muted}>
          próg
        </Txt>
        {(["opuszka", "dlon", "przedramie", "ramie"] as Site[]).map((id, r) => {
          const st = SITES.find((x) => x.id === id)!;
          const y = tY + 22 + rowH * (r + 1);
          const on = id === site.id;
          const pr = prog(id);
          return (
            <g key={id}>
              {on && <rect x={10} y={y - 24} width={W - 20} height={rowH - 2} rx={8} fill="rgba(200,242,87,0.08)" />}
              <Txt x={18} y={y} color={on ? B.accent : B.text} weight={on ? 700 : 400}>
                {st.name}
              </Txt>
              {STD.map((sp, j) => {
                const v = cell(id, sp);
                const here = on && sp === s;
                const xc = 8 + nameW + colW * (j + 0.5);
                return (
                  <g key={sp}>
                    {here && <rect x={xc - colW / 2 + 3} y={y - 24} width={colW - 6} height={rowH - 2} rx={8} fill="none" stroke={B.accent} strokeWidth={2} />}
                    <Txt x={xc} y={y} anchor="middle" weight={v === 2 ? 700 : 400} color={v === undefined ? B.dim : v === 2 ? B.accent : B.text}>
                      {v === undefined ? "·" : String(v)}
                    </Txt>
                  </g>
                );
              })}
              <Txt x={8 + nameW + colW * 5 + progW / 2} y={y} anchor="middle" color={pr ? B.text : B.dim}>
                {pr ?? "…"}
              </Txt>
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
