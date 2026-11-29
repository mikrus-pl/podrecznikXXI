/**
 * Ile leci sygnał z Marsa? Fakt z liczbą i jego pełny zakres (SVG, bez three.js) – fizyka kl. VIII,
 * lekcja t-p1-2-e „Debata naukowa: fizyka, technologia i przyszłość”.
 *
 * U góry orbity Ziemi i Marsa wokół Słońca (widok z góry, w skali), planety w wybranym dniu i odcinek między nimi.
 * Pod spodem wykres opóźnienia sygnału radiowego w jedną stronę przez 800 dni. Dzień 0 to 28 sierpnia 2003 r.
 * (największe zbliżenie Marsa od tysięcy lat), maksimum ok. 13 miesięcy później (Mars po drugiej stronie Słońca).
 *
 * Model (liczony, nie wpisany): orbity keplerowskie z prawdziwych parametrów – Ziemia a = 1 j.a., e = 0,0167,
 * peryhelium 102,9°, okres 365,26 d; Mars a = 1,524 j.a., e = 0,0934, peryhelium 336,1°, okres 686,98 d;
 * w dniu 0 obie planety na długości 334,6° (opozycja). Bez nachylenia orbity Marsa (1,85° – pomijalne).
 * Jak w lekcji: 1 j.a. = 150 mln km, prędkość fal radiowych c = 300 000 km/s, t = s : c.
 * Wychodzi: najmniej 55,7 mln km → 3,1 min (dzień 0), najwięcej 400 mln km → 22,2 min (dzień ok. 374),
 * kolejne zbliżenie ok. 70 mln km (dzień ok. 793) – zgodnie z lekcją: „od 55 do 400 mln km, od 3 do 22 minut”.
 *
 * Tryb `wybor` pokazuje wybiórcze dane (cherry picking): „min” – drużyna cytuje tylko najlepszy dzień,
 * „max” – tylko najgorszy; reszta wykresu przygasa. „zakres” – cały wykres z najmniejszą i największą wartością.
 * Przycisk „wyślij pytanie” puszcza sygnał z Ziemi na Marsa i odpowiedź z powrotem (czas w scenie: 1 s = 6 min);
 * w trakcie „pauza” / „dalej”. Zmiana dnia przerywa przelot. Planety w czasie przelotu stoją (przesuwają się
 * naprawdę o ułamek stopnia).
 *
 * Elementy (id → YAML `parts`): "orbity", "ziemia", "mars", "odleglosc", "sygnal", "wykres", "zakres".
 * Stan (`params` / `state` / `controls`):
 *   dzien   dzień od 28.08.2003, 0–800                                      (domyślnie 0)
 *   wybor   "zakres" | "min" | "max"                                         ("zakres")
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Btn, runLabel, useRun } from "./cisnienie-wspolne";

const H = 440;
const FS = 16.5;

/* ───────────────────────── model ───────────────────────── */

const D2R = Math.PI / 180;
const AU = 150e6; // km
const C = 300_000; // km/s
const DNI = 800;
const L0 = 334.6; // długość heliocentryczna obu planet w dniu 0

interface Orbita {
  a: number;
  e: number;
  w: number;
  P: number;
}
const ZIEMIA: Orbita = { a: 1, e: 0.0167, w: 102.94, P: 365.256 };
const MARS: Orbita = { a: 1.52368, e: 0.0934, w: 336.06, P: 686.98 };

function anomaliaSrednia0(o: Orbita): number {
  const nu = (L0 - o.w) * D2R;
  const E = 2 * Math.atan(Math.sqrt((1 - o.e) / (1 + o.e)) * Math.tan(nu / 2));
  return E - o.e * Math.sin(E);
}
const M0Z = anomaliaSrednia0(ZIEMIA);
const M0M = anomaliaSrednia0(MARS);

/** Położenie planety (j.a., x w stronę punktu Barana, y – 90° dalej) w dniu t. */
function polozenie(o: Orbita, M0: number, t: number): { x: number; y: number } {
  const M = M0 + (2 * Math.PI * t) / o.P;
  let E = M;
  for (let i = 0; i < 8; i++) E -= (E - o.e * Math.sin(E) - M) / (1 - o.e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + o.e) * Math.sin(E / 2), Math.sqrt(1 - o.e) * Math.cos(E / 2));
  const r = o.a * (1 - o.e * Math.cos(E));
  const L = nu + o.w * D2R;
  return { x: r * Math.cos(L), y: r * Math.sin(L) };
}

function stan(t: number) {
  const z = polozenie(ZIEMIA, M0Z, t);
  const m = polozenie(MARS, M0M, t);
  const km = Math.hypot(m.x - z.x, m.y - z.y) * AU;
  return { z, m, km, min: km / C / 60 };
}

/** Wykres opóźnienia co 2 dni oraz najmniejsza i największa wartość (liczone raz). */
const PROBKI = Array.from({ length: DNI / 2 + 1 }, (_, i) => ({ t: 2 * i, min: stan(2 * i).min }));
const NAJ_MIN = PROBKI.reduce((a, b) => (b.min < a.min ? b : a));
const NAJ_MAX = PROBKI.reduce((a, b) => (b.min > a.min ? b : a));
/** Kształt orbit (do narysowania) – punkty co 1/180 okresu. */
const KSZTALT = (o: Orbita, M0: number) => Array.from({ length: 181 }, (_, i) => polozenie(o, M0, (i / 180) * o.P));
const ORB_Z = KSZTALT(ZIEMIA, M0Z);
const ORB_M = KSZTALT(MARS, M0M);

const MIES = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
function data(dzien: number): string {
  const d = new Date(Date.UTC(2003, 7, 28) + Math.round(dzien) * 86_400_000);
  return `${d.getUTCDate()} ${MIES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
/** dzień, w którym zaczyna się dany rok (od 28.08.2003) */
const dzienRoku = (rok: number) => Math.round((Date.UTC(rok, 0, 1) - Date.UTC(2003, 7, 28)) / 86_400_000);

const C_ZIEMIA = F.minus;
const C_MARS = "#e0805e";
const C_SYGNAL = F.light;
const SEK_NA_MIN = 1 / 6; // 1 s animacji = 6 min naprawdę
const POSTOJ = 0.5; // s – Mars odbiera i odpowiada

/* ───────────────────────── scena ───────────────────────── */

export default function ProjektMars() {
  const scene = useScene();
  const motion = scene.motion > 0;
  const dzien = Math.round(clamp(Number(useSceneValue("dzien", 0)) || 0, 0, DNI));
  const wRaw = String(useSceneValue("wybor", "zakres"));
  const wybor = wRaw === "min" || wRaw === "max" ? wRaw : "zakres";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 640, 520);
  const waski = W < 470;

  const s = stan(dzien);
  const tLot = s.min * SEK_NA_MIN; // czas przelotu w jedną stronę w scenie [s]
  const dur = 2 * tLot + POSTOJ;
  const run = useRun(`${dzien}`, dur, motion, false);
  const btn = runLabel(run, dur, run.t >= dur - 1e-6 ? "wyślij jeszcze raz" : "wyślij pytanie");

  /* ── orbity ── */
  const cx = W / 2;
  const cy = 154;
  const sk = 58; // px na 1 j.a.
  const P = (p: { x: number; y: number }) => ({ x: cx + p.x * sk, y: cy - p.y * sk });
  const sciezka = (pts: { x: number; y: number }[]) => pts.map((p, i) => `${i ? "L" : "M"}${P(p).x.toFixed(1)},${P(p).y.toFixed(1)}`).join(" ") + " Z";
  const Z = P(s.z);
  const M = P(s.m);

  // sygnał: tam, postój, z powrotem
  let faza: "brak" | "tam" | "postoj" | "z-powrotem" | "koniec" = "brak";
  let u = 0; // położenie sygnału na odcinku Ziemia → Mars (0…1)
  let uplynelo = 0; // minuty naprawdę
  if (run.t > 0 || run.playing) {
    if (run.t < tLot) {
      faza = "tam";
      u = run.t / tLot;
      uplynelo = u * s.min;
    } else if (run.t < tLot + POSTOJ) {
      faza = "postoj";
      u = 1;
      uplynelo = s.min;
    } else if (run.t < dur - 1e-6) {
      faza = "z-powrotem";
      u = 1 - (run.t - tLot - POSTOJ) / tLot;
      uplynelo = s.min + (1 - u) * s.min;
    } else {
      faza = "koniec";
      u = 0;
      uplynelo = 2 * s.min;
    }
  }
  const sx = Z.x + (M.x - Z.x) * u;
  const sy = Z.y + (M.y - Z.y) * u;
  const status =
    faza === "tam"
      ? `minęło ${fmt(uplynelo, 1)} min`
      : faza === "postoj"
        ? `dotarło po ${fmt(s.min, 1)} min`
        : faza === "z-powrotem"
          ? `minęło ${fmt(uplynelo, 1)} min`
          : faza === "koniec"
            ? `odpowiedź po ${fmt(2 * s.min, 1)} min`
            : "";

  /* ── wykres ── */
  const gx0 = 44;
  const gx1 = W - 16;
  const gy0 = 282; // 25 min
  const gy1 = 358; // 0 min
  const X = (t: number) => gx0 + (t / DNI) * (gx1 - gx0);
  const Y = (m: number) => gy1 - (m / 25) * (gy1 - gy0);
  const krzywa = PROBKI.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)},${Y(p.min).toFixed(1)}`).join(" ");
  const wybrany = wybor === "min" ? NAJ_MIN : wybor === "max" ? NAJ_MAX : null;

  // etykiety planet z boku, po przeciwnych stronach (Mars dalej od Ziemi w poziomie)
  const marsZPrawej = M.x >= Z.x;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Orbity Ziemi i Marsa oraz wykres czasu przelotu sygnału radiowego między nimi">
      {/* ── odczyt: data, odległość, czas sygnału ── */}
      <SvgPart id="odleglosc" anchor={[W - 24, 20]}>
        <text x={14} y={22} fontSize={FS} fontFamily={FONT} fill={F.muted}>
          {`${data(dzien)} · dzień ${dzien}`}
        </text>
        <text x={14} y={46} fontSize={17} fontFamily={FONT} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`s = ${fmt(s.km / 1e6, 1)} mln km`}
          <tspan dx={waski ? 12 : 20} fill={C_SYGNAL} fontWeight={700}>{`t = s : c ≈ ${fmt(s.min, 1)} min`}</tspan>
        </text>
        <line x1={Z.x} y1={Z.y} x2={M.x} y2={M.y} stroke={F.muted} strokeWidth={1.4} strokeDasharray="5 4" />
      </SvgPart>

      {/* ── orbity i Słońce ── */}
      <SvgPart id="orbity" anchor={[cx - 1.18 * sk, cy + 1.18 * sk]}>
        <path d={sciezka(ORB_Z)} fill="none" stroke={C_ZIEMIA} strokeOpacity={0.45} strokeWidth={1.3} />
        <path d={sciezka(ORB_M)} fill="none" stroke={C_MARS} strokeOpacity={0.45} strokeWidth={1.3} />
        <circle cx={cx} cy={cy} r={9} fill={F.light} />
      </SvgPart>

      <SvgPart id="ziemia" anchor={[Z.x, Z.y - 24]}>
        <circle cx={Z.x} cy={Z.y} r={6.5} fill={C_ZIEMIA} />
        <text x={marsZPrawej ? Z.x - 11 : Z.x + 11} y={Z.y + 5} textAnchor={marsZPrawej ? "end" : "start"} fontSize={FS} fontWeight={600} fontFamily={FONT} fill={C_ZIEMIA}>
          Ziemia
        </text>
      </SvgPart>
      <SvgPart id="mars" anchor={[M.x, M.y - 24]}>
        <circle cx={M.x} cy={M.y} r={5.5} fill={C_MARS} />
        <text x={marsZPrawej ? M.x + 10 : M.x - 10} y={M.y + 5} textAnchor={marsZPrawej ? "start" : "end"} fontSize={FS} fontWeight={600} fontFamily={FONT} fill={C_MARS}>
          Mars
        </text>
      </SvgPart>

      {/* ── sygnał radiowy ── */}
      <SvgPart id="sygnal" anchor={[W - 24, 414]}>
        {faza !== "brak" && faza !== "koniec" && (
          <>
            <circle cx={sx} cy={sy} r={5} fill={C_SYGNAL} />
            {faza === "postoj" && <circle cx={M.x} cy={M.y} r={11} fill="none" stroke={C_SYGNAL} strokeWidth={1.6} />}
          </>
        )}
        {faza === "koniec" && <circle cx={Z.x} cy={Z.y} r={11} fill="none" stroke={C_SYGNAL} strokeWidth={1.6} />}
        <text x={14 + (waski ? 196 : 204) + 14} y={423} fontSize={FS} fontWeight={600} fontFamily={FONT} fill={C_SYGNAL} style={{ fontVariantNumeric: "tabular-nums" }}>
          {status}
        </text>
      </SvgPart>

      {/* ── wykres opóźnienia ── */}
      <SvgPart id="wykres" anchor={[W - 24, gy0 + 6]}>
        <text x={14} y={gy0 - 22} fontSize={16} fontFamily={FONT} fill={F.muted}>
          czas sygnału w jedną stronę [min]
        </text>
        {[0, 10, 20].map((m) => (
          <g key={m}>
            <line x1={gx0} y1={Y(m)} x2={gx1} y2={Y(m)} stroke={m === 0 ? F.muted : F.line} strokeWidth={m === 0 ? 1.3 : 1} />
            <text x={gx0 - 8} y={Y(m) + 5} textAnchor="end" fontSize={16} fontFamily={FONT} fill={F.muted}>
              {m}
            </text>
          </g>
        ))}
        {[2004, 2005].map((r) => (
          <g key={r}>
            <line x1={X(dzienRoku(r))} y1={gy1} x2={X(dzienRoku(r))} y2={gy1 + 5} stroke={F.muted} strokeWidth={1.2} />
            <text x={X(dzienRoku(r))} y={gy1 + 20} textAnchor="middle" fontSize={16} fontFamily={FONT} fill={F.muted}>
              {r}
            </text>
          </g>
        ))}
        {!waski && (
          <text x={gx0} y={gy1 + 20} textAnchor="start" fontSize={16} fontFamily={FONT} fill={F.muted}>
            2003
          </text>
        )}
        <path d={krzywa} fill="none" stroke={C_SYGNAL} strokeWidth={2.4} strokeOpacity={wybrany ? 0.22 : 1} strokeDasharray={wybrany ? "4 5" : undefined} strokeLinejoin="round" />
        <line x1={X(dzien)} y1={gy0 - 2} x2={X(dzien)} y2={gy1} stroke={F.text} strokeOpacity={0.5} strokeWidth={1.2} />
        <circle cx={X(dzien)} cy={Y(s.min)} r={5.5} fill={C_SYGNAL} stroke={F.ink} strokeWidth={1.5} />
      </SvgPart>

      {/* ── najmniejsza i największa wartość albo wybiórczy cytat ── */}
      <SvgPart id="zakres" anchor={[X(NAJ_MAX.t) + 34, Y(NAJ_MAX.min) + 4]}>
        {wybrany ? (
          <g>
            <circle cx={X(wybrany.t)} cy={Y(wybrany.min)} r={8} fill="none" stroke={F.plus} strokeWidth={2.4} />
            <text
              x={clamp(X(wybrany.t) + (wybor === "min" ? 14 : 0), 14, W - 14)}
              y={wybor === "min" ? Y(wybrany.min) - 14 : Y(wybrany.min) - 14}
              textAnchor={wybor === "min" ? "start" : "middle"}
              fontSize={FS}
              fontWeight={700}
              fontFamily={FONT}
              fill={F.plus}
            >
              {wybor === "min" ? "„tylko 3 minuty!”" : "„aż 22 minuty!”"}
            </text>
          </g>
        ) : (
          <g>
            {[NAJ_MIN, NAJ_MAX].map((p, i) => (
              <g key={i}>
                <circle cx={X(p.t)} cy={Y(p.min)} r={4} fill={F.ink} stroke={C_SYGNAL} strokeWidth={2} />
                <text
                  x={i === 0 ? X(p.t) + 12 : X(p.t)}
                  y={i === 0 ? Y(p.min) - 9 : Y(p.min) - 10}
                  textAnchor={i === 0 ? "start" : "middle"}
                  fontSize={16}
                  fontWeight={600}
                  fontFamily={FONT}
                  fill={C_SYGNAL}
                >
                  {`${fmt(p.min, 1)} min`}
                </text>
              </g>
            ))}
          </g>
        )}
      </SvgPart>

      {/* ── przycisk: pytanie na Marsa i odpowiedź ── */}
      <Btn x={14} y={398} w={waski ? 196 : 204} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
