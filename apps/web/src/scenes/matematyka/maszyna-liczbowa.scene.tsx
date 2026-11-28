/**
 * Maszyna liczbowa – działania odwrotne (SVG, kl. IV).
 *
 * Dwa widoki (`widok`):
 * - `czesci` (domyślny): zagadka z okienkiem jako CAŁOŚĆ złożona z dwóch CZĘŚCI. Nad równaniem pasek całości,
 *   pod nim dwa paski części (długości proporcjonalne do liczb). Zakryty pasek (kreskowany, „?”) to okienko ☐.
 *   Etapy (przycisk „Dalej” w scenie albo `etap` z kroku): 0 – zagadka, 1 – czy okienko to całość, czy część,
 *   2 – rachunek (całość → dodajemy części, część → od całości odejmujemy drugą część), 3 – odkrycie okienka
 *   i „złoty test poprawności” (podstaw i sprawdź). `pulapka: true` wstawia do okienka wynik złego działania
 *   (np. 62 − ☐ = 28 → 62 + 28 = 90): pasek części wystaje poza całość, a test pokazuje „✗”.
 * - `maszyna`: liczba przejeżdża przez jedno albo dwa działania. `kierunek`:
 *   `zagadka` – maszyna działa od lewej (start ☐, znany tylko wynik), `cofnij` – wynik wraca przez działania
 *   odwrotne w odwrotnej kolejności (−8 → +8, +15 → −15), `sprawdz` – znaleziona liczba jedzie od początku
 *   i na końcu daje wynik z zagadki (✓).
 *
 * Elementy (id → YAML `parts`):
 *   widok czesci: "rownanie", "calosc", "czesci", "okienko", "rachunek", "sprawdzenie", "przyciski";
 *   widok maszyna: "start", "dzialania", "srodek", "wynik", "zapis", "przyciski".
 * Stan (`params` / `state` / `controls`):
 *   widok ("czesci" | "maszyna"),
 *   czesci: rownanie ("?+17=45", "?-19=35", "62-?=28", "17+?=45", dowolne „a+b=c”/„a-b=c” z jednym „?”),
 *           etap (0–3), pulapka (bool);
 *   maszyna: przyklad ("filip" | "hania" | "stas" | "pola"), kierunek ("zagadka" | "cofnij" | "sprawdz"),
 *            etap (ile działań już przejechano, 0–n).
 * Etap z przycisków sceny jest lokalny i wraca do ustawienia kroku przy zmianie kroku lub zagadki.
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { fmt, useTween } from "./wspolne-2d";

const H = 440;
const MINUS = "−";

/* ───────────────────────── przycisk w scenie ───────────────────────── */

interface Btn {
  key: string;
  label: string;
  on: () => void;
  tone?: "accent" | "muted";
}

function Przyciski({ buttons, cx, y, fs }: { buttons: Btn[]; cx: number; y: number; fs: number }) {
  const ws = buttons.map((b) => Math.max(96, b.label.length * fs * 0.58 + 36));
  const gap = 14;
  const total = ws.reduce((a, b) => a + b, 0) + gap * (buttons.length - 1);
  let x = cx - total / 2;
  return (
    <SvgPart id="przyciski" anchor={[cx + total / 2 + 18, y + 20]}>
      {buttons.map((b, i) => {
        const w = ws[i]!;
        const bx = x;
        x += w + gap;
        const col = b.tone === "muted" ? P.muted : P.accent;
        return (
          <g
            key={b.key}
            role="button"
            aria-label={b.label}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              b.on();
            }}
          >
            <rect x={bx} y={y} width={w} height={42} rx={21} fill={col} fillOpacity={0.13} stroke={col} strokeWidth={1.6} />
            <text x={bx + w / 2} y={y + 27} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
              {b.label}
            </text>
          </g>
        );
      })}
    </SvgPart>
  );
}

/** Lokalny etap: startuje od wartości z kroku, wraca do niej przy zmianie kroku / zagadki. */
function useEtap(maxEtap: number, resetKey: string) {
  const scene = useScene();
  const etapIn = Math.max(0, Math.min(maxEtap, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const [etap, setEtap] = useState(etapIn);
  const key = `${resetKey}|${etapIn}|${scene.step}`;
  useEffect(() => {
    setEtap(etapIn);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return [Math.min(etap, maxEtap), setEtap] as const;
}

/* ───────────────────────── widok: całość i części ───────────────────────── */

interface Zagadka {
  a: number | null;
  op: "+" | "-";
  b: number | null;
  c: number | null;
}

function parsuj(s: string): Zagadka {
  const m = s.replace(/\s|☐/g, (ch) => (ch === "☐" ? "?" : "")).replace(/[−–]/g, "-").match(/^(\?|\d+)([+-])(\?|\d+)=(\?|\d+)$/);
  if (!m) return { a: null, op: "+", b: 17, c: 45 };
  const n = (t: string) => (t === "?" ? null : Number(t));
  return { a: n(m[1]!), op: m[2] as "+" | "-", b: n(m[3]!), c: n(m[4]!) };
}

function Czesci() {
  const scene = useScene();
  const rownanie = String(useSceneValue("rownanie", "?+17=45"));
  const pulapka = !!useSceneValue("pulapka", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const [etap, setEtap] = useEtap(3, `${rownanie}|${pulapka}`);

  const z = parsuj(rownanie);
  // brakująca liczba (dokładnie jedna)
  const ukryte: "a" | "b" | "c" = z.a === null ? "a" : z.b === null ? "b" : "c";
  let A = z.a ?? 0;
  let B = z.b ?? 0;
  let C = z.c ?? 0;
  if (z.op === "+") {
    if (ukryte === "a") A = C - B;
    else if (ukryte === "b") B = C - A;
    else C = A + B;
  } else {
    if (ukryte === "a") A = C + B;
    else if (ukryte === "b") B = A - C;
    else C = A - B;
  }
  // całość i części
  const whole = z.op === "+" ? "c" : "a";
  const parts: ("a" | "b" | "c")[] = z.op === "+" ? ["a", "b"] : ["b", "c"];
  const val: Record<"a" | "b" | "c", number> = { a: A, b: B, c: C };
  const hiddenWhole = ukryte === whole;
  const znane = (["a", "b", "c"] as const).filter((k) => k !== ukryte).map((k) => val[k]);
  const dobra = val[ukryte];
  const zla = hiddenWhole ? Math.abs(znane[0]! - znane[1]!) : znane[0]! + znane[1]!;
  const wpisana = pulapka ? zla : dobra;
  const odkryte = etap >= 3;
  // długości pasków: przed odkryciem i przy dobrej odpowiedzi – prawdziwe; w pułapce okienko ma złą wartość
  const len: Record<"a" | "b" | "c", number> = { ...val };
  if (odkryte && pulapka) len[ukryte] = zla;
  const [lW, lP0, lP1] = useTween([len[whole], len[parts[0]!], len[parts[1]!]], 5, scene.motion > 0);

  /* ── geometria ── */
  const m = narrow ? 14 : 48;
  const barW = W - 2 * m;
  const maxV = Math.max(len[whole], len[parts[0]!] + len[parts[1]!], 1);
  const sc = barW / maxV;
  const xL = m;
  const yEq = 62;
  const yW = 128;
  const yP = 214;
  const bh = 48;
  const fsBar = narrow ? 21 : 24;

  /* ── równanie u góry ── */
  const fsEq = narrow ? 34 : 40;
  const tokens: { k: "a" | "b" | "c" | "op" | "eq"; t: string }[] = [
    { k: "a", t: String(A) },
    { k: "op", t: z.op === "+" ? "+" : MINUS },
    { k: "b", t: String(B) },
    { k: "eq", t: "=" },
    { k: "c", t: String(C) },
  ];
  const chW = fsEq * 0.6;
  const boxW = Math.max(fsEq * 1.5, String(wpisana).length * chW + 22);
  const tw = tokens.map((t) => (t.k === ukryte ? boxW : t.k === "op" || t.k === "eq" ? fsEq * 0.9 : t.t.length * chW + 8));
  const totalEq = tw.reduce((a, b) => a + b, 0) + 10 * (tokens.length - 1);
  let tx = W / 2 - totalEq / 2;
  const tokX: number[] = tw.map((w) => {
    const c = tx + w / 2;
    tx += w + 10;
    return c;
  });
  const kolorWart = (k: "a" | "b" | "c") => (k === whole ? P.accent : P.x);

  /* ── teksty ── */
  const nazwaUkr = hiddenWhole ? "całością" : "częścią";
  const op2 = hiddenWhole ? "+" : MINUS;
  const rachunekL = pulapka
    ? hiddenWhole
      ? `Ręka sama ciągnie do odejmowania:`
      : `Widać minus, ręka ciągnie do dodawania:`
    : hiddenWhole
      ? "Szukamy całości → dodajemy obie części:"
      : "Szukamy części → od całości odejmujemy drugą część:";
  const rachunekP = hiddenWhole
    ? `okienko = ${Math.max(...znane)} ${pulapka ? MINUS : "+"} ${Math.min(...znane)} = ${wpisana}`
    : pulapka
      ? `okienko = ${znane[0]} + ${znane[1]} = ${wpisana}`
      : `okienko = ${val[whole]} ${op2} ${val[parts.find((p) => p !== ukryte)!]} = ${wpisana}`;
  const lewaTest = z.op === "+" ? `${ukryte === "a" ? wpisana : A} + ${ukryte === "b" ? wpisana : B}` : `${ukryte === "a" ? wpisana : A} ${MINUS} ${ukryte === "b" ? wpisana : B}`;
  const prawaTest = ukryte === "c" ? wpisana : C;
  const wynikLewej = z.op === "+" ? (ukryte === "a" ? wpisana : A) + (ukryte === "b" ? wpisana : B) : (ukryte === "a" ? wpisana : A) - (ukryte === "b" ? wpisana : B);
  const ok = wynikLewej === prawaTest;
  const test = ok
    ? `${lewaTest} = ${prawaTest} ✓`
    : `${lewaTest} = ${prawaTest} ✗`;
  const testOpis = ok
    ? "lewa strona = prawa strona – odpowiedź pewna"
    : hiddenWhole
      ? "całość krótsza niż jej części – bez sensu!"
      : `część dłuższa niż całość – od ${val[whole]} nie zabierzesz ${wpisana}!`;

  const pasek = (k: "a" | "b" | "c", x: number, y: number, w: number, label: string) => {
    const hidden = k === ukryte;
    const col = kolorWart(k);
    const bad = hidden && odkryte && pulapka;
    const stroke = bad ? P.warn : col;
    return (
      <g key={k}>
        <rect x={x} y={y} width={Math.max(2, w)} height={bh} rx={10} fill={stroke} fillOpacity={hidden && !odkryte ? 0.04 : 0.16} stroke={stroke} strokeWidth={2} strokeDasharray={hidden && !odkryte ? "7 6" : undefined} />
        {hidden && !odkryte && (
          <g opacity={0.35}>
            {Array.from({ length: Math.max(0, Math.floor((w - 24) / 18) + 1) }, (_, i) => (
              <line key={i} x1={x + 10 + i * 18} y1={y + bh - 6} x2={x + 22 + i * 18} y2={y + 6} stroke={stroke} strokeWidth={1.4} />
            ))}
          </g>
        )}
        <text x={x + w / 2} y={y + bh / 2 + fsBar * 0.36} textAnchor="middle" fontSize={fsBar} fontWeight={700} fill={hidden && !odkryte ? P.text : stroke === P.warn ? P.warn : P.text} fontFamily={FONT}>
          {hidden ? (odkryte ? wpisana : "?") : val[k]}
        </text>
        {etap >= 1 && (
          <text x={x + 4} y={y - 9} fontSize={narrow ? 14 : 14} fontWeight={hidden ? 700 : 400} fill={hidden ? P.text : P.muted} fontFamily={FONT}>
            {label}
          </text>
        )}
      </g>
    );
  };

  const etapOpis = [
    "Gdzie jest okienko: w całości czy w części?",
    `Okienko jest ${nazwaUkr}${hiddenWhole ? " – największą liczbą" : ""}`,
    "",
    "",
  ][etap]!;

  const buttons: Btn[] = [];
  if (etap < 3) buttons.push({ key: "d", label: etap === 2 ? "Odkryj okienko" : "Dalej", on: () => setEtap(etap + 1) });
  if (etap > 0) buttons.push({ key: "n", label: "Od nowa", tone: "muted", on: () => setEtap(0) });

  const etykieta = (k: "a" | "b" | "c") => {
    if (k === whole) return hiddenWhole ? "całość = okienko" : "całość";
    if (z.op === "-") return k === "b" ? (k === ukryte ? "zabrano = okienko" : "zabrano") : k === ukryte ? "zostało = okienko" : "zostało";
    return k === ukryte ? "część = okienko" : "część";
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zagadka z okienkiem: ${rownanie}`}>
      {/* równanie (bez okienka) */}
      <SvgPart id="rownanie" anchor={[W / 2 - totalEq / 2 - 24, yEq - 10]}>
        {tokens.map((t, i) => {
          if (t.k === ukryte) return null;
          const isVal = t.k === "a" || t.k === "b" || t.k === "c";
          return (
            <text key={i} x={tokX[i]!} y={yEq} textAnchor="middle" fontSize={fsEq} fontWeight={700} fill={isVal && etap >= 1 ? kolorWart(t.k as "a" | "b" | "c") : P.text} fontFamily={FONT}>
              {t.t}
            </text>
          );
        })}
      </SvgPart>
      {/* okienko ☐ */}
      {(() => {
        const i = tokens.findIndex((t) => t.k === ukryte);
        const x = tokX[i]!;
        const bad = odkryte && pulapka;
        const col = bad ? P.warn : P.accent;
        return (
          <SvgPart id="okienko" anchor={[x + boxW / 2 + 16, yEq - fsEq * 0.75]}>
            <rect x={x - boxW / 2} y={yEq - fsEq * 0.78} width={boxW} height={fsEq * 1.06} rx={8} fill={col} fillOpacity={odkryte ? 0.16 : 0.05} stroke={col} strokeWidth={2.2} strokeDasharray={odkryte ? undefined : "6 5"} />
            <text x={x} y={yEq} textAnchor="middle" fontSize={fsEq * 0.86} fontWeight={800} fill={col} fontFamily={FONT}>
              {odkryte ? wpisana : "?"}
            </text>
          </SvgPart>
        );
      })()}

      {/* pasek całości */}
      <SvgPart id="calosc" anchor={[xL + lW! * sc + 18, yW + bh / 2]}>
        {pasek(whole, xL, yW, lW! * sc, etykieta(whole))}
      </SvgPart>
      {/* paski części */}
      <SvgPart id="czesci" anchor={[xL + (lP0! + lP1!) * sc + 18, yP + bh / 2]}>
        {pasek(parts[0]!, xL, yP, lP0! * sc - 3, etykieta(parts[0]!))}
        {pasek(parts[1]!, xL + lP0! * sc + 3, yP, lP1! * sc - 3, etykieta(parts[1]!))}
        {/* granica całości – widać, czy części do niej pasują */}
        <line x1={xL + lW! * sc} x2={xL + lW! * sc} y1={yW + bh + 4} y2={yP + bh + 8} stroke={P.faint} strokeWidth={1.5} strokeDasharray="4 5" />
      </SvgPart>

      {/* opis etapu / rachunek */}
      <SvgPart id="rachunek" anchor={[W / 2 - (narrow ? 150 : 230), 300]}>
        {etap < 2 ? (
          <text x={W / 2} y={312} textAnchor="middle" fontSize={narrow ? 16 : 19} fontWeight={etap === 1 ? 700 : 400} fill={etap === 1 ? P.text : P.muted} fontFamily={FONT}>
            {etapOpis}
          </text>
        ) : (
          <g>
            <text x={W / 2} y={290} textAnchor="middle" fontSize={narrow ? 14 : 16} fill={pulapka ? P.warn : P.muted} fontFamily={FONT}>
              {rachunekL}
            </text>
            <text x={W / 2} y={324} textAnchor="middle" fontSize={narrow ? 24 : 28} fontWeight={700} fill={pulapka ? P.warn : P.accent} fontFamily={FONT}>
              {rachunekP}
            </text>
          </g>
        )}
      </SvgPart>

      {/* złoty test */}
      <SvgPart id="sprawdzenie" anchor={[W / 2 - (narrow ? 130 : 200), 352]}>
        {odkryte ? (
          <>
            <text x={W / 2} y={358} textAnchor="middle" fontSize={narrow ? 19 : 22} fontWeight={700} fill={ok ? P.text : P.warn} fontFamily={FONT}>
              {`Test: ${test}`}
            </text>
            <text x={W / 2} y={380} textAnchor="middle" fontSize={narrow ? 14 : 14} fill={ok ? P.muted : P.warn} fontFamily={FONT}>
              {testOpis}
            </text>
          </>
        ) : (
          <rect x={W / 2 - 120} y={338} width={240} height={46} fill="transparent" />
        )}
      </SvgPart>

      <Przyciski buttons={buttons} cx={W / 2} y={392} fs={narrow ? 15 : 16} />
    </SvgStage>
  );
}

/* ───────────────────────── widok: maszyna liczbowa ───────────────────────── */

interface Przyklad {
  ops: number[]; // +15 → 15, −8 → −8
  wynik: number;
  jednostka?: string;
  sloty?: string[]; // podpisy miejsc (od startu do końca)
  dzialania?: string[]; // podpisy działań
}

const PRZYKLADY: Record<string, Przyklad> = {
  filip: { ops: [17], wynik: 45, jednostka: "guziki", sloty: ["na początku", "po dołożeniu"], dzialania: ["Filip dokłada"] },
  hania: { ops: [15, -8], wynik: 30 },
  stas: { ops: [-24, 17], wynik: 51 },
  pola: { ops: [45, -38], wynik: 72, jednostka: "zł", sloty: ["przed urodzinami", "po urodzinach", "po zakupie gry"], dzialania: ["od dziadka", "gra planszowa"] },
};

const opTxt = (v: number) => (v >= 0 ? `+ ${v}` : `${MINUS} ${-v}`);

function Maszyna() {
  const scene = useScene();
  const przyklad = String(useSceneValue("przyklad", "hania"));
  const kierunek = String(useSceneValue("kierunek", "zagadka"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;

  const pr = PRZYKLADY[przyklad] ?? PRZYKLADY.hania!;
  const n = pr.ops.length;
  const [etap, setEtap] = useEtap(n, `${przyklad}|${kierunek}`);
  const cofnij = kierunek === "cofnij";
  const sprawdz = kierunek === "sprawdz";
  const zagadka = !cofnij && !sprawdz;

  // wartości w miejscach (od startu)
  const start = pr.ops.reduce((v, o) => v - o, pr.wynik);
  const vals = [start];
  for (const o of pr.ops) vals.push(vals[vals.length - 1]! + o);

  const [pos = 0] = useTween([etap], 2.6, scene.motion > 0);
  const moving = Math.abs(pos - etap) > 0.02;

  /* ── geometria toru ── */
  const m = narrow ? 10 : 40;
  const gap = Math.max(16, Math.min(34, W * 0.04));
  const cnt = 2 * n + 1;
  const unit = (W - 2 * m - gap * (cnt - 1)) / ((n + 1) * 1.12 + n);
  const slotW = Math.min(150, unit * 1.12);
  const boxW = Math.min(130, unit);
  const totalW = (n + 1) * slotW + n * boxW + gap * (cnt - 1);
  const x0 = (W - totalW) / 2;
  const slotX = (k: number) => x0 + k * (slotW + boxW + 2 * gap) + slotW / 2;
  const boxX = (i: number) => slotX(i) + slotW / 2 + gap + boxW / 2;
  const yT = 170;
  const sh = narrow ? 66 : 76;
  const fsV = Math.min(34, slotW * 0.34);

  // które miejsca znamy
  const znane = (k: number) => {
    if (zagadka) return k === n;
    if (cofnij) return k >= n - etap;
    return k <= etap || k === n;
  };
  const biezace = cofnij ? n - etap : zagadka ? (etap === n ? n : -1) : etap;

  // pozycja jadącego żetonu (w jednostkach miejsc od startu)
  const tokPos = cofnij ? n - pos : pos;
  const tokX = (() => {
    const k = Math.floor(tokPos);
    const f = tokPos - k;
    if (k >= n) return slotX(n);
    return slotX(k) + (slotX(k + 1) - slotX(k)) * f;
  })();
  // wartość na żetonie: zmienia się, gdy żeton mija środek maszyny
  const tokVal = (() => {
    const from = cofnij ? n - Math.floor(pos + 1e-6) : Math.floor(pos + 1e-6);
    const frac = pos - Math.floor(pos + 1e-6);
    const k = frac > 0.5 ? (cofnij ? from - 1 : from + 1) : from;
    if (zagadka) return k === n ? fmt(pr.wynik) : "?";
    return fmt(vals[Math.max(0, Math.min(n, k))]!);
  })();

  /* ── zapis rachunków ── */
  const linie: string[] = [];
  if (zagadka) {
    linie.push(`? ${pr.ops.map(opTxt).join(" ")} = ${fmt(pr.wynik)}`);
  } else if (cofnij) {
    for (let j = 1; j <= etap; j++) {
      const i = n - j; // cofamy działanie i
      linie.push(`${fmt(vals[i + 1]!)} ${opTxt(-pr.ops[i]!)} = ${fmt(vals[i]!)}`);
    }
  } else {
    for (let i = 0; i < etap; i++) linie.push(`${fmt(vals[i]!)} ${opTxt(pr.ops[i]!)} = ${fmt(vals[i + 1]!)}`);
  }
  const jedn = pr.jednostka === "zł" ? " zł" : "";
  const koniec =
    cofnij && etap === n
      ? `Na starcie było ${fmt(start)}${jedn}`
      : sprawdz && etap === n
        ? `Wyszło ${fmt(pr.wynik)}${jedn} – tak jak w zagadce ✓`
        : "";
  const naglowek = zagadka
    ? "Maszyna działa od lewej do prawej – znamy tylko wynik"
    : cofnij
      ? "Cofamy maszynę: od końca, każde działanie odwrotne"
      : "Sprawdzenie: znaleziona liczba jedzie od początku";

  const buttons: Btn[] = [];
  if (etap < n) buttons.push({ key: "d", label: zagadka ? "Uruchom" : cofnij ? "Cofnij o krok" : "Dalej", on: () => setEtap(zagadka ? n : etap + 1) });
  if (etap > 0) buttons.push({ key: "n", label: "Od nowa", tone: "muted", on: () => setEtap(0) });

  const arrowDir = cofnij ? -1 : 1;
  const strzalka = (xa: number, xb: number, key: string) => {
    const [s, e] = arrowDir > 0 ? [xa, xb] : [xb, xa];
    return (
      <g key={key} pointerEvents="none">
        <line x1={s} x2={e} y1={yT} y2={yT} stroke={P.muted} strokeOpacity={0.6} strokeWidth={2} />
        <path d={`M${e},${yT} l${-8 * arrowDir},-6 M${e},${yT} l${-8 * arrowDir},6`} stroke={P.muted} strokeOpacity={0.8} strokeWidth={2} fill="none" />
      </g>
    );
  };

  const slotId = (k: number) => (k === 0 ? "start" : k === n ? "wynik" : "srodek");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Maszyna liczbowa: ${linie.join(", ")}`}>
      <text x={W / 2} y={narrow ? 46 : 52} textAnchor="middle" fontSize={narrow ? 15 : 18} fill={cofnij ? P.accent : P.muted} fontWeight={cofnij ? 700 : 400} fontFamily={FONT}>
        {naglowek}
      </text>
      {pr.jednostka && (
        <text x={W / 2} y={narrow ? 70 : 78} textAnchor="middle" fontSize={14} fill={P.dim} fontFamily={FONT}>
          {pr.jednostka === "zł" ? "kwoty w złotych" : "liczba guzików w pudełku"}
        </text>
      )}

      {/* strzałki toru */}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          {strzalka(slotX(i) + slotW / 2 + 2, boxX(i) - boxW / 2 - 2, `a${i}`)}
          {strzalka(boxX(i) + boxW / 2 + 2, slotX(i + 1) - slotW / 2 - 2, `b${i}`)}
        </g>
      ))}

      {/* miejsca na liczby */}
      {Array.from({ length: n + 1 }, (_, k) => {
        const known = znane(k);
        const cur = biezace === k && !moving;
        const id = slotId(k);
        const label = pr.sloty?.[k] ?? (k === 0 ? "start" : k === n ? "koniec" : "po środku");
        const txt = known ? fmt(vals[k]!) : "?";
        const lab = narrow && label.length > 10 ? label.split(" ") : [label];
        const okno = !known && k === 0;
        return (
          <SvgPart key={k} id={id} anchor={[slotX(k), yT - sh / 2 - 16]}>
            <rect x={slotX(k) - slotW / 2} y={yT - sh / 2} width={slotW} height={sh} rx={14} fill={cur ? P.accent : P.text} fillOpacity={cur ? 0.14 : 0.04} stroke={cur ? P.accent : known ? P.line : P.faint} strokeWidth={cur ? 2.4 : 1.6} strokeDasharray={known ? undefined : "6 5"} />
            {okno && <rect x={slotX(k) - fsV * 0.5} y={yT - fsV * 0.5} width={fsV} height={fsV} rx={4} fill="none" stroke={P.muted} strokeWidth={2.2} />}
            {!okno && !(moving && Math.abs(tokX - slotX(k)) < slotW * 0.6) && (
              <text x={slotX(k)} y={yT + fsV * 0.36} textAnchor="middle" fontSize={fsV} fontWeight={700} fill={known ? P.text : P.muted} fontFamily={FONT}>
                {txt}
              </text>
            )}
            {lab.map((l, i) => (
              <text key={i} x={slotX(k)} y={yT + sh / 2 + 22 + i * 16} textAnchor="middle" fontSize={narrow ? 14 : 14} fill={P.muted} fontFamily={FONT}>
                {l}
              </text>
            ))}
          </SvgPart>
        );
      })}

      {/* działania (maszyny) */}
      <SvgPart id="dzialania" anchor={[boxX(0), yT - sh / 2 - 34]}>
        {pr.ops.map((o, i) => {
          const shown = cofnij ? -o : o;
          const active = cofnij ? n - 1 - i < etap || (moving && Math.abs(tokX - boxX(i)) < boxW) : false;
          return (
            <g key={i}>
              <rect x={boxX(i) - boxW / 2} y={yT - sh / 2 - 8} width={boxW} height={sh + 16} rx={8} fill={P.y} fillOpacity={0.12} stroke={P.y} strokeWidth={2} />
              <text x={boxX(i)} y={yT + 9} textAnchor="middle" fontSize={Math.min(28, boxW * 0.36)} fontWeight={800} fill={cofnij ? P.accent : P.text} fontFamily={FONT}>
                {opTxt(shown)}
              </text>
              {cofnij && (
                <text x={boxX(i)} y={yT - sh / 2 - 20} textAnchor="middle" fontSize={14} fill={active ? P.muted : P.dim} fontFamily={FONT} textDecoration="line-through">
                  {`było ${opTxt(o)}`}
                </text>
              )}
              {!cofnij && pr.dzialania?.[i] && pr.dzialania[i]!.length * 7 < boxW + 2 * gap && (
                <text x={boxX(i)} y={yT - sh / 2 - 20} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
                  {pr.dzialania[i]}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* jadący żeton */}
      {moving && (
        <g pointerEvents="none">
          <rect x={tokX - slotW / 2 + 6} y={yT - sh / 2 + 6} width={slotW - 12} height={sh - 12} rx={12} fill={P.accent} fillOpacity={0.2} stroke={P.accent} strokeWidth={2.4} />
          <text x={tokX} y={yT + fsV * 0.36} textAnchor="middle" fontSize={fsV} fontWeight={800} fill={P.accent} fontFamily={FONT}>
            {tokVal}
          </text>
        </g>
      )}

      {/* zapis */}
      <SvgPart id="zapis" anchor={[W / 2 - (narrow ? 130 : 190), 268]}>
        {linie.map((l, i) => (
          <text key={i} x={W / 2} y={282 + i * 32} textAnchor="middle" fontSize={narrow ? 21 : 24} fontWeight={700} fill={i === linie.length - 1 && !koniec ? P.accent : P.text} fontFamily={FONT}>
            {l}
          </text>
        ))}
        {koniec && (
          <text x={W / 2} y={282 + linie.length * 32} textAnchor="middle" fontSize={narrow ? 19 : 22} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            {koniec}
          </text>
        )}
      </SvgPart>

      <Przyciski buttons={buttons} cx={W / 2} y={386} fs={narrow ? 15 : 16} />
    </SvgStage>
  );
}

export default function MaszynaLiczbowa() {
  const widok = String(useSceneValue("widok", "czesci"));
  return widok === "maszyna" ? <Maszyna /> : <Czesci />;
}
