/**
 * Wspólne rzeczy scen zespołu L2 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `chemia/wiazanie-kowalencyjne-i-dipol`, `chemia/hydratacja-jonow`, `chemia/wiazanie-metaliczne`.
 *
 * - `VB`, `FS` – plansza 600 × 600 (prawie kwadratowe płótno i na telefonie, i obok panelu kroków) i wielkości napisów,
 * - `Napis` – tekst SVG w kroju portalu, `Strzalka` – strzałka z grotem, `Elektron` – kropka elektronu,
 * - `Delta` – ładunek cząstkowy δ⁺ / δ⁻ (kolory jak ładunki w fizyce: + różowy, − niebieski),
 * - `Woda` – cząsteczka wody jako dipol: kątowa (104,5°), tlen = biegun δ⁻, wodory = biegun δ⁺; `phi` to kierunek,
 *   w który patrzy tlen,
 * - `Jon` – jon prosty albo złożony (wzór z indeksami w środku, ładunek w kółeczku jak w `Atom`),
 * - `E_PAULING` – elektroujemności z lekcji (skala Paulinga), `rodzajWiazania` – progi 0,4 i 1,7 jak w lekcji,
 * - `WidokJony` – tryb „jony” sceny `wiazanie-kowalencyjne-i-dipol`: model powłokowy dwóch atomów, metal oddaje
 *   elektrony walencyjne niemetalowi, oba jony dostają konfigurację gazu szlachetnego; stopnie utlenienia i role redoks.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, ciemnyTekst, kolorPierwiastka, lerp } from "./svg-wspolne";

export const VB = "0 0 600 600";
/** Napisy w jednostkach planszy (600 j. ≈ 340 px na telefonie → 21 j. ≈ 12–13 px). */
export const FS = { big: 28, txt: 23, small: 21 } as const;

export const rad = (d: number) => (d * Math.PI) / 180;
/** Kierunek o kącie `d` stopni; 0° = w prawo, 90° = w górę ekranu. */
export const kier = (d: number): [number, number] => [Math.cos(rad(d)), -Math.sin(rad(d))];
export const smooth01 = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

export function Napis({
  x,
  y,
  children,
  anchor = "start",
  color = C.muted,
  size = FS.txt,
  weight = 400,
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  weight?: number;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

export function Strzalka({ x1, y1, x2, y2, color = C.light, width = 4, opacity = 1 }: { x1: number; y1: number; x2: number; y2: number; color?: string; width?: number; opacity?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(len, width * 3.2);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const w = width * 1.6;
  return (
    <g opacity={opacity} pointerEvents="none">
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${bx - uy * w},${by + ux * w} L${bx + uy * w},${by - ux * w} Z`} fill={color} />
    </g>
  );
}

export function Elektron({ x, y, r = 5, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return <circle cx={x} cy={y} r={r} fill={C.elektron} stroke="rgba(255,255,255,0.55)" strokeWidth={1} opacity={opacity} />;
}

/** Ładunek cząstkowy: δ⁺ (różowy) albo δ⁻ (niebieski). */
export function Delta({ x, y, znak, size = FS.big, opacity = 1 }: { x: number; y: number; znak: 1 | -1; size?: number; opacity?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={700} fill={znak > 0 ? C.plus : C.minus} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      δ
      <tspan dy="-0.4em" fontSize="0.75em">
        {znak > 0 ? "+" : "−"}
      </tspan>
    </text>
  );
}

/**
 * Cząsteczka wody. `phi` (stopnie) – kierunek, w który zwrócony jest atom tlenu (biegun δ⁻); wodory (δ⁺) patrzą
 * w przeciwną stronę, rozchylone o 104,5°. `s` – skala (1 → tlen o promieniu 9).
 */
export function Woda({ x, y, phi, s = 1, opacity = 1, bieguny = false }: { x: number; y: number; phi: number; s?: number; opacity?: number; bieguny?: boolean }) {
  const [ox, oy] = kier(phi);
  const rO = 9 * s;
  const rH = 5.6 * s;
  const d = 10.5 * s;
  const cxO = x + ox * 3 * s;
  const cyO = y + oy * 3 * s;
  const h = [180 - 52.25, 180 + 52.25].map((a) => {
    const [hx, hy] = kier(phi + a);
    return [cxO + hx * d, cyO + hy * d] as const;
  });
  return (
    <g opacity={opacity}>
      {h.map(([hx, hy], i) => (
        <circle key={i} cx={hx} cy={hy} r={rH} fill={kolorPierwiastka("H")} stroke="rgba(0,0,0,0.35)" strokeWidth={0.8} />
      ))}
      <circle cx={cxO} cy={cyO} r={rO} fill={kolorPierwiastka("O")} stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
      {bieguny && (
        <>
          <Delta x={cxO + ox * (rO + 15 * Math.max(1, s * 0.5))} y={cyO + oy * (rO + 15 * Math.max(1, s * 0.5)) + 8} znak={-1} size={FS.txt} />
          <Delta x={x - ox * (d + rH + 16)} y={y - oy * (d + rH + 16) + 8} znak={1} size={FS.txt} />
        </>
      )}
    </g>
  );
}

/** Jon prosty lub złożony: kółko z wzorem (indeksy jak w `Wzor`) i ładunkiem w kółeczku. */
export function Jon({ x, y, wzor, el, r, ladunek, opacity = 1 }: { x: number; y: number; wzor: string; el?: string; r: number; ladunek: number; opacity?: number }) {
  const fill = el ? kolorPierwiastka(el) : "#c9b458";
  const znak = `${Math.abs(ladunek) > 1 ? Math.abs(ladunek) : ""}${ladunek > 0 ? "+" : "−"}`;
  const rb = Math.max(8, r * 0.5);
  const kol = ladunek > 0 ? C.plus : C.minus;
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
      <Wzor x={x} y={y + r * 0.3} s={wzor} size={Math.max(11, r * (wzor.length > 2 ? 0.72 : 0.9))} color={ciemnyTekst(fill) ? C.ink : C.text} weight={700} anchor="middle" />
      <circle cx={x + r * 0.8} cy={y - r * 0.8} r={rb} fill={C.ink} stroke={kol} strokeWidth={1.6} />
      <text x={x + r * 0.8} y={y - r * 0.8 + rb * 0.38} textAnchor="middle" fontSize={rb * (znak.length > 1 ? 0.95 : 1.15)} fontWeight={700} fill={kol} fontFamily={FONT}>
        {znak}
      </text>
    </g>
  );
}

/** Elektroujemności w skali Paulinga – dokładnie wartości z tabeli w lekcji. */
export const E_PAULING: Record<string, number> = { H: 2.2, C: 2.5, S: 2.6, N: 3.0, Cl: 3.2, O: 3.4, F: 4.0 };

export type Rodzaj = "niespolaryzowane" | "spolaryzowane" | "jonowe";
/** Progi z lekcji: ΔE ≤ 0,4 niespolaryzowane; 0,4 < ΔE < 1,7 spolaryzowane; ΔE ≥ 1,7 jonowe. */
export function rodzajWiazania(de: number): Rodzaj {
  const d = Math.round(de * 100) / 100;
  return d <= 0.4 ? "niespolaryzowane" : d < 1.7 ? "spolaryzowane" : "jonowe";
}

/* ═══════════════════════════ tryb „jony”: reguła oktetu i stopień utlenienia ═══════════════════════════ */

type AtomPowloki = { el: string; nazwa: string; Z: number; powloki: number[]; gaz: string };
const PARY_JONOW: Record<string, { metal: AtomPowloki; niemetal: AtomPowloki; n: number }> = {
  NaCl: {
    metal: { el: "Na", nazwa: "sód", Z: 11, powloki: [2, 8, 1], gaz: "Ne" },
    niemetal: { el: "Cl", nazwa: "chlor", Z: 17, powloki: [2, 8, 7], gaz: "Ar" },
    n: 1,
  },
  MgO: {
    metal: { el: "Mg", nazwa: "magnez", Z: 12, powloki: [2, 8, 2], gaz: "Ne" },
    niemetal: { el: "O", nazwa: "tlen", Z: 8, powloki: [2, 6], gaz: "Ne" },
    n: 2,
  },
  LiF: {
    metal: { el: "Li", nazwa: "lit", Z: 3, powloki: [2, 1], gaz: "He" },
    niemetal: { el: "F", nazwa: "fluor", Z: 9, powloki: [2, 7], gaz: "Ne" },
    n: 1,
  },
};
const R_POWLOK = [38, 62, 86];
const NAZWY_POWLOK = ["K", "L", "M"];
const GORNE = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸"];
const RZYMSKIE = ["0", "I", "II", "III"];
const konfig = (p: number[]) =>
  p
    .map((n, i) => (n > 0 ? `${NAZWY_POWLOK[i]}${GORNE[n]}` : ""))
    .filter(Boolean)
    .join(" ");
const stopien = (q: number) => (q === 0 ? "0" : `${q > 0 ? "+" : "−"}${RZYMSKIE[Math.abs(q)]}`);
const ladunekTxt = (q: number) => (q === 0 ? "" : `^${Math.abs(q) > 1 ? Math.abs(q) : ""}${q > 0 ? "+" : "-"}`);

/** Kąty miejsc na powłoce walencyjnej: metal – elektrony od strony partnera; niemetal – wolne miejsca od strony metalu. */
function katyMetalu(n: number): number[] {
  return n === 1 ? [0] : [-16, 16];
}
function miejscaNiemetalu(): number[] {
  // 8 miejsc; indeksy 0 i 1 patrzą na metal (po lewej)
  return [202.5, 157.5, 247.5, 112.5, 292.5, 67.5, 337.5, 22.5];
}

export function WidokJony() {
  const scene = useScene();
  const klucz = String(useSceneValue("para", "NaCl"));
  const para = PARY_JONOW[klucz] ?? PARY_JONOW.NaCl!;
  const przekaz = !!useSceneValue("przekaz", false);
  const stopnie = !!useSceneValue("stopnie", false);
  const role = !!useSceneValue("role", false);
  const [w] = useTween([przekaz ? 1 : 0], 2.6, scene.motion !== 0) as [number];
  const po = w > 0.97;
  const { metal, niemetal, n } = para;
  const mx = 150;
  const nx = 450;
  const cy = 170;
  const rM = R_POWLOK[metal.powloki.length - 1]!;
  const rN = R_POWLOK[niemetal.powloki.length - 1]!;
  const wolne = miejscaNiemetalu();
  const walN = niemetal.powloki[niemetal.powloki.length - 1]!;

  const powloki = (a: AtomPowloki, x: number, pomin: number) =>
    a.powloki.map((ile, i) => {
      const r = R_POWLOK[i]!;
      const ost = i === a.powloki.length - 1;
      const pusta = ost && pomin > 0 && pomin >= ile;
      const katy: number[] = [];
      if (ost && a === niemetal) {
        // stałe elektrony niemetalu zajmują miejsca od końca listy (wolne zostają te od strony metalu)
        for (let k = 0; k < ile; k++) katy.push(wolne[wolne.length - 1 - k]!);
      } else if (!(ost && a === metal)) {
        for (let k = 0; k < ile; k++) katy.push(90 + (360 / ile) * k + (i === 1 ? 22.5 : 0));
      }
      return (
        <g key={i}>
          <circle cx={x} cy={cy} r={r} fill="none" stroke={ost ? "rgba(255,255,255,0.4)" : C.line} strokeWidth={ost ? 1.8 : 1.4} strokeDasharray={pusta ? "4 6" : undefined} opacity={pusta ? lerp(1, 0.45, w) : 1} />
          {katy.map((k, j) => {
            const [dx, dy] = kier(k);
            return <Elektron key={j} x={x + dx * r} y={cy + dy * r} r={5.5} />;
          })}
        </g>
      );
    });

  const jadro = (a: AtomPowloki, x: number) => (
    <g>
      <circle cx={x} cy={cy} r={22} fill={C.proton} fillOpacity={0.28} stroke={C.proton} strokeWidth={1.6} />
      <Napis x={x} y={cy + 7} anchor="middle" color={C.text} size={20} weight={700}>
        {a.Z}+
      </Napis>
    </g>
  );

  // elektrony wędrujące: z powłoki walencyjnej metalu na wolne miejsca niemetalu
  const wedrujace = katyMetalu(n).map((k, j) => {
    const [dx, dy] = kier(k);
    const sx = mx + dx * rM;
    const sy = cy + dy * rM;
    const [ex, ey] = kier(wolne[j]!);
    const tx = nx + ex * rN;
    const ty = cy + ey * rN;
    const t = smooth01(w);
    return { x: lerp(sx, tx, t), y: lerp(sy, ty, t) - Math.sin(Math.PI * t) * (j === 0 ? 34 : -34) };
  });

  const qM = po ? n : 0;
  const qN = po ? -n : 0;
  const pM = po ? metal.powloki.slice(0, -1) : metal.powloki;
  const pN = po ? [...niemetal.powloki.slice(0, -1), walN + n] : niemetal.powloki;
  const eM = metal.Z - qM;
  const eN = niemetal.Z - qN;

  const opis = (a: AtomPowloki, x: number, q: number, p: number[], e: number, metalowy: boolean) => (
    <g>
      <Wzor x={x} y={300} s={`${a.el}${ladunekTxt(q)}`} size={32} anchor="middle" color={C.text} />
      <Napis x={x} y={334} anchor="middle" color={C.text} size={FS.txt}>
        {konfig(p)}
        {po ? ` – jak ${a.gaz}` : ""}
      </Napis>
      <Napis x={x} y={364} anchor="middle" size={FS.small}>
        {a.Z} p⁺ i {e} e⁻{po ? ` → ładunek ${q > 0 ? "+" : "−"}${Math.abs(q)}` : ""}
      </Napis>
      {stopnie && (
        <SvgPart id="stopien-utlenienia">
          <Napis x={x} y={408} anchor="middle" size={FS.small}>
            stopień utlenienia
          </Napis>
          <Napis x={x} y={444} anchor="middle" color={C.accent} size={32} weight={700}>
            {po ? `0 → ${stopien(q)}` : "0"}
          </Napis>
        </SvgPart>
      )}
      {role && po && (
        <g>
          <Napis x={x} y={486} anchor="middle" color={C.text} size={FS.small}>
            {metalowy ? `oddaje ${n} e⁻: utlenianie` : `przyjmuje ${n} e⁻: redukcja`}
          </Napis>
          <Napis x={x} y={516} anchor="middle" color={C.text} size={FS.txt} weight={700}>
            {metalowy ? "reduktor" : "utleniacz"}
          </Napis>
        </g>
      )}
    </g>
  );

  return (
    <SvgStage viewBox={VB}>
      <Napis x={300} y={36} anchor="middle" size={FS.small}>
        {po ? `po przekazaniu ${n === 1 ? "elektronu" : "elektronów"}: dwa jony` : `atom metalu (${metal.nazwa}) i atom niemetalu (${niemetal.nazwa})`}
      </Napis>
      <SvgPart id="metal" anchor={[mx - 70, cy - 80]}>
        <circle cx={mx} cy={cy} r={rM + 14} fill="transparent" />
        {powloki(metal, mx, n)}
        <SvgPart id="jadro" anchor={[mx, cy + 44]}>
          {jadro(metal, mx)}
        </SvgPart>
      </SvgPart>
      <SvgPart id="niemetal" anchor={[nx + 70, cy - 80]}>
        <circle cx={nx} cy={cy} r={rN + 14} fill="transparent" />
        {powloki(niemetal, nx, 0)}
        {jadro(niemetal, nx)}
      </SvgPart>
      <SvgPart id="powloka-walencyjna" anchor={[nx, cy - rN - 4]}>
        <circle cx={nx} cy={cy} r={rN} fill="none" stroke={po ? C.accent : "transparent"} strokeWidth={2.5} strokeDasharray="3 7" />
        <circle cx={nx} cy={cy} r={rN} fill="none" stroke="transparent" strokeWidth={14} />
      </SvgPart>
      <SvgPart id="elektron-walencyjny" anchor={[300, cy - 62]}>
        {wedrujace.map((e, j) => (
          <g key={j}>
            <circle cx={e.x} cy={e.y} r={11} fill="none" stroke={C.accent} strokeWidth={2} />
            <Elektron x={e.x} y={e.y} r={6} />
          </g>
        ))}
      </SvgPart>
      {w > 0.03 && w < 0.97 && <Strzalka x1={mx + rM + 20} y1={cy + 62} x2={nx - rN - 20} y2={cy + 62} color={C.accent} width={3} opacity={0.8} />}
      {opis(metal, mx, qM, pM, eM, true)}
      {opis(niemetal, nx, qN, pN, eN, false)}
      <line x1={300} y1={282} x2={300} y2={role && po ? 520 : 450} stroke={C.line} strokeWidth={1.5} />
      <Napis x={300} y={574} anchor="middle" size={FS.small}>
        {po
          ? `${metal.el} oddał ${n} e⁻, ${niemetal.el} ${n === 1 ? "go" : "je"} przyjął – powłoki zapełnione`
          : `${metal.el}: ${n} e⁻ walencyjn${n === 1 ? "y" : "e"} – łatwiej ${n === 1 ? "go" : "je"} oddać, niż dobrać ${8 - n}`}
      </Napis>
    </SvgStage>
  );
}
