/**
 * Pierścień benzenowy z podstawnikiem: gdzie wejdzie drugi podstawnik i co robi toluen z bromem (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcja `benzen-toluen-wplyw-kierujacy-i-odroznianie-weglowodorow`.
 *
 * Dwa widoki (`widok`):
 * 1. "kierowanie" – pierścień z podstawnikiem przy C1 (`podstawnik`: "CH3", "OH", "Cl", "NO2", "COOH" – jak w lekcji).
 *    Przy pozycjach 2–6 podpisy orto / meta / para. Kółka przy atomach C pierścienia pokazują, gdzie podstawnik
 *    zmienia gęstość elektronową: niebieskie δ− (podstawnik oddaje gęstość: +M dla –OH, +I dla –CH₃, wolne pary –Cl)
 *    albo różowe δ+ (podstawnik wyciąga gęstość: –NO₂, –COOH). `atak` – limonkowe strzałki E⁺ do pozycji, w które
 *    wchodzi elektrofil: orto i para (podstawniki I rodzaju) albo meta (II rodzaju). Pod spodem: kierunek,
 *    aktywacja / dezaktywacja względem benzenu i mechanizm w jednym zdaniu (jak w tabeli lekcji; halogen to wyjątek:
 *    kieruje w orto i para, ale spowalnia reakcję).
 * 2. "toluen" – toluen + Br₂ w dwóch warunkach (`warunki`): "febr3" (katalizator FeBr₃, ciemność – substytucja
 *    elektrofilowa w pierścieniu, pozycje 2 i 4) albo "swiatlo" (hν, bez katalizatora – substytucja rodnikowa
 *    w grupie CH₃). `etap` 0 – substrat z wyróżnionym miejscem reakcji, 1 – produkty: 2-bromotoluen i 4-bromotoluen
 *    albo bromek benzylu C₆H₅CH₂Br; pod spodem równanie i typ reakcji.
 * Umowność: atomy H pierścienia rysowane tylko w widoku „toluen”; kółka gęstości są jakościowe.
 *
 * Elementy (`parts`): "pierscien", "podstawnik", "pozycje", "atak", "opis", "lancuch-boczny", "produkt", "rownanie".
 * Klucze stanu (`controls` / `state` / `params`):
 *   widok ("kierowanie"), podstawnik ("CH3"), atak (false), warunki ("febr3"), etap (0).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor } from "./svg-wspolne";
import { Tx } from "./wieza-destylacyjna-i-spalanie-wspolne";

const VB = "0 0 600 600";
const KAT = [90, 30, -30, -90, -150, 150]; // pozycje 1–6, 1 u góry, dalej zgodnie z ruchem wskazówek zegara
const NAZWA_POZ = ["", "orto", "meta", "para", "meta", "orto"];

interface Podst {
  wzor: string;
  rodzaj: "I" | "II";
  aktywuje: boolean;
  mech: string;
}
const PODST: Record<string, Podst> = {
  CH3: { wzor: "CH3", rodzaj: "I", aktywuje: true, mech: "grupa alkilowa oddaje gęstość (+I)" },
  OH: { wzor: "OH", rodzaj: "I", aktywuje: true, mech: "wolna para O wchodzi do pierścienia (+M)" },
  Cl: { wzor: "Cl", rodzaj: "I", aktywuje: false, mech: "wyciąga gęstość (−I); wolne pary – o i p" },
  NO2: { wzor: "NO2", rodzaj: "II", aktywuje: false, mech: "wyciąga gęstość z pozycji orto i para" },
  COOH: { wzor: "COOH", rodzaj: "II", aktywuje: false, mech: "wyciąga gęstość z pozycji orto i para" },
};

function wierzcholek(cx: number, cy: number, R: number, i: number): [number, number] {
  const a = (KAT[i]! * Math.PI) / 180;
  return [cx + R * Math.cos(a), cy - R * Math.sin(a)];
}

function Pierscien({ cx, cy, R, op = 1 }: { cx: number; cy: number; R: number; op?: number }) {
  const pts = KAT.map((_, i) => wierzcholek(cx, cy, R, i));
  return (
    <g opacity={op}>
      <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.75)" strokeWidth={3.2} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={R * 0.6} fill="none" stroke="#a08bff" strokeWidth={2.6} opacity={0.85} />
    </g>
  );
}

function Strz({ x1, y1, x2, y2, kol, w = 3 }: { x1: number; y1: number; x2: number; y2: number; kol: string; w?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const g = 12;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * g} y2={y2 - uy * g} stroke={kol} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${x2 - ux * g - uy * 6.5},${y2 - uy * g + ux * 6.5} L${x2 - ux * g + uy * 6.5},${y2 - uy * g - ux * 6.5} Z`} fill={kol} />
    </g>
  );
}

/** podstawnik na pozycji i (wiązanie na zewnątrz pierścienia + wzór) */
function NaPozycji({ cx, cy, R, i, s, kol = C.text, size = 30, dl = 46 }: { cx: number; cy: number; R: number; i: number; s: string; kol?: string; size?: number; dl?: number }) {
  const a = (KAT[i]! * Math.PI) / 180;
  const [x0, y0] = wierzcholek(cx, cy, R, i);
  const x1 = x0 + Math.cos(a) * dl;
  const y1 = y0 - Math.sin(a) * dl;
  const lx = x0 + Math.cos(a) * (dl + size * 0.62);
  const ly = y0 - Math.sin(a) * (dl + size * 0.62) + size * 0.35;
  return (
    <g>
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="rgba(255,255,255,0.75)" strokeWidth={3} />
      <Wzor x={lx} y={ly} s={s} size={size} anchor={Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end"} color={kol} weight={700} />
    </g>
  );
}

/* ───────────────────────── widok: kierowanie ───────────────────────── */

function Kierowanie({ klucz, atak }: { klucz: string; atak: boolean }) {
  const p = PODST[klucz] ?? PODST.CH3!;
  const cx = 300;
  const cy = 262;
  const R = 92;
  const op = p.rodzaj === "I";
  const cele = op ? [1, 3, 5] : [2, 4];
  const kolGest = op ? C.minus : C.plus;
  const elementy: ReactElement[] = [];
  // gęstość elektronowa przy orto i para
  [1, 3, 5].forEach((i) => {
    const [x, y] = wierzcholek(cx, cy, R, i);
    elementy.push(
      <g key={`g${i}`}>
        <circle cx={x} cy={y} r={17} fill={kolGest} opacity={0.32} />
        <circle cx={x} cy={y} r={17} fill="none" stroke={kolGest} strokeWidth={2} />
      </g>,
    );
  });
  const podpisy: ReactElement[] = [];
  for (let i = 1; i < 6; i++) {
    const a = (KAT[i]! * Math.PI) / 180;
    const [x, y] = wierzcholek(cx, cy, R + (i === 3 ? 40 : 34), i);
    const anchor = Math.abs(Math.cos(a)) < 0.2 ? "middle" : Math.cos(a) > 0 ? "start" : "end";
    const dy = i === 3 ? 30 : 8;
    const [vx, vy] = wierzcholek(cx, cy, R, i);
    const zn = [1, 3, 5].includes(i) ? (op ? "δ−" : "δ+") : "";
    podpisy.push(
      <g key={`p${i}`}>
        <text x={x} y={y + dy} textAnchor={anchor} fontSize={23} fill={C.muted} fontFamily={FONT}>
          {i + 1} {NAZWA_POZ[i]}
        </text>
        {zn && (
          <text x={vx} y={vy + 7} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {zn}
          </text>
        )}
      </g>,
    );
  }
  const strzalki = atak
    ? cele.map((i) => {
        // strzałka przychodzi z boku (kąt +24°), żeby nie przecinać podpisu pozycji
        const a = ((KAT[i]! + 24) * Math.PI) / 180;
        const [vx, vy] = wierzcholek(cx, cy, R, i);
        const x1 = cx + Math.cos(a) * (R + 92);
        const y1 = cy - Math.sin(a) * (R + 92);
        const d = Math.hypot(x1 - vx, y1 - vy);
        const x0 = vx + ((x1 - vx) / d) * 21;
        const y0 = vy + ((y1 - vy) / d) * 21;
        const ux = (x1 - vx) / d;
        const uy = (y1 - vy) / d;
        return (
          <g key={`e${i}`}>
            <Strz x1={x1} y1={y1} x2={x0} y2={y0} kol={C.accent} />
            <text x={x1 + ux * 8} y={y1 + uy * 8 + 8} textAnchor={ux > 0.3 ? "start" : ux < -0.3 ? "end" : "middle"} fontSize={23} fontWeight={750} fill={C.accent} fontFamily={FONT}>
              E⁺
            </text>
          </g>
        );
      })
    : [];
  return (
    <g>
      <text x={300} y={44} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.text} fontFamily={FONT}>
        podstawnik {p.rodzaj} rodzaju
      </text>
      <SvgPart id="pierscien" anchor={[cx, cy]}>
        <Pierscien cx={cx} cy={cy} R={R} />
      </SvgPart>
      <SvgPart id="podstawnik" anchor={[cx + 70, cy - R - 60]}>
        <NaPozycji cx={cx} cy={cy} R={R} i={0} s={p.wzor} kol={C.text} size={32} />
      </SvgPart>
      <SvgPart id="pozycje" anchor={[46, cy + 30]}>
        {elementy}
        {podpisy}
      </SvgPart>
      <SvgPart id="atak" anchor={[cx + R + 96, cy + 112]}>
        {strzalki}
      </SvgPart>
      <SvgPart id="opis" anchor={[578, 470]}>
        <text x={30} y={472} fontSize={26} fontWeight={750} fill={C.accent} fontFamily={FONT}>
          {op ? "kieruje w pozycje orto i para" : "kieruje w pozycję meta"}
        </text>
        <text x={30} y={510} fontSize={23} fill={p.aktywuje ? C.text : C.plus} fontFamily={FONT}>
          {p.aktywuje ? "aktywuje: szybciej niż benzen" : "dezaktywuje: wolniej niż benzen"}
        </text>
        <text x={30} y={546} fontSize={23} fill={C.muted} fontFamily={FONT}>
          {p.mech}
        </text>
        <text x={30} y={582} fontSize={21} fill={C.dim} fontFamily={FONT}>
          {op ? "δ− – więcej gęstości elektronowej" : "δ+ – mniej gęstości; meta zubożone najmniej"}
        </text>
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── widok: toluen ───────────────────────── */

function Toluen({ warunki, etap }: { warunki: string; etap: number }) {
  const febr3 = warunki !== "swiatlo";
  const t = etap;
  const pokazProdukt = t > 0.5;
  const R = 78;
  const els: ReactElement[] = [];
  if (!pokazProdukt) {
    const cx = 300;
    const cy = 250;
    // atomy H pierścienia
    for (let i = 1; i < 6; i++) {
      const cel = febr3 && (i === 1 || i === 3 || i === 5);
      const [x, y] = wierzcholek(cx, cy, R + 30, i);
      els.push(
        <g key={`h${i}`}>
          {cel && <circle cx={x} cy={y} r={19} fill="none" stroke={C.accent} strokeWidth={3} />}
          <text x={x} y={y + 8} textAnchor="middle" fontSize={23} fontWeight={650} fill={cel ? C.accent : C.muted} fontFamily={FONT}>
            H
          </text>
        </g>,
      );
    }
    for (let i = 1; i < 6; i++) {
      const [x0, y0] = wierzcholek(cx, cy, R, i);
      const [x1, y1] = wierzcholek(cx, cy, R + 16, i);
      els.push(<line key={`b${i}`} x1={x0} y1={y0} x2={x1} y2={y1} stroke="rgba(255,255,255,0.45)" strokeWidth={2} />);
    }
    return (
      <g>
        <SvgPart id="pierscien" anchor={[cx - R - 70, cy + 60]}>
          <Pierscien cx={cx} cy={cy} R={R} />
          {els}
        </SvgPart>
        <SvgPart id="lancuch-boczny" anchor={[cx + 80, cy - R - 60]}>
          {!febr3 && <rect x={cx - 44} y={cy - R - 82} width={88} height={48} rx={14} fill="none" stroke={C.accent} strokeWidth={3} />}
          <NaPozycji cx={cx} cy={cy} R={R} i={0} s="CH3" kol={!febr3 ? C.accent : C.text} size={30} dl={40} />
        </SvgPart>
        <text x={300} y={420} textAnchor="middle" fontSize={23} fill={C.muted} fontFamily={FONT}>
          {febr3 ? "Br wejdzie w miejsce H: pozycja 2 albo 4" : "Br zastąpi atom H grupy CH₃"}
        </text>
      </g>
    );
  }
  const produkty: ReactElement[] = febr3
    ? [
        <g key="o">
          <Pierscien cx={160} cy={262} R={62} />
          <NaPozycji cx={160} cy={262} R={62} i={0} s="CH3" size={26} dl={34} />
          <NaPozycji cx={160} cy={262} R={62} i={1} s="Br" kol={C.accent} size={28} dl={34} />
          <text x={160} y={398} textAnchor="middle" fontSize={23} fontWeight={650} fill={C.text} fontFamily={FONT}>
            2-bromotoluen
          </text>
        </g>,
        <text key="lub" x={300} y={270} textAnchor="middle" fontSize={24} fill={C.muted} fontFamily={FONT}>
          i
        </text>,
        <g key="p">
          <Pierscien cx={432} cy={242} R={62} />
          <NaPozycji cx={432} cy={242} R={62} i={0} s="CH3" size={26} dl={34} />
          <NaPozycji cx={432} cy={242} R={62} i={3} s="Br" kol={C.accent} size={28} dl={30} />
          <text x={432} y={398} textAnchor="middle" fontSize={23} fontWeight={650} fill={C.text} fontFamily={FONT}>
            4-bromotoluen
          </text>
        </g>,
      ]
    : [
        <g key="b">
          <Pierscien cx={300} cy={270} R={74} />
          <NaPozycji cx={300} cy={270} R={74} i={0} s="CH2Br" kol={C.accent} size={30} dl={40} />
          <text x={300} y={402} textAnchor="middle" fontSize={23} fontWeight={650} fill={C.text} fontFamily={FONT}>
            bromek benzylu
          </text>
        </g>,
      ];
  return (
    <SvgPart id="produkt" anchor={[575, 140]}>
      {produkty}
    </SvgPart>
  );
}

export default function BenzenKierowanieIToluen() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "kierowanie"));
  const klucz = String(useSceneValue("podstawnik", "CH3"));
  const atak = !!useSceneValue("atak", false);
  const warunki = String(useSceneValue("warunki", "febr3"));
  const etapIn = Number(useSceneValue("etap", 0));
  const [etap = 0] = useTween([etapIn >= 1 ? 1 : 0], 6, scene.motion > 0);

  if (widok !== "toluen")
    return (
      <SvgStage viewBox={VB} role="img" aria-label={`Benzen z podstawnikiem ${klucz}: ${(PODST[klucz] ?? PODST.CH3!).rodzaj === "I" ? "kieruje w orto i para" : "kieruje w meta"}.`}>
        <Kierowanie klucz={klucz} atak={atak} />
      </SvgStage>
    );

  const febr3 = warunki !== "swiatlo";
  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Toluen i brom ${febr3 ? "z katalizatorem FeBr₃" : "na świetle"}: ${febr3 ? "substytucja w pierścieniu" : "substytucja w grupie CH₃"}.`}>
      <text x={300} y={44} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.text} fontFamily={FONT}>
        toluen + Br₂: {febr3 ? "FeBr₃, ciemność" : "światło (hν)"}
      </text>
      <Toluen warunki={warunki} etap={etap} />
      <SvgPart id="rownanie" anchor={[578, 478]}>
        <Tx x={300} y={486} s={febr3 ? "C_{6}H_{5}CH_{3} + Br_{2} → BrC_{6}H_{4}CH_{3} + HBr" : "C_{6}H_{5}CH_{3} + Br_{2} → C_{6}H_{5}CH_{2}Br + HBr"} size={25} anchor="middle" weight={600} />
        <text x={300} y={530} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          {febr3 ? "SE w pierścieniu (orto i para)" : "SR w grupie CH₃ (łańcuch boczny)"}
        </text>
        <text x={300} y={566} textAnchor="middle" fontSize={21} fill={C.muted} fontFamily={FONT}>
          {febr3 ? "grupa CH₃ (I rodzaju) kieruje w orto i para" : "pierścień stabilizuje rodnik benzylowy"}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
