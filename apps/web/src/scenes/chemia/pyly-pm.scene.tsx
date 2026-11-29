/**
 * Pyły zawieszone PM10 i PM2,5 (2D, SVG, bez three.js) – chemia kl. I LO,
 * lekcja „Pyły PM10 i PM2,5 oraz projekt monitoringu powietrza i klimatu”.
 *
 * Trzy widoki (`widok`):
 * 1. "rozmiar" – koła w jednej skali (2,9 j. rysunku na 1 µm): przekrój włosa ok. 60 µm (lekcja: 50–70 µm,
 *    w porównaniu 60 µm), pyłek roślin ok. 30 µm, drobne ziarnko piasku ok. 90 µm (dodane dla skali), pyłki PM10
 *    (10 µm) i PM2,5 (2,5 µm) narysowane na tle włosa. Stosunki liczone z modelu: 60 : 10 = 6×, 60 : 2,5 = 24×
 *    (lekcja: „ok. 5–7 razy”, „ponad 20 razy”). Pasek dróg oddechowych: większe cząstki PM10 (2,5–10 µm)
 *    zatrzymują się w nosie, gardle i oskrzelach, PM2,5 dociera do pęcherzyków płucnych i może przenikać do krwi.
 *    `pokaz` (1–5) odsłania kolejno: włos, PM10, PM2,5, pyłek i piasek, drogi oddechowe.
 * 2. "czujnik" – dziennik pomiarów z lekcji (12.01: 07:30 – PM10 68, PM2,5 49 µg/m³, −4 °C, wiatr 5 km/h;
 *    14:00 – 34, 22, +1 °C, 14 km/h; 21:00 – 118, 86, −6 °C, 2 km/h) jako słupki z liniami zaleceń WHO (2021)
 *    dla średniej dobowej: PM10 45 µg/m³, PM2,5 15 µg/m³. Wybrany odczyt (`odczyt`, klik w kolumnę) – ile razy
 *    przekracza zalecenie (np. 86 : 15 ≈ 5,7×). Pojedynczy odczyt godzinowy porównany z normą dobową to orientacja,
 *    jak w kroku 3 projektu z lekcji.
 * 3. "inwersja" – dolina z domami i kominami (niska emisja). `inwersja: false` – przy ziemi cieplej, dym unosi się
 *    i rozprasza; `inwersja: true` – zimne powietrze przy ziemi, wyżej cieplejsza warstwa („pokrywka”), dym rozpływa
 *    się pod nią i zostaje nisko. Obok profil temperatury z wysokością (jakościowo, bez liczb).
 *
 * Elementy (id → YAML `parts`): "wlos", "pm10", "pm25", "pylek", "piasek", "drogi-oddechowe",
 *   "wykres", "normy-who", "pogoda", "dym", "warstwa-ciepla", "profil-temperatury", "kominy".
 * Stan (`controls` / `state` / `params`):
 *   widok    ("rozmiar") – "rozmiar" | "czujnik" | "inwersja",
 *   pokaz    (5)         – widok „rozmiar”: ile elementów widać (1–5),
 *   odczyt   (2)         – widok „czujnik”: 0 = 07:30, 1 = 14:00, 2 = 21:00 (scena woła `setValue("odczyt", …)`
 *              po kliknięciu kolumny – w osadzeniu powinien być w `controls`),
 *   inwersja (false)     – widok „inwersja”.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Napis, Rown } from "./ogniwo-volty-i-daniella-wspolne";
import { C, FONT, clamp, fmt } from "./svg-wspolne";
import { FS } from "./gazy-powietrza-lab-wspolne";

const VB = "0 0 600 600";
const K_UM = 2.9; // jednostek rysunku na 1 µm

const K_PM10 = C.light;
const K_PM25 = C.plus;

/* ───────────────────────── widok 1: rozmiar ───────────────────────── */

const WLOS = 60;
const PYLEK = 30;
const PIASEK = 90;

function WidokRozmiar({ pokaz }: { pokaz: number }) {
  const r = (um: number) => (um * K_UM) / 2;
  const HX = 430;
  const HY = 200;
  const segmenty = [
    { x1: 20, x2: 150, t: "nos, gardło" },
    { x1: 156, x2: 290, t: "oskrzela" },
    { x1: 296, x2: 440, t: "pęcherzyki" },
    { x1: 446, x2: 580, t: "krew" },
  ];
  return (
    <g>
      {pokaz >= 4 && (
        <SvgPart id="piasek" anchor={[40, 120]}>
          <circle cx={150} cy={236} r={r(PIASEK)} fill="#d8b98a" fillOpacity={0.28} stroke="#d8b98a" strokeWidth={2} />
          <Napis x={150} y={228} anchor="middle" color={C.text} size={FS.small} weight={600}>
            drobny piasek
          </Napis>
          <Napis x={150} y={256} anchor="middle" color={C.muted} size={FS.small}>
            ok. 90 µm
          </Napis>
        </SvgPart>
      )}
      <SvgPart id="wlos" anchor={[HX + r(WLOS) - 6, HY - r(WLOS) + 10]}>
        <circle cx={HX} cy={HY} r={r(WLOS)} fill="#6b4f3a" fillOpacity={0.55} stroke="#a07a58" strokeWidth={2.4} />
        <Napis x={HX} y={HY - 46} anchor="middle" color={C.text} size={FS.small} weight={600}>
          włos (przekrój)
        </Napis>
        <Napis x={HX} y={HY - 22} anchor="middle" color={C.muted} size={FS.tiny}>
          ok. 60 µm
        </Napis>
      </SvgPart>
      {pokaz >= 2 && (
        <SvgPart id="pm10" anchor={[HX - 58, HY + 40]}>
          <circle cx={HX - 30} cy={HY + 18} r={r(10)} fill={K_PM10} stroke={C.ink} strokeWidth={1} />
          <Rown x={HX - 30} y={HY + 60} s="PM_{10}" size={FS.small} color={K_PM10} weight={700} />
        </SvgPart>
      )}
      {pokaz >= 3 && (
        <SvgPart id="pm25" anchor={[HX + 62, HY + 40]}>
          <circle cx={HX + 30} cy={HY + 18} r={Math.max(2.2, r(2.5))} fill={K_PM25} />
          <Rown x={HX + 32} y={HY + 60} s="PM_{2,5}" size={FS.small} color={K_PM25} weight={700} />
        </SvgPart>
      )}
      {pokaz >= 4 && (
        <SvgPart id="pylek" anchor={[HX - 52, 330]}>
          <circle cx={440} cy={352} r={r(PYLEK)} fill="#cfc27a" fillOpacity={0.35} stroke="#cfc27a" strokeWidth={2} strokeDasharray="3 3" />
          <Napis x={492} y={346} color={C.text} size={FS.small} weight={600}>
            pyłek
          </Napis>
          <Napis x={492} y={372} color={C.muted} size={FS.tiny}>
            ok. 30 µm
          </Napis>
        </SvgPart>
      )}
      <Napis x={20} y={36} color={C.muted} size={FS.tiny}>
        wszystko w jednej skali · 1 µm = 0,001 mm
      </Napis>
      {pokaz >= 2 && <Rown x={300} y={424} s={`PM_{10} (≤ 10 µm) – ok. ${fmt(WLOS / 10, 0)}× mniejszy niż grubość włosa`} size={FS.small} color={C.text} weight={600} />}
      {pokaz >= 3 && <Rown x={300} y={454} s={`PM_{2,5} (≤ 2,5 µm) – ok. ${fmt(WLOS / 2.5, 0)}× mniejszy niż grubość włosa`} size={FS.small} color={C.text} weight={600} />}
      {pokaz >= 5 && (
        <SvgPart id="drogi-oddechowe" anchor={[586, 492]}>
          {segmenty.map((s, i) => (
            <g key={i}>
              <rect x={s.x1} y={482} width={s.x2 - s.x1} height={28} rx={6} fill={C.panel} stroke={C.line} />
              <Napis x={(s.x1 + s.x2) / 2} y={502} anchor="middle" color={C.text} size={FS.tiny}>
                {s.t}
              </Napis>
            </g>
          ))}
          <rect x={20} y={520} width={270} height={12} rx={6} fill={K_PM10} opacity={0.85} />
          <Rown x={298} y={532} s="większe cząstki PM_{10}" size={FS.tiny} color={K_PM10} weight={600} anchor="start" />
          <rect x={20} y={548} width={420} height={12} rx={6} fill={K_PM25} opacity={0.85} />
          <line x1={446} y1={554} x2={578} y2={554} stroke={K_PM25} strokeWidth={6} strokeDasharray="8 7" strokeLinecap="round" opacity={0.85} />
          <Rown x={20} y={588} s="PM_{2,5}: do pęcherzyków płucnych, może przenikać do krwi" size={FS.tiny} color={K_PM25} weight={600} anchor="start" />
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── widok 2: czujnik ───────────────────────── */

const POMIARY = [
  { godz: "07:30", pm10: 68, pm25: 49, temp: -4, wiatr: 5 },
  { godz: "14:00", pm10: 34, pm25: 22, temp: 1, wiatr: 14 },
  { godz: "21:00", pm10: 118, pm25: 86, temp: -6, wiatr: 2 },
];
const WHO = { pm10: 45, pm25: 15 };
const GX = [210, 355, 500];
const Y0 = 400;
const SK = 2.2; // j. rysunku na 1 µg/m³
const yv = (v: number) => Y0 - v * SK;

function krotnosc(v: number, norma: number): string {
  const k = v / norma;
  return k <= 1 ? "poniżej zalecenia WHO" : `${fmt(k, 1)}× więcej, niż zaleca WHO`;
}

function WidokCzujnik({ odczyt, wybierz }: { odczyt: number; wybierz: (i: number) => void }) {
  const p = POMIARY[odczyt]!;
  const temp = (t: number) => `${t > 0 ? "+" : t < 0 ? "−" : ""}${Math.abs(t)} °C`;
  return (
    <g>
      <Napis x={20} y={36} color={C.text} size={FS.txt} weight={700}>
        dziennik pomiarów · 12.01
      </Napis>
      <rect x={426} y={20} width={16} height={16} rx={3} fill={K_PM10} />
      <Rown x={448} y={35} s="PM_{10}" size={FS.tiny} color={C.text} anchor="start" />
      <rect x={502} y={20} width={16} height={16} rx={3} fill={K_PM25} />
      <Rown x={524} y={35} s="PM_{2,5}" size={FS.tiny} color={C.text} anchor="start" />
      <SvgPart id="wykres" anchor={[110, 96]}>
        <line x1={120} y1={Y0} x2={584} y2={Y0} stroke={C.dim} strokeWidth={2} />
        <line x1={120} y1={yv(140)} x2={120} y2={Y0} stroke={C.dim} strokeWidth={2} />
        {[50, 100].map((v) => (
          <line key={v} x1={120} y1={yv(v)} x2={584} y2={yv(v)} stroke={C.line} strokeWidth={1} />
        ))}
        <Napis x={110} y={Y0 + 6} anchor="end" color={C.muted} size={FS.tiny}>
          0
        </Napis>
        <Napis x={110} y={yv(100) + 6} anchor="end" color={C.muted} size={FS.tiny}>
          100
        </Napis>
        <Napis x={124} y={yv(140) - 8} color={C.muted} size={FS.tiny}>
          µg/m³
        </Napis>
        {POMIARY.map((m, i) => {
          const cx = GX[i]!;
          const on = i === odczyt;
          return (
            <g
              key={m.godz}
              role="button"
              tabIndex={0}
              aria-label={`Odczyt z godziny ${m.godz}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                if (!on) wybierz(i);
              }}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !on) {
                  e.preventDefault();
                  wybierz(i);
                }
              }}
            >
              <rect x={cx - 66} y={yv(140) - 4} width={132} height={Y0 - yv(140) + 96} rx={12} fill={on ? C.accent : "transparent"} fillOpacity={on ? 0.07 : 0} stroke={on ? C.accent : "none"} strokeWidth={2} />
              <rect x={cx - 50} y={yv(m.pm10)} width={46} height={m.pm10 * SK} rx={3} fill={K_PM10} />
              <rect x={cx + 4} y={yv(m.pm25)} width={46} height={m.pm25 * SK} rx={3} fill={K_PM25} />
              <text x={cx - 27} y={yv(m.pm10) - 8} textAnchor="middle" fontSize={FS.tiny} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
                {m.pm10}
              </text>
              <text x={cx + 27} y={yv(m.pm25) - 8} textAnchor="middle" fontSize={FS.tiny} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
                {m.pm25}
              </text>
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="normy-who" anchor={[96, yv(WHO.pm10) - 26]}>
        <line x1={120} y1={yv(WHO.pm10)} x2={584} y2={yv(WHO.pm10)} stroke={K_PM10} strokeWidth={2.4} strokeDasharray="9 7" />
        <line x1={120} y1={yv(WHO.pm25)} x2={584} y2={yv(WHO.pm25)} stroke={K_PM25} strokeWidth={2.4} strokeDasharray="9 7" />
        <Napis x={110} y={yv(WHO.pm10) + 6} anchor="end" color={K_PM10} size={FS.tiny} weight={700}>
          45
        </Napis>
        <Napis x={110} y={yv(WHO.pm25) + 6} anchor="end" color={K_PM25} size={FS.tiny} weight={700}>
          15
        </Napis>
      </SvgPart>
      <SvgPart id="pogoda" anchor={[40, 452]}>
        {POMIARY.map((m, i) => (
          <g key={m.godz}>
            <Napis x={GX[i]!} y={428} anchor="middle" color={i === odczyt ? C.accent : C.text} size={FS.small} weight={700}>
              {m.godz}
            </Napis>
            <Napis x={GX[i]!} y={455} anchor="middle" color={m.temp < 0 ? C.cold : C.hot} size={FS.tiny}>
              {temp(m.temp)}
            </Napis>
            <Napis x={GX[i]!} y={480} anchor="middle" color={C.muted} size={FS.tiny}>
              {`wiatr ${m.wiatr} km/h`}
            </Napis>
          </g>
        ))}
      </SvgPart>
      <Rown x={300} y={520} s={`PM_{2,5} ${p.pm25} µg/m³ – ${krotnosc(p.pm25, WHO.pm25)}`} size={FS.small} color={C.text} weight={600} />
      <Rown x={300} y={550} s={`PM_{10} ${p.pm10} µg/m³ – ${krotnosc(p.pm10, WHO.pm10)}`} size={FS.small} color={C.text} weight={600} />
      <Rown x={300} y={584} s="– – zalecenia WHO dla średniej dobowej (µg/m³)" size={FS.tiny} color={C.muted} weight={500} />
    </g>
  );
}

/* ───────────────────────── widok 3: inwersja ───────────────────────── */

const DOMY = [222, 268, 314, 360];
const ZIEMIA = 400;

function Smuga({ x, y, inwersja }: { x: number; y: number; inwersja: boolean }) {
  const kolka: ReactElement[] = [];
  if (!inwersja) {
    for (let i = 0; i < 8; i++) {
      kolka.push(<circle key={i} cx={x + i * 6} cy={y - 14 - i * 32} r={6 + i * 3.4} fill="#b9b6c8" opacity={0.42 * (1 - i / 9)} />);
    }
  } else {
    for (let i = 0; i < 4; i++) kolka.push(<circle key={i} cx={x + i * 3} cy={y - 14 - i * 26} r={6 + i * 3} fill="#b9b6c8" opacity={0.45} />);
    for (let j = 0; j < 4; j++) {
      kolka.push(<circle key={`l${j}`} cx={x - 18 - j * 22} cy={262 + (j % 2) * 8} r={14 + j * 2} fill="#b9b6c8" opacity={0.3} />);
      kolka.push(<circle key={`p${j}`} cx={x + 22 + j * 22} cy={266 + (j % 2) * 6} r={14 + j * 2} fill="#b9b6c8" opacity={0.3} />);
    }
  }
  return <g pointerEvents="none">{kolka}</g>;
}

function WidokInwersja({ inwersja }: { inwersja: boolean }) {
  // profil temperatury: x rośnie z temperaturą
  const profil = inwersja ? "M500,388 L572,238 L520,96" : "M576,388 L498,96";
  return (
    <g>
      {inwersja && (
        <SvgPart id="warstwa-ciepla" anchor={[440, 226]}>
          <rect x={0} y={196} width={466} height={46} fill={C.hot} opacity={0.12} />
          <line x1={0} y1={242} x2={466} y2={242} stroke={C.hot} strokeWidth={2} strokeDasharray="8 6" opacity={0.7} />
          <Rown x={16} y={226} s="cieplejsza warstwa – „pokrywka”" size={FS.small} color={C.hot} weight={700} anchor="start" />
        </SvgPart>
      )}
      <path d="M0,252 C80,262 140,330 206,400 L0,400 Z" fill="#26332f" />
      <path d="M470,322 C450,340 432,372 412,400 L470,400 Z" fill="#26332f" />
      {inwersja && <rect x={150} y={244} width={300} height={ZIEMIA - 244} fill="#b9b6c8" opacity={0.16} pointerEvents="none" />}
      <SvgPart id="dym" anchor={[300, inwersja ? 280 : 120]}>
        {DOMY.map((x) => (
          <Smuga key={x} x={x + 25} y={350} inwersja={inwersja} />
        ))}
      </SvgPart>
      <SvgPart id="kominy" anchor={[196, 372]}>
        {DOMY.map((x) => (
          <g key={x}>
            <rect x={x - 17} y={374} width={34} height={26} fill="#4a4858" stroke={C.line} />
            <path d={`M${x - 21},374 L${x},356 L${x + 21},374 Z`} fill="#5a4646" />
            <rect x={x + 8} y={350} width={8} height={18} fill="#3b3a4a" />
          </g>
        ))}
      </SvgPart>
      <line x1={0} y1={ZIEMIA} x2={600} y2={ZIEMIA} stroke={C.line} strokeWidth={2} />
      <Napis x={16} y={inwersja ? 296 : 296} color={inwersja ? C.cold : C.hot} size={FS.small} weight={600}>
        {inwersja ? "zimne powietrze" : "cieplej przy ziemi"}
      </Napis>
      <SvgPart id="profil-temperatury" anchor={[486, 70]}>
        <rect x={476} y={80} width={116} height={330} rx={10} fill={C.ink} fillOpacity={0.75} stroke={C.line} />
        <line x1={490} y1={392} x2={584} y2={392} stroke={C.dim} strokeWidth={2} />
        <line x1={490} y1={392} x2={490} y2={92} stroke={C.dim} strokeWidth={2} />
        <path d="M490,88 l-6,10 l12,0 Z" fill={C.dim} />
        <path d={profil} fill="none" stroke={C.accent} strokeWidth={3} strokeLinejoin="round" />
        <text x={0} y={0} transform="translate(484 250) rotate(-90)" textAnchor="middle" fontSize={FS.tiny} fill={C.muted} fontFamily={FONT}>
          wysokość
        </text>
        <Napis x={592} y={432} anchor="end" color={C.muted} size={FS.tiny}>
          cieplej →
        </Napis>
      </SvgPart>
      <Rown
        x={300}
        y={474}
        s={inwersja ? "inwersja: zimne powietrze zalega przy ziemi" : "zwykle: przy ziemi cieplej, dym unosi się"}
        size={FS.txt}
        color={C.text}
        weight={700}
      />
      <Rown
        x={300}
        y={506}
        s={inwersja ? "ciepła warstwa wyżej blokuje mieszanie – pył zostaje nisko" : "powietrze miesza się w pionie i rozprasza pył"}
        size={FS.small}
        color={C.muted}
        weight={500}
      />
      <Rown x={300} y={556} s="niska emisja: kominy domów niższe niż 40 m" size={FS.small} color={C.muted} weight={500} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function PylyPm() {
  const scene = useScene();
  const wRaw = String(useSceneValue<string>("widok", "rozmiar"));
  const widok = wRaw === "czujnik" || wRaw === "inwersja" ? wRaw : "rozmiar";
  const pokaz = clamp(Math.round(Number(useSceneValue<number>("pokaz", 5)) || 5), 1, 5);
  const odczyt = clamp(Math.round(Number(useSceneValue<number>("odczyt", 2))), 0, 2) || 0;
  const inwersja = Boolean(useSceneValue<boolean>("inwersja", false));
  const opis =
    widok === "czujnik"
      ? `Wykres stężeń PM10 i PM2,5 z dziennika pomiarów, wybrany odczyt ${POMIARY[odczyt]!.godz}.`
      : widok === "inwersja"
        ? inwersja
          ? "Inwersja termiczna: dym z kominów zostaje pod ciepłą warstwą powietrza."
          : "Zwykły układ temperatur: dym z kominów unosi się i rozprasza."
        : "Porównanie wielkości: włos, pyłek, piasek, pyły PM10 i PM2,5.";
  return (
    <SvgStage viewBox={VB} role="img" aria-label={opis}>
      {widok === "rozmiar" && <WidokRozmiar pokaz={pokaz} />}
      {widok === "czujnik" && <WidokCzujnik odczyt={odczyt} wybierz={(i) => scene.setValue("odczyt", i)} />}
      {widok === "inwersja" && <WidokInwersja inwersja={inwersja} />}
    </SvgStage>
  );
}
