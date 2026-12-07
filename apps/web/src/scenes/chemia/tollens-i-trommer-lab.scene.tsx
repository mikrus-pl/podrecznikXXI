// zespół: c4a
/**
 * Próby Tollensa i Trommera (SVG, bez three.js) – chemia LO kl. 4 (rozszerzona), lekcja
 * `aldehydy-i-ketony-proby-tollensa-i-trommera`.
 *
 * Statyw z dwiema probówkami, jak w doświadczeniu z lekcji: 1 – aldehyd (`substancja`: etanal albo metanal),
 * 2 – propanon (keton). Odczynnik (`proba`):
 *   "tollens" – bezbarwny odczynnik Tollensa ([Ag(NH₃)₂]⁺ i OH⁻), łaźnia wodna 50–60 °C. W probówce 1 na ściankach
 *               rośnie lustro srebrowe, probówka 2 zostaje bezbarwna i klarowna.
 *   "trommer" – świeży niebieski osad Cu(OH)₂ w nadmiarze NaOH, ogrzewanie w płomieniu. W probówce 1 osad przechodzi
 *               przez barwę żółtopomarańczową w ceglastoczerwony Cu₂O i opada; w probówce 2 zostaje niebieski.
 * Przycisk „Ogrzej” (pauza / dalej / od nowa) prowadzi przebieg; przy ograniczeniu ruchu od razu stan końcowy.
 * Lupa (z prawej): co dzieje się z grupą –CHO. Atom H przy węglu karbonylowym zastępuje O⁻ (–CHO → –COO⁻),
 * stopień utlenienia C rośnie z +1 do +3 (metanal: z 0 do +4, oba atomy H → CO₃²⁻); elektrony (2e⁻, przy metanalu
 * 4e⁻) przechodzą na jony metalu: Ag⁺ → Ag (lustro) albo Cu²⁺ → Cu⁺ (Cu₂O). Keton: przy C=O nie ma atomu H.
 * Na dole obserwacje i pełne równanie jonowe z lekcji (metanal – w nadmiarze odczynnika aż do CO₃²⁻).
 * Umowność: drobin kilka, a nie miliardy; probówki i płomień szkicowe.
 *
 * Elementy (`parts`): "probowka-aldehyd", "probowka-keton", "grzanie", "lupa-aldehyd", "lupa-keton", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   proba       ("tollens") – "tollens" | "trommer",
 *   substancja  ("etanal")  – "etanal" | "metanal" (probówka 1),
 *   etap        (0)         – 0: przed ogrzaniem, 1: stan po ogrzaniu (bez odtwarzania).
 */
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, FONT, Wiazanie, lerp, mieszajKolor } from "./svg-wspolne";
import { BARWA, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

const DUR = 7;
const SREBRO = "#d4d8e2";
const NIEBIESKI = BARWA.CuOH2;
const ZOLTY = "#e0a43a";
const CEGLASTY = "#b5462c";

/* probówki */
const TW = 62;
const TH = 208;
const TY = 108;
const TX = [54, 204] as const;
const POZ = 0.55;

/* lupa */
const LX = 312;
const CX = 414;
const CY = 182;

type Proba = "tollens" | "trommer";
type Subst = "etanal" | "metanal";

const ROWNANIA: Record<Proba, Record<Subst, [string[], string[]]>> = {
  tollens: {
    etanal: [
      ["CH3CHO", "+", "2[Ag(NH3)2]^+", "+", "3OH^-", "→"],
      ["CH3COO^-", "+", "2Ag↓", "+", "4NH3", "+", "2H2O"],
    ],
    metanal: [
      ["HCHO", "+", "4[Ag(NH3)2]^+", "+", "6OH^-", "→"],
      ["CO3^2-", "+", "4Ag↓", "+", "8NH3", "+", "4H2O"],
    ],
  },
  trommer: {
    etanal: [
      ["CH3CHO", "+", "2Cu(OH)2", "+", "OH^-", "→"],
      ["CH3COO^-", "+", "Cu2O↓", "+", "3H2O"],
    ],
    metanal: [
      ["HCHO", "+", "4Cu(OH)2", "+", "2OH^-", "→"],
      ["CO3^2-", "+", "2Cu2O↓", "+", "6H2O"],
    ],
  },
};

/** Barwa zawiesiny w probówce z aldehydem w próbie Trommera: niebieska → żółtopomarańczowa → ceglastoczerwona. */
function barwaTrommera(r: number): string {
  return r < 0.45 ? mieszajKolor(NIEBIESKI, ZOLTY, r / 0.45) : mieszajKolor(ZOLTY, CEGLASTY, (r - 0.45) / 0.55);
}

/** Płomień palnika pod probówką (kształt stały – migotania nie ma, płomień widać tylko w trakcie ogrzewania). */
function Plomien({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g opacity={a} pointerEvents="none">
      <path d={`M${x},${y} C${x - 13},${y + 12} ${x - 9},${y + 26} ${x},${y + 30} C${x + 9},${y + 26} ${x + 13},${y + 12} ${x},${y} Z`} fill={C.hot} fillOpacity={0.75} />
      <path d={`M${x},${y + 10} C${x - 6},${y + 17} ${x - 4},${y + 25} ${x},${y + 28} C${x + 4},${y + 25} ${x + 6},${y + 17} ${x},${y + 10} Z`} fill={C.light} />
    </g>
  );
}

/** Lustro srebrowe: warstwa metalu na wewnętrznej ściance probówki, od poziomu cieczy do dna. */
function Lustro({ x, a }: { x: number; a: number }) {
  if (a < 0.01) return null;
  const r = TW / 2;
  const dno = TY + TH;
  const top = dno - TH * 0.95 * POZ;
  const d = `M${x + 4},${top} L${x + 4},${dno - r} A${r - 4},${r - 4} 0 0 0 ${x + TW - 4},${dno - r} L${x + TW - 4},${top}`;
  return (
    <g opacity={a} pointerEvents="none">
      <path d={d} fill="none" stroke={SREBRO} strokeWidth={7} strokeLinejoin="round" />
      <path d={`M${x + 9},${top + 8} L${x + 9},${dno - r - 4}`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

export default function TollensITrommerLab() {
  const scene = useScene();
  const probaIn = String(useSceneValue("proba", "tollens"));
  const substIn = String(useSceneValue("substancja", "etanal"));
  const etap = Number(useSceneValue("etap", 0)) || 0;
  const anim = scene.motion > 0;

  const proba: Proba = probaIn === "trommer" ? "trommer" : "tollens";
  const subst: Subst = substIn === "metanal" ? "metanal" : "etanal";
  const tol = proba === "tollens";
  const met = subst === "metanal";

  const play = usePlay(`${proba}|${subst}|${etap}|${scene.step}`, DUR, anim);
  const p = play.faza === "idle" ? (etap >= 1 ? 1 : 0) : play.t / DUR;
  const grzeje = play.faza === "run" || play.faza === "pause";

  // przebieg: r – reakcja w probówce 1, s – opadanie osadu, e – przejście elektronów w lupie, q – produkt w lupie
  const r = smooth((p - 0.1) / 0.72);
  const s = smooth((p - 0.6) / 0.4);
  const e = smooth((p - 0.22) / 0.22);
  const q = smooth((p - 0.42) / 0.25);
  const koniec = p >= 0.98;

  const nMet = met ? 4 : 2;
  const [L1, L2] = ROWNANIA[proba][subst];

  // obserwacje
  const obs1 = tol
    ? r < 0.05
      ? "1: roztwór bezbarwny"
      : r < 0.95
        ? "1: na ściankach osadza się srebro"
        : "1: lustro srebrowe na ściankach"
    : r < 0.05
      ? "1: niebieski osad Cu(OH)₂"
      : r < 0.95
        ? "1: osad żółknie i pomarańczowieje"
        : "1: ceglastoczerwony osad Cu₂O";
  const obs2 = tol
    ? koniec
      ? "2: bez zmian – bezbarwny, klarowny"
      : "2: roztwór bezbarwny"
    : koniec
      ? "2: niebieski osad bez zmian"
      : "2: niebieski osad Cu(OH)₂";
  const bilans = tol
    ? met
      ? "C: 0 → +4, oddaje 4e⁻ · Ag: +1 → 0, 4 × 1e⁻"
      : "C: +1 → +3, oddaje 2e⁻ · Ag: +1 → 0, 2 × 1e⁻"
    : met
      ? "C: 0 → +4, oddaje 4e⁻ · Cu: +2 → +1, 4 × 1e⁻"
      : "C: +1 → +3, oddaje 2e⁻ · Cu: +2 → +1, 2 × 1e⁻";

  // probówki
  const t1Barwa = barwaTrommera(r);

  // lupa: atomy po lewej i prawej stronie węgla karbonylowego
  const lewyX = met ? CX - 52 : CX - 62;
  const prawyX = CX + 52;
  const hOdchodzi = (k: number) => ({ x: lerp(prawyX, prawyX + 16, k), y: lerp(CY, CY - 52, k) });

  // jony metalu: przed – w kolumnie, po – Ag na „ściance” albo Cu₂O
  const jony = Array.from({ length: nMet }, (_, i) => {
    const kol = met ? i % 2 : 0;
    const rz = met ? Math.floor(i / 2) : i;
    const x0 = met ? 516 + kol * 46 : 540;
    const y0 = met ? 128 + rz * 54 : 136 + rz * 58;
    // Tollens: jony zostają na miejscu i tracą ładunek (Ag⁺ → Ag); Trommer: pary Cu⁺ z jonem tlenkowym (Cu₂O)
    let x1 = x0;
    let y1 = y0;
    if (!tol) {
      const para = Math.floor(i / 2);
      x1 = 514 + (i % 2) * 60;
      y1 = met ? 132 + para * 64 : 150;
    }
    return { x: lerp(x0, x1, q), y: lerp(y0, y1, q) };
  });

  const opis = `Próba ${tol ? "Tollensa" : "Trommera"}: probówka 1 – ${subst}, probówka 2 – propanon. ${obs1}. ${obs2}.`;
  const label = play.faza === "idle" && etap >= 1 ? "Od nowa" : napisGuzika(play.faza, "Ogrzej", "Od nowa");

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <Guzik x={14} y={8} w={184} h={62} label={label} onClick={play.toggle} />
      <Tekst x={214} y={34} size={23} weight={700} color={C.text}>
        {tol ? "próba Tollensa" : "próba Trommera"}
      </Tekst>
      {tol ? (
        <Rownanie x={214} y={64} t={["[Ag(NH3)2]^+", ",", "OH^-", "· łaźnia 50–60 °C"]} size={21} color={C.muted} weight={500} />
      ) : (
        <Rownanie x={214} y={64} t={["Cu(OH)2", "w nadmiarze", "OH^-", "· palnik"]} size={21} color={C.muted} weight={500} />
      )}

      {/* ── ogrzewanie ── */}
      <SvgPart id="grzanie" anchor={[290, 310]}>
        {tol ? (
          <g>
            <rect x={28} y={226} width={268} height={104} rx={12} fill={C.woda} stroke={C.wodaBrzeg} strokeWidth={1.6} />
            <path d={`M22,220 L28,226 L28,318 Q28,330 40,330 L284,330 Q296,330 296,318 L296,226 L302,220`} fill="none" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            <rect x={28} y={322} width={268} height={30} fill="transparent" />
            {TX.map((x) => (
              <Plomien key={x} x={x + TW / 2} y={322} a={grzeje ? 1 : 0} />
            ))}
          </g>
        )}
        <Tekst x={162} y={372} anchor="middle" size={21} color={grzeje ? C.hot : C.muted}>
          {tol ? "łaźnia wodna 50–60 °C" : grzeje ? "ogrzewanie w płomieniu" : "palnik"}
        </Tekst>
      </SvgPart>

      {/* ── probówka 1: aldehyd ── */}
      <SvgPart id="probowka-aldehyd" anchor={[TX[0] - 16, TY + 20]}>
        <rect x={TX[0] - 8} y={TY - 28} width={TW + 16} height={TH + 30} fill="transparent" />
        {tol ? (
          <>
            <Probowka x={TX[0]} y={TY} w={TW} h={TH} poziom={POZ} barwa="#8a8f9e" krycie={0.35 * Math.sin(Math.PI * r)} />
            <Lustro x={TX[0]} a={r} />
          </>
        ) : (
          <Probowka
            x={TX[0]}
            y={TY}
            w={TW}
            h={TH}
            poziom={POZ}
            osadBarwa={t1Barwa}
            zawiesina={lerp(0.72, 0.32, s)}
            osad={lerp(0.1, 0.15, s)}
            wyglad={s > 0.5 ? "krystaliczny" : "galaretowaty"}
          />
        )}
        <Tekst x={TX[0] + TW / 2} y={TY - 12} anchor="middle" size={22} weight={700} color={C.accent}>
          {`1 · ${subst}`}
        </Tekst>
      </SvgPart>

      {/* ── probówka 2: keton ── */}
      <SvgPart id="probowka-keton" anchor={[TX[1] + TW + 16, TY + 20]}>
        <rect x={TX[1] - 8} y={TY - 28} width={TW + 16} height={TH + 30} fill="transparent" />
        {tol ? (
          <Probowka x={TX[1]} y={TY} w={TW} h={TH} poziom={POZ} />
        ) : (
          <Probowka x={TX[1]} y={TY} w={TW} h={TH} poziom={POZ} osadBarwa={NIEBIESKI} zawiesina={0.72} osad={0.1} wyglad="galaretowaty" />
        )}
        <Tekst x={TX[1] + TW / 2} y={TY - 12} anchor="middle" size={22} weight={700} color={C.text}>
          2 · propanon
        </Tekst>
      </SvgPart>

      {/* ── lupa: probówka 1 ── */}
      <rect x={LX} y={76} width={280} height={290} rx={14} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
      <SvgPart id="lupa-aldehyd" anchor={[LX + 262, 98]}>
        <rect x={LX} y={76} width={280} height={190} fill="transparent" />
        <Tekst x={LX + 14} y={104} size={21} weight={700} color={C.text}>
          {met ? "lupa 1: H–CHO" : "lupa 1: grupa –CHO"}
        </Tekst>
        {/* szkielet: C=O u góry */}
        <Wiazanie x1={CX} y1={CY} x2={CX} y2={CY - 50} krotnosc={2} />
        {/* lewa strona: CH₃ albo H (metanal: H → O⁻) */}
        {met ? (
          <>
            <Wiazanie x1={CX} y1={CY} x2={lewyX} y2={CY} />
            <Atom x={lewyX} y={CY} el="H" r={14} opacity={1 - q} />
            <Atom x={lewyX} y={CY} el="O" r={17} ladunek={-1} opacity={q} />
          </>
        ) : (
          <>
            <Wiazanie x1={CX} y1={CY} x2={lewyX + 26} y2={CY} />
            <rect x={lewyX - 28} y={CY - 17} width={56} height={34} rx={9} fill={C.ink} stroke={C.violet} strokeWidth={1.6} />
            <Rownanie x={lewyX} y={CY + 8} t={["CH3"]} size={20} anchor="middle" />
          </>
        )}
        {/* prawa strona: H → O⁻ */}
        <Wiazanie x1={CX} y1={CY} x2={prawyX} y2={CY} />
        <Atom x={hOdchodzi(q).x} y={hOdchodzi(q).y} el="H" r={14} opacity={1 - q} />
        <Atom x={prawyX} y={CY} el="O" r={17} ladunek={-1} opacity={q} />
        <Atom x={CX} y={CY - 50} el="O" r={17} />
        <Atom x={CX} y={CY} el="C" r={19} wyroznij={q > 0.5} />
        {/* stopień utlenienia węgla */}
        <rect x={CX - 30} y={CY + 26} width={60} height={30} rx={15} fill={C.ink} stroke={q > 0.5 ? C.accent : C.line} strokeWidth={1.6} />
        <Tekst x={CX} y={CY + 48} anchor="middle" size={21} weight={700} color={q > 0.5 ? C.accent : C.muted}>
          {met ? (q > 0.5 ? "+4" : "0") : q > 0.5 ? "+3" : "+1"}
        </Tekst>
        {/* elektrony */}
        {e > 0.01 && (
          <g opacity={e} pointerEvents="none">
            <path d={`M${CX + 16},${CY - 18} Q${(CX + 496) / 2},${CY - 96} ${tol ? 496 : 482},${CY - 44}`} fill="none" stroke={C.minus} strokeWidth={2.6} strokeDasharray="6 6" />
            <path d={`M${tol ? 496 : 482},${CY - 44} l-12,-4 l6,11 z`} fill={C.minus} />
            <Tekst x={(CX + 512) / 2 + 4} y={CY - 24} anchor="middle" size={21} weight={700} color={C.minus}>
              {`${nMet}e⁻`}
            </Tekst>
          </g>
        )}
        {/* jony metalu */}
        {!tol && q > 0.5 &&
          Array.from({ length: nMet / 2 }, (_, k) => {
            const a = jony[2 * k]!;
            const b = jony[2 * k + 1]!;
            return <Atom key={`o${k}`} x={(a.x + b.x) / 2} y={a.y} el="O" r={14} opacity={(q - 0.5) * 2} />;
          })}
        {jony.map((j, i) => (
          <Atom key={i} x={j.x} y={j.y} el={tol ? "Ag" : "Cu"} r={tol ? 16 : 15} ladunek={tol ? (q > 0.5 ? undefined : 1) : q > 0.5 ? 1 : 2} />
        ))}
      </SvgPart>

      {/* ── lupa: probówka 2 ── */}
      <line x1={LX + 12} y1={268} x2={LX + 268} y2={268} stroke={C.line} strokeWidth={1.2} />
      <SvgPart id="lupa-keton" anchor={[LX + 262, 290]}>
        <rect x={LX} y={270} width={280} height={96} fill="transparent" />
        <Tekst x={LX + 14} y={296} size={21} weight={700} color={C.text}>
          lupa 2: CH₃–CO–CH₃
        </Tekst>
        <Tekst x={LX + 14} y={326} size={21} color={C.muted}>
          przy C=O brak atomu H
        </Tekst>
        <Tekst x={LX + 14} y={354} size={21} color={koniec ? C.text : C.muted}>
          {koniec ? "C: +2 · bez zmian" : "C: +2 · nie utlenia się"}
        </Tekst>
      </SvgPart>

      {/* ── obserwacje i równanie ── */}
      <SvgPart id="rownanie" anchor={[574, 404]}>
        <rect x={8} y={384} width={584} height={212} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <Tekst x={22} y={412} size={22} weight={650} color={koniec ? C.accent : C.text}>
          {obs1}
        </Tekst>
        <Tekst x={22} y={440} size={22} color={C.text}>
          {obs2}
        </Tekst>
        <Rownanie x={22} y={482} t={L1} size={22} color={koniec ? C.text : C.muted} />
        <Rownanie x={58} y={514} t={L2} size={22} color={koniec ? C.text : C.muted} />
        <text x={22} y={552} fontSize={21} fill={koniec ? C.text : C.dim} fontFamily={FONT}>
          {bilans}
        </text>
        <text x={22} y={582} fontSize={21} fill={C.dim} fontFamily={FONT}>
          2 · propanon: brak reakcji, brak równania
        </text>
      </SvgPart>
    </SvgStage>
  );
}
