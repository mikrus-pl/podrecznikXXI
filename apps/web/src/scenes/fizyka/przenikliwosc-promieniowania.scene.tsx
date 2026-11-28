/**
 * Przenikliwość promieniowania α, β⁻, γ oraz czas – odległość – osłona (SVG).
 *
 * Tryb „oslony” (`tryb: oslony`): źródło wysyła trzy wiązki – α (jądra helu), β⁻ (elektrony), γ (fotony) – przez
 *   kartkę papieru, blachę aluminiową (5 mm) i blok ołowiu o regulowanej grubości (0–5 cm). Każda kreska to tor
 *   grupy cząstek; kończy się tam, gdzie cząstki zostały pochłonięte. Przy liczniku: jaka część wiązki dociera.
 *   Model: cząstki α zatrzymuje pierwsza napotkana osłona; elektrony β⁻ przechodzą przez papier i grzęzną
 *   w aluminium (bez niego – w pierwszych milimetrach ołowiu); fotony γ (ok. 0,66 MeV, jak z cezu-137) nie mają
 *   zasięgu – każda warstwa pochłania stałą ich część: 5 mm Al przepuszcza 90 % (μ = 0,20 cm⁻¹), a każde 0,55 cm
 *   ołowiu – połowę (μ = 1,26 cm⁻¹). Tory γ kończą się więc w ołowiu na różnych głębokościach (rozkład wykładniczy).
 *   Rysunek nie zachowuje skali: źródło i licznik stoją blisko siebie (w powietrzu cząstki α lecą tylko kilka cm).
 * Tryb „odleglosc” (`tryb: odleglosc`): punktowe źródło γ i licznik z okienkiem o stałej wielkości. Fotony lecące
 *   w ostrosłupie padają w odległości r na kwadrat o boku r razy dłuższym, czyli na r² takich okienek – licznik
 *   łapie 1/r² z nich: N = 3600 imp/min · (1 m / r)². Narysowano 144 fotony (kropki): w okienku jest ich 144/r²
 *   (dla r = 5 m – 6 zamiast 5,76). Do tego czas pomiaru (suma impulsów = tempo · czas) i osłona z 2 cm ołowiu
 *   (przepuszcza 8 % fotonów) – trzy zasady ochrony radiologicznej. Tło naturalne pominięte.
 *
 * Elementy (id → YAML `parts`):
 *   oslony:    "zrodlo", "alfa", "beta", "gamma", "papier", "aluminium", "olow", "licznik"
 *   odleglosc: "zrodlo", "wiazka", "okienko", "licznik", "oslona", "podzialka"
 * Stan (`params` / `state` / `controls`):
 *   tryb      – "oslony" | "odleglosc"
 *   papier, aluminium – czy osłona stoi na drodze (bool, domyślnie true)
 *   olow      – grubość bloku ołowiu w cm (0–5)
 *   wiazka    – "wszystkie" | "alfa" | "beta" | "gamma" – wyróżnij jedną wiązkę (pozostałe bledną)
 *   odleglosc – odległość licznika od źródła w metrach (1–6)
 *   czas      – czas pomiaru w minutach (1–10)
 *   oslona    – blok 2 cm ołowiu między źródłem a licznikiem (bool)
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { J, Malina, falka, useCzas, useOzywienie } from "./rozpad-jadra-wspolne";

const H = 440;

/* ── model osłon: fotony γ 0,662 MeV ── */
const MU_AL = 0.2015; // 1/cm
const AL_CM = 0.5;
const T_AL = Math.exp(-MU_AL * AL_CM); // ≈ 0,90
const POL_PB = 0.55; // cm ołowiu, po których zostaje połowa fotonów
const tPb = (cm: number) => 2 ** (-cm / POL_PB);

/* ── model odległości ── */
const N1 = 3600; // imp/min w odległości 1 m
const SIATKA = 12; // 12 × 12 = 144 narysowane fotony
const FX = 0.3;
const FY = 0.5;
const OSLONA_CM = 2;

const procent = (u: number) => `${u === 0 || u >= 0.0995 ? Math.round(u * 100) : fmt(u * 100, 1)}%`;
const razy = (v: number) => (Number.isInteger(v) ? (v === 1 ? "raz" : "razy") : "raza");

function Oslony({ W, narrow }: { W: number; narrow: boolean }) {
  const scene = useScene();
  const papier = !!useSceneValue("papier", true);
  const al = !!useSceneValue("aluminium", true);
  const pb = clamp(Number(useSceneValue("olow", 3)) || 0, 0, 5);
  const wiazka = String(useSceneValue("wiazka", "wszystkie"));
  const ruch = useOzywienie(`${papier}|${al}|${pb}|${scene.step}`, 3.2, scene.motion > 0);
  const czas = useCzas(ruch);

  const fs = narrow ? 17 : 15;
  const x0 = narrow ? 10 : 18;
  const sw = narrow ? 46 : 62;
  const xs = x0 + sw;
  const dw = narrow ? 66 : 88;
  const xd = W - dw - (narrow ? 8 : 18);
  const L = xd - xs;
  const xPap = xs + 0.15 * L;
  const wPap = 5;
  const xAl = xs + 0.42 * L;
  const wAl = narrow ? 14 : 18;
  const xPb = xs + 0.62 * L;
  const pxCm = (0.34 * L) / 5;
  const wPb = pb * pxCm;
  const yTop = 64;
  const yBot = 340;
  const yL = [108, 202, 296];
  const hh = 30;

  const tAl = al ? T_AL : 1;
  const tKoniec = tAl * tPb(pb);

  const tory = useMemo(() => {
    const rnd = seeded(41);
    const perm = Array.from({ length: 20 }, (_, i) => i);
    for (let i = 19; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [perm[i], perm[j]] = [perm[j]!, perm[i]!];
    }
    return { perm, los: Array.from({ length: 10 }, () => rnd()) };
  }, []);

  /* koniec toru: x i czy cząstka dotarła do licznika */
  const alfaKoniec = papier ? xPap + 1 : al ? xAl + 1 : pb > 0 ? xPb + 1 : xd;
  const alfaDociera = !papier && !al && pb === 0;
  const betaDociera = !al && pb === 0;
  const betaKoniec = (j: number) => (al ? xAl + (0.18 + 0.7 * tory.los[j]!) * wAl : pb > 0 ? xPb + (0.2 + 0.7 * tory.los[j]!) * Math.min(wPb, pxCm * 0.2) : xd);
  const gammaKoniec = (j: number): [number, boolean] => {
    const u = (tory.perm[j]! + 0.5) / 20;
    if (al && u > T_AL) return [xAl + (-Math.log(u) / MU_AL / AL_CM) * wAl, false];
    if (u > tKoniec) return [xPb + POL_PB * Math.log2(tAl / u) * pxCm, false];
    return [xd, true];
  };

  const przygas = (id: string) => (wiazka !== "wszystkie" && wiazka !== id ? 0.22 : 1);

  /* wiązka α */
  const alfa: ReactNode[] = [];
  for (let j = 0; j < 6; j++) {
    const y = yL[0]! - 25 + j * 10;
    alfa.push(<line key={`l${j}`} x1={xs} y1={y} x2={alfaKoniec} y2={y} stroke={J.proton} strokeWidth={2.6} strokeOpacity={0.4} strokeLinecap="round" />);
    const odstep = 44;
    const f = (czas * 34 + j * 17) % odstep;
    for (let x = xs + f; x < alfaKoniec - 5; x += odstep) alfa.push(<Malina key={`m${j}-${Math.round(x - f)}`} x={x} y={y} r={5.2} n={4} />);
  }
  /* wiązka β⁻ */
  const beta: ReactNode[] = [];
  for (let j = 0; j < 10; j++) {
    const y = yL[1]! - 27 + j * 6;
    const xe = betaKoniec(j);
    beta.push(<line key={`l${j}`} x1={xs} y1={y} x2={xe} y2={y} stroke={J.elektron} strokeWidth={1.6} strokeOpacity={0.45} strokeLinecap="round" />);
    if (!betaDociera) beta.push(<circle key={`k${j}`} cx={xe} cy={y} r={2} fill={J.elektron} opacity={0.7} />);
    const odstep = 38;
    const f = (czas * 120 + j * 23) % odstep;
    for (let x = xs + f; x < xe - 3; x += odstep) beta.push(<circle key={`e${j}-${Math.round(x - f)}`} cx={x} cy={y} r={3} fill={J.elektron} />);
  }
  /* wiązka γ */
  const gamma: ReactNode[] = [];
  let gammaDociera = 0;
  for (let j = 0; j < 20; j++) {
    const y = yL[2]! - 28.5 + j * 3;
    const [xe, ok] = gammaKoniec(j);
    if (ok) gammaDociera++;
    gamma.push(<line key={`l${j}`} x1={xs} y1={y} x2={xe} y2={y} stroke={J.gamma} strokeWidth={1.2} strokeOpacity={0.5} />);
    if (!ok) gamma.push(<circle key={`k${j}`} cx={xe} cy={y} r={1.8} fill={J.gamma} opacity={0.75} />);
    if (j % 3 === 1) {
      const odstep = 64;
      const f = (czas * 200 + j * 29) % odstep;
      for (let x = xs + f; x < xe - 14; x += odstep) gamma.push(<path key={`f${j}-${Math.round(x - f)}`} d={falka(x, y, x + 14, y, 2.2, 7)} fill="none" stroke={J.gamma} strokeWidth={1.8} strokeLinecap="round" />);
    }
  }
  if (gammaDociera === 0 && tKoniec > 0) gamma.push(<line key="reszta" x1={xPb + wPb} y1={yL[2]!} x2={xd} y2={yL[2]!} stroke={J.gamma} strokeWidth={1.2} strokeOpacity={0.5} strokeDasharray="2 6" />);

  const opisy = [
    { kolor: J.proton, s: alfaDociera ? "α: bez osłony dociera do licznika" : papier ? "α: zatrzymuje ją już kartka papieru" : al ? "α: zatrzymuje ją blacha aluminiowa" : "α: zatrzymuje ją ołów", id: "alfa" },
    { kolor: J.elektron, s: betaDociera ? "β⁻: bez metalu dociera do licznika" : al ? `β⁻: ${papier ? "mija papier, " : ""}grzęźnie w aluminium` : "β⁻: zatrzymuje ją dopiero ołów", id: "beta" },
    { kolor: J.gamma, s: tKoniec > 0.999 ? (papier ? "γ: kartka papieru jej nie osłabia" : "γ: bez osłon dociera w całości") : `γ: osłony tylko ją osłabiają – zostaje ${procent(tKoniec)}`, id: "gamma" },
  ];
  const wyniki = [alfaDociera ? 1 : 0, betaDociera ? 1 : 0, tKoniec];
  const kolory = [J.proton, J.elektron, J.gamma];
  const znaki = ["α", "β⁻", "γ"];
  const idy = ["alfa", "beta", "gamma"];
  const wiazki = [alfa, beta, gamma];

  const naglowek = (x: number, s1: string, s2: string, on: boolean) => (
    <g fontFamily={FONT} textAnchor="middle" opacity={on ? 1 : 0.45}>
      <text x={x} y={26} fontSize={fs} fontWeight={600} fill={F.text}>
        {s1}
      </text>
      <text x={x} y={47} fontSize={fs - 0.5} fill={F.muted}>
        {s2}
      </text>
    </g>
  );

  return (
    <>
      {/* źródło */}
      <SvgPart id="zrodlo" anchor={[x0 + sw / 2, yBot - 8]}>
        <rect x={x0} y={yTop} width={sw} height={yBot - yTop} rx={10} fill={F.panel} stroke={F.line} strokeWidth={1.5} />
        <text x={x0 + sw / 2} y={26} textAnchor="middle" fontSize={fs} fontWeight={600} fill={F.text} fontFamily={FONT}>
          źródło
        </text>
        {znaki.map((z, i) => (
          <text key={z} x={x0 + sw / 2} y={yL[i]! + 9} textAnchor="middle" fontSize={narrow ? 25 : 27} fontWeight={700} fill={kolory[i]} fontFamily={FONT} opacity={przygas(idy[i]!)}>
            {z}
          </text>
        ))}
      </SvgPart>

      {/* wiązki */}
      {wiazki.map((el, i) => (
        <SvgPart key={idy[i]} id={idy[i]!} anchor={[xs + 16, yL[i]! - hh - 4]}>
          <rect x={xs} y={yL[i]! - hh - 2} width={xd - xs} height={2 * hh + 4} fill="transparent" />
          <g opacity={przygas(idy[i]!)}>{el}</g>
        </SvgPart>
      ))}

      {/* osłony */}
      <SvgPart id="papier" anchor={[xPap + 2, yBot + 2]}>
        {naglowek(xPap + wPap / 2, "papier", "kartka", papier)}
        <rect x={xPap - 8} y={yTop} width={wPap + 16} height={yBot - yTop} fill="transparent" />
        <rect x={xPap} y={yTop} width={wPap} height={yBot - yTop} rx={1.5} fill={papier ? "#e9e6da" : "none"} stroke={papier ? "none" : F.dim} strokeDasharray="4 5" />
      </SvgPart>
      <SvgPart id="aluminium" anchor={[xAl + wAl / 2, yBot + 2]}>
        {naglowek(xAl + wAl / 2, "aluminium", "5 mm", al)}
        <rect x={xAl} y={yTop} width={wAl} height={yBot - yTop} rx={2} fill={al ? F.metal : "none"} fillOpacity={0.55} stroke={al ? F.metal : F.dim} strokeDasharray={al ? undefined : "4 5"} />
      </SvgPart>
      <SvgPart id="olow" anchor={[xPb + Math.max(wPb, 20) / 2, yBot + 2]}>
        {naglowek(xPb + Math.max(wPb, 36) / 2, "ołów", pb > 0 ? `${fmt(pb, Number.isInteger(pb) ? 0 : 1)} cm` : "brak", pb > 0)}
        {pb > 0 ? (
          <rect x={xPb} y={yTop} width={wPb} height={yBot - yTop} rx={2} fill="#5d6079" fillOpacity={0.6} stroke="#8d90ad" />
        ) : (
          <rect x={xPb} y={yTop} width={pxCm} height={yBot - yTop} rx={2} fill="none" stroke={F.dim} strokeDasharray="4 5" />
        )}
      </SvgPart>

      {/* licznik: jaka część każdej wiązki dociera */}
      <SvgPart id="licznik" anchor={[xd + dw - 12, yBot + 2]}>
        <g fontFamily={FONT} textAnchor="middle">
          <text x={xd + dw / 2} y={26} fontSize={fs} fontWeight={600} fill={F.text}>
            licznik
          </text>
          <text x={xd + dw / 2} y={47} fontSize={fs - 0.5} fill={F.muted}>
            dociera
          </text>
          {wyniki.map((u, i) => (
            <g key={i} opacity={przygas(idy[i]!)}>
              <rect x={xd} y={yL[i]! - hh} width={dw} height={2 * hh} rx={10} fill={F.panel} stroke={u > 0 ? kolory[i] : F.line} strokeWidth={u > 0 ? 1.8 : 1.3} />
              <text x={xd + dw / 2} y={yL[i]! + 8} fontSize={narrow ? 21 : 22} fontWeight={700} fill={u > 0 ? kolory[i] : F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
                {procent(u)}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {/* podsumowanie */}
      <g fontFamily={FONT} fontSize={fs - 0.5}>
        {opisy.map((o, i) => (
          <g key={i} opacity={przygas(o.id)}>
            <circle cx={x0 + 8} cy={368 + i * 23} r={5.5} fill={o.kolor} />
            <text x={x0 + 22} y={373.5 + i * 23} fill={F.text}>
              {o.s}
            </text>
          </g>
        ))}
      </g>
    </>
  );
}

function Odleglosc({ W, narrow }: { W: number; narrow: boolean }) {
  const scene = useScene();
  const r = clamp(Math.round(Number(useSceneValue("odleglosc", 1)) || 1), 1, 6);
  const czas = clamp(Math.round(Number(useSceneValue("czas", 1)) || 1), 1, 10);
  const oslona = !!useSceneValue("oslona", false);
  const rv = useTween([r], 7, scene.motion > 0)[0] ?? r;

  const fs = narrow ? 17 : 15;
  const y0 = narrow ? 326 : 324;
  const xS = narrow ? 30 : 46;
  const t = narrow ? 27 : 31;
  const kx = 0.38 * t;
  const ky = 0.2 * t;
  const dpm = (W - xS - (narrow ? 32 : 60) - 6 * kx) / 6;
  const X = (m: number) => xS + m * dpm;
  /** punkt kwadratu w odległości m: u – w głąb (0…1), v – w górę (0…1), w jednostkach boku */
  const pkt = (m: number, u: number, v: number): [number, number] => [X(m) + u * m * kx, y0 - u * m * ky - v * m * t];
  const wielokat = (m: number, u0: number, v0: number, u1: number, v1: number) => [pkt(m, u0, v0), pkt(m, u1, v0), pkt(m, u1, v1), pkt(m, u0, v1)].map((p) => p.join(",")).join(" ");

  const przepuszcza = oslona ? tPb(OSLONA_CM) : 1;
  const tempo = (N1 / (r * r)) * przepuszcza;
  const kropki: ReactNode[] = [];
  let wOkienku = 0;
  for (let i = 0; i < SIATKA; i++)
    for (let j = 0; j < SIATKA; j++) {
      if (oslona && (i + 5 * j) % 12 !== 6) continue;
      const u = (i + FX) / SIATKA;
      const v = (j + FY) / SIATKA;
      const trafia = u * rv < 1 && v * rv < 1;
      if (u * r < 1 && v * r < 1) wOkienku++;
      const [x, y] = pkt(rv, u, v);
      kropki.push(<circle key={`${i}-${j}`} cx={x} cy={y} r={narrow ? 1.9 : 2.1} fill={J.gamma} opacity={trafia ? 1 : 0.5} />);
    }
  const pola = r * r;
  const xOs = X(0.5);
  const A = pkt(rv, 0, 0);
  const rogi = [pkt(rv, 0, 0), pkt(rv, 1, 0), pkt(rv, 1, 1), pkt(rv, 0, 1)];
  const liczbaTempa = Math.round(tempo);

  return (
    <>
      {/* stół i podziałka */}
      <SvgPart id="podzialka" anchor={[X(6) + 4, y0 + 40]}>
        <line x1={xS - 14} y1={y0} x2={W - 10} y2={y0} stroke={F.line} strokeWidth={2} />
        <rect x={xS} y={y0} width={X(6) - xS + 8} height={30} fill="transparent" />
        {[1, 2, 3, 4, 5, 6].map((m) => (
          <g key={m} fontFamily={FONT}>
            <line x1={X(m)} y1={y0} x2={X(m)} y2={y0 + 7} stroke={m === r ? F.accent : F.muted} strokeWidth={m === r ? 2.4 : 1.4} />
            <text x={X(m)} y={y0 + 25} textAnchor="middle" fontSize={fs - 0.5} fontWeight={m === r ? 700 : 400} fill={m === r ? F.accent : F.muted}>
              {m === 6 ? "6 m" : m}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* wiązka: ostrosłup fotonów i kwadrat, na który padają */}
      <SvgPart id="wiazka" anchor={[rogi[2]![0] - 8, rogi[2]![1] + 16]}>
        {rogi.map(([x, y], i) => (
          <line key={i} x1={xS} y1={y0 - 4} x2={x} y2={y} stroke={J.gamma} strokeWidth={1.2} strokeOpacity={0.45} />
        ))}
        <polygon points={wielokat(rv, 0, 0, 1, 1)} fill={J.gamma} fillOpacity={0.05} stroke={J.gamma} strokeOpacity={0.6} strokeWidth={1.3} />
        {Array.from({ length: Math.max(0, Math.ceil(rv) - 1) }, (_, i) => {
          const f = (i + 1) / rv;
          if (f >= 1) return null;
          const a = pkt(rv, f, 0);
          const b = pkt(rv, f, 1);
          const c = pkt(rv, 0, f);
          const e = pkt(rv, 1, f);
          return <path key={i} d={`M${a[0]},${a[1]} L${b[0]},${b[1]} M${c[0]},${c[1]} L${e[0]},${e[1]}`} stroke={F.text} strokeOpacity={0.22} strokeWidth={1} fill="none" />;
        })}
        {kropki}
      </SvgPart>

      {/* osłona z ołowiu */}
      {oslona && (
        <SvgPart id="oslona" anchor={[xOs + 6, y0 - t * 1.25]}>
          <polygon points={`${xOs},${y0} ${xOs + 10},${y0} ${xOs + 10 + kx * 1.1},${y0 - ky * 1.1} ${xOs + 10 + kx * 1.1},${y0 - ky * 1.1 - t} ${xOs + kx * 1.1},${y0 - ky * 1.1 - t} ${xOs},${y0 - t}`} fill="#5d6079" stroke="#8d90ad" />
          <line x1={xOs + 10} y1={y0} x2={xOs + 10} y2={y0 - t} stroke="#8d90ad" />
          <line x1={xOs + 10} y1={y0 - t} x2={xOs + 10 + kx * 1.1} y2={y0 - ky * 1.1 - t} stroke="#8d90ad" />
        </SvgPart>
      )}

      {/* źródło */}
      <SvgPart id="zrodlo" anchor={[xS - 2, y0 - 34]}>
        <rect x={xS - 12} y={y0 - 14} width={20} height={14} rx={3} fill={F.panel} stroke={F.muted} />
        <circle cx={xS} cy={y0 - 6} r={5} fill={J.gamma} />
      </SvgPart>

      {/* okienko licznika – zawsze tej samej wielkości */}
      {r > 1 && <polygon points={wielokat(1, 0, 0, 1, 1)} fill="none" stroke={F.muted} strokeWidth={1.2} strokeDasharray="3 4" />}
      <SvgPart id="okienko" anchor={[A[0] + 10, A[1] + 44]}>
        <polygon points={[pkt(rv, 0, 0), pkt(rv, 1 / rv, 0), pkt(rv, 1 / rv, 1 / rv), pkt(rv, 0, 1 / rv)].map((p) => p.join(",")).join(" ")} fill={F.accent} fillOpacity={0.1} stroke={F.accent} strokeWidth={2.4} strokeLinejoin="round" />
      </SvgPart>

      {/* licznik */}
      <SvgPart id="licznik" anchor={[W - 26, 28]}>
        <rect x={8} y={6} width={W - 16} height={oslona ? 112 : 90} fill="transparent" />
        <g fontFamily={FONT}>
          <text x={16} y={38} fontSize={fs} fill={F.muted}>
            licznik:
            <tspan dx={8} fontSize={narrow ? 30 : 32} fontWeight={700} fill={F.accent} style={{ fontVariantNumeric: "tabular-nums" }}>
              {liczbaTempa}
            </tspan>
            <tspan dx={6} fill={F.text}>
              imp/min
            </tspan>
          </text>
          <text x={16} y={64} fontSize={fs - 0.5} fill={F.text}>
            {r === 1 ? "odległość 1 m – punkt odniesienia" : `${r} razy dalej → ${pola} razy mniej fotonów`}
          </text>
          <text x={16} y={87} fontSize={fs - 0.5} fill={F.text}>
            {`przez ${czas} min: ${Math.round(tempo * czas)} impulsów`}
          </text>
          {oslona && (
            <text x={16} y={110} fontSize={fs - 0.5} fill={F.muted}>
              {`osłona: ${OSLONA_CM} cm ołowiu przepuszcza ${procent(przepuszcza)}`}
            </text>
          )}
        </g>
      </SvgPart>

      {/* objaśnienie */}
      <g fontFamily={FONT} fontSize={fs - 0.5}>
        <text x={16} y={y0 + 54} fill={F.text}>
          {r === 1 ? "cała wiązka trafia w okienko licznika" : `te same fotony padają na ${pola} takich okienek`}
        </text>
        <text x={16} y={y0 + 77} fill={F.muted}>
          {oslona ? "przez ołów przeszło 12 ze 144 fotonów" : `w okienku: ${r === 5 ? "ok. " : ""}${wOkienku} ze 144 narysowanych fotonów`}
        </text>
        {!narrow && r > 1 && (
          <text x={16} y={y0 + 99} fill={F.muted}>
            {`${pola} ${razy(pola)} większa powierzchnia = ${pola} ${razy(pola)} mniej fotonów na okienko`}
          </text>
        )}
      </g>
    </>
  );
}

export default function PrzenikliwoscPromieniowania() {
  const tryb = String(useSceneValue("tryb", "oslony"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 760);
  const narrow = W < 500;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "odleglosc" ? "Źródło promieniowania γ i licznik w zmienianej odległości" : "Wiązki α, β⁻ i γ przechodzące przez papier, aluminium i ołów"}>
      {tryb === "odleglosc" ? <Odleglosc W={W} narrow={narrow} /> : <Oslony W={W} narrow={narrow} />}
    </SvgStage>
  );
}
