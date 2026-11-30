/**
 * Widok „bioreaktor” sceny `biologia/farma-wertykalna-i-bioreaktor` (zespół B3; plik pomocniczy, nie scena, bez three.js).
 *
 * Zbiornik z płaszczem grzewczo-chłodzącym, silnikiem z mieszadłem, napowietrzaniem od dołu, odprowadzeniem gazu
 * u góry i (dla ropy) dozownikiem azotu i fosforu. Wsad (`wsad`):
 *   "odpady" – z tlenem: bakterie i grzyby tlenowe rozkładają odpady do CO₂ i wody, uwalnia się dużo ciepła
 *              (oddychanie tlenowe), zostaje kompost; bez tlenu: bakterie i archeony metanogenne – biogaz
 *              (CH₄ 55–70%, CO₂ 30–45% – liczby z lekcji), poferment → nawóz;
 *   "ropa"   – bakterie Alcanivorax (tlenowce) utleniają węglowodory do CO₂ i wody; bez tlenu nie pracują,
 *              bez azotu i fosforu dzielą się wolno (biostymulacja = dodanie N i P oraz napowietrzanie).
 * Tempo – jakościowe: temperatura (za zimno – wolno, za gorąco – denaturacja, stoi), mieszanie (bez niego wolniej),
 * tlen i biogeny jak wyżej. Iloczyn czynników = tempo; ubytek wsadu 1 − e^(−3·tempo·postęp) – kształt umowny,
 * scena nie podaje procentów ani dni. Przebieg (8 s) uruchamia przycisk: start / pauza / dalej / jeszcze raz;
 * przy ograniczeniu ruchu od razu stan końcowy. Elementy i klucze stanu – opis w pliku sceny.
 */
import { useId } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, mix } from "./svg-wspolne";
import { FS, Guzik, K, Napis, VB_H, VB_W, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";

const DUR = 8;

const KOL = {
  stal: "#8d93ad",
  wnetrze: "#1e2236",
  wodaRopa: "#24476b",
  odpadyCiecz: "#3f3b2a",
  ropa: "#b8862f",
  ropaBrzeg: "#7a5718",
  odpad: "#8d8a4c",
  odpadCiemny: "#66623a",
  kompost: "#3d2e22",
  mikrob: B.mint,
  mikrobMartwy: "#6c6a82",
  co2: "#c9c6d8",
  metan: B.sun,
  tlen: "#f2f1f8",
  cieplo: K.cieplo,
  zimno: B.cyan,
  zle: B.pink,
} as const;

type Temp = "zimno" | "optimum" | "goraco";

function Tekst({ x, y, label, value, color = B.text, size = FS.small }: { x: number; y: number; label: string; value: string; color?: string; size?: number }) {
  return (
    <text x={x} y={y} fontSize={size} fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
      <tspan fill={B.muted}>{label} </tspan>
      <tspan fill={color} fontWeight={700}>
        {value}
      </tspan>
    </text>
  );
}

const rnd = seeded(31);
const POZ_MIKROBY = Array.from({ length: 28 }, () => ({ x: 70 + rnd() * 200, y: 190 + rnd() * 250, r: rnd() * 180 }));
const POZ_WSAD = Array.from({ length: 11 }, () => ({ x: 74 + rnd() * 190, y: 196 + rnd() * 236, r: 10 + rnd() * 7, k: rnd() }));
const POZ_GAZ = Array.from({ length: 18 }, () => ({ x: 64 + rnd() * 210, y: 120 + rnd() * 40 }));
const POZ_BAB = Array.from({ length: 14 }, () => ({ x: 104 + rnd() * 132, f: rnd(), s: 0.8 + rnd() * 0.5 }));
const POZ_PROD = Array.from({ length: 12 }, () => ({ x: 70 + rnd() * 200, f: rnd(), s: 0.7 + rnd() * 0.6 }));

const wielokat = (x: number, y: number, r: number, k: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 + k * 3;
    const rr = r * (0.75 + 0.25 * Math.sin(i * 2.3 + k * 9));
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export function BioreaktorView() {
  const scene = useScene();
  const clip = `bioreaktor-ciecz-${useId().replace(/:/g, "")}`;
  const wsad = useSceneValue<string>("wsad", "odpady") === "ropa" ? "ropa" : "odpady";
  const tlen = useSceneValue<boolean>("tlen", true) !== false;
  const mieszanie = useSceneValue<boolean>("mieszanie", true) !== false;
  const tIn = String(useSceneValue<string>("temperatura", "optimum"));
  const temp: Temp = tIn === "zimno" || tIn === "goraco" ? tIn : "optimum";
  const biogenyIn = useSceneValue<boolean>("biogeny", true) !== false;
  const ropa = wsad === "ropa";
  const biogeny = ropa ? biogenyIn : true;
  const play = usePlay(`${wsad}|${tlen}|${mieszanie}|${temp}|${biogeny}|${scene.step}`, DUR, scene.motion > 0);
  const t = play.t;
  const p = t / DUR;
  const biegnie = play.faza !== "idle";

  // ───── model jakościowy ─────
  const fT = temp === "optimum" ? 1 : temp === "zimno" ? 0.3 : 0;
  const fM = mieszanie ? 1 : 0.5;
  const fO = ropa && !tlen ? 0 : 1;
  const fN = biogeny ? 1 : 0.3;
  const tempo = fT * fM * fO * fN;
  const rozlozone = 1 - Math.exp(-3 * tempo * p);
  const zostalo = 1 - rozlozone;
  const zyja = !(temp === "goraco" && biegnie && p > 0.08);
  const pracuja = zyja && tempo > 0;
  const produkt: "co2" | "biogaz" = !ropa && !tlen ? "biogaz" : "co2";

  const tempoTxt = tempo >= 0.75 ? "szybkie" : tempo >= 0.35 ? "średnie" : tempo > 0 ? "wolne" : "stoi";
  const tytul = ropa ? "Bioremediacja: ropa w wodzie" : tlen ? "Bioreaktor tlenowy: odpady" : "Biogazownia: odpady bez tlenu";
  const kto: [string, string] = ropa
    ? ["bakterie Alcanivorax", tlen ? "utleniają węglowodory" : "bez tlenu nie pracują"]
    : tlen
      ? ["bakterie i grzyby", "tlenowe"]
      : ["bakterie i archeony", "metanogenne"];
  const co: [string, string] =
    tempo === 0
      ? [temp === "goraco" ? "nic – mikroorganizmy giną" : "prawie nic – proces stoi", ""]
      : ropa
        ? ["CO₂ i woda", "(ropa znika)"]
        : tlen
          ? ["CO₂, woda i ciepło", "zostaje kompost"]
          : ["biogaz: CH₄ 55–70%", "i CO₂ 30–45%"];
  const wskazowka: [string, string, string] =
    temp === "goraco"
      ? ["za gorąco: białka", "enzymów tracą kształt", "(denaturacja)"]
      : ropa && !tlen
        ? ["bez tlenu bakterie", "nie utlenią", "węglowodorów ropy"]
        : temp === "zimno"
          ? ["za zimno: cząsteczki", "zderzają się rzadziej,", "enzymy pracują wolno"]
          : ropa && !biogeny
            ? ["ropa to głównie C i H –", "bez N i P bakterie nie", "zbudują DNA i białek"]
            : !mieszanie
              ? ["bez mieszania pokarm,", "tlen i ciepło nie", "docierają wszędzie"]
              : ropa
                ? ["N i P przyspieszają", "podziały bakterii", "(biostymulacja)"]
                : tlen
                  ? ["oddychanie tlenowe", "uwalnia dużo ciepła –", "płaszcz je odbiera"]
                  : ["biogaz → prąd i ciepło,", "poferment → nawóz", ""];
  const wskazowkaZla = temp !== "optimum" || (ropa && (!tlen || !biogeny)) || !mieszanie;

  const plaszcz = temp === "zimno" ? KOL.zimno : temp === "goraco" ? KOL.cieplo : B.mint;
  const kat = mieszanie ? t * 5 : 0;
  const lopatka = 8 + 60 * Math.abs(Math.cos(kat));
  const nMikroby = 10 + Math.round(16 * Math.min(1, rozlozone * 1.25));
  const gazN = Math.round(16 * rozlozone);
  const gazTxt = tempo === 0 ? "gaz: prawie brak" : produkt === "biogaz" ? "biogaz → prąd i ciepło" : "gaz: CO₂";

  const btn = napisGuzika(play.faza, "Uruchom proces", "Jeszcze raz");

  return (
    <SvgStage
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      role="img"
      aria-label={`${tytul}. Tlen: ${tlen ? "jest" : "brak"}. Mieszanie: ${mieszanie ? "tak" : "nie"}. Temperatura: ${temp}. Tempo: ${tempoTxt}. Powstaje: ${co.join(" ")}.`}
    >
      <defs>
        <clipPath id={clip}>
          <rect x={54} y={112} width={232} height={356} rx={22} />
        </clipPath>
      </defs>
      <Napis x={20} y={36} size={FS.big} color={B.text} weight={700}>
        {tytul}
      </Napis>

      {/* płaszcz grzewczo-chłodzący */}
      <SvgPart id="plaszcz" anchor={[40, 470]}>
        <rect x={40} y={150} width={260} height={305} rx={30} fill="none" stroke={plaszcz} strokeWidth={10} opacity={0.85} />
        <text x={26} y={302} transform="rotate(-90 26 302)" textAnchor="middle" fontSize={FS.small} fill={B.muted} fontFamily="Inter, system-ui, sans-serif" pointerEvents="none">
          płaszcz grzewczo-chłodzący
        </text>
        {!ropa && tlen && pracuja && biegnie &&
          [190, 250, 310].map((y) => (
            <path key={y} d={`M306,${y} q6,-8 0,-16 q-6,-8 0,-16`} fill="none" stroke={KOL.cieplo} strokeWidth={2.5} strokeLinecap="round" />
          ))}
      </SvgPart>

      {/* zbiornik i ciecz */}
      <SvgPart id="zbiornik" anchor={[286, 120]}>
        <rect x={52} y={110} width={236} height={360} rx={24} fill={KOL.wnetrze} stroke={KOL.stal} strokeWidth={3} />
        <g clipPath={`url(#${clip})`}>
          <rect x={52} y={168} width={236} height={302} fill={ropa ? KOL.wodaRopa : KOL.odpadyCiecz} opacity={0.9} />
          <path d={`M52,170 ${Array.from({ length: 12 }, (_, i) => `Q${62 + i * 20},${i % 2 ? 164 : 176} ${72 + i * 20},170`).join(" ")}`} fill="none" stroke={B.muted} strokeWidth={1.5} opacity={0.6} />
        </g>
      </SvgPart>

      {/* wsad: ropa albo odpady */}
      <SvgPart id="wsad" anchor={[78, 210]}>
        <g clipPath={`url(#${clip})`}>
          {ropa && <rect x={52} y={168} width={236} height={7} fill={KOL.ropa} opacity={0.75 * zostalo} />}
          {POZ_WSAD.map((w, i) => {
            // ropa znika (CO₂ i woda); z odpadów zostaje ciemna masa – kompost albo poferment
            const r = w.r * Math.sqrt(ropa ? zostalo : 1 - 0.55 * rozlozone);
            if (r < 1.2) return null;
            return ropa ? (
              <circle key={i} cx={w.x} cy={w.y} r={r} fill={KOL.ropa} stroke={KOL.ropaBrzeg} strokeWidth={1.5} />
            ) : (
              <polygon key={i} points={wielokat(w.x, w.y, r, w.k)} fill={mix(i % 2 ? KOL.odpad : KOL.odpadCiemny, KOL.kompost, rozlozone)} stroke="#2a2818" strokeWidth={1} />
            );
          })}
        </g>
      </SvgPart>

      {/* napowietrzanie: rura, rozdzielacz i pęcherzyki powietrza */}
      <SvgPart id="napowietrzanie" anchor={[120, 506]}>
        <path d="M14,492 L96,492 L96,452 L104,452" fill="none" stroke={KOL.stal} strokeWidth={5} strokeLinejoin="round" />
        <line x1={100} x2={240} y1={452} y2={452} stroke={KOL.stal} strokeWidth={6} strokeLinecap="round" />
        {tlen ? (
          <g clipPath={`url(#${clip})`}>
            {POZ_BAB.map((b, i) => {
              const y = 446 - ((t * 70 * b.s + b.f * 270) % 270);
              return <circle key={i} cx={b.x + 6 * Math.sin(y / 30)} cy={y} r={4} fill="none" stroke={KOL.tlen} strokeWidth={1.4} opacity={0.75} />;
            })}
          </g>
        ) : (
          <path d="M32,484 l16,16 M48,484 l-16,16" stroke={KOL.zle} strokeWidth={3.5} strokeLinecap="round" />
        )}
        <Napis x={112} y={500} size={FS.small} color={tlen ? KOL.tlen : B.muted}>
          {tlen ? "powietrze (O₂)" : "brak powietrza"}
        </Napis>
      </SvgPart>

      {/* mikroorganizmy */}
      <SvgPart id="mikroorganizmy" anchor={[262, 300]}>
        <g clipPath={`url(#${clip})`}>
          {POZ_MIKROBY.slice(0, nMikroby).map((m, i) => {
            const dx = biegnie && pracuja ? 3 * Math.sin(t * 2 + i) : 0;
            return (
              <g key={i} transform={`translate(${m.x + dx} ${m.y}) rotate(${m.r})`}>
                <rect x={-8} y={-3.5} width={16} height={7} rx={3.5} fill={zyja ? (tempo > 0 ? KOL.mikrob : "#7f9c90") : KOL.mikrobMartwy} />
                {!zyja && <path d="M-4,-4 l8,8 M4,-4 l-8,8" stroke="#0b0b1a" strokeWidth={1.5} />}
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* mieszadło z silnikiem */}
      <SvgPart id="mieszadlo" anchor={[214, 82]}>
        <rect x={160} y={66} width={40} height={32} rx={6} fill="#4a4f6a" stroke={B.muted} strokeWidth={1.5} />
        <line x1={180} x2={180} y1={98} y2={432} stroke={KOL.stal} strokeWidth={5} />
        {[270, 395].map((y) => (
          <rect key={y} x={180 - lopatka / 2} y={y - 6} width={lopatka} height={12} rx={4} fill={KOL.stal} />
        ))}
        {mieszanie && biegnie &&
          [270, 395].map((y) => (
            <path key={`w${y}`} d={`M120,${y + 26} q60,22 120,0`} fill="none" stroke={B.muted} strokeWidth={1.5} strokeDasharray="5 6" opacity={0.6} />
          ))}
      </SvgPart>

      {/* dozownik azotu i fosforu (tylko ropa) */}
      {ropa && (
        <SvgPart id="biogeny" anchor={[86, 132]}>
          <path d="M66,60 L106,60 L92,82 L92,110" fill="none" stroke={biogeny ? B.sun : B.dim} strokeWidth={3} strokeLinejoin="round" />
          <Napis x={112} y={82} size={FS.small} color={biogeny ? B.sun : B.dim} weight={700}>
            N, P
          </Napis>
          {biogeny &&
            POZ_GAZ.slice(0, 8).map((g, i) => <circle key={i} cx={g.x} cy={210 + (i * 29) % 220} r={3} fill={B.sun} opacity={0.8 * Math.max(0.25, zostalo)} />)}
        </SvgPart>
      )}

      {/* gaz: pęcherzyki produktu, gaz nad cieczą i odprowadzenie */}
      <SvgPart id="gaz" anchor={[300, 98]}>
        <path d="M250,110 L250,70 L306,70" fill="none" stroke={KOL.stal} strokeWidth={5} strokeLinejoin="round" />
        <path d="M304,62 L318,70 L304,78 Z" fill={KOL.stal} />
        {biegnie && pracuja && (
          <g clipPath={`url(#${clip})`}>
            {POZ_PROD.map((b, i) => {
              const y = 450 - ((t * 45 * b.s + b.f * 280) % 280);
              const kol = produkt === "biogaz" && i % 5 < 3 ? KOL.metan : KOL.co2;
              return <circle key={i} cx={b.x} cy={y} r={3.2} fill={kol} opacity={0.9} />;
            })}
          </g>
        )}
        {POZ_GAZ.slice(0, gazN).map((g, i) => (
          <circle key={i} cx={g.x} cy={g.y} r={3.4} fill={produkt === "biogaz" && i % 5 < 3 ? KOL.metan : KOL.co2} opacity={0.85} />
        ))}
        <Napis x={326} y={76} size={FS.small} color={produkt === "biogaz" && tempo > 0 ? KOL.metan : B.text} weight={700}>
          {gazTxt}
        </Napis>
      </SvgPart>

      {/* ───── panel warunków i wyników ───── */}
      <g>
        <Tekst x={326} y={120} label="tlen:" value={tlen ? "jest" : "brak"} color={ropa && !tlen ? KOL.zle : B.text} />
        <Tekst x={326} y={148} label="mieszanie:" value={mieszanie ? "tak" : "nie"} color={mieszanie ? B.text : KOL.zle} />
        <Tekst
          x={326}
          y={176}
          label="temperatura:"
          value={temp === "optimum" ? "optimum" : temp === "zimno" ? "za zimno" : "za gorąco"}
          color={temp === "optimum" ? B.text : KOL.zle}
        />
        {ropa && <Tekst x={326} y={204} label="azot i fosfor:" value={biogeny ? "dodane" : "brak"} color={biogeny ? B.text : KOL.zle} />}

        <Napis x={326} y={246} size={FS.small}>
          pracują:
        </Napis>
        <Napis x={326} y={272} size={FS.small} color={B.text} weight={700}>
          {kto[0]}
        </Napis>
        <Napis x={326} y={296} size={FS.small} color={B.text}>
          {kto[1]}
        </Napis>

        <Napis x={326} y={336} size={FS.small}>
          powstaje:
        </Napis>
        <Napis x={326} y={362} size={FS.small} color={tempo > 0 ? B.accent : B.muted} weight={700}>
          {co[0]}
        </Napis>
        <Napis x={326} y={386} size={FS.small} color={tempo > 0 ? B.accent : B.muted} weight={700}>
          {co[1]}
        </Napis>
      </g>

      <SvgPart id="tempo" anchor={[578, 416]}>
        <Tekst x={326} y={424} label="tempo:" value={tempoTxt} color={tempo >= 0.75 ? B.accent : tempo > 0 ? B.sun : KOL.zle} />
        <rect x={326} y={436} width={258} height={14} rx={7} fill="rgba(255,255,255,0.07)" />
        <rect x={326} y={436} width={Math.max(tempo > 0 ? 10 : 0, 258 * tempo)} height={14} rx={7} fill={tempo >= 0.75 ? B.accent : B.sun} />
      </SvgPart>

      {wskazowka.map((w, i) => (
        <Napis key={i} x={326} y={478 + i * 22} size={FS.small} color={wskazowkaZla ? KOL.zle : B.muted}>
          {w}
        </Napis>
      ))}

      <Guzik x={14} y={534} w={290} h={56} label={btn} onClick={play.toggle} />
      <Napis x={326} y={552} size={FS.small}>
        {ropa ? "zostało ropy:" : "surowe odpady:"}
      </Napis>
      <rect x={326} y={564} width={258} height={16} rx={8} fill="rgba(255,255,255,0.07)" pointerEvents="none" />
      <rect x={326} y={564} width={Math.max(0, 258 * zostalo)} height={16} rx={8} fill={ropa ? KOL.ropa : KOL.odpad} pointerEvents="none" />
    </SvgStage>
  );
}
