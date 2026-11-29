/**
 * Okrąg i koło: środek, promień, cięciwa o przeciąganych końcach i średnica (SVG, kl. VI).
 *
 * Tryb „budowa” (domyślny): okrąg o środku S i promieniu `r` (cm; rysunek w stałej skali – większe r to większe koło).
 *   `figura`: "okrag" – sam brzeg, "kolo" – brzeg razem z zamalowanym wnętrzem.
 *   `rysuj` (0–360): cyrkiel (widok z góry) – igła w S, rysik w odległości r kreśli okrąg; przy 360 cyrkiel znika.
 *   `promien`: promień SR z przeciąganym końcem R (`pr` – położenie w stopniach); `promienie`: kilka promieni naraz.
 *   `cieciwa`: cięciwa AB – oba końce przeciąga się po okręgu (`a`, `b` – położenia w stopniach, co 5°). Długość
 *   liczona z geometrii: |AB| = 2r · sin(½ kąta AOB). Gdy AB przechodzi przez środek (koniec „przykleja się” naprzeciw
 *   drugiego), AB staje się średnicą: dwa promienie w jednej linii, d = 2r. Przerywana średnica równoległa do AB
 *   (`porownaj`) pokazuje najdłuższą cięciwę w tym kierunku.
 *   Pod rysunkiem „miarka” w tej samej skali: średnica d i cięciwa AB (albo promień r) położone obok siebie.
 * Tryb „styczne”: dwa okręgi o promieniach `r1`, `r2` stykające się zewnętrznie – odcinek środków to r₁ + r₂.
 *
 * Kolory (jak w scenie kolo-i-okrag): okrąg / koło – fiolet (P.y), promienie i średnica – błękit (P.x),
 * cięciwa i to, co uczeń przeciąga – akcent; w trybie „styczne” pierwszy okrąg błękitny, drugi fioletowy.
 *
 * Elementy (id → YAML `parts`):
 *   budowa: "okrag", "kolo", "srodek", "promien", "cieciwa", "srednica", "miarka", "cyrkiel", "odczyt";
 *   styczne: "okrag-1", "okrag-2", "odcinek-srodkow", "punkt-stycznosci", "odczyt".
 * Stan (`controls` / `state` / `params`): tryb ("budowa" | "styczne"), r (0,5–6, domyślnie 4), rmax (skala, domyślnie 4,5),
 *   jedn ("cm"), figura ("okrag" | "kolo"), rysuj (0–360, domyślnie 360), promien (bool, domyślnie true), pr (stopnie),
 *   promienie (bool), cieciwa (bool), a, b (stopnie), porownaj (bool, domyślnie true), miarka (bool, domyślnie true –
 *   false chowa miarkę, np. w pytaniu powtórkowym); r1, r2 (tryb „styczne”).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { Heading, Pill, arcPath, clamp, dirDeg, polar, useSmooth, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 440;
const norm = (a: number) => ((a % 360) + 360) % 360;
/** odległość kątowa dwóch położeń na okręgu (0–180) */
const odstep = (a: number, b: number) => {
  const d = norm(a - b);
  return d > 180 ? 360 - d : d;
};

export default function KoloCieciwaSrednica() {
  const scene = useScene();
  const motion = scene.motion !== 0;
  const tryb = String(useSceneValue("tryb", "budowa")) === "styczne" ? "styczne" : "budowa";
  const jedn = String(useSceneValue("jedn", "cm"));
  const u = (v: number) => `${liczba(v, 1)} ${jedn}`;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 560;
  const top = narrow ? 88 : 86;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Okrąg, koło, promień, cięciwa i średnica" style={{ touchAction: "none" }} fontFamily={FONT}>
      {tryb === "budowa" ? (
        <Budowa W={W} narrow={narrow} top={top} u={u} svgRef={svgRef} motion={motion} setValue={scene.setValue} />
      ) : (
        <Styczne W={W} narrow={narrow} top={top} u={u} motion={motion} />
      )}
    </SvgStage>
  );
}

interface Common {
  W: number;
  narrow: boolean;
  top: number;
  u: (v: number) => string;
  motion: boolean;
}

/* ───────────────────────── budowa okręgu i koła ───────────────────────── */

function Budowa({ W, narrow, top, u, svgRef, motion, setValue }: Common & { svgRef: { current: SVGSVGElement | null }; setValue: (k: string, v: unknown) => void }) {
  const r = clamp(Number(useSceneValue("r", 4)) || 4, 0.5, 6);
  const rmax = clamp(Number(useSceneValue("rmax", 4.5)) || 4.5, r, 12);
  const kolo = String(useSceneValue("figura", "okrag")) === "kolo";
  const rysujT = clamp(Number(useSceneValue("rysuj", 360)), 0, 360);
  const promien = useSceneValue<boolean>("promien", true) !== false;
  const prT = norm(Number(useSceneValue("pr", 140)) || 0);
  const promienie = !!useSceneValue("promienie", false);
  const cieciwa = !!useSceneValue("cieciwa", false);
  const aT = norm(Number(useSceneValue("a", 205)) || 0);
  const bT = norm(Number(useSceneValue("b", 335)) || 0);
  const porownaj = useSceneValue<boolean>("porownaj", true) !== false;
  const miarka = useSceneValue<boolean>("miarka", true) !== false;

  const bottom = 90; // miarka pod rysunkiem
  const avail = Math.min((H - top - bottom) / 2 - 8, W / 2 - 24);
  const s = useSmooth(avail / rmax, 5, motion);
  const S: Pt = { x: W / 2, y: top + (H - top - bottom) / 2 };
  const rp = useSmooth(r, 6, motion) * s;

  /* ── cyrkiel: rysik przeciągany po okręgu ── */
  const dragRys = useSvgDrag(svgRef, (p) => {
    const raw = dirDeg(S, p);
    const cands = [raw, raw + 360, raw - 360].filter((c) => c >= -0.5 && c <= 360.5);
    let best = cands.reduce((acc, c) => (Math.abs(c - rysujT) < Math.abs(acc - rysujT) ? c : acc), cands[0] ?? raw);
    if (rysujT > 300 && best < 60) best = 360;
    if (rysujT < 60 && best > 300) best = 0;
    const v = clamp(Math.round(best / 5) * 5, 0, 360);
    if (v !== rysujT) setValue("rysuj", v);
  });
  const rysuj = useSmooth(rysujT, 2.4, motion && !dragRys.dragging);
  const rysuje = rysujT < 360;

  /* ── przeciąganie promienia i końców cięciwy (co 5°) ── */
  const naOkregu = (p: Pt) => norm(Math.round(dirDeg(S, p) / 5) * 5);
  const dragR = useSvgDrag(svgRef, (p) => {
    const v = naOkregu(p);
    if (v !== prT) setValue("pr", v);
  });
  const koniec = (klucz: "a" | "b", drugi: number, obecny: number) => (p: Pt) => {
    let v = naOkregu(p);
    if (odstep(v, drugi) < 10) return; // A i B nie mogą się zlać w jeden punkt
    if (Math.abs(odstep(v, drugi) - 180) <= 7) v = norm(drugi + 180); // „magnes” średnicy
    if (v !== obecny) setValue(klucz, v);
  };
  const dragA = useSvgDrag(svgRef, koniec("a", bT, aT));
  const dragB = useSvgDrag(svgRef, koniec("b", aT, bT));

  const delta = odstep(aT, bT);
  const jestSrednica = Math.abs(delta - 180) < 0.5;
  const dl = 2 * r * Math.sin(((delta / 2) * Math.PI) / 180);
  const prawie = !jestSrednica && Math.round(dl * 10) / 10 >= 2 * r;
  const A = polar(S, rp, aT);
  const B = polar(S, rp, bT);
  const R = polar(S, rp, prT);
  const pokazCieciwe = cieciwa && !rysuje;

  /* ── napisy u góry ── */
  const lines: { t: string; c?: string }[] = [];
  if (rysuje) {
    lines.push({ t: `cyrkiel rozstawiony na r = ${u(r)}`, c: P.text });
    lines.push({ t: "igła w S, rysik obiega środek", c: P.x });
  } else if (pokazCieciwe && jestSrednica) {
    lines.push({ t: `AB to średnica: d = 2 · ${liczba(r, 1)} = ${u(2 * r)}`, c: P.accent });
    lines.push({ t: "przechodzi przez S – najdłuższa cięciwa", c: P.x });
  } else if (pokazCieciwe) {
    lines.push({ t: prawie ? `cięciwa AB – prawie ${u(2 * r)}` : `cięciwa AB ≈ ${u(dl)}`, c: P.accent });
    lines.push({ t: `krótsza niż średnica d = ${u(2 * r)}`, c: P.muted });
  } else if (promienie) {
    lines.push({ t: `każdy promień ma ${u(r)}`, c: P.x });
    lines.push({ t: "wszystkie punkty okręgu są tak samo daleko od S", c: P.muted });
  } else if (kolo) {
    lines.push({ t: "koło: brzeg razem z wnętrzem", c: P.y });
    lines.push({ t: `odległość od S najwyżej ${u(r)} – S też należy`, c: P.muted });
  } else {
    lines.push({ t: "okrąg: sam brzeg", c: P.y });
    lines.push({ t: `odległość od S równa ${u(r)} – S nie należy`, c: P.muted });
  }

  /* ── miarka: średnica i cięciwa (albo promień) w skali rysunku ── */
  const dPx = 2 * rp;
  const mx = W / 2 - dPx / 2;
  const y1 = H - 58;
  const y2 = H - 20;
  const drugiPx = pokazCieciwe ? dl * s : rp;
  const fsL = narrow ? 16 : 15;

  return (
    <g>
      {/* ── koło (wnętrze) ── */}
      <SvgPart id="kolo" anchor={[S.x - rp * 0.45, S.y + rp * 0.5]}>
        <circle cx={S.x} cy={S.y} r={rp} fill={P.y} fillOpacity={kolo && !rysuje ? 0.22 : 0} style={{ transition: "fill-opacity .5s" }} pointerEvents="none" />
      </SvgPart>

      {/* ── okrąg (brzeg) – rysowany cyrklem do kąta `rysuj` ── */}
      <SvgPart id="okrag" anchor={[polar(S, rp + 22, 135).x, polar(S, rp + 22, 135).y]}>
        {rysuje && <circle cx={S.x} cy={S.y} r={rp} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="3 7" pointerEvents="none" />}
        <path d={arcPath(S, rp, 0, rysuje ? rysuj : 360)} fill="none" stroke={P.y} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
      </SvgPart>

      {/* ── promienie ── */}
      {!rysuje && (promien || promienie) && (
        <SvgPart id="promien" anchor={[polar(S, rp * 0.5, prT + 24).x, polar(S, rp * 0.5, prT + 24).y]}>
          {promienie &&
            Array.from({ length: 8 }, (_, i) => prT + 45 * (i + 1))
              .slice(0, 7)
              .map((ang) => {
                const e = polar(S, rp, ang);
                return <line key={ang} x1={S.x} y1={S.y} x2={e.x} y2={e.y} stroke={P.x} strokeOpacity={0.55} strokeWidth={2.2} strokeDasharray="6 6" pointerEvents="none" />;
              })}
          <line x1={S.x} y1={S.y} x2={R.x} y2={R.y} stroke={P.x} strokeWidth={3.5} strokeLinecap="round" pointerEvents="none" />
          <Pill x={polar(S, rp * 0.5, prT).x + polar({ x: 0, y: 0 }, 20, prT + 90).x} y={polar(S, rp * 0.5, prT).y + polar({ x: 0, y: 0 }, 20, prT + 90).y} text={`r = ${u(r)}`} color={P.x} size={narrow ? 15 : 14} />
          <circle cx={R.x} cy={R.y} r={6.5} fill={P.x} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
          <circle cx={R.x} cy={R.y} r={24} fill="transparent" {...dragR.handlers} role="button" aria-label="Przesuń koniec promienia" />
        </SvgPart>
      )}

      {/* ── cięciwa i średnica ── */}
      {pokazCieciwe && (
        <>
          {!jestSrednica && porownaj && (
            <SvgPart id="srednica" anchor={[polar(S, rp * 0.62, (aT + bT) / 2 + 90).x, polar(S, rp * 0.62, (aT + bT) / 2 + 90).y]}>
              {(() => {
                const kier = dirDeg(A, B);
                const p1 = polar(S, rp, kier);
                const p2 = polar(S, rp, kier + 180);
                return <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={P.x} strokeOpacity={0.5} strokeWidth={2.5} strokeDasharray="9 7" pointerEvents="none" />;
              })()}
            </SvgPart>
          )}
          {jestSrednica && (
            <SvgPart id="srednica" anchor={[polar(S, rp * 0.5, aT + 90).x, polar(S, rp * 0.5, aT + 90).y]}>
              <line x1={S.x} y1={S.y} x2={A.x} y2={A.y} stroke={P.x} strokeWidth={8} strokeLinecap="round" opacity={0.7} pointerEvents="none" />
              <line x1={S.x} y1={S.y} x2={B.x} y2={B.y} stroke={P.x} strokeWidth={8} strokeLinecap="round" opacity={0.7} pointerEvents="none" />
              {[aT, bT].map((ang) => {
                const m = polar(S, rp * 0.5, ang);
                const o = polar({ x: 0, y: 0 }, 22, ang - 90);
                return <Pill key={ang} x={m.x + o.x} y={m.y + o.y} text={`r = ${u(r)}`} color={P.x} size={narrow ? 14 : 13} />;
              })}
            </SvgPart>
          )}
          <SvgPart id="cieciwa" anchor={[(A.x + B.x) / 2 + polar({ x: 0, y: 0 }, 26, dirDeg(A, B) + 90).x, (A.y + B.y) / 2 + polar({ x: 0, y: 0 }, 26, dirDeg(A, B) + 90).y]}>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" pointerEvents="none" />
            {(
              [
                [A, aT, "A", dragA],
                [B, bT, "B", dragB],
              ] as const
            ).map(([p, ang, t, dr]) => {
              const l = polar(S, rp + 22, ang);
              return (
                <g key={t}>
                  <circle cx={p.x} cy={p.y} r={7.5} fill={P.accent} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
                  <text x={l.x} y={l.y} textAnchor="middle" dy="0.35em" fontSize={19} fontWeight={700} fill={P.accent} pointerEvents="none">
                    {t}
                  </text>
                  <circle cx={p.x} cy={p.y} r={26} fill="transparent" {...dr.handlers} role="button" aria-label={`Przesuń punkt ${t}`} />
                </g>
              );
            })}
          </SvgPart>
        </>
      )}

      {/* ── cyrkiel (widok z góry) ── */}
      {rysuje && (
        <SvgPart id="cyrkiel" anchor={[polar(S, rp * 0.5, rysuj + 50).x, polar(S, rp * 0.5, rysuj + 50).y]}>
          {(() => {
            const pen = polar(S, rp, rysuj);
            const mid = polar(S, rp / 2, rysuj);
            const hinge = polar(mid, Math.min(44, 14 + rp * 0.22), rysuj + 90);
            const head = polar(hinge, 12, rysuj + 90);
            return (
              <g>
                <line x1={S.x} y1={S.y} x2={pen.x} y2={pen.y} stroke={P.x} strokeWidth={2} strokeDasharray="4 5" pointerEvents="none" />
                <line x1={S.x} y1={S.y} x2={hinge.x} y2={hinge.y} stroke="#c9c7da" strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
                <line x1={pen.x} y1={pen.y} x2={hinge.x} y2={hinge.y} stroke="#c9c7da" strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
                <line x1={hinge.x} y1={hinge.y} x2={head.x} y2={head.y} stroke="#c9c7da" strokeWidth={4} strokeLinecap="round" pointerEvents="none" />
                <circle cx={hinge.x} cy={hinge.y} r={6} fill="#5b567f" stroke={P.text} strokeWidth={2} pointerEvents="none" />
                <circle cx={pen.x} cy={pen.y} r={6} fill={P.y} stroke="#0b0a17" strokeWidth={1.5} pointerEvents="none" />
                <circle cx={pen.x} cy={pen.y} r={26} fill="transparent" {...dragRys.handlers} role="button" aria-label="Obracaj cyrkiel" />
              </g>
            );
          })()}
        </SvgPart>
      )}

      {/* ── środek ── */}
      <SvgPart id="srodek" anchor={[S.x + 24, S.y + 26]}>
        <circle cx={S.x} cy={S.y} r={6} fill={P.text} pointerEvents="none" />
        <text x={S.x - 10} y={S.y + 24} textAnchor="end" fontSize={18} fontWeight={700} fill={P.text} pointerEvents="none">
          S
        </text>
      </SvgPart>

      {/* ── miarka ── */}
      <SvgPart id="miarka" anchor={[mx - 24, y1 - 4]}>
        <g pointerEvents="none" opacity={miarka ? 1 : 0} style={{ transition: "opacity .4s" }}>
          <text x={mx} y={y1 - 12} fontSize={fsL} fontWeight={600} fill={P.x}>
            {`średnica d = ${u(2 * r)}`}
          </text>
          <line x1={mx} y1={y1} x2={mx + dPx / 2 - 2} y2={y1} stroke={P.x} strokeWidth={6} strokeLinecap="round" />
          <line x1={mx + dPx / 2 + 2} y1={y1} x2={mx + dPx} y2={y1} stroke={P.x} strokeWidth={6} strokeLinecap="round" />
          <text x={mx} y={y2 - 12} fontSize={fsL} fontWeight={600} fill={pokazCieciwe ? P.accent : P.x}>
            {pokazCieciwe ? (jestSrednica ? `cięciwa AB = ${u(2 * r)}` : prawie ? `cięciwa AB < ${u(2 * r)}` : `cięciwa AB ≈ ${u(dl)}`) : `promień r = ${u(r)}`}
          </text>
          <line x1={mx} y1={y2} x2={mx + drugiPx} y2={y2} stroke={pokazCieciwe ? P.accent : P.x} strokeWidth={6} strokeLinecap="round" />
          <line x1={mx + dPx} y1={y1 + 8} x2={mx + dPx} y2={y2 + 6} stroke={P.faint} strokeWidth={1.5} strokeDasharray="3 4" />
        </g>
      </SvgPart>

      {/* ── odczyt ── */}
      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── dwa okręgi stykające się zewnętrznie ───────────────────────── */

function Styczne({ W, narrow, top, u, motion }: Common) {
  const r1 = clamp(Number(useSceneValue("r1", 3.5)) || 3.5, 0.5, 6);
  const r2 = clamp(Number(useSceneValue("r2", 4.5)) || 4.5, 0.5, 6);
  const bottom = 30;
  const cel = Math.min((W - 44) / (2 * (r1 + r2)), (H - top - bottom) / (2 * Math.max(r1, r2)));
  const s = useSmooth(cel, 5, motion);
  const R1 = useSmooth(r1, 6, motion) * s;
  const R2 = useSmooth(r2, 6, motion) * s;
  const cy = top + (H - top - bottom) / 2;
  const left = W / 2 - (R1 + R2);
  const S1: Pt = { x: left + R1, y: cy };
  const T: Pt = { x: S1.x + R1, y: cy };
  const S2: Pt = { x: T.x + R2, y: cy };
  const suma = r1 + r2;
  const lines = [
    { t: `|S₁S₂| = ${liczba(r1, 1)} + ${liczba(r2, 1)} = ${u(suma)}`, c: P.accent },
    { t: "od środka do środka: promień i promień", c: P.muted },
  ];
  const fsP = narrow ? 15.5 : 14;
  return (
    <g>
      <SvgPart id="okrag-1" anchor={[polar(S1, R1 + 18, 135).x, polar(S1, R1 + 18, 135).y]}>
        <circle cx={S1.x} cy={S1.y} r={R1} fill={P.x} fillOpacity={0.08} stroke={P.x} strokeWidth={3.5} pointerEvents="none" />
      </SvgPart>
      <SvgPart id="okrag-2" anchor={[polar(S2, R2 + 18, 45).x, polar(S2, R2 + 18, 45).y]}>
        <circle cx={S2.x} cy={S2.y} r={R2} fill={P.y} fillOpacity={0.08} stroke={P.y} strokeWidth={3.5} pointerEvents="none" />
      </SvgPart>
      <SvgPart id="odcinek-srodkow" anchor={[(S1.x + T.x) / 2, cy + 30]}>
        <line x1={S1.x} y1={cy} x2={T.x} y2={cy} stroke={P.x} strokeWidth={6} strokeLinecap="round" pointerEvents="none" />
        <line x1={T.x} y1={cy} x2={S2.x} y2={cy} stroke={P.y} strokeWidth={6} strokeLinecap="round" pointerEvents="none" />
        <Pill x={(S1.x + T.x) / 2} y={cy - 24} text={`r₁ = ${u(r1)}`} color={P.x} size={fsP} />
        <Pill x={(T.x + S2.x) / 2} y={cy + 26} text={`r₂ = ${u(r2)}`} color={P.y} size={fsP} />
        {(
          [
            [S1, "S₁", -1],
            [S2, "S₂", 1],
          ] as const
        ).map(([p, t, k]) => (
          <g key={t} pointerEvents="none">
            <circle cx={p.x} cy={cy} r={5.5} fill={P.text} />
            <text x={p.x + k * 11} y={cy + 6} textAnchor={k < 0 ? "end" : "start"} fontSize={17} fontWeight={700} fill={P.text}>
              {t}
            </text>
          </g>
        ))}
      </SvgPart>
      <SvgPart id="punkt-stycznosci" anchor={[T.x + 22, cy - 34]}>
        <circle cx={T.x} cy={cy} r={7} fill={P.accent} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
      </SvgPart>
      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </g>
  );
}
