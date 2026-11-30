/**
 * Błona biologiczna i osmoza (2D, SVG) – dwa widoki jednej sceny (`widok`). zespół: B2
 *
 * 1. "blona" – przekrój błony komórkowej zwierzęcia (model płynnej mozaiki): dwuwarstwa fosfolipidów
 *    (główki do wody, ogony do środka), cholesterol między ogonami, trzy białka: kanałowe (akwaporyna),
 *    nośnikowe (z łańcuchem cukrowym – glikoproteina) i pompa sodowo-potasowa; łańcuchy cukrowe (glikokaliks)
 *    tylko po zewnętrznej stronie.
 *    `transport: brak` – budowa i płynność: suwak temperatury zmienia ruchliwość ogonów (chłód – proste, ciasno
 *    ułożone; ciepło – pofalowane, rozsunięte). Cholesterol ogranicza zmianę w OBIE strony (w cieple hamuje
 *    ruch fosfolipidów, w chłodzie nie pozwala im ciasno się ułożyć). Wskaźnik płynności jest umowny:
 *    odchylenie = (T − 25 °C) / 20, z cholesterolem × 0,4; „w sam raz” dla |odchylenia| ≤ 0,5.
 *    `transport: prosta | kanal | nosnik | pompa` – cząsteczki po obu stronach (więcej tam, skąd płyną biernie)
 *    i przycisk „Pokaż przejście” (start / pauza / dalej / jeszcze raz): O₂ między fosfolipidami, woda przez
 *    kanał, glukoza przez nośnik zmieniający kształt, pompa: 3 Na⁺ na zewnątrz i 2 K⁺ do środka kosztem 1 ATP
 *    (wbrew gradientom – Na⁺ jest więcej na zewnątrz, K⁺ w środku).
 *
 * 2. "osmoza" – komórka w roztworze (`roztwor`: hipo | izo | hiper). `komorka: cebula` – komórka skórki
 *    czerwonej cebuli: ściana komórkowa zostaje na miejscu, protoplast z fioletową wakuolą kurczy się
 *    (plazmoliza: najpierw odstaje w narożnikach, potem zwija się w kulkę) i wraca (deplazmoliza); w szczelinie
 *    między ścianą a protoplastem jest roztwór zewnętrzny. W roztworze hipotonicznym – turgor (protoplast
 *    napiera na ścianę). `komorka: erytrocyt` – krwinka czerwona bez ściany: hipo – pęcznieje i pęka (hemoliza),
 *    hiper – kurczy się i marszczy. Woda przechodzi przez błonę zawsze w obie strony; grubsza strzałka = większy
 *    strumień. Przepływ netto idzie do roztworu o wyższym stężeniu substancji rozpuszczonych i ustaje, gdy
 *    stężenia się wyrównają albo gdy ściana zatrzyma napływ (wtedy strzałki są równe).
 *    Kropki = substancja rozpuszczona: w komórce jest ich stała liczba, na zewnątrz gęstość 0 / taka jak
 *    w komórce / ok. 2,4 razy większa; końcowa objętość protoplastu odpowiada wyrównaniu gęstości. Liczby umowne.
 *
 * Elementy (id → YAML `parts`):
 *   blona:  "fosfolipidy", "cholesterol", "bialko-kanalowe", "bialko-nosnikowe", "pompa", "glikokaliks", "plynnosc"
 *   osmoza: "sciana", "protoplast", "wakuola", "krwinka", "roztwor", "woda"
 * Stan (`controls` / `state` / `params`):
 *   widok       ("blona")  – "blona" | "osmoza",
 *   temperatura (25)       – °C, 0…45 (widok „blona”),
 *   cholesterol (true)     – czy w błonie jest cholesterol,
 *   transport   ("brak")   – "brak" | "prosta" | "kanal" | "nosnik" | "pompa",
 *   komorka     ("cebula") – "cebula" | "erytrocyt" (widok „osmoza”),
 *   roztwor     ("izo")    – "hipo" | "izo" | "hiper",
 *   podpisy     (true)     – nazwa stanu komórki pod rysunkiem (wyłącz w zagadkach „co się stanie?”).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, mix } from "./svg-wspolne";
import {
  Guzik,
  Napis,
  napisGuzika,
  usePlay,
} from "./kosc-laboratorium-wspolne";
import {
  Z,
  naDrodze,
  useTween,
  type P2,
} from "./blona-plynna-mozaika-i-plazmoliza-wspolne";

const W = 600;
const H = 600;
const FS = 22;

/* ───────────────────────── widok 1: błona ───────────────────────── */

const Y_TOP = 234; // środki główek warstwy zewnętrznej
const Y_BOT = 366; // środki główek warstwy wewnętrznej
const LIPIDY = [
  16, 44, 72, 168, 196, 224, 252, 348, 376, 404, 432, 528, 556, 584,
];
const CHOL_GORA = [58, 210, 390, 570];
const CHOL_DOL = [30, 238, 418, 542];
const X_KANAL = 120;
const X_NOSNIK = 300;
const X_POMPA = 480;
const X_SZCZELINA = 182; // między fosfolipidami – tędy dyfunduje tlen
const CZAS = 5; // s – jedno „przejście”

const NA_ZEWN: P2[] = [
  [60, 122],
  [176, 104],
  [236, 168],
  [352, 112],
  [448, 104],
  [506, 150],
  [522, 100],
  [70, 184],
];
const W_SRODKU: P2[] = [
  [196, 446],
  [262, 486],
  [340, 432],
  [410, 488],
  [468, 440],
  [506, 484],
  [522, 428],
  [130, 480],
];

/** Odchylenie płynności od optymalnej: < −0,5 zbyt sztywna, > 0,5 zbyt płynna (skala umowna). */
function plynnosc(temperatura: number, cholesterol: boolean) {
  const d = (temperatura - 25) / 20;
  return cholesterol ? 0.4 * d : d;
}

function Czastka({
  p,
  rodzaj,
  r = 11,
}: {
  p: P2;
  rodzaj: "tlen" | "woda" | "glukoza" | "sod" | "potas";
  r?: number;
}) {
  if (rodzaj === "glukoza") {
    return (
      <path
        d={`M${p[0]} ${p[1] - r - 3} l${r + 3} ${r + 3} l${-r - 3} ${r + 3} l${-r - 3} ${-r - 3} Z`}
        fill={Z.glukoza}
      />
    );
  }
  return <circle cx={p[0]} cy={p[1]} r={r} fill={Z[rodzaj]} />;
}

function Legenda({
  items,
}: {
  items: {
    rodzaj: "tlen" | "woda" | "glukoza" | "sod" | "potas";
    napis: string;
  }[];
}) {
  let x = 24;
  return (
    <g>
      {items.map((it) => {
        const x0 = x;
        x += 44 + it.napis.length * 12.4;
        return (
          <g key={it.rodzaj}>
            <Czastka p={[x0 + 10, 34]} rodzaj={it.rodzaj} r={9} />
            <Napis x={x0 + 28} y={42} size={FS} color={B.text}>
              {it.napis}
            </Napis>
          </g>
        );
      })}
    </g>
  );
}

function Blona() {
  const scene = useScene();
  const temperatura = clamp(Number(useSceneValue("temperatura", 25)), 0, 45);
  const cholesterol = !!useSceneValue("cholesterol", true);
  const transport = String(useSceneValue("transport", "brak"));
  const play = usePlay(`${transport}|${scene.step}`, CZAS, scene.motion > 0);
  const u = play.t / CZAS;
  const f = plynnosc(temperatura, cholesterol);
  const fala = clamp(4 + 5 * f, 0.5, 9.5); // pofalowanie ogonów
  const rozrzut = clamp(2.5 + 7 * f, 0, 9.5); // nieporządek w ułożeniu
  const jit = useMemo(() => {
    const rnd = seeded(7);
    return LIPIDY.map(
      () =>
        [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1] as const,
    );
  }, []);

  const lipid = (x0: number, i: number, gora: boolean) => {
    const j = jit[i]!;
    const x = x0 + (gora ? j[0] : j[2]) * rozrzut * 0.7;
    const yH = (gora ? Y_TOP : Y_BOT) + (gora ? j[1] : j[3]) * rozrzut * 0.5;
    const s = gora ? 1 : -1;
    const a = fala * (i % 2 ? 1 : -1);
    const ogon = (dx: number, k: number) =>
      `M${x + dx} ${yH + s * 10} q${a * k} ${s * 12.5} 0 ${s * 25} q${-a * k} ${s * 12.5} 0 ${s * 25}`;
    return (
      <g key={`${gora ? "g" : "d"}${i}`}>
        <path
          d={`${ogon(-4.5, 1)} ${ogon(4.5, -0.8)}`}
          fill="none"
          stroke={Z.ogon}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <circle cx={x} cy={yH} r={10} fill={Z.glowka} />
      </g>
    );
  };

  const chol = (x: number, gora: boolean) => {
    const y = gora ? Y_TOP + 12 : Y_BOT - 12 - 30;
    return (
      <g key={`${gora ? "g" : "d"}${x}`}>
        <rect
          x={x - 4.5}
          y={y}
          width={9}
          height={30}
          rx={4}
          fill={Z.cholesterol}
        />
        <circle cx={x} cy={gora ? y - 1 : y + 31} r={4} fill={Z.cholesterol} />
      </g>
    );
  };

  /* łańcuch cukrowy – rozgałęzione koraliki nad błoną (tylko strona zewnętrzna) */
  const cukry = (x: number, y: number) => (
    <g stroke={Z.cukier} strokeWidth={2.5} fill={Z.cukier}>
      <path
        d={`M${x} ${y} v-34 M${x} ${y - 34} l-13 -20 M${x} ${y - 34} l13 -20`}
        fill="none"
      />
      {[
        [x, y - 12],
        [x, y - 34],
        [x - 13, y - 54],
        [x + 13, y - 54],
      ].map(([cx, cy], k) => (
        <circle key={k} cx={cx} cy={cy} r={6} stroke="none" />
      ))}
    </g>
  );

  /* cząsteczki: tło (stężenia po obu stronach) i te, które właśnie przechodzą */
  const tlo: {
    p: P2;
    rodzaj: "tlen" | "woda" | "glukoza" | "sod" | "potas";
  }[] = [];
  const ruchome: {
    p: P2;
    rodzaj: "tlen" | "woda" | "glukoza" | "sod" | "potas";
  }[] = [];
  const okno = (k: number, n: number) => clamp((u - (k * 0.5) / n) / 0.5, 0, 1);
  if (transport === "prosta" || transport === "kanal") {
    const rodzaj = transport === "prosta" ? "tlen" : "woda";
    const x = transport === "prosta" ? X_SZCZELINA : X_KANAL;
    NA_ZEWN.slice(0, 5).forEach((p) => tlo.push({ p, rodzaj }));
    W_SRODKU.slice(0, 2).forEach((p) => tlo.push({ p, rodzaj }));
    [5, 6, 7].forEach((i, k) => {
      const meta = W_SRODKU[k + 2]!;
      ruchome.push({
        p: naDrodze(
          [NA_ZEWN[i]!, [x, 196], [x, 300], [x, 404], meta],
          okno(k, 3),
        ),
        rodzaj,
      });
    });
  } else if (transport === "nosnik") {
    NA_ZEWN.slice(0, 5).forEach((p) => tlo.push({ p, rodzaj: "glukoza" }));
    tlo.push({ p: W_SRODKU[5]!, rodzaj: "glukoza" });
    ruchome.push({
      p: naDrodze(
        [
          NA_ZEWN[7]!,
          [236, 168],
          [X_NOSNIK - 38, 150],
          [X_NOSNIK, 276],
          [X_NOSNIK, 300],
          [X_NOSNIK, 324],
          [X_NOSNIK, 420],
          W_SRODKU[2]!,
        ],
        u,
      ),
      rodzaj: "glukoza",
    });
  } else if (transport === "pompa") {
    [0, 1, 2, 3, 5, 7].forEach((i) =>
      tlo.push({ p: NA_ZEWN[i]!, rodzaj: "sod" }),
    );
    tlo.push({ p: W_SRODKU[7]!, rodzaj: "sod" });
    const potasTlo: P2[] = [W_SRODKU[0]!, W_SRODKU[1]!, W_SRODKU[3]!, [300, 470], [150, 432]];
    potasTlo.forEach((p) => tlo.push({ p, rodzaj: "potas" }));
    // 3 Na⁺: ze środka do pompy (0–0,2), czekają na ATP, wychodzą na zewnątrz (0,35–0,55)
    const sodStart: P2[] = [
      [420, 430],
      [452, 470],
      [506, 436],
    ];
    const sodMeta: P2[] = [
      [420, 150],
      [470, 96],
      [520, 190],
    ];
    sodStart.forEach((p0, k) => {
      const dx = (k - 1) * 14;
      const wejscie = clamp(u / 0.2, 0, 1);
      const wyjscie = clamp((u - 0.35) / 0.2, 0, 1);
      const p =
        wyjscie > 0
          ? naDrodze(
              [[X_POMPA + dx, 318], [X_POMPA + dx, 250], sodMeta[k]!],
              wyjscie,
            )
          : naDrodze([p0, [X_POMPA + dx, 318]], wejscie);
      ruchome.push({ p, rodzaj: "sod" });
    });
    // 2 K⁺: z zewnątrz do pompy (0,55–0,75), potem do środka (0,8–1)
    const potStart: P2[] = [
      [448, 104],
      [522, 100],
    ];
    const potMeta: P2[] = [
      [468, 440],
      [506, 484],
    ];
    potStart.forEach((p0, k) => {
      const dx = (k - 0.5) * 18;
      const wejscie = clamp((u - 0.55) / 0.2, 0, 1);
      const wyjscie = clamp((u - 0.8) / 0.2, 0, 1);
      const p =
        wyjscie > 0
          ? naDrodze(
              [[X_POMPA + dx, 282], [X_POMPA + dx, 350], potMeta[k]!],
              wyjscie,
            )
          : naDrodze([p0, [X_POMPA + dx, 282]], wejscie);
      ruchome.push({ p, rodzaj: "potas" });
    });
  }
  const atpZuzyte = transport === "pompa" && u >= 0.3;
  // nośnik: otwarty na zewnątrz, potem do środka
  const nosnikDoSrodka = transport === "nosnik" && u > 0.5;

  const strefa =
    f < -0.5 ? "zbyt sztywna" : f > 0.5 ? "zbyt płynna" : "w sam raz";
  const xWsk = lerp(40, 560, clamp((f + 1.25) / 2.5, 0, 1));
  const legenda =
    transport === "prosta"
      ? [{ rodzaj: "tlen" as const, napis: "tlen (O₂)" }]
      : transport === "kanal"
        ? [{ rodzaj: "woda" as const, napis: "woda (H₂O)" }]
        : transport === "nosnik"
          ? [{ rodzaj: "glukoza" as const, napis: "glukoza" }]
          : transport === "pompa"
            ? [
                { rodzaj: "sod" as const, napis: "Na⁺" },
                { rodzaj: "potas" as const, napis: "K⁺" },
              ]
            : [];

  return (
    <>
      {legenda.length > 0 && <Legenda items={legenda} />}
      <Napis x={W - 20} y={42} anchor="end" size={FS} color={B.dim}>
        na zewnątrz komórki
      </Napis>
      <Napis x={24} y={440} size={FS} color={B.dim}>
        cytozol
      </Napis>

      {/* rysunek błony powiększony względem planszy – skrajne fosfolipidy wychodzą poza kadr */}
      <g transform="translate(300 300) scale(1.15) translate(-300 -300)">
        <SvgPart id="fosfolipidy" anchor={[44, 300]}>
          <rect
            x={0}
            y={Y_TOP - 14}
            width={W}
            height={Y_BOT - Y_TOP + 28}
            fill="rgba(255,255,255,0.03)"
          />
          {LIPIDY.map((x, i) => lipid(x, i, true))}
          {LIPIDY.map((x, i) => lipid(x, i, false))}
        </SvgPart>

        {cholesterol && (
          <SvgPart id="cholesterol" anchor={[224, 300]}>
            {CHOL_GORA.map((x) => chol(x, true))}
            {CHOL_DOL.map((x) => chol(x, false))}
          </SvgPart>
        )}

        {/* białko kanałowe: dwie połówki z porem pośrodku */}
        <SvgPart id="bialko-kanalowe" anchor={[X_KANAL, 190]}>
          <rect
            x={X_KANAL - 32}
            y={212}
            width={22}
            height={176}
            rx={11}
            fill={Z.bialko}
          />
          <rect
            x={X_KANAL + 10}
            y={212}
            width={22}
            height={176}
            rx={11}
            fill={Z.bialko}
          />
          <rect
            x={X_KANAL - 10}
            y={222}
            width={20}
            height={156}
            fill={Z.woda}
            fillOpacity={0.12}
          />
        </SvgPart>

        {/* białko nośnikowe: dwa płaty otwarte raz na zewnątrz, raz do środka; na nim łańcuch cukrowy */}
        <SvgPart id="bialko-nosnikowe" anchor={[X_NOSNIK, 404]}>
          <g
            transform={`rotate(${nosnikDoSrodka ? 9 : -9} ${X_NOSNIK - 20} 300)`}
          >
            <rect
              x={X_NOSNIK - 34}
              y={214}
              width={26}
              height={172}
              rx={13}
              fill={Z.bialko}
            />
          </g>
          <g
            transform={`rotate(${nosnikDoSrodka ? -9 : 9} ${X_NOSNIK + 20} 300)`}
          >
            <rect
              x={X_NOSNIK + 8}
              y={214}
              width={26}
              height={172}
              rx={13}
              fill={Z.bialko}
            />
          </g>
        </SvgPart>

        {/* pompa sodowo-potasowa */}
        <SvgPart id="pompa" anchor={[X_POMPA, 190]}>
          <path
            d={`M${X_POMPA - 40} 224 q0 -14 14 -14 h52 q14 0 14 14 v152 q0 14 -14 14 h-52 q-14 0 -14 -14 Z`}
            fill={Z.bialko}
            fillOpacity={0.55}
            stroke={Z.bialko}
            strokeWidth={3}
          />
          {transport === "pompa" && (
            <g>
              <rect
                x={X_POMPA - 48 - (atpZuzyte ? 112 : 64)}
                y={388}
                width={atpZuzyte ? 112 : 64}
                height={38}
                rx={10}
                fill={Z.atp}
                fillOpacity={atpZuzyte ? 0.1 : 0.22}
                stroke={Z.atp}
                strokeWidth={2}
              />
              <Napis
                x={X_POMPA - 48 - (atpZuzyte ? 56 : 32)}
                y={415}
                anchor="middle"
                size={FS - 1}
                weight={700}
                color={Z.atp}
              >
                {atpZuzyte ? "ADP + P" : "ATP"}
              </Napis>
            </g>
          )}
        </SvgPart>

        <SvgPart id="glikokaliks" anchor={[404, 136]}>
          {cukry(X_NOSNIK + 22, 216)}
          {cukry(404, 224)}
        </SvgPart>

        <g pointerEvents="none">
          {tlo.map((c, i) => (
            <Czastka key={`t${i}`} p={c.p} rodzaj={c.rodzaj} />
          ))}
          {ruchome.map((c, i) => (
            <Czastka key={`r${i}`} p={c.p} rodzaj={c.rodzaj} />
          ))}
        </g>
      </g>

      {transport === "brak" ? (
        <SvgPart id="plynnosc" anchor={[560, 520]}>
          <Napis x={40} y={540} size={FS} color={B.muted}>
            płynność błony:
          </Napis>
          <Napis
            x={212}
            y={540}
            size={FS}
            weight={700}
            color={strefa === "w sam raz" ? B.accent : B.sun}
          >
            {strefa}
          </Napis>
          <rect
            x={40}
            y={556}
            width={520}
            height={14}
            rx={7}
            fill="rgba(255,255,255,0.08)"
          />
          <rect
            x={lerp(40, 560, 0.3)}
            y={556}
            width={520 * 0.4}
            height={14}
            fill={B.accent}
            fillOpacity={0.3}
          />
          <path d={`M${xWsk} 552 l-9 -13 h18 Z`} fill={B.text} />
          <rect x={xWsk - 2} y={552} width={4} height={22} fill={B.text} />
        </SvgPart>
      ) : (
        <Guzik
          x={170}
          y={536}
          w={260}
          h={54}
          label={napisGuzika(play.faza, "Pokaż przejście", "Jeszcze raz")}
          onClick={play.toggle}
        />
      )}
    </>
  );
}

/* ───────────────────────── widok 2: osmoza ───────────────────────── */

const CX = 300;
const CY = 258;
const SC_W = 420; // ściana komórkowa (zewnętrzny wymiar)
const SC_H = 316;
const PR_W = SC_W - 18; // protoplast wypełniający komórkę
const PR_H = SC_H - 18;
const R_KRW = 92;
const N_IZO = 34; // kropki na zewnątrz w roztworze izotonicznym (na całe pole)
const N_HIPER = 80;

/** Wymiary protoplastu komórki cebuli dla stopnia plazmolizy p ∈ [0, 1]. */
function protoplast(p: number) {
  if (p <= 0.35) {
    const a = p / 0.35;
    return {
      w: PR_W * (1 - 0.06 * a),
      h: PR_H * (1 - 0.06 * a),
      rx: 10 + 72 * a,
    };
  }
  const b = (p - 0.35) / 0.65;
  const w = PR_W * (0.94 - 0.34 * b);
  const h = PR_H * (0.94 - 0.24 * b);
  return { w, h, rx: lerp(82, Math.min(w, h) / 2, b) };
}

function wProstokacie(x: number, y: number, w: number, h: number, rx: number) {
  const dx = Math.abs(x - CX) - (w / 2 - rx);
  const dy = Math.abs(y - CY) - (h / 2 - rx);
  if (dx <= 0 && dy <= 0) return true;
  if (dx <= 0) return dy <= rx;
  if (dy <= 0) return dx <= rx;
  return dx * dx + dy * dy <= rx * rx;
}

function Strzalki({
  x,
  kier,
  doSrodka,
  naZewn,
}: {
  x: number;
  kier: 1 | -1;
  doSrodka: number;
  naZewn: number;
}) {
  // kier = 1: środek komórki jest po prawej stronie tego miejsca błony
  const strz = (y: number, wDir: 1 | -1, gr: number) => {
    const x0 = x - wDir * 30;
    const x1 = x + wDir * 30;
    return (
      <g>
        <line
          x1={x0}
          y1={y}
          x2={x1 - wDir * 8}
          y2={y}
          stroke={Z.woda}
          strokeWidth={gr}
          strokeLinecap="round"
        />
        <path
          d={`M${x1 + wDir * 4} ${y} l${-wDir * (10 + gr)} ${-(6 + gr * 0.8)} v${12 + gr * 1.6} Z`}
          fill={Z.woda}
        />
      </g>
    );
  };
  return (
    <g>
      {strz(CY - 16, kier, doSrodka)}
      {strz(CY + 16, kier === 1 ? -1 : 1, naZewn)}
    </g>
  );
}

function Osmoza() {
  const scene = useScene();
  const komorka =
    String(useSceneValue("komorka", "cebula")) === "erytrocyt"
      ? "erytrocyt"
      : "cebula";
  const roztwor = String(useSceneValue("roztwor", "izo"));
  const podpisy = !!useSceneValue("podpisy", true);
  // s = ile wody komórka straciła: −1 napełniona do oporu (turgor / pęknięcie), 0 równowaga, 1 odwodniona
  const cel = roztwor === "hipo" ? -1 : roztwor === "hiper" ? 1 : 0;
  const s = useTween(
    cel,
    komorka === "cebula" ? 3.2 : 2.6,
    scene.motion > 0,
    (cur) => (komorka === "erytrocyt" && cur < -0.7 ? 0 : cur),
  );
  const netto = clamp((s - cel) * 1.6, -1, 1); // > 0: woda płynie do komórki
  const doSrodka = 3 + 7 * Math.max(0, netto);
  const naZewn = 3 + 7 * Math.max(0, -netto);

  const kropki = useMemo(() => {
    const rnd = seeded(41);
    return Array.from(
      { length: N_HIPER },
      () => [14 + rnd() * 572, 70 + rnd() * 386] as const,
    );
  }, []);
  const wSrodku = useMemo(() => {
    const rnd = seeded(5);
    return Array.from({ length: 18 }, () => {
      const a = rnd() * Math.PI * 2;
      const r = 0.12 + 0.3 * Math.sqrt(rnd());
      return [Math.cos(a) * r, Math.sin(a) * r] as const;
    });
  }, []);
  const ile = roztwor === "hipo" ? 0 : roztwor === "hiper" ? N_HIPER : N_IZO;

  const nazwa =
    roztwor === "hipo"
      ? "hipotoniczny"
      : roztwor === "hiper"
        ? "hipertoniczny"
        : "izotoniczny";
  const naglowek = (
    <>
      <Napis x={20} y={42} size={FS} color={B.muted}>
        na zewnątrz: roztwór
      </Napis>
      <Napis x={258} y={42} size={FS} weight={700} color={B.text}>
        {nazwa}
      </Napis>
    </>
  );
  const stopka = (stan: string) => (
    <>
      {podpisy && (
        <Napis
          x={W / 2}
          y={506}
          anchor="middle"
          size={FS + 2}
          weight={700}
          color={B.accent}
        >
          {stan}
        </Napis>
      )}
      <circle cx={34} cy={556} r={6} fill={Z.sol} />
      <Napis x={50} y={564} size={FS - 1} color={B.muted}>
        substancja rozpuszczona
      </Napis>
      <path
        d="M356 556 h36 m-9 -7 l9 7 l-9 7"
        fill="none"
        stroke={Z.woda}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Napis x={404} y={564} size={FS - 1} color={B.muted}>
        przepływ wody
      </Napis>
    </>
  );

  if (komorka === "erytrocyt") {
    const pecznienie = clamp(-s / 0.7, 0, 1);
    const pekniecie = clamp((-s - 0.7) / 0.3, 0, 1);
    const kurczenie = Math.max(0, s);
    const R = R_KRW * (1 + 0.42 * pecznienie) * (1 - 0.35 * kurczenie);
    const amp = 0.1 * kurczenie;
    const obrys = Array.from({ length: 96 }, (_, i) => {
      const th = (i / 96) * Math.PI * 2;
      const r = R * (1 + amp * Math.cos(13 * th));
      return `${i ? "L" : "M"}${(CX + r * Math.cos(th)).toFixed(1)} ${(CY + r * Math.sin(th)).toFixed(1)}`;
    }).join(" ");
    const kolor = mix(Z.krwinka, "#a83a48", kurczenie * 0.7);
    const stan =
      pekniecie > 0.05
        ? "hemoliza – krwinka pęka"
        : pecznienie > 0.12
          ? "krwinka pęcznieje"
          : kurczenie > 0.12
            ? "krwinka kurczy się i marszczy"
            : "prawidłowy kształt krwinki";
    return (
      <>
        <SvgPart id="roztwor" anchor={[560, 96]}>
          {naglowek}
          {kropki
            .slice(0, ile)
            .map(([x, y], i) =>
              Math.hypot(x - CX, y - CY) < R * (1 + amp) + 9 ? null : (
                <circle key={i} cx={x} cy={y} r={5} fill={Z.sol} />
              ),
            )}
        </SvgPart>
        <SvgPart id="krwinka" anchor={[CX, CY - R - 26]}>
          {pekniecie > 0 && (
            <circle
              cx={CX}
              cy={CY}
              r={R * (1 + 0.45 * pekniecie)}
              fill={Z.krwinka}
              fillOpacity={0.16 * pekniecie}
            />
          )}
          <path
            d={`${obrys} Z`}
            fill={kolor}
            fillOpacity={lerp(0.78, 0.12, pekniecie)}
            stroke={kolor}
            strokeWidth={4}
            strokeDasharray={
              pekniecie > 0.05
                ? `${lerp(60, 26, pekniecie)} ${lerp(4, 22, pekniecie)}`
                : undefined
            }
          />
          {/* wgłębienie dysku – znika, gdy krwinka pęcznieje w kulę */}
          <ellipse
            cx={CX}
            cy={CY}
            rx={R * 0.46}
            ry={R * 0.46}
            fill="#000"
            fillOpacity={0.16 * (1 - pecznienie) * (1 - kurczenie * 0.5)}
          />
          {wSrodku.slice(0, 5).map(([x, y], i) => (
            <circle
              key={i}
              cx={CX + x * R * 1.7}
              cy={CY + y * R * 1.7}
              r={5}
              fill={Z.sol}
              opacity={1 - pekniecie}
            />
          ))}
        </SvgPart>
        {pekniecie < 0.5 && (
          <SvgPart id="woda" anchor={[CX + R + 50, CY - 56]}>
            <Strzalki
              x={CX - R * (1 + amp)}
              kier={1}
              doSrodka={doSrodka}
              naZewn={naZewn}
            />
            <Strzalki
              x={CX + R * (1 + amp)}
              kier={-1}
              doSrodka={doSrodka}
              naZewn={naZewn}
            />
          </SvgPart>
        )}
        {stopka(stan)}
      </>
    );
  }

  const p = Math.max(0, s);
  const turgor = Math.max(0, -s);
  const pr = protoplast(p);
  const wyb = 9 * turgor; // ściana lekko wypchnięta przez napierający protoplast
  const x0 = CX - SC_W / 2;
  const y0 = CY - SC_H / 2;
  const sciana = `M${x0} ${y0} Q${CX} ${y0 - wyb} ${x0 + SC_W} ${y0} Q${x0 + SC_W + wyb} ${CY} ${x0 + SC_W} ${y0 + SC_H} Q${CX} ${y0 + SC_H + wyb} ${x0} ${y0 + SC_H} Q${x0 - wyb} ${CY} ${x0} ${y0} Z`;
  const wakW = pr.w - 30;
  const wakH = pr.h - 30;
  const zageszczenie = (PR_W * PR_H) / (pr.w * pr.h); // 1 … ok. 2,4
  const deplazmoliza = cel < s - 0.03 && s > 0.06;
  const stan = deplazmoliza
    ? "deplazmoliza – protoplast wraca do ściany"
    : s <= -0.5
      ? "turgor – komórka jędrna"
      : s < 0.06
        ? "komórka wiotka, bez turgoru"
        : s < 0.42
          ? "plazmoliza wklęsła"
          : "plazmoliza wypukła";
  return (
    <>
      <SvgPart id="roztwor" anchor={[560, 96]}>
        {naglowek}
        {kropki
          .slice(0, ile)
          .map(([x, y], i) =>
            wProstokacie(x, y, pr.w + 14, pr.h + 14, pr.rx + 7) ? null : (
              <circle key={i} cx={x} cy={y} r={5} fill={Z.sol} />
            ),
          )}
      </SvgPart>
      <SvgPart id="sciana" anchor={[x0 + 30, y0 - 4]}>
        <path
          d={sciana}
          fill="none"
          stroke={Z.sciana}
          strokeWidth={9}
          strokeLinejoin="round"
        />
      </SvgPart>
      <SvgPart id="protoplast" anchor={[CX - pr.w / 2 + 36, CY + pr.h / 2 - 2]}>
        <rect
          x={CX - pr.w / 2}
          y={CY - pr.h / 2}
          width={pr.w}
          height={pr.h}
          rx={pr.rx}
          fill="#1d1b2c"
          stroke={Z.blona}
          strokeWidth={3}
        />
        <rect
          x={CX - pr.w / 2}
          y={CY - pr.h / 2}
          width={pr.w}
          height={pr.h}
          rx={pr.rx}
          fill="#ffffff"
          fillOpacity={0.1}
        />
      </SvgPart>
      <SvgPart id="wakuola" anchor={[CX + 70, CY + 70]}>
        <rect
          x={CX - wakW / 2}
          y={CY - wakH / 2}
          width={wakW}
          height={wakH}
          rx={Math.max(6, pr.rx - 15)}
          fill={Z.antocyjany}
          fillOpacity={clamp(0.3 * zageszczenie, 0.3, 0.8)}
        />
        {wSrodku.map(([x, y], i) => (
          <circle
            key={i}
            cx={CX + x * wakW}
            cy={CY + y * wakH}
            r={5}
            fill={Z.sol}
          />
        ))}
      </SvgPart>
      {/* jądro przyciśnięte do brzegu protoplastu */}
      <circle
        cx={CX - pr.w / 2 + 30 + pr.rx * 0.18}
        cy={CY - pr.h / 2 + 30 + pr.rx * 0.18}
        r={15}
        fill={Z.jadro}
        pointerEvents="none"
      />
      {turgor > 0.3 && (
        <g
          opacity={clamp((turgor - 0.3) / 0.5, 0, 1)}
          stroke={B.accent}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
          pointerEvents="none"
        >
          <path d={`M${CX - 90} ${y0 + 44} v-26 m-8 9 l8 -9 l8 9`} />
          <path d={`M${CX + 90} ${y0 + 44} v-26 m-8 9 l8 -9 l8 9`} />
          <path d={`M${CX - 90} ${y0 + SC_H - 44} v26 m-8 -9 l8 9 l8 -9`} />
          <path d={`M${CX + 90} ${y0 + SC_H - 44} v26 m-8 -9 l8 9 l8 -9`} />
        </g>
      )}
      <SvgPart id="woda" anchor={[CX + pr.w / 2 - 10, CY - 62]}>
        <Strzalki
          x={CX - pr.w / 2}
          kier={1}
          doSrodka={doSrodka}
          naZewn={naZewn}
        />
        <Strzalki
          x={CX + pr.w / 2}
          kier={-1}
          doSrodka={doSrodka}
          naZewn={naZewn}
        />
      </SvgPart>
      {stopka(stan)}
    </>
  );
}

export default function BlonaPlynnaMozaikaIPlazmoliza() {
  const widok =
    String(useSceneValue("widok", "blona")) === "osmoza" ? "osmoza" : "blona";
  const opis =
    widok === "blona"
      ? "Przekrój błony komórkowej: dwuwarstwa fosfolipidów z cholesterolem, białkiem kanałowym, nośnikowym i pompą sodowo-potasową."
      : "Komórka w roztworze hipotonicznym, izotonicznym albo hipertonicznym: przepływ wody przez błonę i zmiana objętości komórki.";
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={opis}
      fontFamily={FONT}
    >
      {widok === "blona" ? <Blona /> : <Osmoza />}
    </SvgStage>
  );
}
