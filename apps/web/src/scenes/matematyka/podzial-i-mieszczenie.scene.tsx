/**
 * Dwa znaczenia dzielenia (SVG): podział i mieszczenie.
 *
 * W koszyku leży `dzielna` sztuk. Przełącznik `znaczenie`:
 *  - "podzial"     – mamy `dzielnik` talerzy i rozdajemy po jednej sztuce na każdy talerz, runda za rundą;
 *                    pytanie: po ile sztuk jest na jednym talerzu?
 *  - "mieszczenie" – pakujemy po `dzielnik` sztuk do pudełek; pytanie: ile pudełek zapełnimy?
 * Rozdawanie krok po kroku: suwak `rozdane` albo przyciski na rysunku („Rozdaj jedną”, „Do końca”, „Od nowa”).
 * Ten sam rachunek a : b w obu znaczeniach. Gdy w koszyku zostaje mniej niż `dzielnik`, rozdawanie staje – to reszta.
 * Przełącznik `zakoncz` („Kończę tutaj”) sprawdza zapis: jeśli w koszyku zostało ≥ dzielnik – komunikat
 * „zmieści się jeszcze jedno pudełko!” / „każdy talerz może dostać jeszcze jedną!” i przekreślony wynik.
 * Na końcu sprawdzenie: iloraz · dzielnik + reszta = dzielna. Dzielnik 0: przez zero nie dzielimy.
 *
 * Elementy (id → YAML `parts`): koszyk, grupy, iloraz, reszta, sprawdzenie.
 * Stan: znaczenie ("podzial" | "mieszczenie"), dzielna (0–30), dzielnik (0–10), rozdane (ile sztuk już rozdano),
 * zakoncz (bool). Uwaga: `rozdane` powinno być w `controls`, żeby przyciski na rysunku mogły je zmieniać.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";

const H = 440;
const ITEM = "#ffcc33"; // sztuka = jedność (kod kolorów kl. IV)
const FULL = P.x; // pełne pudełko / talerz po skończonej rundzie

function T({ x, y, children, fs = 18, fill = P.text, anchor = "middle", weight = 500 }: {
  x: number; y: number; children: ReactNode; fs?: number; fill?: string; anchor?: "start" | "middle" | "end"; weight?: number;
}) {
  return (
    <text x={x} y={y} fontSize={fs} fill={fill} textAnchor={anchor} fontWeight={weight} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
      {children}
    </text>
  );
}

function odm(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const t = n % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
}

function Btn({ x, y, w, label, onClick, disabled, primary }: { x: number; y: number; w: number; label: string; onClick(): void; disabled?: boolean; primary?: boolean }) {
  return (
    <g
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      style={{ cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.38 : 1 }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick();
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={36} rx={18} fill={primary ? P.accent : "rgba(242,241,248,0.08)"} fillOpacity={primary ? 0.16 : 1} stroke={primary ? P.accent : P.faint} strokeWidth={1.5} />
      <T x={x + w / 2} y={y + 24} fs={18.5} fill={primary ? P.accent : P.text} weight={600}>{label}</T>
    </g>
  );
}

export default function PodzialIMieszczenie() {
  const scene = useScene();
  const znaczenie = String(useSceneValue("znaczenie", "podzial")) === "mieszczenie" ? "mieszczenie" : "podzial";
  const pod = znaczenie === "podzial";
  const d = Math.max(0, Math.min(30, Math.round(Number(useSceneValue("dzielna", 20)))));
  const b = Math.max(0, Math.min(10, Math.round(Number(useSceneValue("dzielnik", 4)))));
  const zero = b === 0;
  const q = zero ? 0 : Math.floor(d / b);
  const r = zero ? d : d - q * b;
  const max = q * b;
  const rozdaneRaw = Math.max(0, Math.round(Number(useSceneValue("rozdane", 0))));
  const rozdane = Math.min(max, rozdaneRaw);
  const zakoncz = !!useSceneValue("zakoncz", false);
  const left = d - rozdane;
  const done = !zero && rozdane === max;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  const narrow = W < 600;
  const sel = scene.active ?? scene.focus;

  /* ── odtwarzanie „do końca” (zmienia `rozdane` w odstępach; nie zależy od samego `rozdane`) ── */
  const [playing, setPlaying] = useState(false);
  const cur = useRef(rozdane);
  cur.current = rozdane;
  useEffect(() => setPlaying(false), [scene.step, d, b, znaczenie]);
  useEffect(() => {
    if (!playing) return;
    if (scene.motion === 0) {
      scene.setValue("rozdane", max);
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      if (cur.current >= max) {
        setPlaying(false);
        return;
      }
      scene.setValue("rozdane", cur.current + 1);
    }, 380);
    return () => window.clearInterval(id);
  }, [playing, max]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── układ: koszyk po lewej, talerze / pudełka po prawej ── */
  const top = 52;
  const AH = H - 150 - top;
  const G = pod ? Math.max(b, 1) : Math.max(q, 1);
  const qmax = Math.max(q, 1);
  const inCols = pod ? (qmax <= 3 ? qmax : qmax <= 9 ? 3 : qmax <= 16 ? 4 : 5) : b <= 5 ? Math.max(b, 1) : Math.ceil(b / 2);
  const inRows = pod ? Math.ceil(qmax / inCols) : b <= 5 ? 1 : 2;
  let g = 30;
  let pc = 5;
  let gc = 1;
  let AX0 = 0;
  let gw = 0;
  let gh = 0;
  for (; g >= 11; g--) {
    pc = Math.max(3, Math.ceil(d / Math.max(1, Math.floor((AH - 40) / g))));
    pc = Math.max(pc, d > 20 ? 6 : 5);
    const pileW = pc * g + 18;
    AX0 = 16 + pileW + (narrow ? 18 : 34);
    const AW = W - 16 - AX0;
    gw = inCols * g + (pod ? 22 : 14);
    gh = inRows * g + (pod ? 22 : 14) + (pod ? 26 : 8);
    let ok = false;
    // najwięcej grup w rzędzie, ile się zmieści (potem wyrównujemy rzędy)
    for (gc = G; gc >= 1; gc--) {
      const rows = Math.ceil(G / gc);
      if (gc * gw + (gc - 1) * 10 <= AW && rows * gh + (rows - 1) * 10 <= AH) {
        ok = true;
        break;
      }
    }
    gc = Math.max(1, gc);
    if (ok && Math.ceil(d / pc) * g + 18 + 50 <= AH + 14) break;
  }
  gc = Math.min(gc, G);
  const gRows = Math.ceil(G / gc);
  gc = Math.ceil(G / gRows);
  const AW = W - 16 - AX0;
  const gx0 = AX0 + (AW - (gc * gw + (gc - 1) * 10)) / 2;
  const gy0 = top + (AH - (gRows * gh + (gRows - 1) * 10)) / 2;
  const rad = g * 0.36;
  const pileX = 16;
  const pileY = top + 4;
  const pileW = pc * g + 18;
  const pileH = Math.max(1, Math.ceil(d / pc)) * g + 18;

  const groupPos = (k: number) => ({ x: gx0 + (k % gc) * (gw + 10), y: gy0 + Math.floor(k / gc) * (gh + 10) });
  const pilePos = (i: number) => ({ x: pileX + 9 + (i % pc) * g + g / 2, y: pileY + 9 + Math.floor(i / pc) * g + g / 2 });
  const slotPos = (k: number, slot: number) => {
    const p = groupPos(k);
    const pad = pod ? 11 : 7;
    return { x: p.x + pad + (slot % inCols) * g + g / 2, y: p.y + pad + Math.floor(slot / inCols) * g + g / 2 };
  };

  /* sztuka i (miejsce w koszyku) – rozdawana jako j-ta, od końca koszyka */
  const items: ReactNode[] = [];
  for (let i = 0; i < d; i++) {
    const j = d - 1 - i;
    const dealt = j < rozdane;
    const pos = dealt ? (pod ? slotPos(j % b, Math.floor(j / b)) : slotPos(Math.floor(j / b), j % b)) : pilePos(i);
    const latest = dealt && j === rozdane - 1 && !done;
    const isRest = done && !dealt;
    items.push(
      <circle key={i} className="pim-item" cx={0} cy={0} r={rad} style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
        fill={ITEM} fillOpacity={isRest ? 1 : 0.88} stroke={latest || isRest ? P.accent : "rgba(10,9,26,0.5)"} strokeWidth={latest || isRest ? 3 : 1.5} />,
    );
  }

  /* talerze albo pudełka */
  const groups: ReactNode[] = [];
  if (!zero) {
    const shown = pod ? b : Math.min(q, Math.max(1, Math.ceil(rozdane / Math.max(b, 1)) + (rozdane % b === 0 && rozdane < max ? 1 : 0)));
    for (let k = 0; k < shown; k++) {
      const p = groupPos(k);
      const count = pod ? Math.floor(rozdane / b) + (k < rozdane % b ? 1 : 0) : Math.max(0, Math.min(b, rozdane - k * b));
      const full = pod ? rozdane > 0 && rozdane % b === 0 : count === b;
      if (pod) {
        groups.push(
          <g key={k} className="pim-fade">
            <rect x={p.x} y={p.y} width={gw} height={gh - 26} rx={Math.min(gw, gh - 26) / 2} fill="rgba(242,241,248,0.05)" stroke={full ? FULL : P.faint} strokeWidth={full ? 2.2 : 1.5} />
            <T x={p.x + gw / 2} y={p.y + gh - 6} fs={narrow ? 17 : 18} weight={700} fill={full ? FULL : P.muted}>{String(count)}</T>
          </g>,
        );
      } else {
        groups.push(
          <g key={k} className="pim-fade">
            <rect x={p.x} y={p.y} width={gw} height={gh - 8} rx={8} fill="rgba(242,241,248,0.04)" stroke={full ? FULL : P.line} strokeOpacity={full ? 1 : 0.5} strokeWidth={full ? 2.4 : 1.6} />
            {Array.from({ length: b }, (_, sIdx) => {
              const sp = slotPos(k, sIdx);
              return <rect key={sIdx} x={sp.x - g / 2 + 2} y={sp.y - g / 2 + 2} width={g - 4} height={g - 4} rx={4} fill="none" stroke={P.faint} strokeDasharray="3 3" />;
            })}
          </g>,
        );
      }
    }
  }

  /* ── teksty ── */
  let hint: string;
  let hintColor: string = P.muted;
  const early = zakoncz && !zero && !done;
  if (zero) {
    hint = pod ? "0 talerzy – nie ma komu rozdawać" : "pudełko na 0 sztuk nigdy się nie zapełni";
    hintColor = P.warn;
  } else if (early) {
    hintColor = P.warn;
    hint = pod && rozdane % b !== 0 ? "talerze nie są równe – dokończ rundę!" : pod ? `zostało ${left} – każdy talerz może dostać jeszcze jedną!` : `zostało ${left} – zmieści się jeszcze jedno pudełko!`;
  } else if (done) {
    hint = r === 0 ? "wszystko rozdane, nic nie zostało" : pod ? `zostało ${r} – za mało, żeby każdy dostał jeszcze jedną` : `zostało ${r} – za mało na kolejne pudełko`;
    if (rozdaneRaw > max) hintColor = P.accent;
  } else if (rozdane === 0) {
    hint = pod ? `rozdajemy po jednej na każdy z ${b} ${odm(b, "talerza", "talerzy", "talerzy")}` : `pakujemy po ${b} do każdego pudełka`;
  } else {
    hint = pod ? `runda ${Math.ceil(rozdane / b)}: na talerzach już po ${Math.floor(rozdane / b)}${rozdane % b ? "–" + (Math.floor(rozdane / b) + 1) : ""}` : `pełne pudełka: ${Math.floor(rozdane / b)}`;
  }

  let rach: string;
  let rachColor: string = P.accent;
  let spr = "";
  if (zero) {
    rach = `${d} : 0 – przez zero nie dzielimy`;
    rachColor = P.warn;
    spr = `żadna liczba razy 0 nie da ${d === 0 ? "jednego wyniku" : d}`;
  } else if (early) {
    const qq = Math.floor(rozdane / b);
    rach = `${d} : ${b} = ${qq} r. ${left}  ✗`;
    rachColor = P.warn;
    spr = `reszta ${left} nie jest mniejsza od ${b}`;
  } else if (done) {
    rach = `${d} : ${b} = ${q}${r ? ` r. ${r}` : ""}`;
    spr = `${q} · ${b}${r ? ` + ${r}` : ""} = ${d}${r ? `   i   ${r} < ${b}` : ""}`;
  } else {
    rach = `${d} : ${b} = ?`;
    spr = pod ? `rozdano ${rozdane} z ${d}` : `zapakowano ${rozdane} z ${d}`;
  }
  const answer = done && !zero ? (pod ? `po ${q} na każdym talerzu` : `${q} ${odm(q, "pełne pudełko", "pełne pudełka", "pełnych pudełek")}`) : "";

  const bw = narrow ? 140 : 160;
  const by = H - 140;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dzielenie ${d} : ${b} jako ${pod ? "podział" : "mieszczenie"}`}>
      <style>{`
        .pim-item { transition: transform .45s cubic-bezier(.3,.7,.2,1), stroke .3s; }
        .pim-fade { animation: pim-fade .35s ease-out both; }
        @keyframes pim-fade { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .pim-item { transition: none; } .pim-fade { animation: none; } }
      `}</style>

      <T x={W / 2} y={28} fs={narrow ? 19 : 19} fill={hintColor} weight={early || zero ? 700 : 500}>{hint}</T>

      {/* koszyk */}
      <SvgPart id="koszyk" anchor={[pileX + pileW - 6, pileY - 2]}>
        <rect x={pileX} y={pileY} width={pileW} height={pileH} rx={14} fill="rgba(242,241,248,0.05)" stroke={P.faint} strokeWidth={1.5} />
        <T x={pileX + pileW / 2} y={pileY + pileH + 24} fs={18.5} fill={P.muted}>{`w koszyku: ${left}`}</T>
      </SvgPart>
      {done && r > 0 && (
        <SvgPart id="reszta" anchor={[pileX + 8, pileY + pileH + 44]}>
          <T x={pileX + pileW / 2} y={pileY + pileH + 48} fs={18} fill={P.accent} weight={700}>{`reszta ${r}`}</T>
        </SvgPart>
      )}

      {/* talerze / pudełka */}
      <SvgPart id="grupy" anchor={[gx0 + gc * gw + (gc - 1) * 10 - 4, gy0 - 6]}>
        <rect x={AX0} y={top} width={AW} height={AH} fill="transparent" />
        {groups}
      </SvgPart>
      {!pod && !zero && q === 0 && d > 0 && (
        <T x={AX0 + AW / 2} y={top + AH / 2} fs={17} fill={P.muted}>{`${d} to za mało na pudełko po ${b}`}</T>
      )}

      <g pointerEvents="none">{items}</g>

      {/* przyciski */}
      <g>
        <Btn x={16} y={by} w={bw} primary label={pod ? "Rozdaj jedną" : "Zapakuj jedną"} disabled={zero || rozdane >= max} onClick={() => scene.setValue("rozdane", Math.min(max, rozdane + 1))} />
        <Btn x={16 + bw + 10} y={by} w={narrow ? 120 : 136} label={playing ? "⏸ Stop" : "▶ Do końca"} disabled={zero || rozdane >= max} onClick={() => setPlaying((v) => !v)} />
        <Btn x={16 + bw + 10 + (narrow ? 120 : 136) + 10} y={by} w={narrow ? 110 : 124} label="↺ Od nowa" disabled={rozdane === 0} onClick={() => {
          setPlaying(false);
          scene.setValue("rozdane", 0);
          scene.setValue("zakoncz", false);
        }} />
      </g>

      {/* rachunek */}
      {/* rachunek nie przygasa; elementy „iloraz” i „sprawdzenie” to obszary do kliknięcia z obwódką */}
      <T x={W / 2} y={H - 52} fs={narrow ? 23 : 26} weight={700} fill={rachColor}>{rach}</T>
      {answer && <T x={W / 2} y={H - 80} fs={18} fill={P.muted}>{answer}</T>}
      <T x={W / 2} y={H - 20} fs={narrow ? 19 : 18} fill={done ? P.text : P.muted}>{done && !zero ? `sprawdzenie: ${spr}` : spr}</T>
      <SvgPart id="iloraz" anchor={[W - 24, H - 76]}>
        <rect x={12} y={H - 96} width={W - 24} height={54} rx={12} fill="transparent" stroke={P.accent} strokeWidth={2} strokeOpacity={sel === "iloraz" ? 0.8 : 0} />
      </SvgPart>
      <SvgPart id="sprawdzenie" anchor={[W - 24, H - 22]}>
        <rect x={12} y={H - 40} width={W - 24} height={32} rx={12} fill="transparent" stroke={P.accent} strokeWidth={2} strokeOpacity={sel === "sprawdzenie" ? 0.8 : 0} />
      </SvgPart>
    </SvgStage>
  );
}
