/**
 * Liczby rzymskie (SVG): każdą cyfrę naszego zapisu zamieniamy osobno na grupę znaków rzymskich.
 * 1987 → M | CM | LXXX | VII. Kolory rzędów jak w klockach dziesiątkowych.
 *
 * Elementy (id → YAML `parts`): znak-i, znak-v, znak-x, znak-l, znak-c, znak-d, znak-m (tabliczki znaków),
 *   odejmowanie (tabliczka par IV, IX, XL, XC, CD, CM), zapis (zapis rzymski), liczba (nasz zapis).
 * Stan: tysiace (0–3), setki, dziesiatki, jednosci (0–9), wartosci (podpisy wartości grup).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { KOLOR, RZEDY } from "./wspolne-2d";

const ROMAN: string[][] = [
  ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
  ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"],
  ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"],
  ["", "M", "MM", "MMM"],
];
const ZNAKI = [
  { id: "znak-i", l: "I", v: 1 },
  { id: "znak-v", l: "V", v: 5 },
  { id: "znak-x", l: "X", v: 10 },
  { id: "znak-l", l: "L", v: 50 },
  { id: "znak-c", l: "C", v: 100 },
  { id: "znak-d", l: "D", v: 500 },
  { id: "znak-m", l: "M", v: 1000 },
];
const PARY = ["IV", "IX", "XL", "XC", "CD", "CM"];
/** przybliżone szerokości liter (czcionka szeryfowa, pogrubiona) jako ułamek wielkości czcionki */
const LW: Record<string, number> = { I: 0.46, V: 0.76, X: 0.76, L: 0.66, C: 0.72, D: 0.8, M: 0.96 };
const textW = (t: string) => t.split("").reduce((w, ch) => w + (LW[ch] ?? 0.75), 0);

const W = 900;
const H = 470;
const SERIF = "Georgia, 'Times New Roman', serif";
const DISPLAY = "Unbounded, sans-serif";

const css = `
.lr-letter { animation: lr-in .45s cubic-bezier(.2,.9,.2,1) both; }
@keyframes lr-in { from { opacity: 0; transform: translateY(-18px) scale(.7); } to { opacity: 1; transform: none; } }
.lr-chip { transition: opacity .3s; }
`;

function clampInt(v: unknown, max: number) {
  return Math.min(max, Math.max(0, Math.round(Number(v) || 0)));
}

export default function LiczbyRzymskie() {
  const scene = useScene();
  const t = clampInt(useSceneValue("tysiace", 1), 3);
  const s = clampInt(useSceneValue("setki", 9), 9);
  const d = clampInt(useSceneValue("dziesiatki", 8), 9);
  const j = clampInt(useSceneValue("jednosci", 7), 9);
  const wartosci = useSceneValue<boolean>("wartosci", true) !== false;
  const value = t * 1000 + s * 100 + d * 10 + j;
  const counts = [j, d, s, t];
  const top = t ? 3 : s ? 2 : d ? 1 : 0;
  const selected = scene.active ?? scene.focus;
  const selLetter = selected?.startsWith("znak-") ? selected.slice(5).toUpperCase() : null;
  const selPairs = selected === "odejmowanie";

  // grupy rzymskie od najwyższego rzędu
  const groups = [3, 2, 1, 0]
    .filter((p) => p <= top)
    .map((p) => ({ p, txt: ROMAN[p]![counts[p]!]!, val: counts[p]! * 10 ** p }))
    .filter((g) => g.txt.length > 0);
  const em = groups.reduce((n, g) => n + textW(g.txt), 0);
  const fs = Math.min(70, 780 / Math.max(1, em + groups.length * 0.9));
  const pad = fs * 0.3;
  const gap = fs * 0.3;
  const widths = groups.map((g) => textW(g.txt) * fs + 2 * pad);
  const total = widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, groups.length - 1);
  let cursor = (W - total) / 2;
  const placed = groups.map((g, i) => {
    const x = cursor;
    cursor += widths[i]! + gap;
    return { ...g, x, w: widths[i]! };
  });

  // nasz zapis: cyfry od najwyższego rzędu
  const arabic = [3, 2, 1, 0].filter((p) => p <= top);
  const dW = 64;
  const ax0 = W / 2 - (arabic.length * dW) / 2 + dW / 2;
  const digitX = (p: number) => ax0 + arabic.indexOf(p) * dW;

  const RY = 238; // środek zapisu rzymskiego
  const chipH = fs * 1.25;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Liczba ${value} zapisana po rzymsku: ${groups.map((g) => g.txt).join("")}`}>
      <style>{css}</style>
      <defs>
        <linearGradient id="lr-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2460" />
          <stop offset="1" stopColor="#17123a" />
        </linearGradient>
      </defs>

      {/* nasz zapis */}
      <SvgPart id="liczba" anchor={[ax0 + arabic.length * dW - 10, 34]}>
        {arabic.map((p) => (
          <text
            key={p}
            x={digitX(p)}
            y={92}
            textAnchor="middle"
            fontSize={58}
            fontWeight={700}
            fill={RZEDY[p]!.kolor}
            fontFamily={DISPLAY}
          >
            {counts[p]}
          </text>
        ))}
      </SvgPart>

      {/* łączniki: cyfra → grupa znaków */}
      {placed.map((g) => (
        <path
          key={`l${g.p}`}
          d={`M${digitX(g.p)},${108} C${digitX(g.p)},${150} ${g.x + g.w / 2},${150} ${g.x + g.w / 2},${RY - chipH / 2 - 6}`}
          fill="none"
          stroke={RZEDY[g.p]!.kolor}
          strokeWidth={2}
          strokeDasharray="5 6"
          opacity={0.7}
          style={{ transition: "d .4s" }}
        />
      ))}

      {/* zapis rzymski */}
      <SvgPart id="zapis" anchor={[placed.length ? placed[placed.length - 1]!.x + placed[placed.length - 1]!.w + 22 : W / 2 + 40, RY - chipH / 2]}>
        {value === 0 ? (
          <text x={W / 2} y={RY + 10} textAnchor="middle" fontSize={22} fill={KOLOR.muted} fontFamily="Inter, sans-serif">
            Rzymianie nie mieli znaku dla zera
          </text>
        ) : (
          placed.map((g) => {
            const color = RZEDY[g.p]!.kolor;
            const isPair = PARY.includes(g.txt);
            const dim = (selLetter && !g.txt.includes(selLetter)) || (selPairs && !isPair);
            return (
              <g key={`${g.p}-${g.txt}`} className="lr-chip" opacity={dim ? 0.25 : 1}>
                <rect x={g.x} y={RY - chipH / 2} width={g.w} height={chipH} rx={14} fill="url(#lr-stone)" stroke={color} strokeWidth={2.5} />
                {g.txt.split("").map((ch, i) => (
                  <text
                    key={`${g.txt}-${i}`}
                    className="lr-letter"
                    style={{ animationDelay: `${i * 0.06}s`, transformBox: "fill-box", transformOrigin: "center" }}
                    x={g.x + pad + (textW(g.txt.slice(0, i)) + (LW[ch] ?? 0.75) / 2) * fs}
                    y={RY + fs * 0.36}
                    textAnchor="middle"
                    fontSize={fs}
                    fontWeight={700}
                    fill={selLetter === ch ? "#ffffff" : color}
                    fontFamily={SERIF}
                  >
                    {ch}
                  </text>
                ))}
                {wartosci && (
                  <text x={g.x + g.w / 2} y={RY + chipH / 2 + 28} textAnchor="middle" fontSize={18} fontWeight={700} fill={color} fontFamily={DISPLAY}>
                    {g.val}
                  </text>
                )}
              </g>
            );
          })
        )}
      </SvgPart>

      {/* tabliczki znaków */}
      {ZNAKI.map((z, i) => {
        const x = 40 + i * 98;
        return (
          <SvgPart key={z.l} id={z.id} anchor={[x + 72, 352]}>
            <rect x={x} y={360} width={84} height={84} rx={16} fill="url(#lr-stone)" stroke="rgba(255,255,255,0.18)" strokeWidth={1.5} />
            <text x={x + 42} y={408} textAnchor="middle" fontSize={40} fontWeight={700} fill={KOLOR.text} fontFamily={SERIF}>
              {z.l}
            </text>
            <text x={x + 42} y={432} textAnchor="middle" fontSize={14} fontWeight={700} fill={KOLOR.muted} fontFamily={DISPLAY}>
              {z.v}
            </text>
          </SvgPart>
        );
      })}
      <SvgPart id="odejmowanie" anchor={[868, 352]}>
        <rect x={732} y={360} width={140} height={84} rx={16} fill="url(#lr-stone)" stroke={KOLOR.violet} strokeWidth={1.5} />
        <text x={802} y={394} textAnchor="middle" fontSize={20} fontWeight={700} fill={KOLOR.text} fontFamily={SERIF}>
          IV · IX · XL
        </text>
        <text x={802} y={424} textAnchor="middle" fontSize={20} fontWeight={700} fill={KOLOR.text} fontFamily={SERIF}>
          XC · CD · CM
        </text>
      </SvgPart>
    </SvgStage>
  );
}
