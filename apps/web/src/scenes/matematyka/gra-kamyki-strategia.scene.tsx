/**
 * Gra w zabieranie kamyków z komputerem (SVG) – projekt „Gry strategiczne” (kl. VIII).
 *
 * Reguły jak w lekcji: na stole leży n kamyków, gracze na zmianę zabierają od 1 do k kamyków, kto zabierze
 * ostatni – wygrywa (opcjonalnie `ostatni: przegrywa` – wersja odwrotna). Kamyki leżą na taśmie stanów 0…n:
 * kamyk z numerem i leży na polu „zostało i kamyków”, więc liczba kamyków na stole to numer ostatniego
 * kamyka. Zabrane kamyki zostają jako obwódki w kolorze osoby, która je wzięła (Ty – niebieski, komputer –
 * fioletowy). Komputer gra optymalnie: z pozycji wygrywającej zawsze zostawia pozycję przegrywającą,
 * z przegrywającej bierze (powtarzalnie „losowo”) dowolną dozwoloną liczbę.
 * Pozycje W/P liczone algorytmem cofania się od końca: stan s jest wygrywający (W), gdy istnieje ruch
 * do stanu przegrywającego (P); stan 0 – P (gdy ostatni wygrywa) albo W (gdy ostatni przegrywa).
 * Przełącznik „odsłoń” pokazuje litery W/P pod numerami (P – w kolorze akcentu) i podpowiedź ruchu.
 * Tryb analizy (`analiza` = s > 0): taśma 0…s, na stole s kamyków, strzałki pokazują wszystkie ruchy (−1, −2, …)
 * i to, czy prowadzą do W, czy do P; gry wtedy nie ma.
 *
 * Elementy (id → YAML `parts`): "stan", "kamyki", "pozycje", "strzalki", "ruch".
 * Stan / params: n (4–30), k (2–5), zaczyna ("ty" | "komputer"), odslon (bool), odkryte (litery W/P dla stanów
 *   0…odkryte, −1 = żadnego), analiza (0 = gra), ruchy (napis „3,1” – ruchy rozegrane na starcie, na zmianę
 *   od osoby, która zaczyna), ostatni ("wygrywa" | "przegrywa").
 */
import { useEffect, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Przycisk, STYL_PRZYCISKOW, dopasuj, forma } from "./drzewko-i-tabelka-losowania-wspolne";

const H = 460;
type Kto = "ty" | "komputer";
const KAMYK = { fill: "#cbc3b2", stroke: "#8b8473" };
const KOLOR: Record<Kto, string> = { ty: P.x, komputer: P.y };
const KAMYKI: [string, string, string] = ["kamyk", "kamyki", "kamyków"];

const calk = (v: unknown, lo: number, hi: number, def: number) => {
  const x = Math.round(Number(v));
  return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : def;
};

export default function GraKamykiStrategia() {
  const scene = useScene();
  const N = calk(useSceneValue("n", 15), 4, 30, 15);
  const K = calk(useSceneValue("k", 3), 2, 5, 3);
  const misere = String(useSceneValue("ostatni", "wygrywa")) === "przegrywa";
  const zaczyna: Kto = String(useSceneValue("zaczyna", "ty")) === "komputer" ? "komputer" : "ty";
  const odslon = !!useSceneValue("odslon", false);
  const odkryte = calk(useSceneValue("odkryte", -1), -1, N, -1);
  const analiza = calk(useSceneValue("analiza", 0), 0, N, 0);
  const ruchyIn = String(useSceneValue("ruchy", "") ?? "");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 1000, 540);

  /* ── pozycje wygrywające i przegrywające: cofanie się od końca ── */
  const wygr = useMemo(() => {
    const w: boolean[] = [misere];
    for (let s = 1; s <= N; s++) {
      let x = false;
      for (let m = 1; m <= Math.min(K, s); m++) if (!w[s - m]) x = true;
      w.push(x);
    }
    return w;
  }, [N, K, misere]);
  /** Ruch wygrywający ze stanu s (0, gdy stan jest przegrywający). */
  const dobryRuch = (s: number) => {
    for (let m = 1; m <= Math.min(K, s); m++) if (!wygr[s - m]) return m;
    return 0;
  };
  const ruchKomputera = (s: number, i: number) => {
    const m = dobryRuch(s);
    if (m) return m;
    const r = seeded(1009 + N * 37 + s * 7 + i * 13);
    r();
    r();
    return 1 + Math.floor(r() * Math.min(K, s));
  };

  /* ── rozgrywka ── */
  const preset = useMemo(() => {
    const out: number[] = [];
    let s = N;
    for (const t of ruchyIn.split(/[,\s]+/)) {
      const m = Number(t);
      if (Number.isInteger(m) && m >= 1 && m <= Math.min(K, s)) {
        out.push(m);
        s -= m;
      }
    }
    return out;
  }, [ruchyIn, N, K]);
  const [ruchy, setRuchy] = useStanKroku<number[]>(`${N}|${K}|${misere}|${zaczyna}|${ruchyIn}|${analiza}|${scene.step}`, () => preset);
  const gra = analiza === 0;
  const s = gra ? N - ruchy.reduce((a, b) => a + b, 0) : analiza;
  const kto = (i: number): Kto => (i % 2 === 0 ? zaczyna : zaczyna === "ty" ? "komputer" : "ty");
  const naRuchu = kto(ruchy.length);
  const koniec = gra && s === 0;
  const komputerMysli = gra && !koniec && naRuchu === "komputer";

  useEffect(() => {
    if (!komputerMysli) return;
    const t = setTimeout(() => setRuchy([...ruchy, ruchKomputera(s, ruchy.length)]), scene.motion > 0 ? 900 : 0);
    return () => clearTimeout(t);
  }, [komputerMysli, ruchy.length, scene.motion]); // eslint-disable-line react-hooks/exhaustive-deps

  const bral = new Map<number, Kto>();
  if (gra) {
    let cur = N;
    ruchy.forEach((m, i) => {
      for (let j = 0; j < m; j++) bral.set(cur - j, kto(i));
      cur -= m;
    });
  }
  const widac = (i: number) => odslon || i <= odkryte || scene.active === "pozycje";

  /* ── napisy ── */
  const ruchy1k = K === 2 ? "1 albo 2 kamyki" : K === 3 ? "1, 2 albo 3 kamyki" : `od 1 do ${K} kamyków`;
  let stan = "";
  let stanKolor: string = P.text;
  let pod = "";
  let podKolor: string = P.muted;
  if (!gra) {
    const znany = widac(s);
    stan = znany ? `${s} ${forma(s, KAMYKI)}: ${wygr[s] ? "W – pozycja wygrywająca" : "P – pozycja przegrywająca"}` : `${s} ${forma(s, KAMYKI)}: W czy P?`;
    stanKolor = znany && !wygr[s] ? P.accent : P.text;
    const m = dobryRuch(s);
    if (!znany) pod = "dokąd prowadzi każdy ruch?";
    else if (m) pod = m === s ? `weź ${m} – zabierasz ostatni kamyk` : `weź ${m} – przeciwnik dostaje ${s - m} (P)`;
    else pod = "każdy ruch zostawia przeciwnikowi W";
  } else if (koniec) {
    const ostatni = kto(ruchy.length - 1);
    const zwyciezca: Kto = misere ? (ostatni === "ty" ? "komputer" : "ty") : ostatni;
    if (misere) stan = zwyciezca === "ty" ? "Komputer wziął ostatni kamyk – wygrywasz!" : "Ostatni kamyk jest Twój – wygrywa komputer";
    else stan = zwyciezca === "ty" ? "Ostatni kamyk jest Twój – wygrywasz!" : "Komputer zabrał ostatni kamyk i wygrywa";
    stanKolor = zwyciezca === "ty" ? P.accent : P.y;
    pod = "zagraj jeszcze raz: ↺ nowa gra";
  } else if (komputerMysli) {
    stan = "Komputer się zastanawia…";
    stanKolor = P.y;
  } else {
    stan = `Twoja kolej: weź ${ruchy1k}`;
    stanKolor = P.x;
  }
  if (gra && !pod) {
    if (ruchy.length) {
      const i = ruchy.length - 1;
      pod = `${kto(i) === "ty" ? "Ty" : "Komputer"}: −${ruchy[i]} → na stole ${s}`;
    } else pod = `na stole ${N} ${forma(N, KAMYKI)} · ${zaczyna === "ty" ? "zaczynasz Ty" : "zaczyna komputer"}`;
  }
  let rada = "";
  if (gra && odslon && !koniec && naRuchu === "ty") {
    const m = dobryRuch(s);
    rada = m ? (m === s ? `podpowiedź: weź ${m} – to ostatni kamyk` : `podpowiedź: weź ${m} – zostanie ${s - m} (P)`) : "jesteś na P – każdy ruch daje komputerowi W";
    podKolor = P.muted;
  }

  /* ── taśma stanów 0…N (w analizie tylko 0…s – zwykle jeden rząd, strzałki nie przecinają napisów) ── */
  const cells = gra ? N + 1 : s + 1;
  const perRow = cells <= 13 ? cells : Math.ceil(cells / 2);
  const rows = Math.ceil(cells / perRow);
  const cw = Math.min(64, (W - 24) / perRow);
  const x0 = (W - cw * perRow) / 2;
  const rowH = 94;
  const yRow0 = rows === 1 ? 150 : 122;
  const r = Math.min(cw * 0.4, 19);
  const pos = (i: number) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    return { x: x0 + cw * (col + 0.5), top: yRow0 + row * rowH, row };
  };
  const fsNum = dopasuj("00", 17, cw - 4, 13);

  /* ── strzałki ruchów (analiza) ── */
  const strzalki: { d: string; head: string; kol: string; dash?: string; lx: number; ly: number; m: number }[] = [];
  if (!gra) {
    for (let m = 1; m <= Math.min(K, s); m++) {
      const A = pos(s);
      const B = pos(s - m);
      const doP = !wygr[s - m];
      const znany = widac(s - m);
      const kol = znany ? (doP ? P.accent : P.muted) : P.text;
      let d: string;
      let ex: number;
      let ey: number;
      let tx: number;
      let ty: number;
      let lx: number;
      let ly: number;
      if (A.row === B.row) {
        // im dłuższy ruch, tym wyższy łuk – podpisy −1, −2, −3 nie nachodzą na siebie
        const y = A.top + 4;
        const cy = y - 12 - 34 * m;
        d = `M${A.x},${y} Q${(A.x + B.x) / 2},${cy} ${B.x},${y}`;
        [ex, ey, tx, ty] = [B.x, y, (A.x + B.x) / 2, cy]; // styczna na końcu: od punktu kontrolnego
        lx = (A.x + B.x) / 2;
        ly = (y + cy) / 2 - 6;
      } else {
        const y1 = A.top + 4;
        const y2 = B.top + 78;
        d = `M${A.x},${y1} L${B.x},${y2}`;
        [ex, ey, tx, ty] = [B.x, y2, A.x, y1];
        lx = (A.x + B.x) / 2 + 10;
        ly = (y1 + y2) / 2;
      }
      // grot: wzdłuż stycznej na końcu
      const dx = ex - tx;
      const dy = ey - ty;
      const l = Math.hypot(dx, dy) || 1;
      const ux = dx / l;
      const uy = dy / l;
      const head = `M${ex},${ey} L${ex - ux * 10 - uy * 5},${ey - uy * 10 + ux * 5} L${ex - ux * 10 + uy * 5},${ey - uy * 10 - ux * 5} Z`;
      strzalki.push({ d, head, kol, dash: znany && !doP ? "5 4" : undefined, lx, ly, m });
    }
  }

  /* ── przyciski ── */
  const mojRuch = gra && !koniec && naRuchu === "ty";
  const bNowa = 128;
  const bw = Math.min(84, (W - 24 - bNowa - K * 8) / K);
  const bTot = bw * K + K * 8 + bNowa;
  const bx0 = (W - bTot) / 2;
  const by = 396;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gra w kamyki: ${stan}`}>
      <style>{STYL_PRZYCISKOW}</style>

      <SvgPart id="stan" anchor={[Math.min(W - 22, W / 2 + stan.length * 5.6 + 20), 26]}>
        <text x={W / 2} y={34} textAnchor="middle" fontSize={dopasuj(stan, 20, W - 24, 15)} fontWeight={700} fill={stanKolor} fontFamily={FONT}>
          {stan}
        </text>
        <text x={W / 2} y={62} textAnchor="middle" fontSize={dopasuj(pod, 17, W - 24, 14)} fill={P.muted} fontFamily={FONT}>
          {pod}
        </text>
      </SvgPart>

      <SvgPart id="kamyki" anchor={[pos(Math.min(N, perRow - 1)).x, pos(0).top - 6]}>
        {Array.from({ length: cells }, (_, i) => {
          const p = pos(i);
          const cy = p.top + 28;
          const jest = i >= 1 && i <= s;
          const ktoBral = bral.get(i);
          return (
            <g key={i}>
              {i === 0 ? (
                <circle cx={p.x} cy={cy} r={r * 0.75} fill="none" stroke={P.faint} strokeDasharray="3 4" />
              ) : jest ? (
                <g>
                  <ellipse cx={p.x} cy={cy} rx={r} ry={r * 0.86} fill={KAMYK.fill} stroke={KAMYK.stroke} strokeWidth={1.4} />
                  <ellipse cx={p.x - r * 0.3} cy={cy - r * 0.3} rx={r * 0.3} ry={r * 0.2} fill="#fff" opacity={0.22} />
                </g>
              ) : ktoBral ? (
                <ellipse cx={p.x} cy={cy} rx={r} ry={r * 0.86} fill={KOLOR[ktoBral]} fillOpacity={0.14} stroke={KOLOR[ktoBral]} strokeWidth={1.8} />
              ) : (
                <ellipse cx={p.x} cy={cy} rx={r} ry={r * 0.86} fill="none" stroke={P.faint} strokeWidth={1.2} />
              )}
              <text x={p.x} y={p.top + 66} textAnchor="middle" fontSize={fsNum} fontWeight={700} fill={i === s ? P.text : P.muted} fontFamily={FONT}>
                {i}
              </text>
            </g>
          );
        })}
        {/* ramka: tyle kamyków jest teraz na stole */}
        {(() => {
          const p = pos(s);
          return <rect x={p.x - cw / 2 + 1} y={p.top - 2} width={cw - 2} height={76} rx={10} fill="none" stroke={P.text} strokeWidth={2} pointerEvents="none" />;
        })()}
      </SvgPart>

      <SvgPart id="pozycje" anchor={[pos(Math.min(N, 4)).x + 18, pos(Math.min(N, 4)).top + 98]}>
        {Array.from({ length: cells }, (_, i) => {
          if (!widac(i)) return null;
          const p = pos(i);
          const pp = !wygr[i];
          return (
            <g key={i} pointerEvents="none">
              {pp && <circle cx={p.x} cy={p.top + 60} r={Math.min(cw * 0.46, 17)} fill="none" stroke={P.accent} strokeWidth={2} />}
              <text x={p.x} y={p.top + 90} textAnchor="middle" fontSize={16} fontWeight={800} fill={pp ? P.accent : P.dim} fontFamily={FONT}>
                {pp ? "P" : "W"}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {!gra && (
        <SvgPart id="strzalki" anchor={[pos(s).x + 16, pos(s).top - 30]}>
          {strzalki.map((a) => (
            <g key={a.m} pointerEvents="none">
              <path d={a.d} fill="none" stroke={a.kol} strokeWidth={2.4} strokeDasharray={a.dash} />
              <path d={a.head} fill={a.kol} />
              <text x={a.lx} y={a.ly} textAnchor="middle" fontSize={15} fontWeight={700} fill={a.kol} fontFamily={FONT}>
                −{a.m}
              </text>
            </g>
          ))}
        </SvgPart>
      )}

      {/* legenda i podpowiedź */}
      <g fontFamily={FONT} pointerEvents="none">
        {rada && (
          <text x={W / 2} y={by - 46} textAnchor="middle" fontSize={dopasuj(rada, 17, W - 24, 14)} fontWeight={600} fill={podKolor}>
            {rada}
          </text>
        )}
        {gra && (
          <g fontSize={16} fill={P.muted}>
            {(() => {
              const items: { c: string; t: string }[] = [
                { c: KOLOR.ty, t: "wzięte przez Ciebie" },
                { c: KOLOR.komputer, t: "przez komputer" },
              ];
              const ws = items.map((it) => 22 + it.t.length * 16 * 0.55);
              const tot = ws.reduce((a, b) => a + b, 0) + 16;
              let x = W / 2 - tot / 2;
              const y = by - 16;
              return items.map((it, i) => {
                const x1 = x;
                x += ws[i]! + 16;
                return (
                  <g key={i}>
                    <circle cx={x1 + 7} cy={y - 5} r={7} fill={it.c} fillOpacity={0.14} stroke={it.c} strokeWidth={1.8} />
                    <text x={x1 + 20} y={y}>
                      {it.t}
                    </text>
                  </g>
                );
              });
            })()}
          </g>
        )}
      </g>

      {gra && (
        <SvgPart id="ruch" anchor={[Math.min(W - 18, bx0 + bTot + 12), by - 8]}>
          {Array.from({ length: K }, (_, i) => {
            const m = i + 1;
            const label = `weź ${m}`;
            return (
              <Przycisk
                key={m}
                x={bx0 + i * (bw + 8)}
                y={by}
                w={bw}
                h={44}
                label={label}
                aria={`Weź ${m} ${forma(m, KAMYKI)}`}
                kolor={P.x}
                fs={dopasuj(label, 18, bw - 14, 14)}
                wyl={!mojRuch || m > s}
                onClick={() => setRuchy([...ruchy, m])}
              />
            );
          })}
          <Przycisk x={bx0 + K * (bw + 8)} y={by} w={bNowa} h={44} label="↺ nowa gra" aria="Nowa gra" kolor={P.muted} wyl={ruchy.length === 0} onClick={() => setRuchy([])} />
        </SvgPart>
      )}
    </SvgStage>
  );
}
