/**
 * Skład powietrza i powłoki elektronowe jego pierwiastków (SVG, bez three.js) – chemia kl. I LO,
 * lekcja „Skład powietrza i powłoki elektronowe jego pierwiastków”.
 *
 * Dwa widoki:
 *   widok "powietrze" – próbka suchego powietrza jako drobiny. `probka: 100` – 100 drobin (78 N₂, 21 O₂, 1 Ar);
 *                       `probka: 10000` – 10 000 kropek (7808 N₂, 2095 O₂, 93 Ar, 4 CO₂ – czyli 78,08%, 20,95%,
 *                       0,93%, 0,04%; lekcja podaje te same liczby zaokrąglone: ok. 78%, 21%, 0,93%, 0,04%).
 *                       Obok słupki udziałów objętościowych.
 *   widok "atom"      – model powłokowy wybranego pierwiastka z lekcji (H, He, C, N, O, Ne, S, Ar): jądro z ładunkiem,
 *                       powłoki K, L, M z elektronami (liczone z Z: 2, 8, reszta), zapis konfiguracji oraz wycinek
 *                       układu okresowego (okresy 1–3, grupy 1, 2, 13–18). Okres = liczba powłok, grupa → liczba
 *                       elektronów walencyjnych (1, 2: numer grupy; 13–18: numer − 10; hel: 2). Kliknięcie pola
 *                       pierwiastka z lekcji wybiera go (pozostałe pola są tylko tłem – nie zdradzają ćwiczeń).
 *
 * Elementy (id → YAML `parts`): "probka", "azot", "tlen", "argon", "dwutlenek-wegla", "udzialy",
 *   "jadro", "powloka-k", "powloka-l", "powloka-m", "walencyjne", "konfiguracja", "uklad-okresowy".
 * Stan (`params` / `state` / `controls`):
 *   widok        "powietrze" | "atom"                                   (domyślnie "atom")
 *   probka       100 | 10000                                             (100)
 *   pierwiastek  "H" | "He" | "C" | "N" | "O" | "Ne" | "S" | "Ar"        ("N"; scena woła `setValue("pierwiastek", …)`
 *                po kliknięciu pola układu, więc w osadzeniu powinien być w `controls`)
 *   walencyjne   wyróżnij powłokę walencyjną i jej elektrony             (false)
 */
import { useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { C, FONT, Wzor, ciemnyTekst, fmt, kolorPierwiastka, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const FS = 16.5;

/* ───────────────────────── model ───────────────────────── */

/** Wycinek układu okresowego: okresy 1–3, kolumny = grupy 1, 2, 13–18. */
const GRUPY = [1, 2, 13, 14, 15, 16, 17, 18];
const UKLAD: (string | null)[][] = [
  ["H", null, null, null, null, null, null, "He"],
  ["Li", "Be", "B", "C", "N", "O", "F", "Ne"],
  ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"],
];
const Z: Record<string, number> = { H: 1, He: 2, Li: 3, Be: 4, B: 5, C: 6, N: 7, O: 8, F: 9, Ne: 10, Na: 11, Mg: 12, Al: 13, Si: 14, P: 15, S: 16, Cl: 17, Ar: 18 };
const NAZWY: Record<string, string> = { H: "wodór", He: "hel", C: "węgiel", N: "azot", O: "tlen", Ne: "neon", S: "siarka", Ar: "argon" };
const Z_LEKCJI = ["H", "He", "C", "N", "O", "Ne", "S", "Ar"];
const LITERY = ["K", "L", "M"];
const ID_POWLOK = ["powloka-k", "powloka-l", "powloka-m"];

/** Konfiguracja powłokowa dla Z ≤ 18: K do 2, L do 8, reszta na M. */
function konfiguracja(z: number): number[] {
  const out: number[] = [];
  let zost = z;
  for (const max of [2, 8, 8]) {
    if (zost <= 0) break;
    const n = Math.min(max, zost);
    out.push(n);
    zost -= n;
  }
  return out;
}

function polozenie(sym: string): { okres: number; grupa: number } {
  for (let r = 0; r < UKLAD.length; r++) {
    const c = UKLAD[r]!.indexOf(sym);
    if (c >= 0) return { okres: r + 1, grupa: GRUPY[c]! };
  }
  return { okres: 1, grupa: 1 };
}

/** Skład suchego powietrza w drobinach na 10 000 (procenty objętościowe × 100). */
const SKLAD = [
  { id: "azot", wzor: "N2", nazwa: "azot", na10k: 7808, kolor: kolorPierwiastka("N") },
  { id: "tlen", wzor: "O2", nazwa: "tlen", na10k: 2095, kolor: kolorPierwiastka("O") },
  { id: "argon", wzor: "Ar", nazwa: "argon", na10k: 93, kolor: kolorPierwiastka("Ar") },
  { id: "dwutlenek-wegla", wzor: "CO2", nazwa: "dwutlenek węgla", na10k: 4, kolor: C.accent },
] as const;

/* ───────────────────────── widok: powietrze ───────────────────────── */

function Powietrze({ W, probka }: { W: number; probka: number }) {
  const bok = 232;
  const px = (W - bok) / 2;
  const py = 14;
  const duza = probka >= 10000;

  const rysunek = useMemo(() => {
    const rnd = seeded(23);
    const n = duza ? 100 : 10;
    const razem = n * n;
    // lista gatunków w liczbach dla danej próbki, potem tasowanie
    const ile = duza ? SKLAD.map((s) => s.na10k) : [78, 21, 1, 0];
    const typy: number[] = [];
    ile.forEach((k, g) => {
      for (let i = 0; i < k; i++) typy.push(g);
    });
    for (let i = razem - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = typy[i]!;
      typy[i] = typy[j]!;
      typy[j] = t;
    }
    const krok = bok / n;
    if (duza) {
      // 10 000 kropek: jedna ścieżka na gatunek (kwadraciki), CO₂ dodatkowo w kółkach
      const d = ["", "", "", ""];
      const co2: [number, number][] = [];
      typy.forEach((g, i) => {
        const x = (i % n) * krok + krok * 0.15;
        const y = Math.floor(i / n) * krok + krok * 0.15;
        d[g] += `M${x.toFixed(1)},${y.toFixed(1)}h${(krok * 0.7).toFixed(1)}v${(krok * 0.7).toFixed(1)}h-${(krok * 0.7).toFixed(1)}z`;
        if (g === 3) co2.push([x + krok * 0.35, y + krok * 0.35]);
      });
      return { d, co2, drobiny: [] as { g: number; x: number; y: number; a: number }[], krok };
    }
    const drobiny = typy.map((g, i) => ({
      g,
      x: (i % n) * krok + krok / 2 + (rnd() - 0.5) * krok * 0.18,
      y: Math.floor(i / n) * krok + krok / 2 + (rnd() - 0.5) * krok * 0.18,
      a: rnd() * Math.PI,
    }));
    return { d: [] as string[], co2: [] as [number, number][], drobiny, krok };
  }, [duza, bok]);

  const r = rysunek.krok * 0.2;
  const grupa = (g: number): ReactElement => {
    const s = SKLAD[g]!;
    if (duza) {
      return (
        <>
          <path d={rysunek.d[g]} fill={s.kolor} fillOpacity={g === 0 ? 0.75 : 1} />
          {g === 3 && rysunek.co2.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="none" stroke={C.accent} strokeWidth={2} />)}
        </>
      );
    }
    return (
      <>
        {rysunek.drobiny
          .filter((d) => d.g === g)
          .map((d, i) => {
            if (g === 2) return <circle key={i} cx={d.x} cy={d.y} r={r * 1.15} fill={s.kolor} stroke="rgba(255,255,255,0.45)" strokeWidth={1} />;
            const dx = Math.cos(d.a) * r * 0.85;
            const dy = Math.sin(d.a) * r * 0.85;
            return (
              <g key={i}>
                <circle cx={d.x - dx} cy={d.y - dy} r={r} fill={s.kolor} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
                <circle cx={d.x + dx} cy={d.y + dy} r={r} fill={s.kolor} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
              </g>
            );
          })}
      </>
    );
  };

  // słupki udziałów
  const bx = Math.max(16, W / 2 - 230);
  const bxR = W - bx;
  const by = py + bok + 30;
  const wiersz = 38;
  const maxSl = bxR - bx - 68 - 142;
  return (
    <>
      <SvgPart id="probka" anchor={[px - 2, py + 18]}>
        <rect x={px - 6} y={py - 6} width={bok + 12} height={bok + 12} rx={10} fill={C.panel} stroke={C.line} strokeWidth={1.4} />
      </SvgPart>
      <g transform={`translate(${px} ${py})`}>
        {SKLAD.map((s, g) => (
          <SvgPart key={s.id} id={s.id}>
            {grupa(g)}
          </SvgPart>
        ))}
      </g>
      <SvgPart id="udzialy" anchor={[bxR - 14, by - 12]}>
        <text x={bx} y={by - 8} fontSize={15} fill={C.muted} fontFamily={FONT}>
          {duza ? "10 000 drobin suchego powietrza:" : "100 drobin suchego powietrza:"}
        </text>
        {SKLAD.map((s, i) => {
          const y = by + i * wiersz + 8;
          const proc = s.na10k / 100;
          const sztuk = duza ? s.na10k : Math.round(proc);
          const dl = Math.max(2, (maxSl * proc) / 80);
          const tekst = `${fmt(proc, 2)}% · ${sztuk} szt.`;
          return (
            <g key={s.id}>
              <circle cx={bx + 8} cy={y + 9} r={7} fill={s.kolor} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
              <Wzor x={bx + 22} y={y + 15} s={s.wzor} size={FS + 0.5} weight={700} />
              <rect x={bx + 68} y={y + 3} width={Math.min(dl, maxSl)} height={13} rx={3} fill={s.kolor} />
              <text x={bxR} y={y + 15} textAnchor="end" fontSize={15} fill={C.text} fontFamily={FONT}>
                {tekst}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── widok: atom ───────────────────────── */

function Atom({ W: Wcale, sym, wal }: { W: number; sym: string; wal: boolean }) {
  const scene = useScene();
  const W = 400; // jeden układ (płótno obok panelu kroków jest prawie kwadratowe), wyśrodkowany w szerszym kadrze
  const ox = (Wcale - W) / 2;
  const z = Z[sym] ?? 7;
  const konf = konfiguracja(z);
  const { okres, grupa } = polozenie(sym);
  const nWal = konf[konf.length - 1]!;
  const kolor = kolorPierwiastka(sym);

  const RM = 92;
  const cx = 108;
  const cy = 112;
  const promienie = [0.36, 0.68, 1].map((f) => f * RM);

  // tabela układu
  const kom = 44;
  const tx = (W - 8 * kom) / 2 + 10;
  const ty = 262;
  const wys = 36;

  // napisy obok atomu
  const ix = 232;
  const iy = 44;

  return (
    <g transform={`translate(${ox} 0)`}>
      {promienie.slice(0, konf.length).map((r, i) => {
        const ost = i === konf.length - 1;
        const n = konf[i]!;
        const przes = n === 4 || n === 8 ? Math.PI / n : 0;
        return (
          <SvgPart key={i} id={ID_POWLOK[i]!} anchor={[cx - r * 0.71, cy + r * 0.71]}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="transparent" strokeWidth={14} />
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={wal && ost ? C.accent : C.muted} strokeOpacity={wal && ost ? 0.9 : 0.6} strokeWidth={wal && ost ? 2.2 : 1.4} />
            {Array.from({ length: n }, (_, k) => {
              const a = -Math.PI / 2 + (k * 2 * Math.PI) / n + przes;
              const ex = cx + Math.cos(a) * r;
              const ey = cy + Math.sin(a) * r;
              return (
                <g key={k}>
                  {wal && ost && <circle cx={ex} cy={ey} r={10} fill="none" stroke={C.accent} strokeWidth={2} />}
                  <circle cx={ex} cy={ey} r={6} fill={C.elektron} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
                  <line x1={ex - 3} y1={ey} x2={ex + 3} y2={ey} stroke={C.ink} strokeWidth={1.7} strokeLinecap="round" />
                </g>
              );
            })}
            <rect x={cx + r - 11} y={cy - 11} width={22} height={22} rx={6} fill={C.ink} />
            <text x={cx + r} y={cy + 5.5} textAnchor="middle" fontSize={15} fontWeight={700} fill={wal && ost ? C.accent : C.text} fontFamily={FONT}>
              {LITERY[i]}
            </text>
          </SvgPart>
        );
      })}
      <SvgPart id="jadro" anchor={[cx - 26, cy - 26]}>
        <circle cx={cx} cy={cy} r={19} fill={C.proton} stroke="rgba(255,255,255,0.5)" strokeWidth={1.2} />
        <text x={cx} y={cy + 5.5} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink} fontFamily={FONT}>
          {z}+
        </text>
      </SvgPart>

      <SvgPart id="konfiguracja" anchor={[W - 26, iy - 6]}>
        <text x={ix + 6} y={iy} fontSize={FS + 3} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {NAZWY[sym] ?? sym} ({sym})
        </text>
        <text x={ix - 16} y={iy + 30} fontSize={15} fill={C.muted} fontFamily={FONT}>
          Z = {z} → {z} {z === 1 ? "elektron" : z < 5 ? "elektrony" : "elektronów"}
        </text>
        <text x={ix - 16} y={iy + 64} fontSize={FS + 5} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {konf.map((n, i) => (
            <tspan key={i} fill={wal && i === konf.length - 1 ? C.accent : C.text}>
              {LITERY[i]}
              <tspan dy="-0.45em" fontSize="0.68em">
                {n}
              </tspan>
              <tspan dy="0.31em" fontSize="1em">
                {" "}
              </tspan>
            </tspan>
          ))}
        </text>
        <text x={ix - 16} y={iy + 94} fontSize={FS - 1} fill={C.muted} fontFamily={FONT}>
          {konf.length > 1 ? `${konf.join(" + ")} = ${z}` : ""}
        </text>
      </SvgPart>
      <SvgPart id="walencyjne" anchor={[W - 26, iy + 120]}>
        <text x={ix - 16} y={iy + 126} fontSize={FS} fontWeight={600} fill={wal ? C.accent : C.text} fontFamily={FONT}>
          walencyjne: {nWal}
        </text>
      </SvgPart>

      <SvgPart id="uklad-okresowy" anchor={[tx - 22, ty + wys * 1.5]}>
        {GRUPY.map((g, c) => (
          <text key={g} x={tx + c * kom + kom / 2} y={ty - 8} textAnchor="middle" fontSize={14.5} fontWeight={g === grupa ? 700 : 500} fill={g === grupa ? C.accent : C.muted} fontFamily={FONT}>
            {g}
          </text>
        ))}
        {UKLAD.map((wiersz, r) => (
          <g key={r}>
            <text x={tx - 8} y={ty + r * wys + wys / 2 + 5} textAnchor="end" fontSize={14.5} fontWeight={r + 1 === okres ? 700 : 500} fill={r + 1 === okres ? C.accent : C.muted} fontFamily={FONT}>
              {r + 1}
            </text>
            {wiersz.map((el, c) => {
              if (!el) return null;
              const zLekcji = Z_LEKCJI.includes(el);
              const on = el === sym;
              const x = tx + c * kom;
              const y = ty + r * wys;
              const k = kolorPierwiastka(el);
              const pole = (
                <>
                  <rect x={x + 2} y={y + 2} width={kom - 4} height={wys - 4} rx={6} fill={zLekcji ? k : "rgba(255,255,255,0.03)"} fillOpacity={zLekcji ? (on ? 1 : 0.5) : 1} stroke={on ? C.accent : zLekcji ? "rgba(255,255,255,0.3)" : C.line} strokeWidth={on ? 3 : 1} />
                  <text x={x + kom / 2} y={y + wys / 2 + 5.5} textAnchor="middle" fontSize={15.5} fontWeight={zLekcji ? 700 : 500} fill={zLekcji ? (ciemnyTekst(k) ? C.ink : C.text) : C.dim} fontFamily={FONT} pointerEvents="none">
                    {el}
                  </text>
                </>
              );
              if (!zLekcji) return <g key={el}>{pole}</g>;
              const wybierz = () => {
                if (!on) scene.setValue("pierwiastek", el);
              };
              return (
                <g
                  key={el}
                  role="button"
                  tabIndex={0}
                  aria-label={`${NAZWY[el]} – pokaż powłoki`}
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    wybierz();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      wybierz();
                    }
                  }}
                >
                  {pole}
                </g>
              );
            })}
          </g>
        ))}
        <text x={W / 2} y={ty + 3 * wys + 24} textAnchor="middle" fontSize={15} fill={C.text} fontFamily={FONT}>
          okres {okres} → {okres === 1 ? "1 powłoka" : `${okres} powłoki`}
        </text>
        <text x={W / 2} y={ty + 3 * wys + 46} textAnchor="middle" fontSize={15} fill={C.text} fontFamily={FONT}>
          {sym === "He" ? "grupa 18, ale hel ma tylko 2 elektrony (pełna K)" : `grupa ${grupa} → ${grupa > 10 ? `${grupa} − 10 = ` : ""}${nWal} ${nWal === 1 ? "elektron walencyjny" : nWal < 5 ? "elektrony walencyjne" : "elektronów walencyjnych"}`}
        </text>
      </SvgPart>
      {/* kolor pierwiastka – ten sam co w próbce powietrza */}
      <circle cx={ix - 8} cy={iy - 7} r={7} fill={kolor} stroke="rgba(255,255,255,0.4)" strokeWidth={1} />
    </g>
  );
}

export default function PowlokiElektronowe() {
  const widok = String(useSceneValue("widok", "atom")) === "powietrze" ? "powietrze" : "atom";
  const probka = Number(useSceneValue("probka", 100)) >= 10000 ? 10000 : 100;
  const symIn = String(useSceneValue("pierwiastek", "N"));
  const sym = Z_LEKCJI.includes(symIn) ? symIn : "N";
  const wal = !!useSceneValue("walencyjne", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 720);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={widok === "powietrze" ? "Skład suchego powietrza: azot 78,08%, tlen 20,95%, argon 0,93%, dwutlenek węgla 0,04%." : `Model powłokowy: ${NAZWY[sym]}, konfiguracja ${konfiguracja(Z[sym]!).map((n, i) => `${LITERY[i]}${n}`).join(" ")}.`}
    >
      {widok === "powietrze" ? <Powietrze W={W} probka={probka} /> : <Atom W={W} sym={sym} wal={wal} />}
    </SvgStage>
  );
}
