/**
 * Soczewki skupiające i rozpraszające (SVG, bez three.js). Dwa tryby (`tryb`).
 * zespół: f8
 *
 * Model cienkiej soczewki (jak w zeszycie): promień łamie się raz, na środkowej linii soczewki. Promień, który
 * trafia w soczewkę na wysokości h z nachyleniem m, wychodzi z nachyleniem m' = m − h / f (f > 0 – skupiająca,
 * f < 0 – rozpraszająca). Naprawdę promień załamuje się na obu powierzchniach szkła – na rysunku to upraszczamy.
 *
 * Tryb "wiazka": siedem promieni równoległych do osi optycznej. Za skupiającą przecinają się w ognisku F
 *   (w odległości f za soczewką). Za rozpraszającą rozchodzą się tak, jakby wybiegały z ogniska F przed soczewką –
 *   przecinają się tam tylko ich przedłużenia (przerywane).
 * Tryb "obraz": przedmiot – strzałka wysokości 4 cm w odległości `odleglosc` przed soczewką (można ją przeciągać).
 *   Z jej czubka biegną promienie konstrukcyjne (`promienie` = ile z nich pokazać):
 *     1) równoległy do osi → po załamaniu przez ognisko za soczewką (rozpraszająca: jakby z ogniska przed nią),
 *     2) przez środek soczewki → bez zmiany kierunku,
 *     3) przez ognisko przed soczewką (rozpraszająca: w stronę ogniska za nią) → po załamaniu równoległy do osi.
 *   Obraz z równania soczewki 1/s + 1/s' = 1/f, powiększenie p = s'/s. Obraz rzeczywisty (promienie naprawdę się
 *   przecinają, można go złapać na ekranie) rysujemy linią ciągłą, pozorny – przerywaną (przecinają się tylko
 *   przedłużenia). Przedmiot w ognisku skupiającej: promienie wychodzą równolegle, obrazu nie ma.
 * Widać 30 cm przed soczewką i 30 cm za nią; obraz dalej – napis „poza rysunkiem”. Soczewka ma ±9 cm; promień, który
 * trafia ponad nią (np. trzeci promień przy przedmiocie tuż za ogniskiem), łamiemy na przedłużeniu jej środkowej linii.
 *
 * Elementy (id → YAML `parts`): "soczewka", "os", "ognisko", "ogniskowa", "srodek", "promienie",
 *   "przedluzenia", "przedmiot", "obraz".
 * Stan (`controls` / `state` / `params`):
 *   tryb       "wiazka" | "obraz" (domyślnie "wiazka")
 *   soczewka   "skupiajaca" | "rozpraszajaca" (domyślnie "skupiajaca")
 *   ogniskowa  6–14 cm (domyślnie 10) – kształt soczewki: im krótsza ogniskowa, tym bardziej wypukła/wklęsła
 *   odleglosc  3–30 cm – przedmiot (domyślnie 25)
 *   promienie  1 | 2 | 3 – ile promieni konstrukcyjnych (domyślnie 3); przy jednym obrazu jeszcze nie rysujemy
 *   oznaczenia bool – F, O i ogniskowa (domyślnie true)
 */
import { useRef, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Arrowhead, Label, vec, type V } from "./prawo-odbicia-wspolne";
import { F, FONT, clamp, fmt, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";

const H = 460;
const ZASIEG = 30; // cm w każdą stronę
const H_SOCZ = 9; // pół wysokości soczewki [cm]
const H_PRZ = 4; // wysokość przedmiotu [cm]
const WIAZKA = [-6, -4, -2, 0, 2, 4, 6];

const liczba = (x: number) => fmt(x, 1).replace(",0", "");

export default function Soczewki() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "wiazka")) === "obraz" ? "obraz" : "wiazka";
  const rozpr = String(useSceneValue("soczewka", "skupiajaca")) === "rozpraszajaca";
  const fAbs = clamp(Number(useSceneValue("ogniskowa", 10)) || 10, 6, 14);
  const s = clamp(Number(useSceneValue("odleglosc", 25)) || 25, 3, 30);
  const ile = clamp(Math.round(Number(useSceneValue("promienie", 3)) || 3), 1, 3);
  const oznaczenia = useSceneValue<unknown>("oznaczenia", true) !== false;
  const f = rozpr ? -fAbs : fAbs;

  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 860, 760);
  const k = Math.min(14, (W - 28) / (2 * ZASIEG));
  const xO = W / 2;
  const yA = 232;
  const P = (x: number, y: number): V => vec(xO + x * k, yA - y * k);
  const PRAWA = ZASIEG + 6; // dokąd rysujemy promienie (cm)

  /** Promień po soczewce: z punktu (0, h) z nachyleniem m'. Zwraca odcinek do prawej krawędzi. */
  const zaSoczewka = (h: number, m: number) => {
    const m2 = m - h / f;
    return { m2, koniec: vec(PRAWA, h + m2 * PRAWA) };
  };

  /* ── przeciąganie przedmiotu ── */
  const svgRef = useRef<SVGSVGElement | null>(null);
  const onDown = (e: RPointerEvent<SVGGElement>) => {
    svgRef.current = (e.currentTarget as SVGGElement).ownerSVGElement;
    (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<SVGGElement>) => {
    if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId)) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const v = Math.round(clamp((xO - p.x) / k, 3, 30));
    if (v !== s) scene.setValue("odleglosc", v);
  };

  /* ── kształt soczewki ── */
  const hp = H_SOCZ * k;
  const bulge = clamp(150 / fAbs, 8, 24); // px – im krótsza ogniskowa, tym grubsza
  const ksztalt = rozpr
    ? `M${xO - bulge},${yA - hp} L${xO + bulge},${yA - hp} Q${xO + 3},${yA} ${xO + bulge},${yA + hp} L${xO - bulge},${yA + hp} Q${xO - 3},${yA} ${xO - bulge},${yA - hp} Z`
    : `M${xO},${yA - hp} Q${xO + bulge * 2},${yA} ${xO},${yA + hp} Q${xO - bulge * 2},${yA} ${xO},${yA - hp} Z`;

  /* ── promienie ── */
  type Odc = { a: V; b: V; przerywany?: boolean; strzalka?: boolean };
  const odcinki: Odc[] = [];
  const przedl: Odc[] = [];
  let obraz: { x: number; h: number; rzeczywisty: boolean } | null = null;
  let bezObrazu = false;

  if (tryb === "wiazka") {
    for (const h of WIAZKA) {
      const { m2, koniec } = zaSoczewka(h, 0);
      odcinki.push({ a: vec(-ZASIEG - 6, h), b: vec(0, h), strzalka: true });
      odcinki.push({ a: vec(0, h), b: koniec, strzalka: true });
      if (rozpr) przedl.push({ a: vec(0, h), b: vec(-ZASIEG, h - m2 * ZASIEG), przerywany: true });
    }
  } else {
    const tip = vec(-s, H_PRZ);
    const odwr = 1 / f - 1 / s;
    if (Math.abs(odwr) < 1e-4) bezObrazu = true;
    else {
      const sp = 1 / odwr;
      obraz = { x: sp, h: -H_PRZ * (sp / s), rzeczywisty: sp > 0 };
    }
    // 1) równoległy do osi
    const p1 = zaSoczewka(H_PRZ, 0);
    odcinki.push({ a: tip, b: vec(0, H_PRZ), strzalka: true });
    odcinki.push({ a: vec(0, H_PRZ), b: p1.koniec, strzalka: true });
    const promienPrzedl: { h: number; m2: number }[] = [{ h: H_PRZ, m2: p1.m2 }];
    // 2) przez środek
    if (ile >= 2) {
      const m = -H_PRZ / s; // od czubka do (0,0)
      odcinki.push({ a: tip, b: vec(0, 0), strzalka: true });
      odcinki.push({ a: vec(0, 0), b: vec(PRAWA, m * PRAWA), strzalka: true });
      promienPrzedl.push({ h: 0, m2: m });
    }
    // 3) przez ognisko przed soczewką (skupiająca) albo w stronę ogniska za soczewką (rozpraszająca)
    if (ile >= 3) {
      const xF = -f; // skupiająca: ognisko przed soczewką; rozpraszająca: −f > 0, czyli za soczewką
      if (Math.abs(xF + s) > 1e-6) {
        const m = (0 - H_PRZ) / (xF + s); // nachylenie prostej czubek → (xF, 0)
        const h3 = H_PRZ + m * s; // wysokość na soczewce
        if (Math.abs(h3) <= 13) {
          // skupiająca, przedmiot bliżej niż F: promień „z ogniska” zaczynamy w ognisku
          const start = !rozpr && s < fAbs ? vec(xF, 0) : tip;
          odcinki.push({ a: start, b: vec(0, h3), strzalka: true });
          odcinki.push({ a: vec(0, h3), b: vec(PRAWA, h3), strzalka: true });
          promienPrzedl.push({ h: h3, m2: 0 });
          if (rozpr) przedl.push({ a: vec(0, h3), b: vec(xF, 0), przerywany: true });
        }
      }
    }
    // przedłużenia do obrazu pozornego
    if (obraz && !obraz.rzeczywisty) {
      for (const q of promienPrzedl) {
        const xEnd = Math.max(-ZASIEG, obraz.x - 3);
        przedl.push({ a: vec(0, q.h), b: vec(xEnd, q.h + q.m2 * xEnd), przerywany: true });
      }
    }
  }

  // przy jednym promieniu nie ma jeszcze przecięcia – obrazu nie rysujemy
  const obrazWidac = obraz !== null && ile >= 2 && Math.abs(obraz.x) <= ZASIEG && Math.abs(obraz.h) <= 14;
  const p = obraz ? Math.abs(obraz.x / s) : 0;
  let opis = "";
  if (tryb === "wiazka")
    opis = rozpr ? "promienie rozchodzą się – jakby wybiegały z ogniska F" : "promienie skupiają się w ognisku F";
  else if (ile < 2) opis = "";
  else if (bezObrazu) opis = "przedmiot w ognisku: promienie biegną równolegle – obrazu nie ma";
  else if (obraz)
    opis = `obraz ${obraz.rzeczywisty ? "rzeczywisty" : "pozorny"}, ${obraz.h < 0 ? "odwrócony" : "prosty"}, ${
      p > 1.04 ? "powiększony" : p < 0.96 ? "pomniejszony" : "tej samej wielkości"
    }`;
  const gdzie =
    obraz && tryb === "obraz" && ile >= 2
      ? `${liczba(Math.abs(obraz.x))} cm ${obraz.x > 0 ? "za soczewką" : "przed soczewką"}${obrazWidac ? "" : " – poza rysunkiem"}`
      : "";

  const xF1 = -fAbs;
  const xF2 = fAbs;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Soczewka ${rozpr ? "rozpraszająca" : "skupiająca"}: bieg promieni`}>
      {/* oś optyczna */}
      <SvgPart id="os" anchor={[xO - (ZASIEG - 3) * k, yA - 22]}>
        <line x1={0} y1={yA} x2={W} y2={yA} stroke={F.dim} strokeWidth={1.5} strokeDasharray="10 6" />
      </SvgPart>

      {/* soczewka */}
      <SvgPart id="soczewka" anchor={[xO + 34, yA - hp - 6]}>
        <path d={ksztalt} fill="rgba(140,200,255,0.18)" stroke="rgba(190,225,255,0.85)" strokeWidth={2} />
        {/* środkowa linia soczewki – przedłużona: promień, który trafia ponad szkłem, łamiemy na niej jak w zeszycie */}
        <line x1={xO} y1={yA - 13 * k} x2={xO} y2={yA + 13 * k} stroke="rgba(190,225,255,0.3)" strokeWidth={1} strokeDasharray="3 4" />
      </SvgPart>

      {/* przedłużenia */}
      {przedl.length > 0 && (
        <SvgPart id="przedluzenia" anchor={[xO - 8 * k, yA - (H_SOCZ + 1) * k]}>
          {przedl.map((o, i) => {
            const a = P(o.a.x, o.a.y);
            const b = P(o.b.x, o.b.y);
            return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.light} strokeWidth={1.6} strokeDasharray="6 6" opacity={0.6} />;
          })}
        </SvgPart>
      )}

      {/* promienie */}
      <SvgPart id="promienie" anchor={[xO - 20 * k, yA - (H_SOCZ + 1) * k - 12]}>
        {odcinki.map((o, i) => {
          const a = P(o.a.x, o.a.y);
          const b = P(o.b.x, o.b.y);
          const dl = Math.hypot(b.x - a.x, b.y - a.y);
          const t = o.a.x < 0 ? 0.55 : Math.min(0.5, (4 * k) / Math.max(1, dl));
          return (
            <g key={i}>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.light} strokeWidth={2.2} />
              {o.strzalka && dl > 30 && <Arrowhead p={vec(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)} d={vec(b.x - a.x, b.y - a.y)} size={8} />}
            </g>
          );
        })}
      </SvgPart>

      {/* ogniska, środek, ogniskowa */}
      {oznaczenia && (
        <>
          <SvgPart id="ognisko" anchor={[xO + xF2 * k, yA + 32]}>
            {[xF1, xF2].map((x) => (
              <g key={x}>
                <circle cx={xO + x * k} cy={yA} r={5.5} fill={F.accent} />
                <Label x={xO + x * k} y={yA - 18} color={F.accent} size={16}>
                  F
                </Label>
              </g>
            ))}
          </SvgPart>
          <SvgPart id="srodek" anchor={[xO - 26, yA + 26]}>
            <circle cx={xO} cy={yA} r={3.5} fill={F.text} />
            <Label x={xO - 13} y={yA + 16} color={F.muted} size={14}>
              O
            </Label>
          </SvgPart>
          <SvgPart id="ogniskowa" anchor={[xO + (fAbs / 2) * k, yA + hp + 56]}>
            {(() => {
              const y = yA + hp + 22;
              const xb = xO + xF2 * k;
              return (
                <g>
                  <path d={`M${xO},${y - 8} L${xO},${y} L${xb},${y} L${xb},${y - 8}`} fill="none" stroke={F.accent} strokeWidth={1.6} />
                  <Label x={(xO + xb) / 2} y={y + 16} color={F.accent} size={15}>
                    {`f = ${liczba(fAbs)} cm`}
                  </Label>
                </g>
              );
            })()}
          </SvgPart>
        </>
      )}

      {/* przedmiot */}
      {tryb === "obraz" && (
        <SvgPart id="przedmiot" anchor={[xO - s * k - 30, yA - H_PRZ * k - 10]}>
          <g
            role="slider"
            aria-label="Przedmiot – przeciągnij w lewo albo w prawo"
            aria-valuenow={s}
            style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={(e) => (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)}
          >
            <rect x={xO - s * k - 16} y={yA - H_PRZ * k - 14} width={32} height={H_PRZ * k + 24} fill="transparent" />
            <line x1={xO - s * k} y1={yA} x2={xO - s * k} y2={yA - H_PRZ * k + 8} stroke={F.accent} strokeWidth={4} strokeLinecap="round" />
            <Arrowhead p={vec(xO - s * k, yA - H_PRZ * k + 5)} d={vec(0, -1)} color={F.accent} size={13} />
          </g>
          <Label x={xO - s * k} y={yA + 18} color={F.text} size={14}>
            {`${s} cm`}
          </Label>
        </SvgPart>
      )}

      {/* obraz */}
      {tryb === "obraz" && obraz && obrazWidac && (
        <SvgPart id="obraz" anchor={[xO + obraz.x * k + 30, yA - obraz.h * k]}>
          <line
            x1={xO + obraz.x * k}
            y1={yA}
            x2={xO + obraz.x * k}
            y2={yA - obraz.h * k + (obraz.h > 0 ? 8 : -8)}
            stroke={F.accent}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray={obraz.rzeczywisty ? undefined : "6 5"}
            opacity={obraz.rzeczywisty ? 1 : 0.85}
          />
          <Arrowhead p={vec(xO + obraz.x * k, yA - obraz.h * k + (obraz.h > 0 ? 5 : -5))} d={vec(0, obraz.h > 0 ? -1 : 1)} color={F.accent} size={13} />
        </SvgPart>
      )}

      {/* opis */}
      <g pointerEvents="none" fontFamily={FONT}>
        <text x={14} y={28} fontSize={16} fontWeight={600} fill={F.text}>
          {rozpr ? "soczewka rozpraszająca" : "soczewka skupiająca"}
        </text>
        <text x={14} y={H - 38} fontSize={15} fill={F.accent}>
          {opis}
        </text>
        {gdzie && (
          <text x={14} y={H - 16} fontSize={14} fill={F.muted}>
            {gdzie}
          </text>
        )}
      </g>
    </SvgStage>
  );
}
