/**
 * Scena SVG zespołu C8: wpływ etanolu na białko i toksyczność alkoholi (chemia kl. VIII, lekcja laboratoryjna).
 *
 * Widok "doswiadczenie" (domyślny): dwie probówki jak w lekcji – 1: białko jaja + woda (próba kontrolna),
 * 2: białko jaja + etanol (próba badawcza), albo kawałki wątróbki (`material`). Obok dwie „lupy” z modelem
 * drobinowym: łańcuchy białka (koraliki = cegiełki łańcucha) zwinięte w swój kształt, trzymany słabymi
 * oddziaływaniami (limonkowe kreski). W wodzie kształt zostaje. Etanol rozrywa oddziaływania – łańcuchy się
 * rozwijają, plączą z sąsiednimi i zbijają w grudkę (ścięcie, biały kłaczkowaty osad). Dolanie wody nie przywraca
 * kształtu – denaturacja jest nieodwracalna. Model umowny: łańcuch prawdziwego białka ma setki cegiełek.
 *   Etapy (`etap`): 0 – białko w obu probówkach, 1 – dolano wodę / etanol, 2 – po 2–3 minutach,
 *   3 – do probówki 2 dolano dużo wody.
 *   Elementy: "probowka-1", "probowka-2", "lupa-1", "lupa-2", "lancuch", "oddzialywania", "etanol-drobiny",
 *   "woda-drobiny", "osad", "piktogram".
 *   Klucze: etap (0–3), material ("bialko" | "watrobka").
 *
 * Widok "dwa-alkohole": dwie jednakowe butelki z bezbarwną cieczą – nie da się ich odróżnić wyglądem ani
 * zapachem (`odkryj` pokazuje, która to który alkohol) i dwie drogi w wątrobie, jak w lekcji: metanol → m.in.
 * kwas mrówkowy → uszkadza nerw wzrokowy i siatkówkę, zakwasza krew; etanol → aldehyd octowy → uszkadza komórki
 * wątroby. Bez dawek i liczb – rzeczowo, jak w lekcji.
 *   Elementy: "butelki", "szlak-metanol", "szlak-etanol", "zasada".
 *   Klucze: odkryj (false).
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp, kolorPierwiastka, lerp, losowe, mieszajKolor } from "./svg-wspolne";
import { PiktogramPalny, Strzalka, Tx, Zasada, useSzeroko } from "./wieza-destylacyjna-i-spalanie-wspolne";

export default function DenaturacjaBialka() {
  const widok = String(useSceneValue("widok", "doswiadczenie"));
  return widok === "dwa-alkohole" ? <DwaAlkohole /> : <Doswiadczenie />;
}

/* ════════════════════════════ model łańcuchów ════════════════════════════ */

const N_KOR = 22; // koraliki w łańcuchu (umownie)
const LANCUCHY = 3;
const BIALKO = "#efb07c";

type P2 = { x: number; y: number };

/**
 * Zwinięty łańcuch: zwarta „harmonijka” – cztery odcinki łańcucha ułożone obok siebie i połączone zakrętami
 * (jednostki: promień lupy = 1). `obrot` – obrót całego zwoju, żeby trzy białka nie wyglądały identycznie.
 */
const KROK_K = 0.08; // odstęp sąsiednich koralików
const KROK_R = 0.17; // odstęp sąsiednich odcinków
function zwiniety(cx: number, cy: number, obrot: number): P2[] {
  const lok: P2[] = [];
  for (let r = 0; r < 4 && lok.length < N_KOR; r++) {
    const y = (r - 1.5) * KROK_R;
    for (let c = 0; c < 5 && lok.length < N_KOR; c++) {
      const k = r % 2 === 0 ? c : 4 - c;
      lok.push({ x: (k - 2) * KROK_K, y });
    }
    // zakręt na końcu odcinka
    if (r < 3 && lok.length < N_KOR) lok.push({ x: (r % 2 === 0 ? 2.75 : -2.75) * KROK_K, y: y + KROK_R / 2 });
  }
  const co = Math.cos(obrot);
  const si = Math.sin(obrot);
  return lok.map((p) => ({ x: cx + p.x * co - p.y * si, y: cy + p.x * si + p.y * co }));
}

/** Słabe oddziaływania utrzymujące zwój: między sąsiednimi odcinkami (koraliki nr 1 i 3 każdego odcinka). */
function oddzialywania(): [number, number][] {
  // numery koralików: odcinek r zaczyna się od r · 6 (5 koralików + zakręt)
  const nr = (r: number, c: number) => r * 6 + (r % 2 === 0 ? c : 4 - c);
  const out: [number, number][] = [];
  for (let r = 0; r < 3; r++)
    for (const c of [1, 3]) {
      const a = nr(r, c);
      const b = nr(r + 1, c);
      if (b < N_KOR) out.push([a, b]);
    }
  return out;
}

/** Rozwinięte i splątane łańcuchy: wydłużone, przecinające się ścieżki w jednej grudce na środku. */
function splatany(j: number): P2[] {
  const rnd = losowe(31 + j * 17);
  const kat0 = (j / LANCUCHY) * Math.PI * 2 + 0.4;
  let x = Math.cos(kat0) * 0.52;
  let y = Math.sin(kat0) * 0.46 + 0.04;
  let kier = kat0 + Math.PI + (rnd() - 0.5) * 0.6;
  const out: P2[] = [];
  for (let i = 0; i < N_KOR; i++) {
    out.push({ x, y });
    kier += (rnd() - 0.5) * 1.1;
    let nx = x + Math.cos(kier) * 0.085;
    let ny = y + Math.sin(kier) * 0.085;
    // trzymaj się grudki (promień ok. 0,58)
    const d = Math.hypot(nx, ny - 0.04);
    if (d > 0.58) {
      kier += Math.PI * 0.75;
      nx = x + Math.cos(kier) * 0.085;
      ny = y + Math.sin(kier) * 0.085;
    }
    x = nx;
    y = ny;
  }
  return out;
}

const SRODKI: [number, number, number][] = [
  [-0.4, -0.3, 0.5],
  [0.42, -0.24, -0.4],
  [0.0, 0.42, 1.45],
];

function Lupa({ x, y, w, h, k, etanol, woda, tytul, podpis, fs, id, uid }: { x: number; y: number; w: number; h: number; k: number; etanol: number; woda: number; tytul: string; podpis: string[]; fs: number; id: string; uid: string }) {
  const R = Math.min(w, h - fs * 4.6) / 2 - 6;
  const cx = x + w / 2;
  const cy = y + fs * 1.9 + R + 4;
  const S = (p: P2) => ({ x: cx + p.x * R, y: cy + p.y * R });
  const lancuchy = useMemo(
    () =>
      SRODKI.map(([a, b, o], j) => {
        const z = zwiniety(a, b, o);
        return { z, s: splatany(j), od: oddzialywania() };
      }),
    [],
  );
  const drobiny = useMemo(() => {
    const rnd = losowe(5);
    return Array.from({ length: 34 }, () => {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 0.92;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r, obr: rnd() * 180 };
    });
  }, []);
  const clip = `${uid}-${id}`;
  const nEt = Math.round(clamp(etanol, 0, 1) * 16);
  const nWo = Math.round(clamp(woda, 0, 1) * 18);
  return (
    <g>
      <SvgPart id={id} anchor={[x + w - 20, y + 16]}>
        <rect x={x} y={y} width={w} height={h} rx={16} fill={C.panel} stroke={C.line} />
        <text x={cx} y={y + fs * 1.3} textAnchor="middle" fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {tytul}
        </text>
        <circle cx={cx} cy={cy} r={R} fill="rgba(74,168,255,0.06)" stroke="rgba(220,230,255,0.4)" strokeWidth={2} />
        {podpis.map((l, i) => (
          <text key={i} x={cx} y={cy + R + fs * (1.35 + 1.2 * i)} textAnchor="middle" fontSize={fs} fill={i === 0 ? C.text : C.muted} fontFamily={FONT}>
            {l}
          </text>
        ))}
      </SvgPart>
      <clipPath id={clip}>
        <circle cx={cx} cy={cy} r={R} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {/* drobiny wody i etanolu (tło) */}
        <SvgPart id="woda-drobiny">
          {drobiny.slice(0, nWo).map((d, i) => (
            <circle key={i} cx={cx + d.x * R} cy={cy + d.y * R} r={Math.max(2.5, R * 0.03)} fill={C.wodaBrzeg} opacity={0.8} />
          ))}
        </SvgPart>
        {nEt > 0 && (
          <SvgPart id="etanol-drobiny">
            {drobiny.slice(18, 18 + nEt).map((d, i) => {
              const p = S({ x: d.x * 0.98, y: d.y * 0.98 });
              const r = Math.max(2.6, R * 0.032);
              return (
                <g key={i} transform={`rotate(${d.obr} ${p.x} ${p.y})`}>
                  <circle cx={p.x - r * 1.7} cy={p.y} r={r} fill={kolorPierwiastka("C")} stroke="rgba(255,255,255,0.5)" strokeWidth={0.8} />
                  <circle cx={p.x} cy={p.y} r={r} fill={kolorPierwiastka("C")} stroke="rgba(255,255,255,0.5)" strokeWidth={0.8} />
                  <circle cx={p.x + r * 1.7} cy={p.y} r={r} fill={kolorPierwiastka("O")} />
                </g>
              );
            })}
          </SvgPart>
        )}
        {/* słabe oddziaływania – znikają, gdy łańcuch się rozwija */}
        {k < 0.5 && (
          <SvgPart id="oddzialywania">
            {lancuchy.map((l, j) =>
              l.od.map(([a, b], i) => {
                const A = S(l.z[a]!);
                const B = S(l.z[b]!);
                return <line key={`${j}-${i}`} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={C.accent} strokeWidth={3} strokeDasharray="4 3" opacity={1 - 2 * k} />;
              }),
            )}
          </SvgPart>
        )}
        <SvgPart id="lancuch">
          {lancuchy.map((l, j) => {
            const pts = l.z.map((p, i) => S({ x: lerp(p.x, l.s[i]!.x, k), y: lerp(p.y, l.s[i]!.y, k) }));
            const r = Math.max(3.4, R * 0.042);
            return (
              <g key={j}>
                <polyline points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill="none" stroke={BIALKO} strokeWidth={r * 0.7} strokeLinejoin="round" opacity={0.75} />
                {pts.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r={r} fill={BIALKO} stroke={C.ink} strokeWidth={0.8} />
                ))}
              </g>
            );
          })}
        </SvgPart>
      </g>
    </g>
  );
}

/* ════════════════════════════ probówki ════════════════════════════ */

function Probowka({ x, y, w, h, poziom, mgla, osad, watrobka, kolorWatrobki, uid, id }: { x: number; y: number; w: number; h: number; poziom: number; mgla: number; osad: number; watrobka: boolean; kolorWatrobki: string; uid: string; id: string }) {
  const r = w / 2;
  const d = `M${x - r},${y} L${x - r},${y + h - r} A${r},${r} 0 0 0 ${x + r},${y + h - r} L${x + r},${y}`;
  const yc = y + h - (h - 6) * poziom;
  const clip = `${uid}-${id}`;
  const ciecz = watrobka ? "rgba(74,168,255,0.14)" : mieszajKolor("#e6d9a8", "#f1eee4", mgla);
  const kryj = watrobka ? 1 : 0.42 + 0.48 * mgla;
  const rnd = losowe(id === "probowka-2" ? 9 : 4);
  const klaczki = Array.from({ length: 9 }, () => ({ x: (rnd() - 0.5) * (w - 16), y: rnd(), rx: 4 + rnd() * 5, ry: 2.5 + rnd() * 3 }));
  return (
    <g>
      <clipPath id={clip}>
        <path d={`${d} Z`} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={x - r} y={yc} width={w} height={h} fill={ciecz} fillOpacity={kryj} />
        {watrobka && <path d={`M${x - r * 0.7},${y + h - r * 0.4} Q${x - r * 0.8},${y + h - r * 1.6} ${x},${y + h - r * 1.5} Q${x + r * 0.9},${y + h - r * 1.4} ${x + r * 0.7},${y + h - r * 0.3} Q${x},${y + h + r * 0.1} ${x - r * 0.7},${y + h - r * 0.4} Z`} fill={kolorWatrobki} />}
        {!watrobka &&
          osad > 0.02 &&
          klaczki.map((k, i) => <ellipse key={i} cx={x + k.x} cy={yc + 10 + k.y * (y + h - yc - 18)} rx={k.rx} ry={k.ry} fill="#f7f4ea" opacity={osad} />)}
        <line x1={x - r} y1={yc} x2={x + r} y2={yc} stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} />
      </g>
      <path d={d} fill="none" stroke={C.szklo} strokeWidth={2.2} />
      <ellipse cx={x} cy={y} rx={r + 3} ry={3} fill="none" stroke={C.szklo} strokeWidth={1.6} />
    </g>
  );
}

const ETAPY = ["w obu probówkach białko jaja", "dolewamy: do 1 wodę, do 2 etanol", "po 2–3 minutach", "do probówki 2 dolewamy dużo wody"];

function Doswiadczenie() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0))), 0, 3);
  const watrobka = String(useSceneValue("material", "bialko")) === "watrobka";
  const anim = scene.motion > 0;
  const cel = { k: [0, 0.4, 1, 1][etap]!, mgla: [0, 0.35, 1, 1][etap]!, et: [0, 1, 1, 0.45][etap]! };
  const [kA, mA, eA] = useTween([cel.k, cel.mgla, cel.et], 2.2, anim);
  const k = kA ?? cel.k;
  const mgla = mA ?? cel.mgla;
  const et = eA ?? cel.et;

  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22;
  const mat = watrobka ? "wątróbka" : "białko jaja";
  const nazwaEtapu = watrobka && etap === 0 ? "w obu probówkach kawałek wątróbki" : ETAPY[etap]!;

  // probówki
  const T = wide ? { y: 92, w: 58, h: 220, x1: 90, x2: 200 } : { y: 62, w: 50, h: 158, x1: 58, x2: 178 };
  const poz1 = etap === 0 ? 0.32 : 0.7;
  const poz2 = etap === 0 ? 0.32 : etap === 3 ? 0.94 : 0.7;
  const kolW1 = "#8e2f35";
  const kolW2 = mieszajKolor("#8e2f35", "#b9938c", mgla);
  const B = wide ? { x: 280, y: 110 } : { x: 268, y: 72 };

  // lupy
  const Lp = wide ? { y: 54, h: 430, w: 236, x1: 448, x2: 692 } : { y: 300, h: 282, w: 262, x1: 14, x2: 284 };
  const pod2 =
    etap === 0 ? ["zwinięte:", "kształt zachowany"] : etap === 1 ? ["etanol rozrywa", "oddziaływania"] : etap === 2 ? ["rozwinięte", "i splątane – ścięcie"] : ["woda nie przywraca", "kształtu"];

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Doświadczenie: ${mat} z wodą i z etanolem. Etap ${etap}: ${nazwaEtapu}.`}>
      <text x={14} y={wide ? 32 : 34} fontSize={fs} fontFamily={FONT} fill={C.text}>
        <tspan fontWeight={750} fill={C.accent}>
          Etap {etap}:{" "}
        </tspan>
        {nazwaEtapu}
      </text>

      {/* ── statyw z probówkami ── */}
      <rect x={T.x1 - T.w} y={T.y + T.h * 0.66} width={T.x2 - T.x1 + 2 * T.w} height={10} rx={4} fill="#4a4b5e" />
      <SvgPart id="probowka-1" anchor={[T.x1 - T.w / 2 - 16, T.y + 18]}>
        <Probowka x={T.x1} y={T.y} w={T.w} h={T.h} poziom={poz1} mgla={0} osad={0} watrobka={watrobka} kolorWatrobki={kolW1} uid={uid} id="probowka-1" />
        <text x={T.x1} y={T.y + T.h + fs * 1.4} textAnchor="middle" fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          1
        </text>
        <text x={T.x1} y={T.y + T.h + fs * 2.6} textAnchor="middle" fontSize={fs} fill={C.muted} fontFamily={FONT}>
          {etap === 0 ? mat.split(" ")[0] : "+ woda"}
        </text>
      </SvgPart>
      <SvgPart id="probowka-2" anchor={[T.x2 + T.w / 2 + 16, T.y + 18]}>
        <Probowka x={T.x2} y={T.y} w={T.w} h={T.h} poziom={poz2} mgla={mgla} osad={clamp((mgla - 0.4) / 0.6, 0, 1)} watrobka={watrobka} kolorWatrobki={kolW2} uid={uid} id="probowka-2" />
        <text x={T.x2} y={T.y + T.h + fs * 1.4} textAnchor="middle" fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          2
        </text>
        <text x={T.x2} y={T.y + T.h + fs * 2.6} textAnchor="middle" fontSize={etap === 3 ? fs * 0.9 : fs} fill={C.muted} fontFamily={FONT}>
          {etap === 0 ? mat.split(" ")[0] : etap === 3 ? "etanol + woda" : "+ etanol"}
        </text>
      </SvgPart>
      {etap >= 2 && !watrobka && (
        <SvgPart id="osad" anchor={[T.x2 + T.w / 2 + 16, T.y + T.h - 30]}>
          <rect x={T.x2 - T.w / 2} y={T.y + T.h * 0.4} width={T.w} height={T.h * 0.6} fill="transparent" />
        </SvgPart>
      )}

      {/* ── odczynniki: woda i etanol (łatwopalny) ── */}
      <g>
        {[
          { x: B.x, nazwa: "woda", kol: C.woda },
          { x: B.x + (wide ? 74 : 70), nazwa: "etanol", kol: "rgba(235,238,255,0.12)" },
        ].map((b) => (
          <g key={b.nazwa}>
            <path d={`M${b.x - 22},${B.y + 40} L${b.x - 22},${B.y + 120} Q${b.x - 22},${B.y + 128} ${b.x - 14},${B.y + 128} L${b.x + 14},${B.y + 128} Q${b.x + 22},${B.y + 128} ${b.x + 22},${B.y + 120} L${b.x + 22},${B.y + 40} L${b.x + 9},${B.y + 26} L${b.x + 9},${B.y + 10} L${b.x - 9},${B.y + 10} L${b.x - 9},${B.y + 26} Z`} fill={b.kol} stroke={C.szklo} strokeWidth={1.8} />
            <text x={b.x} y={B.y + 128 + fs * 1.3} textAnchor="middle" fontSize={fs} fill={C.muted} fontFamily={FONT}>
              {b.nazwa}
            </text>
          </g>
        ))}
        <SvgPart id="piktogram" anchor={[B.x + (wide ? 74 : 70) + 30, B.y + 54]}>
          <PiktogramPalny x={B.x + (wide ? 74 : 70)} y={B.y + 82} r={wide ? 20 : 19} />
        </SvgPart>
        {etap === 1 && (
          <>
            <Strzalka x1={B.x - 6} y1={B.y + 4} x2={T.x1 + 10} y2={T.y - 8} kolor={C.cold} w={2.4} dash="5 5" />
            <Strzalka x1={B.x + (wide ? 74 : 70) - 8} y1={B.y + 2} x2={T.x2 + 14} y2={T.y - 10} kolor={C.muted} w={2.4} dash="5 5" />
          </>
        )}
        {wide ? (
          <text x={B.x - 22} y={B.y + 128 + fs * 3} fontSize={fs * 0.95} fill={C.muted} fontFamily={FONT}>
            <tspan x={B.x - 22}>etanol jest łatwopalny –</tspan>
            <tspan x={B.x - 22} dy={fs * 1.25}>
              w pobliżu nie może być ognia
            </tspan>
          </text>
        ) : (
          <text x={392} y={B.y + 52} fontSize={fs} fill={C.muted} fontFamily={FONT}>
            <tspan x={392}>etanol jest</tspan>
            <tspan x={392} dy={fs * 1.3}>
              łatwopalny –
            </tspan>
            <tspan x={392} dy={fs * 1.3}>
              bez ognia
            </tspan>
          </text>
        )}
      </g>

      {/* ── lupy: model drobinowy ── */}
      <Lupa x={Lp.x1} y={Lp.y} w={Lp.w} h={Lp.h} k={0} etanol={0} woda={etap === 0 ? 0.6 : 1} tytul={wide ? "probówka 1 (woda)" : "1 · woda"} podpis={["zwinięte:", "kształt zachowany"]} fs={fs} id="lupa-1" uid={uid} />
      <Lupa x={Lp.x2} y={Lp.y} w={Lp.w} h={Lp.h} k={k} etanol={etap === 0 ? 0 : et} woda={etap === 3 ? 1 : 0.6} tytul={wide ? "probówka 2 (etanol)" : "2 · etanol"} podpis={pod2} fs={fs} id="lupa-2" uid={uid} />
    </SvgStage>
  );
}

/* ════════════════════════════ dwa alkohole ════════════════════════════ */

function Butelka({ x, y, w, h, napis, fs }: { x: number; y: number; w: number; h: number; napis: string; fs: number }) {
  const s = w / 2;
  return (
    <g>
      <path
        d={`M${x - s},${y + h * 0.3} L${x - s},${y + h - 10} Q${x - s},${y + h} ${x - s + 10},${y + h} L${x + s - 10},${y + h} Q${x + s},${y + h} ${x + s},${y + h - 10} L${x + s},${y + h * 0.3} Q${x + s},${y + h * 0.2} ${x + s * 0.35},${y + h * 0.14} L${x + s * 0.35},${y} L${x - s * 0.35},${y} L${x - s * 0.35},${y + h * 0.14} Q${x - s},${y + h * 0.2} ${x - s},${y + h * 0.3} Z`}
        fill="rgba(235,238,255,0.07)"
        stroke={C.szklo}
        strokeWidth={2}
      />
      <rect x={x - s + 3} y={y + h * 0.42} width={w - 6} height={h * 0.56} rx={8} fill="rgba(235,238,255,0.1)" />
      <rect x={x - s * 0.8} y={y + h * 0.5} width={s * 1.6} height={fs * 1.6} rx={4} fill="#e9e6dc" />
      <text x={x} y={y + h * 0.5 + fs * 1.15} textAnchor="middle" fontSize={fs * (napis.length > 2 ? 0.72 : 1)} fontWeight={700} fill={C.ink} fontFamily={FONT}>
        {napis}
      </text>
    </g>
  );
}

function Szlak({ x, y, w, fs, wzor, produkt, skutki, id }: { x: number; y: number; w: number; fs: number; wzor: string; produkt: string[]; skutki: string[]; id: string }) {
  const bh = fs * 2.4;
  const b1 = fs * 5.4;
  const b2 = fs * 8.4;
  const xs = x + w - b2;
  return (
    <SvgPart id={id} anchor={[x + w - 16, y - 6]}>
      <rect x={x} y={y} width={b1} height={bh} rx={10} fill={C.panel} stroke={C.line} />
      <Tx x={x + b1 / 2} y={y + bh / 2 + fs * 0.36} s={wzor} size={fs * 1.05} weight={700} anchor="middle" />
      <Strzalka x1={x + b1 + 8} y1={y + bh / 2} x2={xs - 8} y2={y + bh / 2} kolor={C.muted} w={2.4} grot={fs * 0.55} />
      <text x={(x + b1 + xs) / 2} y={y + bh / 2 - fs * 0.5} textAnchor="middle" fontSize={fs * 0.85} fill={C.muted} fontFamily={FONT}>
        wątroba
      </text>
      <rect x={xs} y={y} width={b2} height={bh} rx={10} fill="rgba(240,106,142,0.1)" stroke="rgba(240,106,142,0.5)" />
      {produkt.map((l, i) => (
        <text key={i} x={xs + b2 / 2} y={y + bh / 2 + fs * 0.85 * (0.35 + 1.15 * (i - (produkt.length - 1) / 2))} textAnchor="middle" fontSize={fs * (produkt.length > 1 ? 0.85 : 1)} fontWeight={650} fill={C.text} fontFamily={FONT}>
          {l}
        </text>
      ))}
      {skutki.map((l, i) => (
        <text key={i} x={x} y={y + bh + fs * (1.3 + 1.2 * i)} fontSize={fs} fill={C.text} fontFamily={FONT}>
          {l}
        </text>
      ))}
    </SvgPart>
  );
}

function DwaAlkohole() {
  const { ref, wide } = useSzeroko();
  const odkryj = !!useSceneValue("odkryj", false);
  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22;
  const Bt = wide ? { y: 60, w: 86, h: 190, x1: 80, x2: 220 } : { y: 24, w: 74, h: 168, x1: 60, x2: 170 };
  const S = wide ? { x: 360, y1: 70, y2: 280, w: 560 } : { x: 14, y1: 300, y2: 440, w: 532 };
  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Metanol i etanol: wyglądają tak samo, ale w wątrobie powstają z nich inne, szkodliwe związki.">
      <SvgPart id="butelki" anchor={[Bt.x2 + Bt.w / 2 + 14, Bt.y + 20]}>
        <Butelka x={Bt.x1} y={Bt.y} w={Bt.w} h={Bt.h} napis={odkryj ? "metanol" : "?"} fs={fs} />
        <Butelka x={Bt.x2} y={Bt.y} w={Bt.w} h={Bt.h} napis={odkryj ? "etanol" : "?"} fs={fs} />
        <Tx x={Bt.x1} y={Bt.y + Bt.h + fs * 1.5} s={odkryj ? "CH_{3}OH" : "?"} size={fs * 1.05} weight={700} anchor="middle" color={odkryj ? C.text : C.dim} />
        <Tx x={Bt.x2} y={Bt.y + Bt.h + fs * 1.5} s={odkryj ? "C_{2}H_{5}OH" : "?"} size={fs * 1.05} weight={700} anchor="middle" color={odkryj ? C.text : C.dim} />
        {(wide ? ["Bezbarwne ciecze:", "wyglądają, pachną i smakują", "niemal tak samo."] : ["Wyglądają", "i pachną niemal", "tak samo."]).map((l, i) => (
          <text key={i} x={wide ? 14 : 268} y={wide ? Bt.y + Bt.h + fs * (3.4 + 1.3 * i) : Bt.y + fs * (1.4 + 1.3 * i)} fontSize={fs} fill={i === 0 ? C.text : C.muted} fontWeight={i === 0 ? 700 : 400} fontFamily={FONT}>
            {l}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="zasada" anchor={[wide ? 330 : 532, wide ? 420 : 124]}>
        <Zasada
          x={wide ? 14 : 268}
          y={wide ? 400 : Bt.y + fs * 4.6}
          w={wide ? 336 : 278}
          fs={fs}
          linie={wide ? ["Nie wąchaj i nie próbuj", "cieczy bez etykiety – metanol", "wykrywa tylko laboratorium."] : ["Nie wąchaj i nie", "próbuj cieczy", "bez etykiety."]}
        />
      </SvgPart>
      {wide && (
        <text x={S.x} y={40} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          Co się z nimi dzieje w organizmie?
        </text>
      )}
      <Szlak
        id="szlak-metanol"
        x={S.x}
        y={S.y1}
        w={S.w}
        fs={fs}
        wzor="CH_{3}OH"
        produkt={["m.in. kwas", "mrówkowy"]}
        skutki={wide ? ["uszkadza nerw wzrokowy i siatkówkę oka,", "silnie zakwasza krew"] : ["uszkadza nerw wzrokowy i siatkówkę,", "zakwasza krew"]}
      />
      <Szlak
        id="szlak-etanol"
        x={S.x}
        y={S.y2}
        w={S.w}
        fs={fs}
        wzor="C_{2}H_{5}OH"
        produkt={["aldehyd", "octowy"]}
        skutki={wide ? ["szkodzi komórkom wątroby; etanol spowalnia", "też przekazywanie sygnałów w układzie nerwowym"] : ["szkodzi komórkom wątroby;", "etanol spowalnia układ nerwowy"]}
      />
    </SvgStage>
  );
}
