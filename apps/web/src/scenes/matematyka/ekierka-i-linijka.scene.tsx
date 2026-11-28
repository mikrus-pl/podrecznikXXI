/**
 * Ekierka i linijka: proste prostopadłe i równoległe (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 *   "prostopadla" – prosta k i punkt P. Ekierkę przesuwamy wzdłuż k (suwak `ekierka` albo przeciąganie), aż drugi bok
 *                   kąta prostego dotknie P; wtedy rysujemy prostą l ⊥ k (`rysuj`). `odleglosc`: odcinek prostopadły
 *                   z P do k (3 cm) jest krótszy niż ukośny (5 cm).
 *   "rownolegla"  – metoda „szyny”: ekierka leży bokiem na prostej a, linijka (szyna) przy drugim boku kąta prostego.
 *                   Ekierka jedzie po linijce (suwak `ekierka`), aż jej krawędź dotrze do P; rysujemy b ∥ a. Oba znaki
 *                   kąta prostego przy szynie pokazują, że a i b mają ten sam kąt do linijki. `odleglosc`: mostki
 *                   między a i b mają wszędzie tę samą długość.
 *   "kratka"      – kartka w kratkę: odcinek AB to „schodek” dx w prawo, dy w górę (suwaki `dx`, `dy`). `obrot` (0–90)
 *                   obraca prostokąt dx × dy razem z przekątną o ćwierć obrotu wokół A – powstaje odcinek prostopadły
 *                   (−dy, dx), np. „3 w prawo, 1 w górę” → „1 w lewo, 3 w górę”. `rownolegly`: drugi robot z punktu C
 *                   wykonuje te same kroki (CD ∥ AB). `pulapka`: same liczby zamienione bez odwrócenia kierunku – kąt ostry.
 *
 * Elementy (id → YAML `parts`): prosta-k, punkt-p, ekierka, linijka, prosta-l, odleglosc, prosta-a, prosta-b,
 *   kratki, odcinek-ab, schodek, prostokat, obrocony, rownolegly, pulapka, odczyt.
 * Stan: tryb, ekierka (0–100; P jest osiągany przy 60), rysuj, odleglosc, nachylenie (stopnie, domyślnie 12),
 *   dx (0–5), dy (−3–3), obrot (0–90), prostokat, rownolegly, pulapka.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Heading, Pill, add, clamp, polar, rightMark, useSmooth, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 440;
const CEL = 60; // położenie suwaka `ekierka`, przy którym ekierka trafia w punkt P

const kroki = (x: number, y: number) => {
  const a = x >= 0 ? `${x} w prawo` : `${-x} w lewo`;
  const b = y >= 0 ? `${y} w górę` : `${-y} w dół`;
  return `${a}, ${b}`;
};

export default function EkierkaILinijka() {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "prostopadla"));
  const tryb = trybRaw === "rownolegla" || trybRaw === "kratka" ? trybRaw : "prostopadla";
  const ekTarget = clamp(Number(useSceneValue("ekierka", 20)), 0, 100);
  const rysuj = Boolean(useSceneValue("rysuj", false));
  const odleglosc = Boolean(useSceneValue("odleglosc", false));
  const nachylenie = Number(useSceneValue("nachylenie", 12));
  const dx = clamp(Math.round(Number(useSceneValue("dx", 3))), 0, 5);
  const dy = clamp(Math.round(Number(useSceneValue("dy", 1))), -3, 3);
  const obrotTarget = clamp(Number(useSceneValue("obrot", 0)), 0, 90);
  const prostokat = Boolean(useSceneValue("prostokat", true));
  const rownolegly = Boolean(useSceneValue("rownolegly", false));
  const pulapka = Boolean(useSceneValue("pulapka", false));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;
  const top = narrow ? 104 : 92;

  /* ───────── geometria prostej i ekierki ───────── */
  const th = nachylenie;
  const u = polar({ x: 0, y: 0 }, 1, th); // kierunek prostej
  const n = polar({ x: 0, y: 0 }, 1, th + 90); // prostopadle „w górę”
  const cmPx = tryb === "prostopadla" ? Math.min(W / 11.5, 56) : Math.min(W / 11, (H - top - 40) / 7.9);
  const O: Pt =
    tryb === "prostopadla"
      ? { x: W * 0.5, y: H - 62 }
      : { x: W * 0.5 - 1.4 * cmPx, y: H - 44 };
  const onLine = (t: number, h = 0): Pt => add(add(O, u, t * cmPx), n, h * cmPx);

  const tP = tryb === "prostopadla" ? 0.4 : 3.0; // gdzie (wzdłuż prostej) leży punkt P
  const hP = 3; // odległość P od prostej (cm)
  const Ppt = onLine(tP, hP);

  // przeciąganie ekierki: rzut wskaźnika na prostą (prostopadła) albo na szynę (równoległa)
  const drag = useSvgDrag(svgRef, (p) => {
    const rel = { x: p.x - O.x, y: p.y - O.y };
    let e: number;
    if (tryb === "prostopadla") {
      const t = (rel.x * u.x + rel.y * u.y) / cmPx - 1.4; // chwytamy ekierkę mniej więcej w środku
      e = CEL + ((t - tP) / 6) * 100;
    } else {
      const h = (rel.x * n.x + rel.y * n.y) / cmPx - 1.0;
      e = (h / 5) * 100;
    }
    e = clamp(Math.round(e), 0, 100);
    if (Math.abs(e - CEL) <= 3) e = CEL;
    if (e !== ekTarget) scene.setValue("ekierka", e);
  });
  const ek = useSmooth(ekTarget, 6, scene.motion > 0 && !drag.dragging);
  const trafia = Math.abs(ek - CEL) < 0.6;

  const lines: { t: string; c?: string }[] = [];

  /* ───────── kartka w kratkę ───────── */
  const rot = useSmooth(obrotTarget, 4, scene.motion > 0);
  const c = clamp(Math.min((W - 30) / 9.6, (H - top - 16) / 9.2), 24, 46);
  const A: Pt = { x: Math.round(W / 2 - c), y: Math.round((top + H - 8) / 2 + c * 0.9) };
  const G = (gx: number, gy: number): Pt => ({ x: A.x + gx * c, y: A.y - gy * c });
  const rotP = (gx: number, gy: number, a: number): Pt => {
    const ca = Math.cos((a * Math.PI) / 180);
    const sa = Math.sin((a * Math.PI) / 180);
    return G(gx * ca - gy * sa, gx * sa + gy * ca);
  };

  if (tryb === "prostopadla") {
    lines.push({ t: "prosta prostopadła do k przez P", c: P.text });
    if (odleglosc) lines.push({ t: "odcinek prostopadły 3 cm, ukośny 5 cm", c: P.accent });
    else if (rysuj) lines.push(trafia ? { t: "l ⊥ k – kąt prosty przy k", c: P.accent } : { t: "prosta minęła punkt P – przesuń ekierkę", c: P.warn });
    else lines.push(trafia ? { t: "bok ekierki dotyka punktu P", c: P.accent } : { t: "przesuwaj ekierkę wzdłuż prostej k", c: P.muted });
  } else if (tryb === "rownolegla") {
    lines.push({ t: "prosta równoległa do a przez P", c: P.text });
    if (odleglosc) lines.push({ t: "każdy mostek między a i b ma 3 cm", c: P.accent });
    else if (rysuj) lines.push(trafia ? { t: "a ∥ b – obie ⊥ do linijki", c: P.accent } : { t: "prosta minęła punkt P – jedź dalej", c: P.warn });
    else lines.push(trafia ? { t: "krawędź ekierki dotarła do P", c: P.accent } : { t: "ekierka jedzie po linijce jak wagonik", c: P.muted });
  } else {
    lines.push({ t: `AB: ${kroki(dx, dy)}`, c: P.text });
    if (pulapka) lines.push({ t: `${kroki(Math.abs(dy), dy >= 0 ? dx : -dx)} – to NIE kąt prosty`, c: P.warn });
    else if (rownolegly) lines.push({ t: `CD: ${kroki(dx, dy)} – CD ∥ AB`, c: P.accent });
    else if (rot > 0.5) {
      const done = Math.abs(rot - 90) < 0.5;
      lines.push(done ? { t: `AB′: ${kroki(-dy, dx)} – AB′ ⊥ AB`, c: P.accent } : { t: "obracamy prostokąt wokół A…", c: P.muted });
    }
  }

  /* ───────── rysowanie: prosta i punkt ───────── */
  const longLine = (p0: Pt, dir: Pt, color: string, width = 3, dash?: string) => {
    const a = add(p0, dir, -2000);
    const b = add(p0, dir, 2000);
    return <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
  };
  const lineLabel = (p: Pt, t: string, color: string) => (
    <text x={p.x} y={p.y} fontSize={19} fontStyle="italic" fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
      {t}
    </text>
  );

  // ekierka: wierzchołek kąta prostego Q, ramiona wzdłuż u (L1) i n (L2)
  const ekierkaShape = (Q: Pt, L1: number, L2: number) => {
    const A1 = add(Q, u, L1 * cmPx);
    const A2 = add(Q, n, L2 * cmPx);
    // wycięcie w środku (jak w prawdziwej ekierce)
    const k = 0.42;
    const g = { x: (Q.x + A1.x + A2.x) / 3, y: (Q.y + A1.y + A2.y) / 3 };
    const sc = (p: Pt) => ({ x: g.x + (p.x - g.x) * k, y: g.y + (p.y - g.y) * k });
    const i1 = sc(Q);
    const i2 = sc(A1);
    const i3 = sc(A2);
    return (
      <>
        <path
          d={`M ${Q.x} ${Q.y} L ${A1.x} ${A1.y} L ${A2.x} ${A2.y} Z M ${i1.x} ${i1.y} L ${i3.x} ${i3.y} L ${i2.x} ${i2.y} Z`}
          fill={P.y}
          fillOpacity={0.2}
          fillRule="evenodd"
          stroke={P.y}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d={rightMark(Q, th, th + 90, 14)} fill="none" stroke={P.y} strokeWidth={2} />
        {Array.from({ length: Math.floor(L1) }, (_, i) => {
          const p0 = add(Q, u, (i + 1) * cmPx);
          const p1 = add(p0, n, 7);
          return <line key={`a${i}`} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={P.y} strokeWidth={1.4} />;
        })}
        {Array.from({ length: Math.floor(L2) }, (_, i) => {
          const p0 = add(Q, n, (i + 1) * cmPx);
          const p1 = add(p0, u, 7);
          return <line key={`b${i}`} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={P.y} strokeWidth={1.4} />;
        })}
        {/* uchwyt do przeciągania */}
        <path d={`M ${Q.x} ${Q.y} L ${A1.x} ${A1.y} L ${A2.x} ${A2.y} Z`} fill="transparent" {...drag.handlers} />
      </>
    );
  };

  const tQ = tP + ((ek - CEL) / 100) * 6; // prostopadła: położenie wierzchołka ekierki na k
  const hQ = (ek / 100) * 5; // równoległa: wysokość ekierki na szynie

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lines.map((l) => l.t).join(". ")} style={{ touchAction: "none" }}>
      <defs>
        <clipPath id="ek-clip">
          <rect x={0} y={top - 8} width={W} height={H - top + 8} />
        </clipPath>
      </defs>

      {tryb === "prostopadla" && (
        <g clipPath="url(#ek-clip)">
          <SvgPart id="prosta-k" anchor={[onLine(-3.4).x, onLine(-3.4).y + 30]}>
            {longLine(O, u, P.x, 3.5)}
            {lineLabel(add(onLine(-4.6), n, 14), "k", P.x)}
          </SvgPart>

          {odleglosc && (
            <SvgPart id="odleglosc" anchor={[onLine(tP + 2.4, 1.2).x + 24, onLine(tP + 2.4, 1.2).y]}>
              <line x1={Ppt.x} y1={Ppt.y} x2={onLine(tP + 4).x} y2={onLine(tP + 4).y} stroke={P.warn} strokeWidth={2.5} strokeDasharray="7 6" />
              <circle cx={onLine(tP + 4).x} cy={onLine(tP + 4).y} r={5} fill={P.warn} />
              <Pill x={onLine(tP + 2.4, 1.9).x + 16} y={onLine(tP + 2.4, 1.9).y} text="5 cm" color={P.warn} size={15} />
              <line x1={Ppt.x} y1={Ppt.y} x2={onLine(tP).x} y2={onLine(tP).y} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
              <Pill x={onLine(tP, 1.5).x - 42} y={onLine(tP, 1.5).y} text="3 cm" color={P.accent} size={15} />
            </SvgPart>
          )}

          <SvgPart id="ekierka" anchor={[onLine(tQ + 1.6, 1.3).x, onLine(tQ + 1.6, 1.3).y]}>
            {ekierkaShape(onLine(tQ), 4.6, 4)}
          </SvgPart>

          {(rysuj || odleglosc) && (
            <SvgPart id="prosta-l" anchor={[onLine(tQ, 4.6).x - 26, onLine(tQ, 4.6).y]}>
              {longLine(onLine(tQ), n, trafia ? P.accent : P.warn, 3.5)}
              {trafia && <path d={rightMark(onLine(tQ), th + 180, th + 90, 15)} fill="none" stroke={P.accent} strokeWidth={2.5} />}
              {lineLabel(add(onLine(tQ, 5.1), u, -24), "l", trafia ? P.accent : P.warn)}
            </SvgPart>
          )}
        </g>
      )}

      {tryb === "rownolegla" && (
        <g clipPath="url(#ek-clip)">
          <SvgPart id="prosta-a" anchor={[onLine(5.4).x, onLine(5.4).y + 28]}>
            {longLine(O, u, P.x, 3.5)}
            {lineLabel(add(onLine(6.2), n, 14), "a", P.x)}
            <path d={rightMark(O, th, th + 90, 15)} fill="none" stroke={P.x} strokeWidth={2} pointerEvents="none" />
          </SvgPart>

          {/* linijka – szyna przy drugim boku kąta prostego */}
          <SvgPart id="linijka" anchor={[onLine(-1.1, 6.2).x - 18, onLine(-1.1, 6.2).y]}>
            {(() => {
              const w = 1.0;
              const a0 = onLine(0, -0.6);
              const a1 = onLine(0, 8);
              const b1 = onLine(-w, 8);
              const b0 = onLine(-w, -0.6);
              return (
                <>
                  <path d={`M ${a0.x} ${a0.y} L ${a1.x} ${a1.y} L ${b1.x} ${b1.y} L ${b0.x} ${b0.y} Z`} fill="rgba(111,205,230,0.1)" stroke={P.x} strokeWidth={1.8} />
                  {Array.from({ length: 9 }, (_, i) => {
                    const p0 = onLine(0, i);
                    const p1 = onLine(-0.3, i);
                    return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={P.x} strokeWidth={1.4} pointerEvents="none" />;
                  })}
                </>
              );
            })()}
          </SvgPart>

          {/* ślad ekierki na początku drogi */}
          {ek > 3 && (
            <path
              d={`M ${O.x} ${O.y} L ${onLine(4.6).x} ${onLine(4.6).y} L ${onLine(0, 2.6).x} ${onLine(0, 2.6).y} Z`}
              fill="none"
              stroke={P.y}
              strokeOpacity={0.35}
              strokeWidth={1.5}
              strokeDasharray="5 6"
              pointerEvents="none"
            />
          )}

          {(rysuj || odleglosc) && (
            <SvgPart id="prosta-b" anchor={[onLine(5.4, hQ).x, onLine(5.4, hQ).y - 26]}>
              {longLine(onLine(0, hQ), u, trafia ? P.accent : P.warn, 3.5)}
              {lineLabel(add(onLine(6.2, hQ), n, 14), "b", trafia ? P.accent : P.warn)}
            </SvgPart>
          )}

          <SvgPart id="ekierka" anchor={[onLine(1.6, hQ + 1.0).x, onLine(1.6, hQ + 1.0).y]}>
            {ekierkaShape(onLine(0, hQ), 4.6, 2.6)}
          </SvgPart>

          {odleglosc && trafia && (
            <SvgPart id="odleglosc" anchor={[onLine(-2.4, 1.5).x, onLine(-2.4, 1.5).y]}>
              {[-3.2, 5.6, 8.2].map((t) => (
                <g key={t} pointerEvents="none">
                  <line x1={onLine(t).x} y1={onLine(t).y} x2={onLine(t, 3).x} y2={onLine(t, 3).y} stroke={P.accent} strokeWidth={3} />
                  <Pill x={onLine(t, 1.5).x} y={onLine(t, 1.5).y} text="3 cm" color={P.accent} size={14} />
                </g>
              ))}
            </SvgPart>
          )}
        </g>
      )}

      {/* punkt P */}
      {tryb !== "kratka" && (
        <SvgPart id="punkt-p" anchor={[Ppt.x + 26, Ppt.y - 24]}>
          <circle cx={Ppt.x} cy={Ppt.y} r={trafia ? 9 : 7} fill={trafia ? P.accent : P.text} stroke="#0b0a17" strokeWidth={2} />
          <text x={Ppt.x - 12} y={Ppt.y - 12} textAnchor="end" fontSize={19} fontWeight={700} fill={P.text} fontFamily={FONT}>
            P
          </text>
        </SvgPart>
      )}

      {/* ───────── kartka w kratkę ───────── */}
      {tryb === "kratka" && (
        <>
          <SvgPart id="kratki" anchor={[W - 30, top + 16]}>
            <g pointerEvents="none">
              {Array.from({ length: Math.ceil(W / c) + 2 }, (_, i) => {
                const x = A.x + (i - Math.ceil(A.x / c)) * c;
                return <line key={`v${i}`} x1={x} x2={x} y1={top - 6} y2={H} stroke="rgba(111,205,230,0.26)" strokeWidth={1} />;
              })}
              {Array.from({ length: Math.ceil((H - top) / c) + 2 }, (_, i) => {
                const y = A.y + (i - Math.ceil((A.y - top) / c)) * c;
                return y < top - 6 ? null : <line key={`h${i}`} x1={0} x2={W} y1={y} y2={y} stroke="rgba(111,205,230,0.26)" strokeWidth={1} />;
              })}
            </g>
          </SvgPart>

          {/* odcinek równoległy: te same kroki z punktu C */}
          {rownolegly && (
            <SvgPart id="rownolegly" anchor={[G(-3 + dx / 2, 2 + dy / 2).x - 26, G(-3 + dx / 2, 2 + dy / 2).y - 20]}>
              <path d={`M ${G(-3, 2).x} ${G(-3, 2).y} H ${G(-3 + dx, 2).x} V ${G(-3 + dx, 2 + dy).y}`} fill="none" stroke={P.x} strokeWidth={2} strokeDasharray="5 5" />
              <line x1={G(-3, 2).x} y1={G(-3, 2).y} x2={G(-3 + dx, 2 + dy).x} y2={G(-3 + dx, 2 + dy).y} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" />
              {[
                [G(-3, 2), "C"],
                [G(-3 + dx, 2 + dy), "D"],
              ].map(([p, t]) => (
                <g key={t as string}>
                  <circle cx={(p as Pt).x} cy={(p as Pt).y} r={6} fill={P.accent} />
                  <text x={(p as Pt).x - 10} y={(p as Pt).y - 9} textAnchor="end" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                    {t as string}
                  </text>
                </g>
              ))}
            </SvgPart>
          )}

          {/* prostokąt dx × dy (obracany) */}
          {prostokat && (
            <SvgPart id="prostokat" anchor={[rotP(dx / 2, dy / 2, rot).x + 8, rotP(dx / 2, dy / 2, rot).y + 18]}>
              {rot > 0.5 && (
                <path
                  d={`M ${G(0, 0).x} ${G(0, 0).y} L ${G(dx, 0).x} ${G(dx, 0).y} L ${G(dx, dy).x} ${G(dx, dy).y} L ${G(0, dy).x} ${G(0, dy).y} Z`}
                  fill="none"
                  stroke={P.faint}
                  strokeWidth={1.5}
                  strokeDasharray="4 5"
                />
              )}
              <path
                d={`M ${rotP(0, 0, rot).x} ${rotP(0, 0, rot).y} L ${rotP(dx, 0, rot).x} ${rotP(dx, 0, rot).y} L ${rotP(dx, dy, rot).x} ${rotP(dx, dy, rot).y} L ${rotP(0, dy, rot).x} ${rotP(0, dy, rot).y} Z`}
                fill={P.y}
                fillOpacity={0.12}
                stroke={P.y}
                strokeWidth={1.5}
              />
            </SvgPart>
          )}

          {/* schodek: kroki w bok (niebieski) i w górę/dół (fioletowy) – obraca się razem z prostokątem */}
          <SvgPart id="schodek" anchor={[rotP(dx / 2, 0, rot).x, rotP(dx / 2, 0, rot).y + (dy >= 0 ? 30 : -30)]}>
            <line x1={rotP(0, 0, rot).x} y1={rotP(0, 0, rot).y} x2={rotP(dx, 0, rot).x} y2={rotP(dx, 0, rot).y} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
            <line x1={rotP(dx, 0, rot).x} y1={rotP(dx, 0, rot).y} x2={rotP(dx, dy, rot).x} y2={rotP(dx, dy, rot).y} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
            {rot < 0.5 && (
              <>
                <Pill x={G(dx / 2, 0).x} y={G(dx / 2, 0).y + (dy >= 0 ? 22 : -22)} text={`${dx} w prawo`} color={P.x} size={14} />
                {dy !== 0 && <Pill x={G(dx, dy / 2).x + 10} y={G(dx, dy / 2).y} text={`${Math.abs(dy)} w ${dy > 0 ? "górę" : "dół"}`} color={P.y} size={14} anchor="start" />}
              </>
            )}
            {Math.abs(rot - 90) < 0.5 && (
              <>
                <Pill x={G(0, dx * 0.62).x + (dy >= 0 ? 14 : -14)} y={G(0, dx * 0.62).y} text={`${dx} w górę`} color={P.x} size={14} anchor={dy >= 0 ? "start" : "end"} />
                {dy !== 0 && <Pill x={G(-dy / 2, dx).x} y={G(-dy / 2, dx).y - 22} text={`${Math.abs(dy)} w ${dy > 0 ? "lewo" : "prawo"}`} color={P.y} size={14} />}
              </>
            )}
          </SvgPart>

          {/* pułapka: zamienione liczby bez odwrócenia kierunku */}
          {pulapka && (
            <SvgPart id="pulapka" anchor={[G(Math.abs(dy), dy >= 0 ? dx : -dx).x + 26, G(Math.abs(dy), dy >= 0 ? dx : -dx).y]}>
              <line
                x1={A.x}
                y1={A.y}
                x2={G(Math.abs(dy), dy >= 0 ? dx : -dx).x}
                y2={G(Math.abs(dy), dy >= 0 ? dx : -dx).y}
                stroke={P.warn}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeDasharray="10 7"
              />
              <circle cx={G(Math.abs(dy), dy >= 0 ? dx : -dx).x} cy={G(Math.abs(dy), dy >= 0 ? dx : -dx).y} r={6} fill={P.warn} />
            </SvgPart>
          )}

          {/* odcinek AB i jego obrócona kopia */}
          <SvgPart id="odcinek-ab" anchor={[G(dx / 2, dy / 2).x + 12, G(dx / 2, dy / 2).y - 26]}>
            <line x1={A.x} y1={A.y} x2={G(dx, dy).x} y2={G(dx, dy).y} stroke={P.text} strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={G(dx, dy).x} cy={G(dx, dy).y} r={6} fill={P.text} />
            <text x={G(dx, dy).x + 10} y={G(dx, dy).y - 10} fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
              B
            </text>
          </SvgPart>
          {rot > 0.5 && !pulapka && !rownolegly && (
            <SvgPart id="obrocony" anchor={[rotP(dx, dy, rot).x - 28, rotP(dx, dy, rot).y - 8]}>
              <line x1={A.x} y1={A.y} x2={rotP(dx, dy, rot).x} y2={rotP(dx, dy, rot).y} stroke={P.accent} strokeWidth={4.5} strokeLinecap="round" />
              <circle cx={rotP(dx, dy, rot).x} cy={rotP(dx, dy, rot).y} r={6} fill={P.accent} />
              <text x={rotP(dx, dy, rot).x - 10} y={rotP(dx, dy, rot).y + 22} textAnchor="end" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                B′
              </text>
              {Math.abs(rot - 90) < 0.5 && (dx !== 0 || dy !== 0) && (
                <path
                  d={rightMark(A, (Math.atan2(dy, dx) * 180) / Math.PI, (Math.atan2(dy, dx) * 180) / Math.PI + 90, 15)}
                  fill="none"
                  stroke={P.accent}
                  strokeWidth={2.5}
                />
              )}
            </SvgPart>
          )}
          <circle cx={A.x} cy={A.y} r={7} fill={P.text} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
          <text x={A.x - 10} y={A.y + 22} textAnchor="end" fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            A
          </text>
        </>
      )}

      {/* ── odczyt ── */}
      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <rect x={0} y={0} width={W} height={top - 14} fill="#0b0a17" fillOpacity={tryb === "kratka" ? 0.75 : 0} pointerEvents="none" />
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </SvgStage>
  );
}
