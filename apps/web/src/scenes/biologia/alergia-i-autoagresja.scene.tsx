/**
 * Alergia i autoagresja (2D, SVG): ta sama odpowiedź odpornościowa – limfocyt rozpoznaje cel, powstają
 * przeciwciała, zaczyna się atak – skierowana na trzy różne cele. Zmienia się tylko cel i skutek.
 *
 * Widok „komorki” – fragment tkanki w czterech etapach (0…3):
 *   cel "patogen" – prawidłowa obrona: przeciwciała oblepiają patogen, patogen ginie, tkanka zostaje cała;
 *   cel "alergen" – alergia: przy pierwszym kontakcie z pyłkiem powstają przeciwciała IgE i osiadają na komórce
 *                   tucznej; przy kolejnym pyłek łączy się z IgE, komórka tuczna wyrzuca histaminę – objawy;
 *   cel "wlasne"  – autoagresja: nie ma intruza, a autoprzeciwciała i limfocyty atakują własne, zdrowe komórki.
 * Widok „cialo” – sylwetka z czterema chorobami autoimmunologicznymi z lekcji i tkanką, którą każda atakuje.
 *
 * Elementy (id → YAML `parts`): widok „komorki” – "limfocyt", "przeciwciala", "patogen", "alergen", "tuczna",
 * "histamina", "tkanka"; widok „cialo” – "hashimoto", "luszczyca", "cukrzyca", "rzs".
 * Wybranie elementu, którego nie ma w bieżącym ustawieniu, samo przełącza cel albo widok.
 * Stan (`state` / `controls` / `params`):
 *   widok ("komorki") – "komorki" | "cialo",
 *   cel   ("patogen") – "patogen" | "alergen" | "wlasne",
 *   etap      (0)     – 0…3,
 *   odtwarzaj (false) – scena sama przechodzi etapy,
 *   tkanka ("własne komórki") – podpis pod komórkami tkanki (np. "komórki beta trzustki"),
 *   uklad ("auto")    – "waski" | "szeroki" wymusza szerokość rysunku.
 * Schemat: rozmiary i liczby cząsteczek są umowne, kolejność zdarzeń – zgodna z wiedzą.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { ANTIBODY, Antibody, C_AB, C_CELL, C_GERM, F, Germ, H, HALO, Sylwetka, bodyAxis, usePlayback, useSceneWidth, useSwitchOnPlay, useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp } from "./svg-wspolne";

type Target = "patogen" | "alergen" | "wlasne";

const C_POLLEN = B.sun;
const C_HIST = B.pink;

const THEATRE_PARTS = new Set(["limfocyt", "przeciwciala", "patogen", "alergen", "tuczna", "histamina", "tkanka"]);
const BODY_PARTS = new Set(["hashimoto", "luszczyca", "cukrzyca", "rzs"]);

const STAGES: Record<Target, [string, string, string, string]> = {
  patogen: ["Patogen wnika do tkanki", "Limfocyt rozpoznaje antygen", "Przeciwciała oblepiają patogen", "Patogen zniszczony"],
  alergen: ["Pyłek trafia do organizmu", "Pierwszy kontakt: powstają IgE", "Kolejny kontakt z pyłkiem", "Histamina wywołuje objawy"],
  wlasne: ["Zdrowa tkanka, żadnego intruza", "Własne białko uznane za obce", "Atak na własne komórki", "Uszkodzona własna tkanka"],
};
const GOAL: Record<Target, { text: string; color: string }> = {
  patogen: { text: "patogen – prawdziwe zagrożenie", color: C_GERM },
  alergen: { text: "pyłek – nieszkodliwy alergen", color: C_POLLEN },
  wlasne: { text: "własne, zdrowe komórki", color: B.text },
};
const RESULT: Record<Target, { text: string; color: string }> = {
  patogen: { text: "zakażenie zwalczone, tkanka cała", color: C_AB },
  alergen: { text: "katar, łzawienie, pokrzywka", color: C_HIST },
  wlasne: { text: "stan zapalny, uszkodzona tkanka", color: C_HIST },
};
const AB_NAME: Record<Target, string> = { patogen: "przeciwciała", alergen: "przeciwciała IgE", wlasne: "autoprzeciwciała" };

/** Element, który płynnie przesuwa się (i obraca) między etapami. */
function Move({ x, y, rot = 0, show = true, anim, children }: { x: number; y: number; rot?: number; show?: boolean; anim: boolean; children: ReactNode }) {
  return (
    <g
      style={{
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(0)}deg)`,
        opacity: show ? 1 : 0,
        transition: anim ? "transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s" : undefined,
      }}
    >
      {children}
    </g>
  );
}

/** Ziarno pyłku – nieszkodliwy alergen. */
function Pollen() {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        return <circle key={i} cx={Math.cos(a) * 12} cy={Math.sin(a) * 12} r={4} fill={C_POLLEN} />;
      })}
      <circle r={12} fill={C_POLLEN} stroke="#8a6a1c" strokeWidth={1.4} />
      <circle cx={-3} cy={-3} r={2} fill="#8a6a1c" opacity={0.6} />
      <circle cx={4} cy={2} r={2} fill="#8a6a1c" opacity={0.6} />
    </g>
  );
}

/** Komórka układu odpornościowego: błona, jądro, ewentualnie ziarnistości. */
function ImmuneCell({ r, nucleus }: { r: number; nucleus: number }) {
  return (
    <g>
      <circle r={r} fill="rgba(111,205,230,0.16)" stroke={C_CELL} strokeWidth={2.6} />
      <circle r={nucleus} fill={C_CELL} opacity={0.55} />
    </g>
  );
}

/* ───────────────────────── widok 1: fragment tkanki ───────────────────────── */

function Komorki({ W, cel, etap, tkanka, anim }: { W: number; cel: Target; etap: number; tkanka: string; anim: boolean }) {
  const px0 = 16;
  const pw = W - 32;
  const top = 54;
  const bottom = 472;
  const lb = { x: Math.max(88, 0.15 * W), y: 148, r: 38 };
  const mast = { x: 0.66 * W, y: 250, r: 50 };
  const cw = (pw - 20) / 6;
  const cellX = (i: number) => px0 + 10 + i * cw;
  const cellCx = (i: number) => cellX(i) + cw / 2;
  const cellTop = 378;
  const cellH = 58;
  const AS = 1.5; // skala przeciwciał

  const germs: [number, number][] = [
    [0.5 * W, 118],
    [0.74 * W, 172],
    [0.52 * W, 262],
  ];
  const pollenStart: [number, number][] = [
    [0.45 * W, 104],
    [0.62 * W, 92],
    [0.82 * W, 122],
  ];
  const DOCK = [-140, -90, -40];
  const polar = (deg: number, rad: number): [number, number] => [mast.x + Math.cos((deg * Math.PI) / 180) * rad, mast.y + Math.sin((deg * Math.PI) / 180) * rad];
  const pollenDock = DOCK.map((d) => polar(d, mast.r + 27));

  /* ── przeciwciała: skąd wychodzą i dokąd trafiają ── */
  const home = (i: number): [number, number, number] => [lb.x + 62 + (i % 3) * 34, lb.y - 30 + Math.floor(i / 3) * 44, -20 + i * 14];
  const dock = (i: number): [number, number, number] => {
    if (cel === "patogen") {
      const [gx, gy] = germs[Math.floor(i / 2)]!;
      // ramiona Y zwrócone do patogenu
      return i % 2 === 0 ? [gx - 29, gy, 90] : [gx + 29, gy, -90];
    }
    if (cel === "alergen") {
      // IgE: nóżka w błonie komórki tucznej, ramiona na zewnątrz
      const deg = DOCK[Math.floor(i / 2)]! + (i % 2 === 0 ? -13 : 13);
      const [x, y] = polar(deg, mast.r + 5);
      return [x, y, deg + 90];
    }
    // autoprzeciwciała: ramionami do własnych komórek (2, 3 i 4)
    const c = 2 + Math.floor(i / 2);
    const off = c === 3 ? 33 : 17;
    return [cellCx(c) + (i % 2 === 0 ? -off : off), cellTop - 9, 180];
  };
  const dockedFrom = cel === "alergen" ? 1 : 2;
  const abPos = (i: number) => (etap >= dockedFrom ? dock(i) : home(i));
  const abShown = etap >= 1;

  /* ── histamina: w ziarnistościach komórki tucznej albo uwolniona do tkanki ── */
  const hist = Array.from({ length: 14 }, (_, i) => {
    const a = i * 2.4;
    const rin = 14 + ((i * 7) % 22);
    const out = 20 + (i / 13) * 140; // kąty 20°…160°: w dół, ku komórkom tkanki
    const rout = 72 + ((i * 29) % 46);
    const [ox, oy] = polar(out, rout);
    return etap >= 3 ? [ox, oy] : [mast.x + Math.cos(a) * rin, mast.y + Math.sin(a) * rin];
  });

  const tPos: [number, number] = etap >= 2 ? [cellCx(3), cellTop - 27] : [Math.max(170, 0.3 * W), 300];
  const label = (x: number, y: number, text: string, anchor: "start" | "middle" | "end" = "middle", color: string = B.muted) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={F - 1} fill={color} fontFamily={FONT} paintOrder="stroke" stroke={HALO} strokeWidth={5} strokeLinejoin="round">
      {text}
    </text>
  );

  const goal = GOAL[cel];
  const result = RESULT[cel];
  const firstAb = abPos(0);

  return (
    <>
      {/* nagłówek: co dzieje się w tym etapie */}
      <text x={20} y={38} fontSize={F + 1} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {STAGES[cel][etap]}
      </text>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={W - 24 - (3 - i) * 18} cy={30} r={5} fill={i <= etap ? B.accent : "rgba(255,255,255,0.16)"} />
      ))}

      <rect x={px0} y={top} width={pw} height={bottom - top} rx={16} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={1.5} />

      {/* własna tkanka */}
      <SvgPart id="tkanka" anchor={[cellCx(0), cellTop + cellH / 2]}>
        {Array.from({ length: 6 }, (_, i) => {
          const attacked = cel === "wlasne" && i >= 2 && i <= 4;
          const damaged = attacked && etap >= 3;
          const irritated = cel === "alergen" && etap >= 3;
          const marked = attacked && etap >= 1;
          return (
            <g key={i} style={{ transition: anim ? "opacity 0.6s" : undefined }} opacity={damaged ? 0.75 : 1}>
              <rect
                x={cellX(i) + 4}
                y={cellTop}
                width={cw - 8}
                height={cellH}
                rx={15}
                fill={damaged || irritated ? "rgba(236,122,162,0.2)" : "rgba(255,255,255,0.08)"}
                stroke={damaged || irritated || marked ? C_HIST : "rgba(255,255,255,0.3)"}
                strokeWidth={damaged || marked ? 2.6 : 1.8}
                strokeDasharray={damaged ? "6 5" : undefined}
                style={{ transition: anim ? "fill 0.6s, stroke 0.6s" : undefined }}
              />
              {!damaged && <ellipse cx={cellCx(i)} cy={cellTop + cellH / 2 + 4} rx={13} ry={11} fill="rgba(255,255,255,0.22)" />}
              {damaged && (
                <path
                  d={`M${cellCx(i) - 12} ${cellTop + 20} l8 9 l-5 7 l10 8 M${cellCx(i) + 14} ${cellTop + 16} l-7 10 l6 6`}
                  stroke={C_HIST}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
            </g>
          );
        })}
        {label(px0 + 16, bottom - 12, tkanka, "start")}
      </SvgPart>

      {/* limfocyty */}
      <SvgPart id="limfocyt" anchor={[lb.x, lb.y]}>
        <g transform={`translate(${lb.x} ${lb.y})`}>
          <ImmuneCell r={lb.r} nucleus={24} />
        </g>
        {label(lb.x, lb.y + lb.r + 28, "limfocyt B")}
        {cel === "wlasne" && (
          <>
            <Move x={tPos[0]} y={tPos[1]} anim={anim}>
              <ImmuneCell r={23} nucleus={14} />
            </Move>
            {etap < 2 && label(tPos[0], tPos[1] + 50, "limfocyt T")}
          </>
        )}
      </SvgPart>

      {/* autoagresja: miejsce, w którym nie ma żadnego intruza */}
      {cel === "wlasne" && (
        <g pointerEvents="none">
          <circle cx={0.64 * W} cy={170} r={28} fill="none" stroke={B.dim} strokeWidth={2.4} strokeDasharray="6 6" />
          {label(0.64 * W, 228, "żadnego intruza", "middle", B.dim)}
        </g>
      )}

      {/* cel 1: patogen */}
      {cel === "patogen" && (
        <SvgPart id="patogen" anchor={[germs[0]![0], germs[0]![1] - 26]}>
          {germs.map(([x, y], i) => (
            <Germ key={i} x={x} y={y} s={1.5} variant={etap >= 3 ? "martwy" : "zywy"} />
          ))}
        </SvgPart>
      )}

      {/* cel 2: alergen i komórka tuczna */}
      {cel === "alergen" && (
        <>
          <SvgPart id="tuczna" anchor={[mast.x, mast.y + 14]}>
            <g transform={`translate(${mast.x} ${mast.y})`}>
              <ImmuneCell r={mast.r} nucleus={15} />
            </g>
            {label(mast.x - mast.r - 14, mast.y + 8, "komórka tuczna", "end")}
          </SvgPart>
          <SvgPart id="histamina" anchor={[mast.x + 30, mast.y + (etap >= 3 ? 96 : 26)]}>
            {hist.map(([x, y], i) => (
              <Move key={i} x={x!} y={y!} anim={anim}>
                <circle r={4.6} fill={C_HIST} />
              </Move>
            ))}
            {etap >= 3 && label(Math.min(W - 22, mast.x + 168), mast.y + 34, "histamina", "end", C_HIST)}
          </SvgPart>
          <SvgPart id="alergen" anchor={etap >= 2 ? [pollenDock[1]![0], pollenDock[1]![1] - 30] : [pollenStart[1]![0], pollenStart[1]![1] + 34]}>
            {pollenStart.map((p, i) => {
              const [x, y] = etap >= 2 ? pollenDock[i]! : p;
              return (
                <Move key={i} x={x} y={y} anim={anim}>
                  <Pollen />
                </Move>
              );
            })}
          </SvgPart>
        </>
      )}

      {/* przeciwciała */}
      <SvgPart id="przeciwciala" anchor={[firstAb[0], firstAb[1]]}>
        {Array.from({ length: 6 }, (_, i) => {
          const [x, y, rot] = abPos(i);
          return (
            <Move key={i} x={x} y={y} rot={rot} show={abShown} anim={anim}>
              <path d={ANTIBODY} transform={`scale(${AS})`} fill="none" stroke={C_AB} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
            </Move>
          );
        })}
        <circle cx={firstAb[0]} cy={firstAb[1]} r={1} fill="transparent" />
      </SvgPart>

      {/* podsumowanie słowne */}
      <g fontFamily={FONT} fontSize={F} fill={B.muted}>
        <text x={20} y={508}>
          cel ataku:{" "}
          <tspan fill={goal.color} fontWeight={700}>
            {goal.text}
          </tspan>
        </text>
        <text x={20} y={542}>
          skutek:{" "}
          <tspan fill={etap >= 3 ? result.color : B.muted} fontWeight={etap >= 3 ? 700 : 400}>
            {etap >= 3 ? result.text : "?"}
          </tspan>
        </text>
      </g>
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted}>
        <Antibody x={30} y={570} s={1.1} />
        <text x={48} y={580}>
          {AB_NAME[cel]}
        </text>
        {cel === "alergen" && (
          <>
            <circle cx={280} cy={572} r={5} fill={C_HIST} />
            <text x={294} y={580}>
              histamina
            </text>
          </>
        )}
      </g>
    </>
  );
}

/* ───────────────────────── widok 2: cztery choroby autoimmunologiczne ───────────────────────── */

function Cialo({ W }: { W: number }) {
  const cx = bodyAxis(W);
  const listX = cx + 138;
  const rows: { id: string; name: string; sub: string; y: number; to: [number, number] }[] = [
    { id: "hashimoto", name: "choroba Hashimoto", sub: "tarczyca", y: 138, to: [18, 132] },
    { id: "luszczyca", name: "łuszczyca", sub: "skóra", y: 240, to: [112, 296] },
    { id: "cukrzyca", name: "cukrzyca typu 1A", sub: "komórki beta trzustki", y: 346, to: [46, 346] },
    { id: "rzs", name: "RZS", sub: "błona maziowa stawów", y: 452, to: [108, 498] },
  ];
  const row = (id: string) => {
    const r = rows.find((q) => q.id === id)!;
    return (
      <g>
        <path d={`M${listX - 8} ${r.y - 8} L${cx + r.to[0]} ${r.to[1]}`} stroke={C_HIST} strokeWidth={1.6} opacity={0.65} fill="none" />
        <rect x={listX} y={r.y - 16} width={18} height={16} rx={4} fill={C_HIST} />
        <text x={listX + 26} y={r.y} fontSize={F} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {r.name}
        </text>
        <text x={listX + 26} y={r.y + 27} fontSize={F - 1} fill={B.muted} fontFamily={FONT}>
          {r.sub}
        </text>
      </g>
    );
  };
  const ab = (x: number, y: number, rot: number) => <Antibody x={cx + x} y={y} s={0.95} rot={rot} />;

  return (
    <>
      <Sylwetka cx={cx} outline="rgba(255,255,255,0.32)" face />
      <g fontFamily={FONT}>
        <text x={listX + 26} y={46} fontSize={F} fontWeight={700} fill={B.muted}>
          choroba
        </text>
        <text x={listX + 26} y={73} fontSize={F - 1} fill={B.dim}>
          atakowana tkanka
        </text>
      </g>

      <SvgPart id="hashimoto" anchor={[cx - 2, 132]}>
        <g transform={`translate(${cx} 0)`} fill={C_HIST}>
          <ellipse cx={-8} cy={131} rx={7} ry={9} />
          <ellipse cx={8} cy={131} rx={7} ry={9} />
          <rect x={-5} y={132} width={10} height={5} rx={2} />
        </g>
        {ab(-34, 131, 90)}
        {row("hashimoto")}
      </SvgPart>

      <SvgPart id="luszczyca" anchor={[cx - 100, 296]}>
        <g transform={`translate(${cx} 0)`}>
          {(
            [
              [-100, 296, 12],
              [100, 296, 12],
              [-27, 25, 8],
            ] as const
          ).map(([x, y, r], i) => (
            <g key={i}>
              <path d={`M${x - r} ${y} q${r * 0.2} ${-r * 1.1} ${r} ${-r} q${r * 1.1} ${r * 0.1} ${r} ${r} q${-r * 0.1} ${r * 1.1} ${-r} ${r} q${-r * 1.1} ${-r * 0.1} ${-r} ${-r} Z`} fill={C_HIST} />
              <circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} fill="#f6dbe5" />
              <circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.18} fill="#f6dbe5" />
            </g>
          ))}
        </g>
        {ab(-100, 268, 180)}
        {ab(100, 268, 180)}
        {row("luszczyca")}
      </SvgPart>

      <SvgPart id="cukrzyca" anchor={[cx + 4, 352]}>
        <g transform={`translate(${cx} 0)`}>
          <path d="M-34 356 C-20 342 12 342 38 337 C48 336 52 346 43 350 C22 358 -8 366 -30 365 C-39 365 -41 360 -34 356 Z" fill={C_HIST} />
        </g>
        {ab(-2, 326, 180)}
        {row("cukrzyca")}
      </SvgPart>

      <SvgPart id="rzs" anchor={[cx - 97, 500]}>
        <g transform={`translate(${cx} 0)`} fill={C_HIST}>
          {[-1, 1].map((sgn) => (
            <g key={sgn}>
              <circle cx={sgn * 97} cy={498} r={7.5} />
              <circle cx={sgn * 106} cy={520} r={4.2} />
              <circle cx={sgn * 96} cy={524} r={4.2} />
              <circle cx={sgn * 87} cy={520} r={4.2} />
            </g>
          ))}
        </g>
        {ab(-97, 472, 180)}
        {ab(97, 472, 180)}
        {row("rzs")}
      </SvgPart>

      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted}>
        <Antibody x={30} y={570} s={1.1} />
        <text x={48} y={580}>
          autoprzeciwciała
        </text>
        <text x={W - 20} y={580} textAnchor="end" fill={B.text} fontWeight={700}>
          żadna nie jest zakaźna
        </text>
      </g>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function AlergiaIAutoagresja() {
  const scene = useScene();
  const widokIn = String(useSceneValue("widok", "komorki"));
  const celIn = String(useSceneValue("cel", "patogen"));
  const etapIn = clamp(Math.round(Number(useSceneValue<number>("etap", 0)) || 0), 0, 3);
  const tkanka = String(useSceneValue("tkanka", "własne komórki"));
  usePlayback("odtwarzaj", "etap", etapIn, { min: 0, max: 3, inc: 1, ms: 1900 });
  // etapy widać tylko w widoku tkanki – włączenie odtwarzania na sylwetce wraca do tkanki
  useSwitchOnPlay("odtwarzaj", "widok", "komorki");
  const { ref, W } = useSceneWidth<SVGSVGElement>();

  // element wybrany przez ucznia albo wskazany przez krok może istnieć tylko w jednym ustawieniu sceny:
  // rysunek przełącza się od razu, a kontrolki pod sceną dostają te same wartości
  useSyncOnSelect((id) =>
    BODY_PARTS.has(id)
      ? { widok: "cialo" }
      : id === "patogen"
        ? { widok: "komorki", cel: "patogen" }
        : id === "histamina"
          ? { widok: "komorki", cel: "alergen", etap: 3 }
          : id === "alergen" || id === "tuczna"
            ? { widok: "komorki", cel: "alergen" }
            : THEATRE_PARTS.has(id)
              ? { widok: "komorki" }
              : null,
  );
  const sel = scene.active ?? scene.focus;
  const body = sel && BODY_PARTS.has(sel) ? true : sel && THEATRE_PARTS.has(sel) ? false : widokIn === "cialo";
  const celSet: Target = celIn === "alergen" || celIn === "wlasne" ? celIn : "patogen";
  const cel: Target = sel === "patogen" ? "patogen" : sel === "alergen" || sel === "tuczna" || sel === "histamina" ? "alergen" : celSet;
  const etap = sel === "histamina" ? 3 : sel === "tuczna" && cel !== celSet ? 1 : etapIn;

  const describe = body
    ? "Sylwetka z czterema chorobami autoimmunologicznymi: choroba Hashimoto – tarczyca, łuszczyca – skóra, cukrzyca typu 1A – komórki beta trzustki, RZS – błona maziowa stawów. Żadna nie jest zakaźna."
    : `Cel ataku: ${GOAL[cel].text}. Etap ${etap + 1} z 4: ${STAGES[cel][etap]}.${etap >= 3 ? ` Skutek: ${RESULT[cel].text}.` : ""}`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      {body ? <Cialo W={W} /> : <Komorki W={W} cel={cel} etap={etap} tkanka={tkanka} anim={scene.motion > 0} />}
    </SvgStage>
  );
}
