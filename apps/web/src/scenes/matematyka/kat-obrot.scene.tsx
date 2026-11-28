/**
 * Kąt jako obrót ramienia (SVG, kl. IV).
 *
 * Jedno ramię stoi w miejscu, drugie obraca się wokół wierzchołka od 0 do pełnego obrotu. Łuk pokazuje, o ile ramię
 * się obróciło, a napis u góry nazywa kąt (zerowy, ostry, prosty, rozwarty, półpełny, wklęsły, pełny) i podaje,
 * jaka to część obrotu. Ramię przeciąga się palcem/myszą (albo suwakiem `kat`).
 *
 * Widoki (`widok`):
 *   "kat"   – zwykły kąt: stałe ramię w prawo, ruchome obraca się przeciwnie do wskazówek zegara; suwak długości
 *             ramion (`ramiona`) zmienia tylko długość kresek – łuk i nazwa kąta zostają te same,
 *   "zegar" – tarcza zegara: jedna wskazówka stoi na 12, druga obraca się zgodnie z ruchem wskazówek (minuty),
 *   "zwrot" – uczeń widziany z góry na boisku: „w prawo zwrot” = ćwierć obrotu w prawo, „w tył zwrot” = pół obrotu.
 *
 * Elementy (id → YAML `parts`): wierzcholek, ramie-stale, ramie-ruchome, luk, wzorzec, zapalki, tarcza, uczen, odczyt.
 * Stan (`controls`/`state`/`params`):
 *   kat       – obrót w stopniach 0–360 (suwak; przeciąganie ramienia też go zmienia)
 *   widok     – "kat" | "zegar" | "zwrot"
 *   ramiona   – długość narysowanych ramion 3–10 (widok "kat"; domyślnie 8)
 *   wzorzec   – wzorzec kąta prostego (róg kartki) przyłożony do stałego ramienia
 *   zapalki   – krótkie patyczki przyłożone do wierzchołka (doświadczenie: długość ramion nie zmienia kąta)
 *   litery    – podpisy A, B, C (wierzchołek B) i zapis ∠ABC
 *   stopnie   – pokazuj miarę w stopniach (90°, 180°, 360°)
 *   cwiartki  – cienkie linie co ćwierć obrotu (ile kątów prostych mieści się w obrocie)
 *   zakres    – 180 | 360: widok "kat" do kąta półpełnego (większy rysunek) albo do pełnego (domyślnie 180)
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Heading, arcPath, clamp, dirDeg, polar, rightMark, sectorPath, useSmooth, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 440;

function nazwa(k: number): string {
  if (k <= 0) return "kąt zerowy";
  if (k < 90) return "kąt ostry";
  if (k === 90) return "kąt prosty";
  if (k < 180) return "kąt rozwarty";
  if (k === 180) return "kąt półpełny";
  if (k < 360) return "kąt wklęsły";
  return "kąt pełny";
}

function obrot(k: number): string {
  if (k <= 0) return "bez obrotu";
  if (k < 90) return "mniej niż ćwierć obrotu";
  if (k === 90) return "ćwierć obrotu";
  if (k < 180) return "między ćwierć a pół obrotu";
  if (k === 180) return "pół obrotu";
  if (k < 270) return "więcej niż pół obrotu";
  if (k === 270) return "trzy czwarte obrotu";
  if (k < 360) return "więcej niż trzy czwarte obrotu";
  return "pełny obrót";
}

const PROSTE = ["", "1 kąt prosty", "2 kąty proste", "3 kąty proste", "4 kąty proste"];
const STRONY = ["północ", "wschód", "południe", "zachód", "północ"];

export default function KatObrot() {
  const scene = useScene();
  const widokRaw = String(useSceneValue("widok", "kat"));
  const widok = widokRaw === "zegar" || widokRaw === "zwrot" ? widokRaw : "kat";
  const katTarget = clamp(Number(useSceneValue("kat", 60)) || 0, 0, 360);
  const ramiona = clamp(Number(useSceneValue("ramiona", 8)) || 8, 3, 10);
  const wzorzec = Boolean(useSceneValue("wzorzec", false));
  const zapalki = Boolean(useSceneValue("zapalki", false));
  const litery = Boolean(useSceneValue("litery", false));
  const stopnie = Boolean(useSceneValue("stopnie", false));
  const cwiartki = Boolean(useSceneValue("cwiartki", false));
  const zakres = Number(useSceneValue("zakres", 180));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;

  // wierzchołek i kierunki: b0 – kierunek stałego ramienia, s – zwrot obrotu (+1 przeciwnie do zegara, −1 zgodnie)
  const top = narrow ? 118 : 104;
  // widok „kat” z zakresem do 180°: wierzchołek nisko, ramiona długie; pełny obrót – wierzchołek w środku
  const polowa = widok === "kat" && zakres <= 180;
  const maxArm = polowa ? Math.min(W / 2 - 28, H - top - 70) : Math.min(W / 2 - 26, (H - top - 18) / 2);
  const V: Pt = polowa ? { x: W / 2, y: H - 56 } : { x: W / 2, y: top + (H - top - 18) / 2 + 6 };
  const b0 = widok === "kat" ? 0 : 90;
  const s = widok === "kat" ? 1 : -1;

  const drag = useSvgDrag(svgRef, (p) => {
    const dir = dirDeg(V, p);
    const raw = (((dir - b0) * s) % 360 + 360) % 360;
    const cands = [raw, raw + 360, raw - 360].filter((c) => c >= -0.5 && c <= 360.5);
    let best = cands.reduce((a, c) => (Math.abs(c - katTarget) < Math.abs(a - katTarget) ? c : a), cands[0] ?? raw);
    // przy pełnym obrocie nie przeskakuj od razu do zera (i odwrotnie)
    if (katTarget > 300 && best < 60) best = 360;
    if (katTarget < 60 && best > 300) best = 0;
    const sn = widok === "zegar" ? 6 : 5;
    let v = Math.round(best / sn) * sn;
    const q = Math.round(best / 90) * 90;
    if (Math.abs(best - q) < 5) v = q;
    v = clamp(v, 0, polowa ? 180 : 360);
    if (v !== katTarget) scene.setValue("kat", v);
  });

  const shown = useSmooth(katTarget, 5, scene.motion > 0 && !drag.dragging);
  const k = Math.round(shown);

  const arm = widok === "kat" ? (maxArm * ramiona) / 10 : widok === "zegar" ? maxArm * 0.78 : maxArm * 0.86;
  const fixedEnd = polar(V, arm, b0);
  const movDir = b0 + s * shown;
  const movEnd = polar(V, arm, movDir);
  const rArc = widok === "kat" ? Math.min(42, arm * 0.62) : Math.min(50, arm * 0.45);
  const fz = narrow ? 1.08 : 1;

  /* ── napisy u góry ── */
  const l0 = `${nazwa(k)}${litery && widok === "kat" ? " ∠ABC" : ""}${stopnie ? ` · ${k}°` : ""}`;
  const l1Parts: string[] = [obrot(k)];
  if (k > 0 && k % 90 === 0) l1Parts.push(`= ${PROSTE[k / 90]}`);
  let l2 = "";
  let l2c: string = P.muted;
  if (widok === "kat" && wzorzec) {
    l2c = P.y;
    if (k === 0) l2 = "ramiona leżą jedno na drugim";
    else if (k < 90) l2 = "drugie ramię chowa się pod wzorcem";
    else if (k === 90) l2 = "drugie ramię pokrywa się z brzegiem wzorca";
    else if (k < 180) l2 = "drugie ramię wystaje poza wzorzec";
    else if (k === 180) l2 = "ramiona tworzą jedną prostą";
    else l2 = "obrót większy niż pół koła";
  } else if (widok === "zegar") {
    const godz = k / 30;
    const min = Math.round(k / 6);
    if (Number.isInteger(godz)) l2 = godz === 0 ? "wskazówka stoi na 12" : `wskazówka przeszła od 12 do ${godz === 12 ? 12 : godz} · ${min} minut`;
    else {
      const a = Math.floor(godz);
      l2 = `wskazówka między ${a === 0 ? 12 : a} a ${a + 1} · ok. ${min} minut`;
    }
  } else if (widok === "zwrot") {
    if (k % 90 === 0) {
      const cmd = k === 90 ? "„W prawo zwrot!” – " : k === 180 ? "„W tył zwrot!” – " : k === 360 ? "obrót „360” – " : "";
      l2 = `${cmd}patrzy na ${STRONY[k / 90]}`;
    } else l2 = "obraca się w prawo…";
  }
  const lines: { t: string; c?: string }[] = [{ t: l0, c: P.accent }, { t: l1Parts.join(" ") }];
  if (l2) lines.push({ t: l2, c: l2c });

  /* ── wzorzec kąta prostego (róg kartki) ── */
  const wz = Math.min(maxArm * 0.55, 150);
  const wA = polar(V, wz, b0);
  const wB = polar(V, wz, b0 + s * 90);
  const wC = { x: wA.x + wB.x - V.x, y: wA.y + wB.y - V.y };

  /* ── zapałki: krótkie patyczki na ramionach ── */
  const zl = Math.max(26, maxArm * 0.3);

  const labelAt = (a: number, r: number, t: string, c: string) => {
    const p = polar(V, r, a);
    return (
      <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize={18 * fz} fontWeight={700} fill={c} fontFamily={FONT} pointerEvents="none">
        {t}
      </text>
    );
  };

  const full = k >= 360;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${nazwa(k)} – ${obrot(k)}`} style={{ touchAction: "none" }}>
      {/* tło do przeciągania: ramię obraca się do palca */}
      <rect x={0} y={top - 10} width={W} height={H - top + 10} fill="transparent" {...drag.handlers} style={{ cursor: "crosshair", touchAction: "none" }} />

      {/* ── tarcza zegara ── */}
      {widok === "zegar" && (
        <SvgPart id="tarcza" anchor={[V.x + maxArm * 0.72, V.y - maxArm * 0.72]}>
          <circle cx={V.x} cy={V.y} r={maxArm} fill="rgba(242,241,248,0.03)" stroke={P.faint} strokeWidth={2} pointerEvents="none" />
          {Array.from({ length: 60 }, (_, i) => {
            const a = 90 - i * 6;
            const big = i % 5 === 0;
            const p0 = polar(V, maxArm - (big ? 12 : 6), a);
            const p1 = polar(V, maxArm - 2, a);
            return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={big ? P.muted : P.faint} strokeWidth={big ? 2.5 : 1} pointerEvents="none" />;
          })}
          {Array.from({ length: 12 }, (_, i) => {
            const h = i + 1;
            const p = polar(V, maxArm - 30, 90 - h * 30);
            return (
              <text key={h} x={p.x} y={p.y + 6} textAnchor="middle" fontSize={17 * fz} fontWeight={600} fill={P.muted} fontFamily={FONT} pointerEvents="none">
                {h}
              </text>
            );
          })}
        </SvgPart>
      )}

      {/* ── kierunki świata ── */}
      {widok === "zwrot" && (
        <g pointerEvents="none">
          <circle cx={V.x} cy={V.y} r={maxArm * 0.86} fill="none" stroke={P.grid} strokeWidth={2} />
          {[90, 0, 270, 180].map((a, i) => {
            const p = polar(V, maxArm * 0.86 + 4, a);
            const lab = ["północ", "wschód", "południe", "zachód"][i]!;
            const anchor = a === 0 ? "end" : a === 180 ? "start" : "middle";
            const dy = a === 90 ? -8 : a === 270 ? 22 : -10;
            return (
              <text key={a} x={p.x + (a === 0 ? 2 : a === 180 ? -2 : 0)} y={p.y + dy} textAnchor={anchor} fontSize={15 * fz} fill={P.dim} fontFamily={FONT}>
                {lab}
              </text>
            );
          })}
        </g>
      )}

      {/* ── ćwiartki obrotu ── */}
      {cwiartki && (
        <g pointerEvents="none">
          {[1, 2, 3].map((j) => {
            const p = polar(V, maxArm * 0.95, b0 + s * 90 * j);
            return <line key={j} x1={V.x} y1={V.y} x2={p.x} y2={p.y} stroke={P.faint} strokeWidth={1.5} strokeDasharray="5 7" />;
          })}
          {[1, 2, 3, 4].map((j) => {
            if (k < j * 90) return null;
            return <path key={j} d={rightMark(V, b0 + s * 90 * (j - 1), b0 + s * 90 * j, 13)} fill="none" stroke={P.accent} strokeWidth={1.5} opacity={0.75} />;
          })}
        </g>
      )}

      {/* ── wzorzec kąta prostego ── */}
      {widok === "kat" && wzorzec && (
        <SvgPart id="wzorzec" anchor={[(V.x + wC.x) / 2 + 16, (V.y + wC.y) / 2 - 16]}>
          <path
            d={`M ${V.x} ${V.y} L ${wA.x} ${wA.y} L ${wC.x} ${wC.y} L ${wB.x} ${wB.y} Z`}
            fill={P.y}
            fillOpacity={0.16}
            stroke={P.y}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path d={rightMark(V, b0, b0 + s * 90, 18)} fill="none" stroke={P.y} strokeWidth={2} />
        </SvgPart>
      )}

      {/* ── łuk kąta ── */}
      <SvgPart id="luk" anchor={[polar(V, rArc + 26, b0 + (s * Math.max(shown, 20)) / 2).x, polar(V, rArc + 26, b0 + (s * Math.max(shown, 20)) / 2).y]}>
        {k > 0 && <path d={sectorPath(V, k === 90 ? rArc * 0.7 : rArc, b0, s * shown)} fill={P.accent} fillOpacity={0.13} pointerEvents="none" />}
        {k > 0 && k !== 90 && <path d={arcPath(V, rArc, b0, s * shown)} fill="none" stroke={P.accent} strokeWidth={3} strokeLinecap="round" />}
        {k === 90 && (
          <>
            <path d={arcPath(V, rArc * 0.7, b0, s * 90)} fill="none" stroke={P.accent} strokeWidth={3} />
            {(() => {
              const d = polar(V, rArc * 0.38, b0 + s * 45);
              return <circle cx={d.x} cy={d.y} r={3.6} fill={P.accent} />;
            })()}
          </>
        )}
        {full && <circle cx={V.x} cy={V.y} r={rArc} fill="none" stroke={P.accent} strokeWidth={3} />}
      </SvgPart>

      {/* ── stałe ramię ── */}
      <SvgPart id="ramie-stale" anchor={[polar(V, arm * 0.62, b0).x + (widok === "kat" ? 0 : -24), polar(V, arm * 0.62, b0).y + (widok === "kat" ? 26 : 0)]}>
        <line x1={V.x} y1={V.y} x2={fixedEnd.x} y2={fixedEnd.y} stroke={P.x} strokeWidth={widok === "zegar" ? 7 : 4} strokeLinecap="round" strokeDasharray={widok === "zwrot" ? "8 8" : undefined} />
        {widok === "kat" && <path d={`M ${fixedEnd.x + 2} ${fixedEnd.y} l -12 -6 v 12 Z`} fill={P.x} />}
      </SvgPart>

      {/* ── zapałki ── */}
      {widok === "kat" && zapalki && (
        <SvgPart id="zapalki" anchor={[polar(V, zl + 22, b0 + (s * shown) / 2).x, polar(V, zl + 22, b0 + (s * shown) / 2).y]}>
          {[b0, movDir].map((a, i) => {
            const e = polar(V, zl, a);
            const o = polar({ x: 0, y: 0 }, 7, a + s * 90 * (i === 0 ? 1 : -1));
            return (
              <g key={i} pointerEvents="none">
                <line x1={V.x + o.x} y1={V.y + o.y} x2={e.x + o.x} y2={e.y + o.y} stroke="#e9b872" strokeWidth={6} strokeLinecap="round" />
                <circle cx={e.x + o.x} cy={e.y + o.y} r={5} fill={P.warn} />
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* ── ruchome ramię ── */}
      <SvgPart id="ramie-ruchome" anchor={[polar(V, arm * 0.62, movDir + s * 14).x, polar(V, arm * 0.62, movDir + s * 14).y]}>
        <line x1={V.x} y1={V.y} x2={movEnd.x} y2={movEnd.y} stroke={P.accent} strokeWidth={widok === "zegar" ? 6 : 4.5} strokeLinecap="round" />
        {widok === "kat" && (
          <path
            d={`M ${movEnd.x} ${movEnd.y} L ${polar(movEnd, 13, movDir + 180 - 28).x} ${polar(movEnd, 13, movDir + 180 - 28).y} L ${polar(movEnd, 13, movDir + 180 + 28).x} ${polar(movEnd, 13, movDir + 180 + 28).y} Z`}
            fill={P.accent}
          />
        )}
        {/* uchwyt */}
        <circle cx={movEnd.x} cy={movEnd.y} r={widok === "kat" ? 10 : 9} fill={P.panel} stroke={P.accent} strokeWidth={3} pointerEvents="none" />
        <circle cx={movEnd.x} cy={movEnd.y} r={28} fill="transparent" {...drag.handlers} />
      </SvgPart>

      {/* ── uczeń z góry ── */}
      {widok === "zwrot" && (
        <SvgPart id="uczen" anchor={[V.x - 40, V.y + 40]}>
          <g transform={`rotate(${-movDir + 90} ${V.x} ${V.y})`} pointerEvents="none">
            <ellipse cx={V.x} cy={V.y} rx={30} ry={17} fill="#3a3658" stroke={P.muted} strokeWidth={2} />
            <circle cx={V.x} cy={V.y} r={13} fill="#5b567f" stroke={P.text} strokeWidth={2} />
            <path d={`M ${V.x - 7} ${V.y - 12} L ${V.x} ${V.y - 24} L ${V.x + 7} ${V.y - 12} Z`} fill={P.accent} />
          </g>
        </SvgPart>
      )}

      {/* ── wierzchołek ── */}
      <SvgPart id="wierzcholek" anchor={[V.x - 28, V.y + 28]}>
        <circle cx={V.x} cy={V.y} r={widok === "zwrot" ? 0 : 7} fill={P.text} />
      </SvgPart>

      {litery && widok === "kat" && (
        <>
          {labelAt(b0 - 12, arm * 0.88, "A", P.x)}
          {labelAt(movDir + 12, arm * 0.88, "C", P.accent)}
          {labelAt(b0 + s * shown / 2 + 180, 24, "B", P.text)}
        </>
      )}

      {/* ── odczyt ── */}
      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 21 : 22} />
      </SvgPart>
    </SvgStage>
  );
}
