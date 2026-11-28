/**
 * Plan pokoju w skali (SVG).
 *
 * Ten sam pokój Hani (4 m × 3 m, łóżko 2 m, biurko 120 cm) narysowany na kartce w kratkę (1 kratka = 1 cm)
 * w skali 1 : 50, 1 : 100 albo 1 : 200 – im większa druga liczba, tym mniejszy rysunek. Linijka mierzy wybrany
 * element na planie, a obok przeliczenie: centymetry na planie · druga liczba skali = centymetry naprawdę
 * (albo odwrotnie: wymiar prawdziwy : druga liczba = długość na planie). Kliknięcie ściany lub mebla
 * przykłada do niego linijkę.
 *
 * Elementy (id → YAML `parts`): pokoj, lozko, biurko, linijka, legenda.
 * Stan (`params` / `state` / `controls`):
 *   skala (50 | 100 | 200 – druga liczba skali 1 : k), mierz ("dlugosc" | "szerokosc" | "lozko" | "biurko"),
 *   kierunek ("plan" – z planu do rzeczywistości | "rzecz" – z rzeczywistości na plan).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const POKOJ = { w: 400, h: 300 }; // cm
const LOZKO = { x: 0, y: 210, w: 200, h: 90 };
const BIURKO = { x: 280, y: 0, w: 120, h: 60 };

const POMIARY: Record<string, { real: number; nazwa: string }> = {
  dlugosc: { real: 400, nazwa: "długość pokoju" },
  szerokosc: { real: 300, nazwa: "szerokość pokoju" },
  lozko: { real: 200, nazwa: "długość łóżka" },
  biurko: { real: 120, nazwa: "długość biurka" },
};

/** 200 cm → „2 m”, 120 cm → „1 m 20 cm”. */
function metry(cm: number) {
  if (cm < 100) return `${liczba(cm)} cm`;
  const m = Math.floor(cm / 100);
  const r = Math.round(cm - m * 100);
  return r ? `${m} m ${r} cm` : `${m} m`;
}

export default function SkalaPlanu() {
  const scene = useScene();
  const k = Math.max(1, Number(useSceneValue("skala", 100)) || 100);
  const mierz = String(useSceneValue("mierz", "dlugosc"));
  const kierunek = String(useSceneValue("kierunek", "plan"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;

  /* kartka w kratkę */
  const PX = narrow ? 24 : 32; // pikseli na 1 cm planu
  const paperX = narrow ? 12 : 26;
  const paperY = narrow ? 12 : 26;
  const paperW = narrow ? W - 24 : Math.min(W * 0.56, 12 * PX + 4);
  const paperH = narrow ? 8 * PX + 30 : H - 52;
  const cols = Math.floor((paperW - 8) / PX);
  const rows = Math.floor((paperH - 8) / PX);
  const gx = paperX + (paperW - cols * PX) / 2;
  const gy = paperY + (paperH - rows * PX) / 2;

  const s = useTween([PX / k], 5, scene.motion > 0)[0] ?? PX / k; // pikseli na 1 cm prawdziwego pokoju
  // pokój: lewy górny róg na węźle kratki, z miejscem na linijkę
  const ox = gx + 2 * PX;
  const oy = gy + (narrow ? 1 : 2) * PX;
  const X = (cm: number) => ox + cm * s;
  const Y = (cm: number) => oy + cm * s;

  const pm = POMIARY[mierz] ?? POMIARY.dlugosc!;
  const plan = pm.real / k;

  // linijka: gdzie ją przyłożyć
  const off = 14;
  const rul =
    mierz === "szerokosc"
      ? { x: X(0) - off - 22, y: Y(0), vertical: true }
      : mierz === "lozko"
        ? { x: X(LOZKO.x), y: Y(LOZKO.y) - off - 22, vertical: false }
        : mierz === "biurko"
          ? { x: X(BIURKO.x), y: Y(BIURKO.y + BIURKO.h) + off, vertical: false }
          : { x: X(0), y: Y(0) - off - 22, vertical: false };
  const rulLen = plan * PX;
  const rulCm = Math.ceil(plan + 0.01);

  const pick = (id: string) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    scene.setValue("mierz", id);
  };

  /* panel z przeliczeniem */
  const tx = narrow ? W / 2 : paperX + paperW + (W - paperX - paperW) / 2;
  const ty = narrow ? paperY + paperH + 30 : 110;
  const lh = narrow ? 26 : 40;
  const fs = narrow ? 15 : 18;
  const realTxt = `${liczba(pm.real)} cm`;
  const planTxt = `${liczba(plan)} cm`;
  const wzor = kierunek === "rzecz" ? `${realTxt} : ${k} = ${planTxt}` : `${planTxt} · ${k} = ${realTxt}${pm.real >= 100 ? ` = ${metry(pm.real)}` : ""}`;

  const lineCol = P.text;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Plan pokoju w skali 1 : ${k}; ${pm.nazwa}: ${planTxt} na planie, ${realTxt} naprawdę`}>
      {/* kartka */}
      <rect x={paperX} y={paperY} width={paperW} height={paperH} rx={10} fill="rgba(255,255,255,0.035)" stroke={P.faint} />
      <g pointerEvents="none">
        {Array.from({ length: cols + 1 }, (_, i) => (
          <line key={`v${i}`} x1={gx + i * PX} y1={gy} x2={gx + i * PX} y2={gy + rows * PX} stroke={P.x} strokeOpacity={0.16} />
        ))}
        {Array.from({ length: rows + 1 }, (_, i) => (
          <line key={`h${i}`} x1={gx} y1={gy + i * PX} x2={gx + cols * PX} y2={gy + i * PX} stroke={P.x} strokeOpacity={0.16} />
        ))}
      </g>

      {/* pokój */}
      <SvgPart id="pokoj" anchor={[X(POKOJ.w) + 16, Y(POKOJ.h / 2)]}>
        <rect x={X(0)} y={Y(0)} width={POKOJ.w * s} height={POKOJ.h * s} fill={P.text} fillOpacity={0.04} stroke={lineCol} strokeWidth={3} />
        {/* ściany do kliknięcia */}
        <line x1={X(0)} y1={Y(0)} x2={X(POKOJ.w)} y2={Y(0)} stroke={mierz === "dlugosc" ? P.accent : "transparent"} strokeWidth={4} />
        <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(POKOJ.h)} stroke={mierz === "szerokosc" ? P.accent : "transparent"} strokeWidth={4} />
        <line x1={X(0)} y1={Y(0)} x2={X(POKOJ.w)} y2={Y(0)} stroke="transparent" strokeWidth={18} style={{ cursor: "pointer" }} onClick={pick("dlugosc")} />
        <line x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(POKOJ.h)} stroke="transparent" strokeWidth={18} style={{ cursor: "pointer" }} onClick={pick("szerokosc")} />
        {/* drzwi */}
        <path d={`M${X(POKOJ.w)},${Y(300 - 10)} A${80 * s},${80 * s} 0 0 0 ${X(POKOJ.w - 80)},${Y(300 - 90)}`} fill="none" stroke={P.muted} strokeWidth={1.4} strokeDasharray="4 3" pointerEvents="none" />
        <line x1={X(POKOJ.w)} y1={Y(300 - 10)} x2={X(POKOJ.w)} y2={Y(300 - 90)} stroke="#0b0a1c" strokeWidth={4} pointerEvents="none" />
      </SvgPart>
      <SvgPart id="lozko" anchor={[X(LOZKO.x + LOZKO.w) + 14, Y(LOZKO.y) + 4]}>
        <g style={{ cursor: "pointer" }} onClick={pick("lozko")}>
          <rect x={X(LOZKO.x) + 2} y={Y(LOZKO.y)} width={LOZKO.w * s - 2} height={LOZKO.h * s - 2} rx={3} fill={P.y} fillOpacity={mierz === "lozko" ? 0.45 : 0.25} stroke={P.y} strokeWidth={mierz === "lozko" ? 2.5 : 1.5} />
          <rect x={X(LOZKO.x) + 5} y={Y(LOZKO.y) + 5} width={Math.max(2, 40 * s)} height={Math.max(2, LOZKO.h * s - 12)} rx={3} fill={P.y} fillOpacity={0.35} pointerEvents="none" />
          {s * 90 > 30 && (
            <text x={X(LOZKO.x + LOZKO.w / 2 + 20)} y={Y(LOZKO.y + LOZKO.h / 2)} dy="0.36em" textAnchor="middle" fontSize={13} fill={P.text} fontFamily={FONT} pointerEvents="none">
              łóżko
            </text>
          )}
        </g>
      </SvgPart>
      <SvgPart id="biurko" anchor={[X(BIURKO.x) - 14, Y(BIURKO.y + BIURKO.h) + 14]}>
        <g style={{ cursor: "pointer" }} onClick={pick("biurko")}>
          <rect x={X(BIURKO.x)} y={Y(BIURKO.y) + 2} width={BIURKO.w * s - 2} height={BIURKO.h * s - 2} rx={3} fill={P.x} fillOpacity={mierz === "biurko" ? 0.45 : 0.25} stroke={P.x} strokeWidth={mierz === "biurko" ? 2.5 : 1.5} />
          {s * 60 > 24 && (
            <text x={X(BIURKO.x + BIURKO.w / 2)} y={Y(BIURKO.y + BIURKO.h / 2)} dy="0.36em" textAnchor="middle" fontSize={13} fill={P.text} fontFamily={FONT} pointerEvents="none">
              biurko
            </text>
          )}
        </g>
      </SvgPart>

      {/* linijka */}
      <SvgPart id="linijka" anchor={rul.vertical ? [rul.x - 12, rul.y + rulLen + 14] : [rul.x + rulLen + 18, rul.y + 2]}>
        <g transform={rul.vertical ? `translate(${rul.x + 22} ${rul.y}) rotate(90)` : `translate(${rul.x} ${rul.y})`} pointerEvents="none">
          <rect x={-6} y={0} width={rulCm * PX + 12} height={22} rx={3} fill="#e9e6c8" fillOpacity={0.92} />
          {Array.from({ length: rulCm * 2 + 1 }, (_, i) => (
            <line key={i} x1={(i * PX) / 2} y1={0} x2={(i * PX) / 2} y2={i % 2 ? 6 : 10} stroke="#1d1a33" strokeWidth={1.2} />
          ))}
          {Array.from({ length: rulCm + 1 }, (_, i) =>
            PX >= 20 || i % 2 === 0 ? (
              <text key={i} x={i * PX} y={19} textAnchor="middle" fontSize={10} fontWeight={600} fill="#1d1a33" fontFamily={FONT} transform={rul.vertical ? `rotate(-90 ${i * PX} 15)` : undefined}>
                {i}
              </text>
            ) : null,
          )}
          <line x1={0} y1={-3} x2={rulLen} y2={-3} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
        </g>
      </SvgPart>

      {/* przeliczenie */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={tx} y={ty} textAnchor="middle" fontSize={narrow ? 22 : 30} fontWeight={700} fill={P.text}>
          skala 1 : {k}
        </text>
        <text x={tx} y={ty + lh} textAnchor="middle" fontSize={fs} fill={P.muted}>
          {pm.nazwa}
        </text>
        {!narrow && (
          <>
            <text x={tx} y={ty + 2 * lh} textAnchor="middle" fontSize={fs} fill={P.accent}>
              na planie: {planTxt}
            </text>
            <text x={tx} y={ty + 2.75 * lh} textAnchor="middle" fontSize={fs} fill={P.text}>
              naprawdę: {realTxt}
            </text>
          </>
        )}
        <text x={tx} y={ty + (narrow ? 2 : 3.9) * lh} textAnchor="middle" fontSize={narrow ? 17 : 21} fontWeight={700} fill={P.accent}>
          {wzor}
        </text>
      </g>

      {/* legenda: 1 cm na planie = k cm naprawdę */}
      <SvgPart id="legenda" anchor={narrow ? [W - 30, H - 32] : [tx + 120, H - 92]}>
        <g fontFamily={FONT} pointerEvents="none">
          {(() => {
            const ly = narrow ? H - 22 : H - 70;
            const t = `= ${k} cm naprawdę${k >= 100 ? ` = ${liczba(k / 100)} m` : ""}`;
            const lw = PX + 10 + t.length * 8;
            const lx = tx - lw / 2;
            return (
              <>
                <line x1={lx} y1={ly} x2={lx + PX} y2={ly} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
                <line x1={lx} y1={ly - 6} x2={lx} y2={ly + 6} stroke={P.accent} strokeWidth={2} />
                <line x1={lx + PX} y1={ly - 6} x2={lx + PX} y2={ly + 6} stroke={P.accent} strokeWidth={2} />
                <text x={lx + PX / 2} y={ly - 10} textAnchor="middle" fontSize={13} fill={P.accent}>
                  1 cm
                </text>
                <text x={lx + PX + 10} y={ly} dy="0.36em" fontSize={narrow ? 14 : 16} fill={P.text}>
                  {t}
                </text>
              </>
            );
          })()}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
