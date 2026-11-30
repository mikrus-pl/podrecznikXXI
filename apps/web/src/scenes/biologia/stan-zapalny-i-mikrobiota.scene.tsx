/**
 * Stan zapalny i mikrobiota jelitowa (2D, SVG) – dwa widoki jednej sceny (`widok`). zespół: B2
 *
 * 1. "zapalenie" – schematyczny przekrój skóry po wbiciu drzazgi (`etap` 0…6, kolejność jak w lekcji):
 *    0  drzazga przerywa naskórek i wnosi bakterie; w tkance czuwają komórka tuczna (mastocyt) i makrofag,
 *    1  komórka tuczna uwalnia histaminę (żółte kropki) – dociera do naczynia i zakończeń nerwowych,
 *    2  naczynie się rozszerza (więcej krwi: zaczerwienienie, ciepło), a komórki śródbłonka odsuwają się od siebie –
 *       przez szczeliny do tkanki przechodzi osocze (obrzęk, skóra się uwypukla),
 *    3  neutrofile przeciskają się przez szczeliny (diapedeza) i idą w stronę bakterii (chemotaksja),
 *    4  obrzęk uciska zakończenie nerwowe, mediatory je uwrażliwiają – ból,
 *    5  neutrofile i makrofag pochłaniają bakterie (fagocytoza),
 *    6  wygaszenie: bakterie strawione, naczynie wraca do zwykłej średnicy i szczelności, obrzęk ustępuje.
 *    Schemat bez skali i bez krwawienia; liczby komórek i cząsteczek umowne. Przejście między etapami ok. 1,5 s.
 *
 * 2. "jelito" – ściana jelita grubego: światło jelita, zewnętrzna warstwa śluzu z mikrobiotą, gęsta wewnętrzna
 *    warstwa śluzu, nabłonek (kolonocyty) i tkanka limfatyczna (GALT). `blonnik` – bakterie fermentują błonnik
 *    i wytwarzają maślan (limonkowe kropki), który odżywia nabłonek i uszczelnia połączenia między komórkami;
 *    bez błonnika maślanu jest mało, śluz cienieje, szczeliny między komórkami się poszerzają.
 *    `antybiotyk` – większość bakterii mikrobioty ginie, a na wolnym miejscu namnażają się patogeny (dysbioza).
 *    Zmiany w modelu są natychmiastowe i odwracalne – naprawdę odbudowa mikrobioty trwa tygodnie.
 *
 * Elementy (id → YAML `parts`):
 *   zapalenie: "skora", "drzazga", "bakterie", "komorka-tuczna", "histamina", "naczynie", "osocze", "neutrofile",
 *              "makrofag", "nerw"
 *   jelito:    "blonnik", "mikrobiota", "patogeny", "sluz", "maslan", "nablonek", "galt"
 * Stan (`controls` / `state` / `params`):
 *   widok      ("zapalenie") – "zapalenie" | "jelito",
 *   etap       (0)           – 0…6 (suwak w `controls` – odtwarzanie przesuwa go samo),
 *   odtwarzaj  (false)       – scena sama przechodzi kolejne etapy i staje na ostatnim,
 *   blonnik    (true)        – błonnik w diecie (widok „jelito”),
 *   antybiotyk (false)       – kuracja antybiotykiem o szerokim spektrum (widok „jelito”),
 *   podpisy    (true)        – nazwy objawów / stanu jelita na rysunku.
 */
import { useMemo } from "react";
import {
  SvgPart,
  SvgStage,
  seeded,
  smooth,
  useScene,
  useSceneValue,
} from "../kit";
import { B, FONT, clamp, lerp, mix, useAutoplay } from "./svg-wspolne";
import { Napis } from "./kosc-laboratorium-wspolne";
import {
  Z,
  naDrodze,
  useTween,
  type P2,
} from "./blona-plynna-mozaika-i-plazmoliza-wspolne";

const W = 600;
const H = 600;
const FS = 22;

const C = {
  skora: "#cfae98",
  drzazga: "#a9825a",
  bakteria: B.pink,
  tuczna: "#b79cf0",
  histamina: B.sun,
  makrofag: B.mint,
  neutrofil: "#e9e6f7",
  jadroLeuk: "#7d6fc9",
  srodblonek: "#e08c9c",
  krew: "#e8707a",
  osocze: "#bfe3ee",
  nerw: "#f2f1f8",
  komensal: B.mint,
  komensal2: B.cyan,
  nablonek: "#e7b9a0",
} as const;

const ramp = (x: number, a: number, b: number) => smooth((x - a) / (b - a));

/* ───────────────────────── widok 1: stan zapalny ───────────────────────── */

const Y_NACZ = 446;
const TUCZNA: P2 = [150, 250];
const MAKROFAG: P2 = [452, 214];
const BAKTERIE: { p: P2; kat: number; zjada: 0 | 1 | 2 }[] = [
  { p: [286, 206], kat: 20, zjada: 0 },
  { p: [322, 232], kat: -40, zjada: 0 },
  { p: [300, 268], kat: 70, zjada: 0 },
  { p: [350, 276], kat: 10, zjada: 1 },
  { p: [368, 244], kat: -65, zjada: 1 },
  { p: [392, 208], kat: 35, zjada: 2 },
];
const CEL_NEUTROFILI: P2[] = [
  [276, 248],
  [366, 296],
];
const HIST_CELE: P2[] = [
  [80, 392],
  [140, 386],
  [200, 392],
  [260, 386],
  [320, 392],
  [380, 386],
  [440, 392],
  [470, 330],
  [112, 332],
  [226, 318],
];

function Neutrofil({
  p,
  sx = 1,
  opacity = 1,
}: {
  p: P2;
  sx?: number;
  opacity?: number;
}) {
  return (
    <g
      transform={`translate(${p[0]} ${p[1]}) scale(${sx} ${2 - sx})`}
      opacity={opacity}
    >
      <circle r={18} fill={C.neutrofil} />
      <circle cx={-6} cy={-3} r={5.5} fill={C.jadroLeuk} />
      <circle cx={2} cy={4} r={5.5} fill={C.jadroLeuk} />
      <circle cx={8} cy={-4} r={5} fill={C.jadroLeuk} />
    </g>
  );
}

function Paleczka({
  p,
  kat,
  kolor,
  skala = 1,
  opacity = 1,
}: {
  p: P2;
  kat: number;
  kolor: string;
  skala?: number;
  opacity?: number;
}) {
  return (
    <rect
      x={p[0] - 11 * skala}
      y={p[1] - 5 * skala}
      width={22 * skala}
      height={10 * skala}
      rx={5 * skala}
      fill={kolor}
      opacity={opacity}
      transform={`rotate(${kat} ${p[0]} ${p[1]})`}
    />
  );
}

function Zapalenie() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 6);
  const podpisy = !!useSceneValue("podpisy", true);
  useAutoplay("odtwarzaj", "etap", etap, { min: 0, max: 6, inc: 1, ms: 2100 });
  const e = useTween(etap, 1.5, scene.motion > 0);

  const gojenie = ramp(e, 5, 6);
  const hist = ramp(e, 0, 1) * (1 - gojenie);
  const rozsz = ramp(e, 1, 2) * (1 - gojenie); // rozszerzenie i rozszczelnienie naczynia
  const obrzek = ramp(e, 1.4, 2.4) * (1 - gojenie);
  const wyjscie = ramp(e, 2, 3);
  const bol = ramp(e, 3.3, 4) * (1 - gojenie);
  const fago = ramp(e, 4, 5);

  const hh = lerp(32, 52, rozsz); // połowa średnicy naczynia
  const yGora = Y_NACZ - hh;
  const yDol = Y_NACZ + hh;
  const szczelina = lerp(5, 26, rozsz);
  const krwinki = useMemo(() => {
    const rnd = seeded(23);
    return Array.from(
      { length: 15 },
      () => [20 + rnd() * 560, rnd() * 2 - 1, rnd() * 50 - 25] as const,
    );
  }, []);
  const ileKrwinek = Math.round(lerp(8, 15, rozsz));

  /* neutrofile: dwa wychodzą przez szczeliny (x = 200 i 400), jeden zostaje w naczyniu */
  const neutrofil = (start: P2, xSzczeliny: number, cel: P2) => {
    const p = naDrodze(
      [
        start,
        [xSzczeliny, Y_NACZ - 6],
        [xSzczeliny, yGora],
        [xSzczeliny - 10, yGora - 46],
        cel,
      ],
      wyjscie,
    );
    const wSzczelinie = 1 - clamp(Math.abs(p[1] - yGora) / 22, 0, 1);
    return { p, sx: 1 - 0.35 * wSzczelinie };
  };
  const n1 = neutrofil([150, Y_NACZ + 4], 200, CEL_NEUTROFILI[0]!);
  const n2 = neutrofil([350, Y_NACZ - 6], 400, CEL_NEUTROFILI[1]!);
  const zjadacze: P2[] = [n1.p, n2.p, MAKROFAG];

  const wybrz = 20 * obrzek; // uwypuklenie skóry nad obrzękiem
  const naskorekGora = `M0 96 H110 Q${280} ${96 - wybrz * 2} 470 96 H${W}`;
  const kolorSkory = mix(C.skora, C.krew, 0.55 * rozsz);

  return (
    <>
      {/* tkanka pod skórą – przy obrzęku wypełnia ją płyn z osocza */}
      <rect
        x={0}
        y={140}
        width={W}
        height={H - 140}
        fill="rgba(255,255,255,0.03)"
      />
      <SvgPart id="osocze" anchor={[60, 356]}>
        <rect
          x={0}
          y={140}
          width={W}
          height={Math.max(0, yGora - 140)}
          fill={C.osocze}
          fillOpacity={0.1 * obrzek}
        />
        {[100, 200, 300, 400, 500].map((x, i) => (
          <g key={x} opacity={clamp(obrzek * 1.4, 0, 1)}>
            <circle
              cx={x + (i % 2 ? 9 : -9)}
              cy={lerp(yGora, yGora - 28 - (i % 3) * 16, obrzek)}
              r={7}
              fill={C.osocze}
            />
            <circle
              cx={x + (i % 2 ? -8 : 10)}
              cy={lerp(yGora, yGora - 62 - (i % 2) * 22, obrzek)}
              r={5.5}
              fill={C.osocze}
            />
          </g>
        ))}
        {podpisy && obrzek > 0.5 && (
          <Napis x={20} y={196} size={FS} weight={700} color={C.osocze}>
            obrzęk
          </Napis>
        )}
      </SvgPart>

      {/* skóra (naskórek) */}
      <SvgPart id="skora" anchor={[60, 118]}>
        <path
          d={`${naskorekGora} V140 H0 Z`}
          fill={kolorSkory}
          fillOpacity={0.55}
          stroke={kolorSkory}
          strokeWidth={3}
        />
        {podpisy && rozsz > 0.5 && (
          <Napis
            x={W - 16}
            y={64}
            anchor="end"
            size={FS}
            weight={700}
            color={mix(C.skora, C.krew, 0.7)}
          >
            zaczerwienienie, ciepło
          </Napis>
        )}
      </SvgPart>

      {/* drzazga – po wygaszeniu zapalenia już usunięta */}
      <SvgPart id="drzazga" anchor={[214, 40]}>
        <path
          d="M232 10 L262 14 L310 238 Z"
          fill={C.drzazga}
          opacity={1 - gojenie}
        />
      </SvgPart>

      {/* naczynie krwionośne: ściana z komórek śródbłonka, w środku krwinki */}
      <SvgPart id="naczynie" anchor={[560, Y_NACZ]}>
        <rect
          x={0}
          y={yGora}
          width={W}
          height={2 * hh}
          fill={C.krew}
          fillOpacity={lerp(0.16, 0.3, rozsz)}
        />
        {krwinki.slice(0, ileKrwinek).map(([x, fy], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={Y_NACZ + fy * (hh - 14)}
            rx={11}
            ry={6.5}
            fill={C.krew}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect
              x={i * 100 + szczelina / 2}
              y={yGora - 7}
              width={100 - szczelina}
              height={13}
              rx={6.5}
              fill={C.srodblonek}
            />
            <rect
              x={i * 100 + szczelina / 2}
              y={yDol - 6}
              width={100 - szczelina}
              height={13}
              rx={6.5}
              fill={C.srodblonek}
            />
          </g>
        ))}
      </SvgPart>

      {/* zakończenie nerwowe (receptor bólu) */}
      <SvgPart id="nerw" anchor={[566, 300]}>
        <path
          d="M600 338 C560 336 530 330 500 318 M520 326 C500 340 486 352 476 366 M500 318 C486 306 474 298 462 294"
          fill="none"
          stroke={bol > 0.3 ? B.accent : C.nerw}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.9}
        />
        {bol > 0.3 && (
          <g
            opacity={bol}
            stroke={B.accent}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          >
            <path d="M540 312 l8 -12 l8 12 l8 -12" />
            <path d="M566 316 l8 -12 l8 12" />
          </g>
        )}
        {podpisy && bol > 0.5 && (
          <Napis
            x={W - 16}
            y={282}
            anchor="end"
            size={FS}
            weight={700}
            color={B.accent}
          >
            ból
          </Napis>
        )}
      </SvgPart>

      {/* komórka tuczna z ziarnistościami */}
      <SvgPart id="komorka-tuczna" anchor={[TUCZNA[0] - 46, TUCZNA[1] - 30]}>
        <circle
          cx={TUCZNA[0]}
          cy={TUCZNA[1]}
          r={36}
          fill={C.tuczna}
          fillOpacity={0.5}
          stroke={C.tuczna}
          strokeWidth={3}
        />
        <circle
          cx={TUCZNA[0] - 6}
          cy={TUCZNA[1] + 4}
          r={11}
          fill={C.jadroLeuk}
        />
        {[
          [14, -14],
          [18, 8],
          [-2, -22],
          [-20, -10],
          [4, 22],
          [-18, 16],
        ].map(([dx, dy], i) => (
          <circle
            key={i}
            cx={TUCZNA[0] + dx!}
            cy={TUCZNA[1] + dy!}
            r={5}
            fill={C.histamina}
            opacity={1 - 0.75 * ramp(e, 0, 1)}
          />
        ))}
      </SvgPart>

      {/* histamina rozchodzi się od komórki tucznej do naczynia i nerwu */}
      <SvgPart id="histamina" anchor={[226, 348]}>
        {hist > 0.02 &&
          HIST_CELE.map((cel, i) => {
            const p = naDrodze(
              [TUCZNA, cel],
              clamp(hist * 1.25 - i * 0.025, 0, 1),
            );
            return (
              <circle
                key={i}
                cx={p[0]}
                cy={p[1]}
                r={5.5}
                fill={C.histamina}
                opacity={clamp(hist * 2, 0, 1)}
              />
            );
          })}
      </SvgPart>

      {/* makrofag tkankowy */}
      <SvgPart id="makrofag" anchor={[MAKROFAG[0] + 52, MAKROFAG[1] - 26]}>
        <path
          d={`M${MAKROFAG[0] - 40} ${MAKROFAG[1] + 4} q-6 -30 22 -36 q14 -14 34 -2 q28 2 24 30 q8 26 -20 32 q-18 16 -38 4 q-22 0 -22 -28 Z`}
          fill={C.makrofag}
          fillOpacity={0.4}
          stroke={C.makrofag}
          strokeWidth={3}
        />
        <ellipse
          cx={MAKROFAG[0] + 10}
          cy={MAKROFAG[1] + 8}
          rx={14}
          ry={10}
          fill={C.jadroLeuk}
        />
      </SvgPart>

      {/* neutrofile */}
      <SvgPart id="neutrofile" anchor={[520, Y_NACZ - 2]}>
        <Neutrofil p={[490, Y_NACZ + 2]} />
        <Neutrofil p={n1.p} sx={n1.sx} opacity={1 - 0.7 * gojenie} />
        <Neutrofil p={n2.p} sx={n2.sx} opacity={1 - 0.7 * gojenie} />
      </SvgPart>

      {/* bakterie – przy fagocytozie trafiają do wnętrza komórek żernych, potem znikają (strawione) */}
      <SvgPart id="bakterie" anchor={[340, 176]}>
        {BAKTERIE.map((b, i) => {
          const z = zjadacze[b.zjada]!;
          const wSrodku: P2 = [
            z[0] + ((i % 3) - 1) * 7,
            z[1] + (i % 2 ? 8 : -9),
          ];
          const p = naDrodze([b.p, wSrodku], fago);
          return (
            <Paleczka
              key={i}
              p={p}
              kat={b.kat}
              kolor={C.bakteria}
              skala={lerp(1, 0.6, fago)}
              opacity={(1 - 0.25 * fago) * (1 - gojenie)}
            />
          );
        })}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── widok 2: jelito ───────────────────────── */

function Jelito() {
  const scene = useScene();
  const blonnik = !!useSceneValue("blonnik", true);
  const antybiotyk = !!useSceneValue("antybiotyk", false);
  const podpisy = !!useSceneValue("podpisy", true);
  const ruch = scene.motion > 0;
  const b = useTween(blonnik ? 1 : 0, 1.2, ruch);
  const a = useTween(antybiotyk ? 1 : 0, 1.6, ruch);
  const maslan = b * (1 - 0.85 * a); // maślan powstaje tylko, gdy są bakterie i błonnik

  const uklad = useMemo(() => {
    const rnd = seeded(11);
    const komensale = Array.from({ length: 30 }, (_, i) => ({
      p: [
        22 + ((i * 97) % 560) + rnd() * 10,
        186 + ((i * 53) % 96) + rnd() * 8,
      ] as P2,
      kat: rnd() * 180,
      okragla: rnd() < 0.35,
      drugi: rnd() < 0.4,
    }));
    const patogeny = Array.from({ length: 10 }, (_, i) => ({
      p: [40 + ((i * 173) % 530), 192 + ((i * 71) % 92)] as P2,
      kat: rnd() * 180,
    }));
    return { komensale, patogeny };
  }, []);

  const ySluzu = lerp(330, 300, clamp(maslan + 0.15 * b, 0, 1)); // górna granica gęstego śluzu
  const szczelina = lerp(12, 2, maslan);
  const alarm = clamp(a * 0.9 + (1 - maslan) * 0.35, 0, 1);
  const stan =
    a > 0.5
      ? "dysbioza – wolne miejsce zajmują patogeny"
      : b < 0.5
        ? "mało maślanu – cieńszy śluz, luźny nabłonek"
        : "równowaga – dla patogenu nie ma miejsca";

  return (
    <>
      <Napis x={20} y={42} size={FS} color={B.dim}>
        światło jelita grubego
      </Napis>

      {/* błonnik w treści pokarmowej */}
      <SvgPart id="blonnik" anchor={[150, 96]}>
        {[
          [70, 96, 10],
          [230, 128, -14],
          [330, 80, 22],
          [470, 124, -6],
        ].map(([x, y, kat], i) => (
          <g key={i} transform={`rotate(${kat} ${x} ${y})`} opacity={b}>
            <line
              x1={x! - 30}
              y1={y}
              x2={x! + 30}
              y2={y}
              stroke="#8fbf7a"
              strokeWidth={3}
            />
            {[-30, -15, 0, 15, 30].map((dx) => (
              <circle key={dx} cx={x! + dx} cy={y} r={6} fill="#8fbf7a" />
            ))}
          </g>
        ))}
      </SvgPart>

      {/* śluz: luźna warstwa zewnętrzna (mieszka w niej mikrobiota) i gęsta wewnętrzna */}
      <SvgPart id="sluz" anchor={[566, 324]}>
        <rect
          x={0}
          y={170}
          width={W}
          height={ySluzu - 170}
          fill={B.cyan}
          fillOpacity={0.07}
        />
        <rect
          x={0}
          y={ySluzu}
          width={W}
          height={350 - ySluzu}
          fill={B.cyan}
          fillOpacity={0.24}
        />
        <line
          x1={0}
          y1={170}
          x2={W}
          y2={170}
          stroke={B.cyan}
          strokeOpacity={0.35}
          strokeWidth={2}
          strokeDasharray="3 7"
        />
      </SvgPart>

      <SvgPart id="mikrobiota" anchor={[40, 232]}>
        {uklad.komensale.map((k, i) => {
          const op = i < 5 ? 1 : 1 - a; // kilka bakterii przeżywa kurację
          if (op < 0.03) return null;
          const kolor = k.drugi ? C.komensal2 : C.komensal;
          return k.okragla ? (
            <circle
              key={i}
              cx={k.p[0]}
              cy={k.p[1]}
              r={8}
              fill={kolor}
              opacity={op}
            />
          ) : (
            <Paleczka key={i} p={k.p} kat={k.kat} kolor={kolor} opacity={op} />
          );
        })}
      </SvgPart>

      <SvgPart id="patogeny" anchor={[420, 60]}>
        <Paleczka p={[386, 58]} kat={-20} kolor={C.bakteria} />
        <Paleczka p={[540, 92]} kat={35} kolor={C.bakteria} />
        {uklad.patogeny.map((k, i) => {
          const op = ramp(a, 0.35 + i * 0.03, 0.75 + i * 0.025);
          return op > 0.03 ? (
            <Paleczka
              key={i}
              p={k.p}
              kat={k.kat}
              kolor={C.bakteria}
              opacity={op}
            />
          ) : null;
        })}
      </SvgPart>

      {/* maślan: od bakterii do komórek nabłonka */}
      <SvgPart id="maslan" anchor={[300, 322]}>
        {[60, 130, 210, 290, 360, 440, 520, 580].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={298 + (i % 3) * 20}
            r={5.5}
            fill={Z.atp}
            opacity={clamp(maslan, 0, 1)}
          />
        ))}
      </SvgPart>

      {/* nabłonek: kolonocyty; ciasne połączenia między komórkami zależą od maślanu */}
      <SvgPart id="nablonek" anchor={[50, 400]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect
              x={i * 100 + szczelina / 2}
              y={350}
              width={100 - szczelina}
              height={96}
              rx={10}
              fill={C.nablonek}
              fillOpacity={0.4}
              stroke={C.nablonek}
              strokeWidth={2.5}
            />
            <ellipse
              cx={i * 100 + 50}
              cy={414}
              rx={17}
              ry={13}
              fill={C.jadroLeuk}
              fillOpacity={0.85}
            />
            {i > 0 && maslan > 0.5 && (
              <rect
                x={i * 100 - 5}
                y={356}
                width={10}
                height={16}
                rx={3}
                fill={Z.atp}
                opacity={ramp(maslan, 0.5, 1)}
              />
            )}
          </g>
        ))}
      </SvgPart>

      {/* tkanka limfatyczna pod nabłonkiem */}
      <SvgPart id="galt" anchor={[560, 500]}>
        {[70, 180, 300, 420, 520].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy={500 + (i % 2) * 22}
              r={19}
              fill={mix(C.neutrofil, B.pink, alarm * 0.6)}
              fillOpacity={0.85}
            />
            <circle cx={x} cy={500 + (i % 2) * 22} r={11} fill={C.jadroLeuk} />
          </g>
        ))}
      </SvgPart>

      {podpisy && (
        <Napis
          x={W / 2}
          y={582}
          anchor="middle"
          size={FS}
          weight={700}
          color={a > 0.5 || b < 0.5 ? B.sun : B.accent}
        >
          {stan}
        </Napis>
      )}
    </>
  );
}

export default function StanZapalnyIMikrobiota() {
  const widok =
    String(useSceneValue("widok", "zapalenie")) === "jelito"
      ? "jelito"
      : "zapalenie";
  const opis =
    widok === "zapalenie"
      ? "Przekrój skóry z drzazgą: komórka tuczna, histamina, naczynie krwionośne, neutrofile, makrofag i zakończenie nerwowe w kolejnych etapach stanu zapalnego."
      : "Ściana jelita grubego: mikrobiota w zewnętrznej warstwie śluzu, gęsty śluz, nabłonek i tkanka limfatyczna.";
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={opis}
      fontFamily={FONT}
    >
      {widok === "zapalenie" ? <Zapalenie /> : <Jelito />}
    </SvgStage>
  );
}
