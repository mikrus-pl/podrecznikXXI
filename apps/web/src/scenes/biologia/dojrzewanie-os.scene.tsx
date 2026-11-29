/**
 * Dojrzewanie (2D, SVG) – dwa widoki (`widok`), tylko to, co podaje lekcja „Dojrzewanie – czas zmian”:
 *
 *  "hormony" – kolejność zdarzeń: mózg (przysadka mózgowa) wysyła sygnał → jajniki albo jądra (`plec`) wydzielają
 *              hormony płciowe (estrogeny i progesteron / testosteron), a przysadka – hormon wzrostu → hormony płyną
 *              z krwią → zmiany w czterech obszarach z tabeli lekcji (wzrost i sylwetka, układ rozrodczy, głos
 *              i owłosienie, skóra i gruczoły). `etap` 0 dzieciństwo, 1 sygnał z mózgu, 2 hormony, 3 zmiany w ciele;
 *              po zmianie etapu kropki-hormony przepływają raz (ok. 2 s) i scena staje.
 *  "wiek"    – oś wieku 7–25 lat: start dojrzewania u dziewcząt 8–13 lat, u chłopców 9–14 lat, pierwsza miesiączka
 *              10–15 lat, kora przedczołowa dojrzewa do ok. 25. roku życia. Suwak `wiek` – pionowa linia; paski,
 *              do których ten wiek należy, podświetlają się, a pod osią jest krótki opis (każdy ma własny zegar).
 *
 * Elementy (id → YAML `parts`):
 *   hormony: "przysadka", "gruczoly", "hormony-plciowe", "hormon-wzrostu", "krew", "wzrost", "rozrodczy", "glos", "skora"
 *   wiek:    "start-dziewczeta", "start-chlopcy", "miesiaczka", "kora", "wiek-znacznik"
 * Stan (`params` / `state` / `controls`):
 *   widok ("hormony") – "hormony" | "wiek", plec ("dziewczeta") – "dziewczeta" | "chlopcy", etap (3) – 0…3,
 *   wiek (13) – 7…25.
 */
import { useId, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import { ArrowLine, BG, BLOOD, FS, H, Head, Label, W, tw, useOnce, wrap, type Pt } from "./gamety-wspolne";

const C_E = B.mint; // estrogeny (jak w `cykl-menstruacyjny`)
const C_P = B.sun; // progesteron
const C_T = B.cyan; // testosteron
const C_GH = B.violet; // hormon wzrostu

/* ════════════════════════════ widok „hormony” ════════════════════════════ */

type Plec = "dziewczeta" | "chlopcy";
const OBSZARY: { id: string; title: string; d: [string, string]; c: [string, string] }[] = [
  { id: "wzrost", title: "wzrost i sylwetka", d: ["skok wzrostowy,", "biodra, piersi"], c: ["skok wzrostowy,", "barki, mięśnie"] },
  { id: "rozrodczy", title: "układ rozrodczy", d: ["dojrzewa;", "pierwsza miesiączka"], c: ["powstają plemniki;", "polucje"] },
  { id: "glos", title: "głos i owłosienie", d: ["głos lekko niższy,", "nowe owłosienie"], c: ["mutacja głosu,", "zarost, owłosienie"] },
  { id: "skora", title: "skóra i gruczoły", d: ["więcej potu i łoju,", "trądzik młodzieńczy"], c: ["więcej potu i łoju,", "trądzik młodzieńczy"] },
];
const BOX = { w: 306, h: 118, x: [18, 336], y: [392, 520] };
const PIT: Pt = [276, 212]; // przysadka
const GON = { x: 120, y: 262, w: 292, h: 52 };
const BLOOD_Y = 370;
const GH_X = 638;

const ETAPY_H = [
  { title: "Dzieciństwo", sub: "hormonów płciowych jest we krwi mało" },
  { title: "1. Mózg wysyła sygnał", sub: "" },
  { title: "2. Hormony płciowe", sub: "" },
  { title: "3. Ciało się zmienia", sub: "hormony z krwią docierają do całego ciała" },
];

function along(a: Pt, b: Pt, t: number): Pt {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function Hormony() {
  const scene = useScene();
  const plec: Plec = useSceneValue<string>("plec", "dziewczeta") === "chlopcy" ? "chlopcy" : "dziewczeta";
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 3))), 0, 3);
  const p = useOnce(`${etap}${plec}`, 2200, scene.motion > 0);
  const moving = p < 1;

  const on1 = etap >= 1;
  const on2 = etap >= 2;
  const on3 = etap >= 3;
  const col = (on: boolean) => (on ? B.text : B.dim);
  const girls = plec === "dziewczeta";
  const gonad = girls ? "jajniki" : "jądra";
  const sub =
    etap === 1
      ? `przysadka mózgowa → ${girls ? "jajniki" : "jądra"}`
      : etap === 2
        ? girls
          ? "jajniki wydzielają estrogeny i progesteron"
          : "jądra wydzielają testosteron"
        : ETAPY_H[etap]!.sub;

  /* kropki w ruchu (raz po zmianie etapu) */
  const dots: { a: Pt; b: Pt; c: string; k: number }[] = [];
  if (moving && etap === 1) for (let k = 0; k < 3; k++) dots.push({ a: [PIT[0], PIT[1] + 12], b: [PIT[0], GON.y - 4], c: B.text, k });
  if (moving && etap === 2) {
    const cs = girls ? [C_E, C_P, C_E] : [C_T, C_T, C_T];
    cs.forEach((c, k) => dots.push({ a: [PIT[0], GON.y + GON.h], b: [PIT[0], BLOOD_Y], c, k }));
    for (let k = 0; k < 2; k++) dots.push({ a: [GH_X, PIT[1]], b: [GH_X, BLOOD_Y], c: C_GH, k });
  }
  if (moving && etap === 3)
    BOX.y.forEach((by, r) =>
      BOX.x.forEach((bx, c) => {
        const x = bx + BOX.w / 2;
        dots.push({ a: [x, BLOOD_Y], b: [x, by + 8], c: girls ? (r + c) % 2 ? C_P : C_E : C_T, k: r * 2 + c });
      }),
    );

  const pillW = (s: string) => tw(s, FS) + 18;

  return (
    <>
      <Head title={ETAPY_H[etap]!.title} sub={sub} subColor={etap ? B.text : B.muted} />

      {/* mózg i przysadka */}
      <SvgPart id="przysadka" anchor={[150, 116]}>
        <path
          d="M150 160 C142 112 196 94 240 98 C292 92 336 112 330 150 C334 182 304 200 272 196 C248 206 214 204 196 196 C168 198 146 186 150 160 Z"
          fill={mix(B.text, BG, on1 ? 0.88 : 0.94)}
          stroke={col(on1)}
          strokeOpacity={0.7}
          strokeWidth={2.5}
        />
        <g fill="none" stroke={col(on1)} strokeOpacity={0.35} strokeWidth={2} pointerEvents="none">
          <path d="M178 140 C196 126 214 150 234 132 M248 120 C266 112 280 134 300 122 M190 172 C210 160 232 180 252 166 M268 160 C284 152 300 170 316 156" />
        </g>
        <path d={`M262 196 L${PIT[0]} ${PIT[1] - 8}`} stroke={col(on1)} strokeWidth={4} strokeLinecap="round" />
        <circle cx={PIT[0]} cy={PIT[1]} r={11} fill={on1 ? B.accent : B.dim} fillOpacity={on1 ? 0.85 : 0.6} />
        <Label x={238} y={156} anchor="middle" color={B.muted}>
          mózg
        </Label>
        <Label x={PIT[0] - 22} y={PIT[1] + 30} anchor="end" color={col(on1)}>
          przysadka mózgowa
        </Label>
      </SvgPart>

      {/* sygnał: przysadka → gruczoły */}
      <ArrowLine from={[PIT[0], PIT[1] + 14]} to={[PIT[0], GON.y - 2]} color={col(on1)} width={3} />

      {/* jajniki / jądra */}
      <SvgPart id="gruczoly" anchor={[GON.x + GON.w + 24, GON.y + 10]}>
        <rect x={GON.x} y={GON.y} width={GON.w} height={GON.h} rx={16} fill={on2 ? B.panel : "transparent"} stroke={col(on2)} strokeOpacity={on2 ? 0.8 : 0.6} strokeWidth={2} />
        {girls ? (
          <g>
            <ellipse cx={GON.x + 40} cy={GON.y + GON.h / 2} rx={22} ry={13} fill={mix(B.text, BG, 0.85)} stroke={col(on2)} strokeWidth={2} />
            <circle cx={GON.x + 34} cy={GON.y + GON.h / 2} r={4} fill="none" stroke={on2 ? C_E : B.dim} strokeWidth={1.5} />
            <circle cx={GON.x + 46} cy={GON.y + GON.h / 2 + 2} r={5} fill="none" stroke={on2 ? C_E : B.dim} strokeWidth={1.5} />
          </g>
        ) : (
          <ellipse cx={GON.x + 40} cy={GON.y + GON.h / 2} rx={15} ry={20} fill={mix(B.text, BG, 0.85)} stroke={col(on2)} strokeWidth={2} />
        )}
        <text x={GON.x + 74} y={GON.y + GON.h / 2 + FS * 0.36} fontSize={FS + 2} fontWeight={700} fill={col(on2)} fontFamily={FONT}>
          {gonad}
        </text>
      </SvgPart>

      {/* hormony płciowe: gruczoły → krew */}
      <ArrowLine from={[PIT[0], GON.y + GON.h]} to={[PIT[0], BLOOD_Y - 4]} color={col(on2)} width={3} />
      <SvgPart id="hormony-plciowe" anchor={[PIT[0] + 26, GON.y + GON.h + 4]}>
        {on2 ? (
          (girls ? [["estrogeny", C_E], ["progesteron", C_P]] : [["testosteron", C_T]]).reduce<{ x: number; els: ReactNode[] }>(
            (acc, [s, c]) => {
              const w = pillW(s!);
              acc.els.push(
                <g key={s}>
                  <rect x={acc.x} y={GON.y + GON.h + 8} width={w} height={36} rx={18} fill={c} fillOpacity={0.16} stroke={c} strokeWidth={1.5} />
                  <text x={acc.x + w / 2} y={GON.y + GON.h + 8 + 18 + FS * 0.36} textAnchor="middle" fontSize={FS} fontWeight={700} fill={c} fontFamily={FONT}>
                    {s}
                  </text>
                </g>,
              );
              acc.x += w + 8;
              return acc;
            },
            { x: PIT[0] + 18, els: [] },
          ).els
        ) : (
          <rect x={PIT[0] + 18} y={GON.y + GON.h + 8} width={160} height={36} rx={18} fill="none" stroke={B.dim} strokeDasharray="5 6" />
        )}
      </SvgPart>

      {/* hormon wzrostu: przysadka → krew */}
      <SvgPart id="hormon-wzrostu" anchor={[GH_X - 28, (PIT[1] + BLOOD_Y) / 2]}>
        <polyline points={`${PIT[0] + 12},${PIT[1]} ${GH_X},${PIT[1]} ${GH_X},${BLOOD_Y - 14}`} fill="none" stroke={on2 ? C_GH : B.dim} strokeWidth={3} strokeLinejoin="round" />
        <ArrowLine from={[GH_X, BLOOD_Y - 30]} to={[GH_X, BLOOD_Y - 4]} color={on2 ? C_GH : B.dim} width={3} />
        <rect x={PIT[0] + 12} y={PIT[1] - 30} width={GH_X - PIT[0] - 12} height={44} fill="transparent" />
        <Label x={(PIT[0] + GH_X) / 2 + 30} y={PIT[1] - 12} anchor="middle" color={on2 ? C_GH : B.dim} weight={on2 ? 700 : 400}>
          hormon wzrostu
        </Label>
      </SvgPart>

      {/* krew */}
      <SvgPart id="krew" anchor={[40, BLOOD_Y - 22]}>
        <rect x={14} y={BLOOD_Y - 6} width={W - 28} height={12} rx={6} fill={BLOOD} fillOpacity={on2 ? 0.55 : 0.25} />
        <rect x={14} y={BLOOD_Y - 16} width={W - 28} height={32} fill="transparent" />
        <Label x={24} y={BLOOD_Y - 14} color={on2 ? B.text : B.dim}>
          krew
        </Label>
      </SvgPart>

      {/* cztery obszary zmian */}
      {OBSZARY.map((o, i) => {
        const bx = BOX.x[i % 2]!;
        const by = BOX.y[Math.floor(i / 2)]!;
        const lines = girls ? o.d : o.c;
        return (
          <SvgPart key={o.id} id={o.id} anchor={[bx + BOX.w - 22, by + 24]}>
            <rect x={bx} y={by} width={BOX.w} height={BOX.h} rx={16} fill={on3 ? B.panel : "transparent"} stroke={on3 ? B.text : B.dim} strokeOpacity={on3 ? 0.5 : 0.6} strokeWidth={2} />
            <text x={bx + 16} y={by + 34} fontSize={FS} fontWeight={700} fill={col(on3)} fontFamily={FONT}>
              {o.title}
            </text>
            {lines.map((l, k) => (
              <text key={k} x={bx + 16} y={by + 66 + k * 30} fontSize={FS} fill={on3 ? B.muted : B.dim} fontFamily={FONT}>
                {l}
              </text>
            ))}
          </SvgPart>
        );
      })}
      {BOX.x.map((bx) => (
        <g key={bx} pointerEvents="none">
          <ArrowLine from={[bx + BOX.w / 2, BLOOD_Y + 8]} to={[bx + BOX.w / 2, BOX.y[0]! - 2]} color={col(on3)} width={2.5} head={10} />
        </g>
      ))}

      {/* kropki-hormony w ruchu */}
      <g pointerEvents="none">
        {dots.map((d, i) => {
          const t = clamp(p * 1.4 - d.k * 0.12, 0, 1);
          if (t <= 0 || t >= 1) return null;
          const q = along(d.a, d.b, t);
          return <circle key={i} cx={q[0]} cy={q[1]} r={7} fill={d.c} />;
        })}
      </g>
    </>
  );
}

/* ════════════════════════════ widok „wiek” ════════════════════════════ */

const A0 = 7;
const A1 = 25;
const X = (a: number) => 70 + ((a - A0) * 560) / (A1 - A0);
const ROWS: { id: string; label: string; a: number; b: number; range?: string; fade?: boolean }[] = [
  { id: "start-dziewczeta", label: "start dojrzewania – dziewczęta", a: 8, b: 13, range: "8–13 lat" },
  { id: "start-chlopcy", label: "start dojrzewania – chłopcy", a: 9, b: 14, range: "9–14 lat" },
  { id: "miesiaczka", label: "pierwsza miesiączka", a: 10, b: 15, range: "10–15 lat" },
  { id: "kora", label: "kora przedczołowa dojrzewa do ok. 25 lat", a: A0, b: 25, fade: true },
];
const ROW_Y = [130, 214, 298, 382];
const AXIS_Y = 470;

/** „8 lat”, „22 lata”, „25 lat” */
function lat(a: number) {
  const j = a % 10;
  const d = a % 100;
  return `${a} ${j >= 2 && j <= 4 && (d < 12 || d > 14) ? "lata" : "lat"}`;
}

function opis(a: number): string {
  if (a < 8) return "Zwykle jeszcze przed dojrzewaniem. Start: dziewczęta 8–13 lat, chłopcy 9–14 lat.";
  if (a <= 14) return "Jedni już dojrzewają, inni jeszcze nie – i jedno, i drugie mieści się w normie.";
  if (a < 25) return "Zmiany w ciele zwykle już trwają, a kora przedczołowa wciąż dojrzewa.";
  return "Kora przedczołowa zwykle już dojrzała – wielki remont mózgu się kończy.";
}

function Wiek() {
  const uid = useId().replace(/:/g, "");
  const a = clamp(Math.round(Number(useSceneValue<number>("wiek", 13))), A0, A1);
  const xa = X(a);
  const lines = wrap(opis(a), W - 48);
  return (
    <>
      <Head title="Każdy ma własny zegar" sub={`wiek: ${lat(a)}`} subColor={B.accent} />

      {/* linia wybranego wieku – pod paskami i napisami */}
      <line x1={xa} x2={xa} y1={96} y2={AXIS_Y} stroke={B.accent} strokeWidth={2.5} pointerEvents="none" />

      {ROWS.map((r, i) => {
        const y = ROW_Y[i]!;
        const inside = a >= r.a && a <= r.b;
        const x0 = X(r.a);
        const x1 = X(r.b);
        const gid = `dojrz-fade-${uid}-${i}`;
        return (
          <SvgPart key={r.id} id={r.id} anchor={[r.fade ? X(24) : x1 + 10 + tw(r.range ?? "", FS) + 28, y + 26]}>
            <text x={24} y={y} fontSize={FS} fill={inside ? B.text : B.muted} fontFamily={FONT}>
              {r.label}
            </text>
            {r.fade && (
              <defs>
                <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor={inside ? B.accent : B.text} stopOpacity={0.02} />
                  <stop offset="0.35" stopColor={inside ? B.accent : B.text} stopOpacity={inside ? 0.35 : 0.2} />
                  <stop offset="1" stopColor={inside ? B.accent : B.text} stopOpacity={inside ? 0.35 : 0.2} />
                </linearGradient>
              </defs>
            )}
            <rect
              x={x0}
              y={y + 12}
              width={x1 - x0}
              height={28}
              rx={14}
              fill={r.fade ? `url(#${gid})` : inside ? B.accent : B.text}
              fillOpacity={r.fade ? 1 : inside ? 0.35 : 0.18}
              stroke={inside ? B.accent : "none"}
              strokeWidth={1.5}
            />
            {r.range && (
              <text x={x1 + 10} y={y + 35} fontSize={FS} fontWeight={700} fill={inside ? B.text : B.muted} fontFamily={FONT}>
                {r.range}
              </text>
            )}
            {r.fade && <line x1={x1} x2={x1} y1={y + 6} y2={y + 46} stroke={inside ? B.accent : B.muted} strokeWidth={3} />}
          </SvgPart>
        );
      })}

      {/* oś wieku */}
      <g pointerEvents="none">
        <line x1={X(A0)} x2={X(A1)} y1={AXIS_Y} y2={AXIS_Y} stroke={B.line} strokeWidth={2} />
        {Array.from({ length: A1 - A0 + 1 }, (_, i) => A0 + i).map((t) => (
          <line key={t} x1={X(t)} x2={X(t)} y1={AXIS_Y} y2={AXIS_Y + (t % 5 === 0 || t === 8 ? 10 : 6)} stroke={B.muted} strokeWidth={1.2} />
        ))}
        {[8, 10, 12, 14, 16, 18, 20, 22, 25].map((t) =>
          Math.abs(t - a) < 1.5 ? null : (
            <text key={t} x={X(t)} y={AXIS_Y + 38} textAnchor="middle" fontSize={FS - 2} fill={B.muted} fontFamily={FONT}>
              {t}
            </text>
          ),
        )}
        <text x={X(A1)} y={AXIS_Y - 14} textAnchor="end" fontSize={FS - 2} fill={B.dim} fontFamily={FONT}>
          wiek (lata)
        </text>
      </g>

      {/* znacznik wieku */}
      <SvgPart id="wiek-znacznik" anchor={[xa + 30, 104]}>
        <line x1={xa} x2={xa} y1={96} y2={AXIS_Y} stroke="transparent" strokeWidth={18} />
        <rect x={xa - 30} y={AXIS_Y + 10} width={60} height={36} rx={18} fill={B.accent} />
        <text x={xa} y={AXIS_Y + 28 + FS * 0.36} textAnchor="middle" fontSize={FS - 2} fontWeight={700} fill={BG} fontFamily={FONT}>
          {a}
        </text>
      </SvgPart>

      {/* opis */}
      <g pointerEvents="none">
        {lines.map((l, i) => (
          <text key={i} x={24} y={568 + i * 34} fontSize={FS} fill={B.text} fontFamily={FONT}>
            {l}
          </text>
        ))}
      </g>
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function DojrzewanieOs() {
  const widok = useSceneValue<string>("widok", "hormony") === "wiek" ? "wiek" : "hormony";
  const plec = useSceneValue<string>("plec", "dziewczeta") === "chlopcy" ? "chłopców" : "dziewcząt";
  const wiek = clamp(Math.round(Number(useSceneValue<number>("wiek", 13))), A0, A1);
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "hormony"
          ? `Dojrzewanie u ${plec}: przysadka mózgowa wysyła sygnał do gruczołów płciowych, hormony płciowe i hormon wzrostu płyną z krwią i wywołują zmiany w ciele.`
          : `Oś wieku. Wybrany wiek: ${lat(wiek)}. ${opis(wiek)}`
      }
    >
      {widok === "hormony" ? <Hormony /> : <Wiek />}
    </SvgStage>
  );
}
