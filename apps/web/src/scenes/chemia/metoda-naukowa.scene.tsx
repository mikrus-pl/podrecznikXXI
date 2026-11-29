/**
 * Hipoteza kontra pomiar (SVG, bez three.js) – chemia kl. I LO, dwie lekcje o myśleniu naukowym.
 *
 *   widok "waga"   – lekcja „Wiedza naukowa i mity”: waga, która pokonała flogiston. Magnez (0,24 g) prażony
 *                    w otwartym tyglu albo w szczelnie zamkniętej kolbie z powietrzem (1 l, ok. 1,2 g powietrza).
 *                    Teoria flogistonu przewiduje ubytek masy; waga pokazuje wzrost o masę związanego tlenu
 *                    (2 Mg + O₂ → 2 MgO, M: Mg 24, O 16 → 0,24 g Mg wiąże 0,16 g tlenu, powstaje 0,40 g MgO),
 *                    a w układzie zamkniętym masa się nie zmienia (kolba 180,00 g + 1,20 g + 0,24 g = 181,44 g).
 *                    Drobiny powietrza w kolbie są umowne (22 N₂, 7 O₂; po prażeniu ubywa 4 z 7 O₂ ≈ 0,16 z 0,28 g).
 *   widok "wykres" – lekcja „Błędy poznawcze w mediach”, przypadek 4: wykres zgłoszeń alergii. Przełączniki:
 *                    oś pionowa ucięta (od 970) albo od zera; trzy wybrane lata (2019, 2020, 2022) albo pełna
 *                    seria 2016–2024; kontekst (nowe poradnie w 2020 r.). Liczby z lekcji: 2017 – 1035, 2019 – 985,
 *                    2020 – 1000, 2022 – 1020, 2023 – 965; pozostałe lata to wartości przykładowe z przedziału
 *                    960–1040 podanego w lekcji. Porównanie (procent wzrostu, stosunek wysokości słupków) jest liczone.
 *
 * Elementy (id → YAML `parts`): waga – "naczynie", "metal", "powietrze", "waga", "przewidywanie", "pomiar";
 *   wykres – "os-pionowa", "slupki", "barwnik", "porownanie".
 * Stan (`params` / `state` / `controls`):
 *   widok     "waga" | "wykres"                  (domyślnie "waga")
 *   naczynie  "otwarte" | "zamkniete"            ("otwarte")
 *   etap      "przed" | "po"                     ("przed")
 *   hipoteza  pokaż przewidywanie flogistonu     (false)
 *   os        "ucieta" | "zero"                  ("ucieta")
 *   lata      "wybrane" | "wszystkie"            ("wybrane")
 *   kontekst  pokaż, co jeszcze zmieniło się w 2020 r. (false)
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { C, FONT, fmt, kolorPierwiastka, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const FS = 16.5;

/* ───────────────────────── waga ───────────────────────── */

const M_MG = 0.24; // g
const M_TLENU = (M_MG * 16) / 24; // g tlenu związanego przez magnez (Mg : O = 24 : 16)
const M_KOLBY = 180.0; // g – szkło z korkiem
const M_POWIETRZA = 1.2; // g – 1 l powietrza

function Waga({ W, zamkniete, po, hipoteza }: { W: number; zamkniete: boolean; po: boolean; hipoteza: boolean }) {
  const cx = W / 2;
  const cy = 158;
  const drobiny = useMemo(() => {
    const rnd = seeded(41);
    const out: { x: number; y: number; a: number; o2: boolean }[] = [];
    let proby = 0;
    while (out.length < 29 && proby++ < 4000) {
      const x = (rnd() * 2 - 1) * 62;
      const y = (rnd() * 2 - 1) * 62;
      if (x * x + y * y > 62 * 62 || y > 34) continue;
      if (out.some((d) => Math.hypot(d.x - x, d.y - y) < 17)) continue;
      out.push({ x, y, a: rnd() * Math.PI, o2: out.length % 4 === 0 && out.length < 28 });
    }
    return out;
  }, []);
  let nrO2 = 0;
  const przed = zamkniete ? M_KOLBY + M_POWIETRZA + M_MG : M_MG;
  const teraz = po && !zamkniete ? M_MG + M_TLENU : przed;
  const N2 = kolorPierwiastka("N");
  const O2 = kolorPierwiastka("O");

  return (
    <>
      <text x={cx} y={30} textAnchor="middle" fontSize={FS + 1} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {zamkniete ? "Zamknięta kolba" : "Otwarty tygiel"} – {po ? "po prażeniu" : "przed prażeniem"}
      </text>

      <SvgPart id="powietrze" anchor={[cx - 58, cy - 44]}>
        {drobiny.map((d, i) => {
          let ukryj = false;
          if (d.o2) {
            nrO2++;
            ukryj = zamkniete && po && nrO2 <= 4;
          }
          if (ukryj) return null;
          const dx = Math.cos(d.a) * 4.6;
          const dy = Math.sin(d.a) * 4.6;
          const k = d.o2 ? O2 : N2;
          return (
            <g key={i} opacity={zamkniete ? 1 : 0.75}>
              <circle cx={cx + d.x - dx} cy={cy + d.y - dy} r={5.2} fill={k} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
              <circle cx={cx + d.x + dx} cy={cy + d.y + dy} r={5.2} fill={k} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="naczynie" anchor={[cx + 66, cy - 40]}>
        {zamkniete ? (
          <>
            <path
              d={`M${cx - 15},${cy - 108} L${cx - 15},${cy - 74} A78,78 0 1 0 ${cx + 15},${cy - 74} L${cx + 15},${cy - 108}`}
              fill="rgba(220,230,255,0.04)"
              stroke={C.szklo}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <rect x={cx - 18} y={cy - 120} width={36} height={16} rx={4} fill={C.copper} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
          </>
        ) : (
          <path d={`M${cx - 52},${cy + 34} L${cx - 38},${cy + 78} L${cx + 38},${cy + 78} L${cx + 52},${cy + 34}`} fill="rgba(220,230,255,0.06)" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
        )}
      </SvgPart>

      <SvgPart id="metal" anchor={[cx - 44, cy + 62]}>
        {po ? (
          <path d={`M${cx - 30},${cy + 74} Q${cx - 18},${cy + 50} ${cx - 4},${cy + 60} Q${cx + 8},${cy + 46} ${cx + 30},${cy + 74} Z`} fill={C.osad} stroke="rgba(255,255,255,0.5)" strokeWidth={1} />
        ) : (
          <path d={`M${cx - 30},${cy + 70} q8,-16 15,0 t15,0 t15,0 t15,0`} fill="none" stroke={C.metal} strokeWidth={6} strokeLinecap="round" />
        )}
        <text x={cx + (zamkniete ? 90 : 62)} y={cy + 62} fontSize={15} fill={C.muted} fontFamily={FONT}>
          {po ? "biały proszek" : "magnez"}
        </text>
      </SvgPart>

      <SvgPart id="waga" anchor={[cx - 96, cy + 112]}>
        <rect x={cx - 92} y={cy + 80} width={184} height={7} rx={3} fill={C.metal} />
        <path d={`M${cx - 78},${cy + 87} L${cx + 78},${cy + 87} L${cx + 96},${cy + 138} L${cx - 96},${cy + 138} Z`} fill="rgba(185,192,230,0.14)" stroke={C.metal} strokeWidth={1.5} strokeLinejoin="round" />
        <rect x={cx - 62} y={cy + 96} width={124} height={34} rx={7} fill={C.ink} stroke={C.accent} strokeWidth={1.6} />
        <text x={cx} y={cy + 120} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {fmt(teraz, 2)} g
        </text>
      </SvgPart>

      {hipoteza && (
        <SvgPart id="przewidywanie" anchor={[22, 330]}>
          <text x={cx} y={326} textAnchor="middle" fontSize={15} fill={C.muted} fontFamily={FONT}>
            Przewidywanie teorii flogistonu:
          </text>
          <text x={cx} y={348} textAnchor="middle" fontSize={FS} fontWeight={600} fill={C.light} fontFamily={FONT}>
            {zamkniete ? "metal oddaje flogiston powietrzu w kolbie" : `metal traci flogiston → mniej niż ${fmt(M_MG, 2)} g`}
          </text>
        </SvgPart>
      )}
      <SvgPart id="pomiar" anchor={[22, 392]}>
        <text x={cx} y={384} textAnchor="middle" fontSize={FS} fontWeight={600} fill={C.text} fontFamily={FONT}>
          {po ? `Pomiar: ${fmt(przed, 2)} g → ${fmt(teraz, 2)} g` : `Pomiar przed prażeniem: ${fmt(przed, 2)} g`}
        </text>
        {po && (
          <text x={cx} y={410} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.accent} fontFamily={FONT}>
            {zamkniete ? "masa bez zmian – tlen przeszedł z powietrza do metalu" : `masa wzrosła o ${fmt(teraz - przed, 2)} g – tyle tlenu związał metal`}
          </text>
        )}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── wykres ───────────────────────── */

/** Zgłoszenia alergii; `wybrany` – lata pokazane na wykresie z internetu. */
const DANE: { rok: number; v: number; wybrany?: boolean }[] = [
  { rok: 2016, v: 1005 },
  { rok: 2017, v: 1035 },
  { rok: 2018, v: 975 },
  { rok: 2019, v: 985, wybrany: true },
  { rok: 2020, v: 1000, wybrany: true },
  { rok: 2021, v: 1010 },
  { rok: 2022, v: 1020, wybrany: true },
  { rok: 2023, v: 965 },
  { rok: 2024, v: 990 },
];
const A = DANE.find((d) => d.rok === 2019)!;
const B = DANE.find((d) => d.rok === 2022)!;

function Wykres({ W, ucieta, wszystkie, kontekst }: { W: number; ucieta: boolean; wszystkie: boolean; kontekst: boolean }) {
  const lista = wszystkie ? DANE : DANE.filter((d) => d.wybrany);
  const y0 = ucieta ? 970 : 0;
  const yMax = ucieta ? 1040 : 1100;
  const ticks = ucieta ? [970, 980, 990, 1000, 1010, 1020, 1030, 1040] : [0, 200, 400, 600, 800, 1000];
  const xl = 58;
  const xr = W - 14;
  const yt = 74;
  const yb = 312;
  const slot = (xr - xl) / lista.length;
  const bw = Math.min(64, slot * 0.62);
  const Y = (v: number) => yb - ((Math.max(v, y0) - y0) / (yMax - y0)) * (yb - yt);
  const iBarwnik = lista.findIndex((d) => d.rok >= 2020);
  const xBarwnik = xl + iBarwnik * slot;
  const wzrost = B.v - A.v;
  const stosunek = (B.v - y0) / (A.v - y0);
  const min = Math.min(...DANE.map((d) => d.v));
  const max = Math.max(...DANE.map((d) => d.v));

  return (
    <>
      <text x={W / 2} y={28} textAnchor="middle" fontSize={FS + 1} fontWeight={700} fill={C.text} fontFamily={FONT}>
        Zgłoszenia alergii w mieście
      </text>

      <SvgPart id="os-pionowa" anchor={[20, yt - 14]}>
        <rect x={0} y={yt - 12} width={xl} height={yb - yt + 24} fill="transparent" />
        <line x1={xl} y1={yt - 8} x2={xl} y2={yb} stroke={C.muted} strokeWidth={1.6} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={xl} y1={Y(t)} x2={xr} y2={Y(t)} stroke={C.line} strokeWidth={1} />
            <text x={xl - 7} y={Y(t) + 5} textAnchor="end" fontSize={14.5} fontWeight={t === y0 ? 700 : 500} fill={t === y0 ? (ucieta ? C.plus : C.text) : C.muted} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
        <line x1={xl} y1={yb} x2={xr} y2={yb} stroke={C.muted} strokeWidth={1.6} />
        {ucieta && <path d={`M${xl - 7},${yb + 9} l5,-4 l4,6 l5,-4`} fill="none" stroke={C.plus} strokeWidth={2} />}
      </SvgPart>

      <SvgPart id="slupki" anchor={[xr - 16, yt - 14]}>
        {lista.map((d, i) => {
          const x = xl + i * slot + (slot - bw) / 2;
          const y = Y(d.v);
          return (
            <g key={d.rok}>
              <rect x={x} y={y} width={bw} height={Math.max(1, yb - y)} rx={3} fill={d.wybrany ? C.violet : C.metal} fillOpacity={d.wybrany ? 0.95 : 0.45} />
              <text x={x + bw / 2} y={y - 6} textAnchor="middle" fontSize={14} fontWeight={600} fill={d.wybrany ? C.text : C.muted} fontFamily={FONT}>
                {d.v}
              </text>
              <text x={x + bw / 2} y={yb + 19} textAnchor="middle" fontSize={14} fill={d.wybrany ? C.text : C.muted} fontFamily={FONT}>
                {d.rok}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="barwnik" anchor={[xBarwnik, yt + 12]}>
        <line x1={xBarwnik} y1={yt - 14} x2={xBarwnik} y2={yb} stroke={C.light} strokeWidth={1.6} strokeDasharray="5 5" />
        <text x={xBarwnik + 6} y={yt - 22} fontSize={14.5} fontWeight={600} fill={C.light} fontFamily={FONT}>
          od 2020: barwnik X
        </text>
      </SvgPart>

      <SvgPart id="porownanie" anchor={[20, 362]}>
        <text x={W / 2} y={362} textAnchor="middle" fontSize={15} fill={C.text} fontFamily={FONT}>
          2019 → 2022: {A.v} → {B.v}, czyli +{wzrost} (ok. {fmt((wzrost / A.v) * 100, 1)}%)
        </text>
        <text x={W / 2} y={384} textAnchor="middle" fontSize={15} fontWeight={600} fill={ucieta ? C.plus : C.accent} fontFamily={FONT}>
          słupek 2022 jest {fmt(stosunek, stosunek > 2 ? 1 : 2)} razy wyższy niż słupek 2019
        </text>
        <text x={W / 2} y={406} textAnchor="middle" fontSize={15} fill={C.muted} fontFamily={FONT}>
          {wszystkie ? `lata 2016–2024: wahania od ${min} do ${max}` : `pokazano ${lista.length} z ${DANE.length} lat`}
        </text>
        {kontekst && (
          <text x={W / 2} y={428} textAnchor="middle" fontSize={15} fill={C.light} fontFamily={FONT}>
            2020: otwarto też 2 nowe poradnie alergologiczne
          </text>
        )}
      </SvgPart>
    </>
  );
}

export default function MetodaNaukowa() {
  const widok = String(useSceneValue("widok", "waga")) === "wykres" ? "wykres" : "waga";
  const zamkniete = String(useSceneValue("naczynie", "otwarte")) === "zamkniete";
  const po = String(useSceneValue("etap", "przed")) === "po";
  const hipoteza = !!useSceneValue("hipoteza", false);
  const ucieta = String(useSceneValue("os", "ucieta")) !== "zero";
  const wszystkie = String(useSceneValue("lata", "wybrane")) === "wszystkie";
  const kontekst = !!useSceneValue("kontekst", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 640);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "waga"
          ? `Magnez w ${zamkniete ? "zamkniętej kolbie" : "otwartym tyglu"} na wadze, ${po ? "po prażeniu" : "przed prażeniem"}.`
          : `Wykres słupkowy zgłoszeń alergii, oś pionowa ${ucieta ? "ucięta, zaczyna się od 970" : "od zera"}, ${wszystkie ? "lata 2016–2024" : "trzy wybrane lata"}.`
      }
    >
      {widok === "waga" ? <Waga W={W} zamkniete={zamkniete} po={po} hipoteza={hipoteza} /> : <Wykres W={W} ucieta={ucieta} wszystkie={wszystkie} kontekst={kontekst} />}
    </SvgStage>
  );
}
