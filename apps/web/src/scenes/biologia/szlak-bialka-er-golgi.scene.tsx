/**
 * Szlak białka wydzielniczego (2D, SVG): fragment komórki od jądra (lewy dolny róg) do błony komórkowej (góra).
 * zespół: B2
 *
 * Droga jednej cząsteczki białka (np. insuliny) – `etap`:
 *   0  mRNA wychodzi z jądra przez por i dociera do rybosomu na szorstkim retikulum (RER),
 *   1  rybosom buduje łańcuch i wsuwa go do wnętrza cysterny RER; tam łańcuch zwija się w kształt 3D,
 *   2  fragment błony RER z białkiem odrywa się jako pęcherzyk transportowy i płynie do strony cis aparatu Golgiego,
 *   3  białko przechodzi przez cysterny aparatu Golgiego od strony cis do trans; enzymy dołączają reszty cukrowe,
 *   4  po stronie trans białko zostaje zapakowane w pęcherzyk wydzielniczy, który wędruje do błony komórkowej,
 *   5  egzocytoza: błona pęcherzyka zlewa się z błoną komórkową, białko wychodzi poza komórkę.
 * Białko cały czas jest wewnątrz błon (cysterna → pęcherzyk → cysterna → pęcherzyk) – nie dotyka cytozolu.
 * Przejście między etapami trwa ok. 1,3 s i samo staje. `odtwarzaj` przesuwa `etap` co ok. 1,8 s do końca
 * (ten sam przełącznik zatrzymuje). Proporcje umowne: organelle i cząsteczki są dużo większe niż naprawdę,
 * białko to 5 koralików, reszty cukrowe – 2 zielone kulki.
 *
 * Elementy (id → YAML `parts`): "jadro", "mrna", "rybosom", "rer", "pecherzyk-transportowy", "golgi",
 *   "pecherzyk-wydzielniczy", "blona", "bialko".
 * Stan (`controls` / `state` / `params`):
 *   etap      (0)     – 0…5 (suwak w `controls` – odtwarzanie przesuwa go samo),
 *   odtwarzaj (false) – scena sama przechodzi kolejne etapy i staje na ostatnim,
 *   podpisy   (true)  – krótka nazwa etapu w prawym dolnym rogu (wyłącz w zagadkach).
 */
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, useAutoplay } from "./svg-wspolne";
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

/* jądro i retikulum – łuki wokół wspólnego środka */
const JX = 40;
const JY = 590;
const R_JADRA = 170;
const R_ER = [220, 265] as const;
const ER_OD = -80;
const ER_DO = -25;
const rad = (deg: number) => (deg * Math.PI) / 180;
const naLuku = (r: number, deg: number): P2 => [
  JX + r * Math.cos(rad(deg)),
  JY + r * Math.sin(rad(deg)),
];
const luk = (r: number, a0: number, a1: number) => {
  const p0 = naLuku(r, a0);
  const p1 = naLuku(r, a1);
  return `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${r} ${r} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
};

/* aparat Golgiego: stos czterech cystern, obrócony tak, że strona cis patrzy na retikulum */
const GX = 372;
const GY = 250;
const G_KAT = 40;
const zGolgiego = (x: number, y: number): P2 => {
  const c = Math.cos(rad(G_KAT));
  const s = Math.sin(rad(G_KAT));
  return [GX + x * c - y * s, GY + x * s + y * c];
};

const Y_BLONY = 76;
const X_WYJSCIA = 474;

/* punkty drogi białka */
const RYBOSOM = naLuku(R_ER[1] + 19, -40);
const W_ER_A = naLuku(R_ER[1], -40);
const W_ER_B = naLuku(R_ER[1], -52);
const PACZEK = naLuku(R_ER[1] + 26, -52);
const PRZED_CIS: P2 = [318, 304];
const CIS = zGolgiego(0, 39);
const TRANS = zGolgiego(0, -39);
const ZA_TRANS = zGolgiego(0, -70);
const POD_BLONA: P2 = [X_WYJSCIA - 4, Y_BLONY + 40];
const POZA: P2 = [X_WYJSCIA + 6, 30];

const NAZWY = [
  "mRNA dociera do rybosomu",
  "rybosom buduje białko w RER",
  "pęcherzyk transportowy",
  "Golgi: dołączanie cukrów",
  "pęcherzyk wydzielniczy",
  "egzocytoza",
];

/** Środek białka dla ciągłego etapu e ∈ [0, 5]. */
function gdzieBialko(e: number): P2 {
  if (e <= 1) return naDrodze([W_ER_A, W_ER_B], e);
  if (e <= 2) return naDrodze([W_ER_B, PACZEK, PRZED_CIS], e - 1);
  if (e <= 3)
    return naDrodze(
      [PRZED_CIS, CIS, zGolgiego(0, 13), zGolgiego(0, -13), TRANS],
      e - 2,
    );
  if (e <= 4) return naDrodze([TRANS, ZA_TRANS, POD_BLONA], e - 3);
  return naDrodze([POD_BLONA, [X_WYJSCIA, Y_BLONY + 6], POZA], e - 4);
}

/* zwinięte białko: 5 koralików wokół środka */
const KLEBEK: P2[] = [
  [-7, -5],
  [5, -8],
  [9, 3],
  [-1, 8],
  [-9, 5],
];

function Bialko({ e }: { e: number }) {
  const [cx, cy] = gdzieBialko(e);
  const ile = e <= 0.02 ? 0 : Math.min(5, Math.ceil(e * 5.01));
  const zwiniecie = smooth((e - 0.75) / 0.25);
  const cukry = [smooth((e - 2.35) / 0.2), smooth((e - 2.7) / 0.2)];
  return (
    <g>
      {Array.from({ length: ile }, (_, k) => {
        // łańcuch rośnie od rybosomu w głąb cysterny: najstarszy koralik jest najdalej
        const wiek = ile - 1 - k;
        const lancuch = naDrodze(
          [W_ER_A, W_ER_B],
          clamp((wiek + 1) / 5, 0, 1) * 0.9,
        );
        const kl = KLEBEK[k]!;
        const x = lerp(lancuch[0], cx + kl[0], zwiniecie);
        const y = lerp(lancuch[1], cy + kl[1], zwiniecie);
        return (
          <circle
            key={k}
            cx={x}
            cy={y}
            r={6}
            fill={Z.bialkoLancuch}
            stroke="#1d1b2c"
            strokeWidth={1.2}
          />
        );
      })}
      {cukry.map((a, k) =>
        a > 0 ? (
          <g key={k} opacity={a}>
            <line
              x1={cx + (k ? 9 : -8)}
              y1={cy + (k ? 4 : -6)}
              x2={cx + (k ? 17 : -15)}
              y2={cy + (k ? 9 : -13)}
              stroke={Z.cukier}
              strokeWidth={2.5}
            />
            <circle
              cx={cx + (k ? 19 : -17)}
              cy={cy + (k ? 10 : -15)}
              r={5.5}
              fill={Z.cukier}
            />
          </g>
        ) : null,
      )}
    </g>
  );
}

function Pecherzyk({ p, r = 22, kolor }: { p: P2; r?: number; kolor: string }) {
  return (
    <circle
      cx={p[0]}
      cy={p[1]}
      r={r}
      fill="#1d1b2c"
      fillOpacity={0.9}
      stroke={kolor}
      strokeWidth={4}
    />
  );
}

export default function SzlakBialkaErGolgi() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 5);
  const podpisy = !!useSceneValue("podpisy", true);
  useAutoplay("odtwarzaj", "etap", etap, { min: 0, max: 5, inc: 1, ms: 1800 });
  const e = useTween(etap, 1.3, scene.motion > 0);
  const pos = gdzieBialko(e);

  const transportowy = e > 1.5 && e < 2.12;
  const wydzielniczy = e > 3.2 && e < 4.45;
  const zlanie = clamp((e - 4.4) / 0.6, 0, 1); // 0 – błona gładka, pęcherzyk się zlewa, 1 – wtopiony
  const rUjscia = 22 * (1 - smooth(zlanie)) * (e > 4.4 ? 1 : 0);

  /* rybosomy na obu powierzchniach cystern RER */
  const rybosomy: P2[] = [];
  R_ER.forEach((r) => {
    for (let a = ER_OD + 5; a <= ER_DO - 3; a += 7) {
      rybosomy.push(naLuku(r + 17, a + 2), naLuku(r - 17, a - 1));
    }
  });

  const pory = [-62, -38, -14].map((a) => naLuku(R_JADRA, a));
  const por = naLuku(R_JADRA, -14);

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Szlak białka wydzielniczego, etap ${etap + 1} z 6: ${NAZWY[etap]}.`}
      fontFamily={FONT}
    >
      {/* cytozol */}
      <rect
        x={0}
        y={Y_BLONY}
        width={W}
        height={H - Y_BLONY}
        fill="rgba(255,255,255,0.025)"
      />

      {/* błona komórkowa z ujściem pęcherzyka przy egzocytozie */}
      <SvgPart id="blona" anchor={[110, Y_BLONY]}>
        <path
          d={
            rUjscia > 1
              ? `M0 ${Y_BLONY} H${X_WYJSCIA - rUjscia} a${rUjscia} ${rUjscia} 0 0 0 ${2 * rUjscia} 0 H${W}`
              : `M0 ${Y_BLONY} H${W}`
          }
          fill="none"
          stroke={Z.blona}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <Napis x={20} y={44} size={FS} color={B.dim}>
          na zewnątrz komórki
        </Napis>
      </SvgPart>

      {/* jądro z porami */}
      <SvgPart id="jadro" anchor={[96, 520]}>
        <circle
          cx={JX}
          cy={JY}
          r={R_JADRA}
          fill={Z.jadro}
          fillOpacity={0.28}
          stroke={Z.jadro}
          strokeWidth={7}
        />
        {pory.map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={8}
            fill="#1d1b2c"
            stroke={Z.jadro}
            strokeWidth={2.5}
          />
        ))}
        <Napis x={50} y={566} size={FS} color={B.text}>
          jądro
        </Napis>
      </SvgPart>

      {/* mRNA: falista nić z pora jądrowego do rybosomu */}
      <SvgPart id="mrna" anchor={[262, 520]}>
        <path
          d={`M${por[0]} ${por[1]} q30 -6 44 -34 t26 -52 t${(RYBOSOM[0] - por[0] - 70).toFixed(1)} ${(RYBOSOM[1] - por[1] + 86).toFixed(1)}`}
          fill="none"
          stroke={B.pink}
          strokeWidth={3.5}
          strokeDasharray="7 5"
          strokeLinecap="round"
          opacity={0.5 + 0.5 * (1 - clamp(e - 1, 0, 1))}
        />
      </SvgPart>

      {/* szorstkie retikulum: dwie cysterny (błona + wnętrze) i rybosomy */}
      <SvgPart id="rer" anchor={naLuku(R_ER[0], -70) as [number, number]}>
        {R_ER.map((r) => (
          <g key={r}>
            <path
              d={luk(r, ER_OD, ER_DO)}
              fill="none"
              stroke={Z.er}
              strokeWidth={26}
              strokeLinecap="round"
            />
            <path
              d={luk(r, ER_OD, ER_DO)}
              fill="none"
              stroke="#1d1b2c"
              strokeWidth={18}
              strokeLinecap="round"
            />
          </g>
        ))}
        {rybosomy.map((p, i) => (
          <circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={4.5}
            fill={Z.rybosom}
            opacity={0.75}
          />
        ))}
        {/* pączkujący pęcherzyk – wybrzuszenie błony RER */}
        {e > 1.05 && e <= 1.5 && (
          <circle
            cx={PACZEK[0]}
            cy={PACZEK[1]}
            r={20}
            fill="#1d1b2c"
            stroke={Z.er}
            strokeWidth={4}
          />
        )}
      </SvgPart>

      {/* rybosom, na którym powstaje śledzone białko */}
      <SvgPart id="rybosom" anchor={[RYBOSOM[0] + 34, RYBOSOM[1] + 22]}>
        <ellipse
          cx={RYBOSOM[0]}
          cy={RYBOSOM[1]}
          rx={15}
          ry={11}
          fill={Z.rybosom}
          transform={`rotate(-40 ${RYBOSOM[0]} ${RYBOSOM[1]})`}
        />
        <ellipse
          cx={RYBOSOM[0] + 8}
          cy={RYBOSOM[1] + 9}
          rx={10}
          ry={7}
          fill={Z.rybosom}
          fillOpacity={0.8}
          transform={`rotate(-40 ${RYBOSOM[0] + 8} ${RYBOSOM[1] + 9})`}
        />
      </SvgPart>

      {/* aparat Golgiego */}
      <SvgPart id="golgi" anchor={zGolgiego(96, 0) as [number, number]}>
        <g transform={`translate(${GX} ${GY}) rotate(${G_KAT})`}>
          {[39, 13, -13, -39].map((y, i) => (
            <g key={y}>
              <path
                d={`M${-78 + i * 5} ${y} q${78 - i * 5} 16 ${156 - i * 10} 0`}
                fill="none"
                stroke={Z.golgi}
                strokeWidth={19}
                strokeLinecap="round"
              />
              <path
                d={`M${-78 + i * 5} ${y} q${78 - i * 5} 16 ${156 - i * 10} 0`}
                fill="none"
                stroke="#1d1b2c"
                strokeWidth={12}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        <Napis
          x={zGolgiego(-112, 62)[0]}
          y={zGolgiego(-112, 62)[1]}
          anchor="middle"
          size={FS - 2}
          color={B.muted}
        >
          cis
        </Napis>
        <Napis
          x={zGolgiego(-96, -44)[0]}
          y={zGolgiego(-96, -44)[1]}
          anchor="middle"
          size={FS - 2}
          color={B.muted}
        >
          trans
        </Napis>
      </SvgPart>

      {/* pęcherzyki: stałe (w komórce jest ich wiele) i ten, który wiezie śledzone białko */}
      <SvgPart id="pecherzyk-transportowy" anchor={[352, 390]}>
        <Pecherzyk p={[322, 388]} r={16} kolor={Z.er} />
        {transportowy && <Pecherzyk p={pos} kolor={Z.er} />}
      </SvgPart>
      <SvgPart id="pecherzyk-wydzielniczy" anchor={[540, 196]}>
        <Pecherzyk p={[512, 190]} r={18} kolor={Z.golgi} />
        {wydzielniczy && <Pecherzyk p={pos} r={24} kolor={Z.golgi} />}
      </SvgPart>

      <SvgPart id="bialko">
        <Bialko e={e} />
      </SvgPart>

      {podpisy && (
        <g pointerEvents="none">
          <Napis x={W - 20} y={548} anchor="end" size={FS - 1} color={B.dim}>
            {`etap ${etap + 1} z 6`}
          </Napis>
          <Napis
            x={W - 20}
            y={578}
            anchor="end"
            size={FS}
            weight={700}
            color={B.accent}
          >
            {NAZWY[etap]}
          </Napis>
        </g>
      )}
    </SvgStage>
  );
}
