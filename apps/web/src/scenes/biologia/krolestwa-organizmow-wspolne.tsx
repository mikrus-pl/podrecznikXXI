// zespół: b5
/**
 * Klucz do oznaczania – wspólny silnik scen zespołu b5 (SVG, bez three.js – plik pomocniczy, nie scena).
 * Używają go: `biologia/krolestwa-organizmow` (królestwa), `biologia/klucz-roslin-zarodnikowych` (mchy i paprociowe)
 * i `biologia/drzewa-rodzime` (drzewa iglaste i liściaste). Układ planszy jak w `biologia/klucz-zwierzat`.
 *
 * U góry – rysunki okazów (każdy w ramce 300 × 200), u dołu – panel z jednym pytaniem o widoczną cechę i przyciskami
 * odpowiedzi. Cecha, o którą pyta klucz, świeci na rysunkach (akcent – limonka). Dwa tryby:
 *   okaz = "auto" – widać wszystkie okazy pasujące do dotychczasowych odpowiedzi; każda odpowiedź zawęża wybór,
 *                   aż zostaje jedna grupa;
 *   okaz = <id>   – zagadka: jeden okaz do oznaczenia; zła odpowiedź nie przesuwa klucza, tylko prosi o ponowne
 *                   spojrzenie na podświetloną cechę. Nazwa okazu pojawia się dopiero na końcu.
 * Elementy (id → YAML `parts`): "okaz" (rysunki), "pytanie" (pytanie i odpowiedzi), "wynik" (karta grupy).
 * Stan (`params` / `state` / `controls`): okaz ("auto"), sciezka ("") – odpowiedzi ustawione przez krok przewodnika,
 * oddzielone ukośnikiem (np. "z-jadrem/cudzozywny"). Zmiana kroku albo okazu wraca do ścieżki z YAML-u.
 */
import { useState, type CSSProperties, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT } from "./svg-wspolne";

export interface KluczOdp {
  id: string;
  label: string;
  /** krótka nazwa etapu w ścieżce u góry panelu */
  etap: string;
  /** id kolejnego pytania albo "=<id wyniku>" */
  dalej: string;
}
export interface KluczPytanie {
  tekst: [string] | [string, string];
  /** cechy podświetlane na rysunkach */
  cechy: string[];
  odp: KluczOdp[];
}
export interface KluczWynik {
  nazwa: string;
  podpis: string;
  /** najwyżej 3 krótkie punkty (do ok. 44 znaków) */
  cechy: string[];
  /** jedna linijka pod punktami (przykłady albo uwaga) */
  dopisek: string;
  hl: string[];
}
export interface RysProps {
  hl: ReadonlySet<string>;
  /** mnożnik grubości kresek (miniatury mają grubsze kreski, żeby nie znikały) */
  k: number;
}
export interface KluczOkaz {
  id: string;
  /** podpis miniatury */
  nazwa: string;
  /** pełna nazwa (po oznaczeniu) */
  pelna: string;
  wynik: string;
  Rys: (p: RysProps) => ReactElement;
}
export interface KluczDane {
  start: string;
  pytania: Record<string, KluczPytanie>;
  wyniki: Record<string, KluczWynik>;
  okazy: KluczOkaz[];
}

export const HL = B.accent;
export const KRESKA = "#b9b6cc";

/** Styl konturu z wypełnieniem: cecha z `hl` świeci akcentem, wypełnienie zostaje naturalne. */
export function obrys(on: boolean, kolor: string, k: number, op = 0.6) {
  return {
    fill: kolor,
    fillOpacity: op,
    stroke: on ? HL : KRESKA,
    strokeWidth: (on ? 3.4 : 1.6) * k,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  };
}

/** Styl samej kreski (łodyga, nerw, strzępka). */
export function linia(on: boolean, kolor: string, w: number, k: number) {
  return {
    fill: "none",
    stroke: on ? HL : kolor,
    strokeWidth: (on ? w + 1.4 : w) * k,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

function cel(o: KluczOdp) {
  return o.dalej;
}

/** Wyniki osiągalne z danego pytania. */
function osiagalne(d: KluczDane, q: string, acc = new Set<string>()): Set<string> {
  for (const o of d.pytania[q]?.odp ?? []) {
    const c = cel(o);
    if (c.startsWith("=")) acc.add(c.slice(1));
    else osiagalne(d, c, acc);
  }
  return acc;
}

/** Odpowiedź z pytania `q`, która prowadzi do wyniku `w`. */
function odpDla(d: KluczDane, q: string, w: string): string | null {
  for (const o of d.pytania[q]?.odp ?? []) {
    const c = cel(o);
    if (c === `=${w}`) return o.id;
    if (!c.startsWith("=") && osiagalne(d, c).has(w)) return o.id;
  }
  return null;
}

/** Przejście ścieżki odpowiedzi: gdzie jesteśmy i jakie etapy minęliśmy. */
function przejdz(d: KluczDane, sciezka: string[]) {
  let q: string | null = d.start;
  let wynik: string | null = null;
  const etapy: string[] = [];
  const uzyte: string[] = [];
  for (const a of sciezka) {
    if (!q) break;
    const o: KluczOdp | undefined = d.pytania[q]?.odp.find((x) => x.id === a);
    if (!o) break;
    uzyte.push(a);
    etapy.push(o.etap);
    const c = cel(o);
    if (c.startsWith("=")) {
      wynik = c.slice(1);
      q = null;
    } else q = c;
  }
  return { q, wynik, etapy, uzyte };
}

const W = 600;
const ILL_H = 250;
const PANEL_Y = 256;

function kolumny(n: number) {
  if (n <= 3) return Math.max(1, n);
  if (n === 4) return 2;
  if (n <= 6) return 3;
  return 4;
}

export function Tekst({
  x,
  y,
  children,
  size = 22,
  color = B.text,
  weight = 400,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

export function Przycisk({
  x,
  y,
  w,
  h,
  label,
  onClick,
  fs = 22,
  blad = false,
  wybrany = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  onClick: () => void;
  fs?: number;
  blad?: boolean;
  wybrany?: boolean;
}) {
  const kol = blad ? B.pink : B.accent;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={wybrany || undefined}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 26)} fill={kol} fillOpacity={wybrany ? 0.28 : blad ? 0.12 : 0.1} stroke={kol} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={blad ? B.pink : B.text} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Cała plansza klucza. `reset` – dodatkowy klucz, którego zmiana wraca do ścieżki z YAML-u (np. inna grupa). */
export function Klucz({ dane, reset = "" }: { dane: KluczDane; reset?: string }) {
  const scene = useScene();
  const rawOkaz = String(useSceneValue<string>("okaz", "auto") ?? "auto");
  const sciezkaYaml = String(useSceneValue<string>("sciezka", "") ?? "");

  const okaz = dane.okazy.find((o) => o.id === rawOkaz) ?? null;
  const poczatek = sciezkaYaml
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);

  const klucz = `${reset}|${okaz?.id ?? "auto"}|${scene.step}|${sciezkaYaml}`;
  const [st, setSt] = useState<{ klucz: string; sciezka: string[]; blad: string | null }>({ klucz, sciezka: poczatek, blad: null });
  if (st.klucz !== klucz) setSt({ klucz, sciezka: poczatek, blad: null });
  const sciezka = st.klucz === klucz ? st.sciezka : poczatek;
  const blad = st.klucz === klucz ? st.blad : null;

  const stan = przejdz(dane, sciezka);
  const poprawna = okaz && stan.q ? odpDla(dane, stan.q, okaz.wynik) : null;

  const odpowiedz = (id: string) => {
    if (okaz && poprawna && id !== poprawna) {
      setSt({ klucz, sciezka: stan.uzyte, blad: id });
      return;
    }
    setSt({ klucz, sciezka: [...stan.uzyte, id], blad: null });
  };
  const wstecz = () => setSt({ klucz, sciezka: stan.uzyte.slice(0, -1), blad: null });
  const odNowa = () => setSt({ klucz, sciezka: [], blad: null });

  const pasujace = okaz
    ? [okaz]
    : dane.okazy.filter((o) => (stan.wynik ? o.wynik === stan.wynik : osiagalne(dane, stan.q!).has(o.wynik)));
  const q = stan.q ? dane.pytania[stan.q]! : null;
  const wynik = stan.wynik ? dane.wyniki[stan.wynik]! : null;
  const hl = new Set<string>(wynik ? wynik.hl : q ? q.cechy : []);
  const ruch = scene.motion > 0;

  const n = pasujace.length;
  const cols = kolumny(n);
  const rows = Math.ceil(n / cols);
  const duzy = n === 1;
  const cellW = W / cols;
  const cellH = ILL_H / rows;
  const etykieta = duzy ? 0 : 26;
  const skala = duzy ? 1.2 : Math.min((cellW - 8) / 300, (cellH - etykieta - 6) / 200);
  const rowH = duzy ? ILL_H : Math.min(cellH, 200 * skala + etykieta + 12);
  const offY = duzy ? 0 : (ILL_H - rows * rowH) / 2;

  const rysunki = pasujace.map((o, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const wRzedzie = r === rows - 1 ? n - r * cols : cols;
    const ox = (W - wRzedzie * cellW) / 2 + c * cellW;
    const cx = ox + cellW / 2;
    const top = duzy ? 4 : offY + r * rowH + 4;
    const x = cx - 150 * skala;
    const styl: CSSProperties = { transform: `translate(${x}px, ${top}px) scale(${skala})`, transition: ruch ? "transform 0.45s ease" : undefined };
    const Rys = o.Rys;
    return (
      <g key={o.id}>
        <g style={styl}>
          <Rys hl={hl} k={Math.min(2.4, 1 / skala)} />
        </g>
        {!duzy && (
          <Tekst x={cx} y={top + 200 * skala + 22} size={22} color={B.muted} anchor="middle">
            {o.nazwa}
          </Tekst>
        )}
      </g>
    );
  });

  const glowa = okaz ? (stan.wynik ? okaz.pelna : "Okaz do oznaczenia") : "Klucz";
  let etapy = stan.etapy;
  let sciezkaTxt = [glowa, ...etapy].join(" › ");
  while (sciezkaTxt.length > 34 && etapy.length > 1) {
    etapy = etapy.slice(1);
    sciezkaTxt = [glowa, "…", ...etapy].join(" › ");
  }
  if (sciezkaTxt.length > 36) sciezkaTxt = sciezkaTxt.slice(0, 35) + "…";

  const przyciski = () => {
    if (!q) return null;
    const top = q.tekst.length === 1 ? 356 : 384;
    const dwie = q.odp.length >= 4;
    const h = q.odp.length === 3 ? 62 : 68;
    const gap = q.odp.length === 3 ? 8 : 10;
    return q.odp.map((o, i) => {
      const col = dwie ? i % 2 : 0;
      const row = dwie ? Math.floor(i / 2) : i;
      const w = dwie ? 278 : 568;
      const x = dwie ? 16 + col * 290 : 16;
      return (
        <Przycisk key={o.id} x={x} y={top + row * (h + gap)} w={w} h={h} fs={dwie ? 21 : 22} label={o.label} onClick={() => odpowiedz(o.id)} blad={blad === o.id} />
      );
    });
  };

  const opis = wynik
    ? `${okaz ? okaz.pelna + ": " : ""}${wynik.nazwa} (${wynik.podpis}). ${wynik.cechy.join("; ")}.`
    : `${q?.tekst.join(" ")} Odpowiedzi: ${q?.odp.map((o) => o.label).join(", ")}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <SvgPart id="okaz" anchor={[22, 22]}>
        <rect x={0} y={0} width={W} height={ILL_H} fill="transparent" />
        {rysunki}
      </SvgPart>

      <rect x={4} y={PANEL_Y} width={592} height={340} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Tekst x={20} y={294} size={22} color={blad ? B.pink : B.muted}>
        {blad ? "Przyjrzyj się podświetlonej cesze." : sciezkaTxt}
      </Tekst>
      {stan.uzyte.length > 0 && <Przycisk x={462} y={264} w={126} h={46} fs={21} label="‹ Wstecz" onClick={wstecz} />}

      {q && (
        <SvgPart id="pytanie" anchor={[574, 330]}>
          <rect x={10} y={312} width={580} height={280} fill="transparent" />
          {q.tekst.map((t, i) => (
            <Tekst key={i} x={20} y={340 + i * 28} size={24} weight={700}>
              {t}
            </Tekst>
          ))}
          {przyciski()}
        </SvgPart>
      )}

      {wynik && (
        <SvgPart id="wynik" anchor={[574, 334]}>
          <rect x={10} y={312} width={580} height={280} fill="transparent" />
          <Tekst x={20} y={342} size={30} weight={700} color={B.accent}>
            {wynik.nazwa}
          </Tekst>
          <Tekst x={20} y={372} size={21} color={B.muted}>
            {wynik.podpis}
          </Tekst>
          {wynik.cechy.map((c, i) => (
            <Tekst key={i} x={20} y={408 + i * 31} size={22}>
              {`• ${c}`}
            </Tekst>
          ))}
          <Tekst x={20} y={508} size={21} color={B.muted}>
            {wynik.dopisek}
          </Tekst>
          <Przycisk x={16} y={524} w={200} h={62} label="Od nowa" onClick={odNowa} />
        </SvgPart>
      )}
    </SvgStage>
  );
}
