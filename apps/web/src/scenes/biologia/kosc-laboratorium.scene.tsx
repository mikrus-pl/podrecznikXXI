/**
 * Laboratorium kości (2D, SVG) – trzy widoki jednej sceny (`widok`):
 *
 * 1. "szkielet" – szkielet człowieka od przodu z podpisanymi częściami z lekcji: czaszka, kręgosłup, klatka
 *    piersiowa (szkielet osiowy) oraz obręcz barkowa, obręcz miedniczna i kończyny. Przełącznik `podzial` barwi
 *    szkielet osiowy i szkielet obręczy z kończynami. `profil` pokazuje obok kręgosłup z boku (odcinki i cztery
 *    krzywizny – podwójne S) i przycisk „Skok z murku”: krzywizny z krążkami uginają się jak sprężyna, a prosty
 *    słup (`prosty`) przenosi wstrząs na głowę. Model ruchu jest umowny (pokazuje zasadę, nie siły).
 * 2. "kosc" – kość długa w przekroju podłużnym: trzon z istotą zbitą i jamą szpikową, nasady z istotą gąbczastą
 *    (beleczki wzdłuż linii obciążeń) i czerwonym szpikiem, chrząstka stawowa, okostna; u dziecka chrząstki
 *    nasadowe. `etap` "dziecko" / "dorosly"; przy `rosnij` przycisk „Rośnij” wydłuża kość na obu końcach
 *    (długość w proporcji do wzrostu z lekcji: 1,2 m → 1,8 m), okostna pogrubia trzon, chrząstki nasadowe
 *    na końcu kostnieją i znikają, a szpik w jamie szpikowej zmienia się z czerwonego w żółty.
 * 3. "test" – doświadczenie z lekcji na trzech jednakowych kościach: próba kontrolna (woda), kość po occie
 *    (kwas rozpuścił sole mineralne – zostaje kolagen) i kość wyprażona (ogień spalił kolagen – zostają sole).
 *    Suwak `nacisk` zgina wszystkie trzy jednakowo: kontrolna ugina się ledwo, po occie zwija się w łuk,
 *    wyprażona przy małym nacisku pęka i kruszy się. Słupki obok – skład: sole ok. 60–70%, kolagen ok. 30–40%.
 *
 * Elementy (id → YAML `parts`):
 *   szkielet: "czaszka", "kregoslup", "klatka-piersiowa", "obrecz-barkowa", "konczyny-gorne",
 *             "obrecz-miedniczna", "konczyny-dolne", "profil-kregoslupa", "krazki"
 *   kosc:     "trzon", "nasada", "istota-zbita", "istota-gabczasta", "jama-szpikowa", "szpik-czerwony",
 *             "chrzastka-stawowa", "okostna", "chrzastka-nasadowa"
 *   test:     "proba-kontrolna", "proba-ocet", "proba-ogien", "sklad"
 * Stan (`controls` / `state` / `params`):
 *   widok    ("szkielet") – "szkielet" | "kosc" | "test",
 *   podzial  (false)      – szkielet osiowy i kończyny w dwóch kolorach,
 *   profil   (false)      – kręgosłup z boku i przycisk skoku,
 *   prosty   (false)      – zamiast krzywizn prosty, sztywny słup (porównanie),
 *   etap     ("dorosly")  – "dziecko" | "dorosly" (kość długa),
 *   rosnij   (false)      – przycisk „Rośnij” i strzałki wzrostu,
 *   podpisy  (true)       – podpisy części kości długiej (wyłączone – uczeń sprawdza się, klikając),
 *   nacisk   (0)          – nacisk palców na kości w teście, 0–100 (umowne procenty).
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, mix } from "./svg-wspolne";
import { FS, Guzik, K, Napis, VB_H, VB_W, napisGuzika, pl, usePlay } from "./kosc-laboratorium-wspolne";

const VB = `0 0 ${VB_W} ${VB_H}`;
type Pt = [number, number];

export default function KoscLaboratorium() {
  const widok = String(useSceneValue("widok", "szkielet"));
  if (widok === "test") return <TestKosci />;
  if (widok === "kosc") return <KoscDluga />;
  return <Szkielet />;
}

/* ═══════════════════════════ 1. szkielet ═══════════════════════════ */

const CX = 165; // oś ciała na rysunku od przodu
const mx = (x: number) => 2 * CX - x; // odbicie lustrzane (prawa strona ciała)
const C_AX = B.accent; // szkielet osiowy
const C_AP = B.cyan; // obręcze i kończyny

/** kość jako gruba linia z jaśniejszym środkiem */
function Bone({ a, b, w, color }: { a: Pt; b: Pt; w: number; color: string }) {
  return (
    <>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={K.koscCiemna} strokeWidth={w + 2.5} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={color} strokeWidth={w} strokeLinecap="round" />
    </>
  );
}

/** podpis z linią prowadzącą do elementu */
function Label({ lines, y, to, color = B.text }: { lines: string[]; y: number; to: Pt; color?: string }) {
  const x = 296;
  return (
    <g pointerEvents="none">
      <line x1={x - 8} y1={y - 7} x2={to[0]} y2={to[1]} stroke={B.line} strokeWidth={1.6} />
      <circle cx={to[0]} cy={to[1]} r={3.2} fill={color} />
      {lines.map((l, i) => (
        <Napis key={i} x={x} y={y + i * 25} color={color} size={FS.txt} weight={i === 0 ? 600 : 400}>
          {l}
        </Napis>
      ))}
    </g>
  );
}

const RIB_W = [24, 32, 38, 42, 45, 46, 46, 44, 40, 34];

/** krzywe kręgosłupa z boku: przód = w prawo; x(y) względem osi */
const SEG = { c0: 118, c1: 174, t1: 306, l1: 372, s1: 418, k1: 434 };
function spineDx(y: number, amp: number): number {
  const s = (y0: number, y1: number) => Math.sin((Math.PI * clamp((y - y0) / (y1 - y0), 0, 1)));
  if (y < SEG.c1) return 10 * amp * s(SEG.c0, SEG.c1); // szyjny – do przodu
  if (y < SEG.t1) return -20 * amp * s(SEG.c1, SEG.t1); // piersiowy – do tyłu
  if (y < SEG.l1) return 16 * amp * s(SEG.t1, SEG.l1); // lędźwiowy – do przodu
  return -16 * amp * s(SEG.l1, SEG.k1); // krzyżowy i guziczny – do tyłu
}

function Szkielet() {
  const scene = useScene();
  const podzial = !!useSceneValue("podzial", false);
  const profil = !!useSceneValue("profil", false);
  const prosty = !!useSceneValue("prosty", false);
  const anim = scene.motion > 0;
  const play = usePlay(`${prosty}|${profil}|${scene.step}`, 2.3, anim);

  const ax = podzial ? mix(K.kosc, C_AX, 0.55) : K.kosc;
  const ap = podzial ? mix(K.kosc, C_AP, 0.55) : K.kosc;
  const lblAx = podzial ? C_AX : B.text;
  const lblAp = podzial ? C_AP : B.text;

  /* ───── skok: podskok (0–0,5 s), lądowanie i amortyzacja ───── */
  const t = play.t;
  const hop = t < 0.5 && play.faza !== "idle" ? -120 * (t / 0.5) * (1 - t / 0.5) : 0;
  const tau = t - 0.5;
  const landed = play.faza !== "idle" && tau >= 0;
  const c = landed && !prosty ? clamp(Math.exp(-3.2 * tau) * Math.sin((Math.PI * tau) / 0.28), -0.3, 1) : 0;
  const shake = landed && play.faza !== "done" ? (prosty ? 7 : 1.2) * Math.exp(-5 * tau) * Math.sin((2 * Math.PI * tau) / 0.07) : 0;
  const yBot = SEG.k1;
  const squash = (y: number) => yBot - (yBot - y) * (1 - 0.07 * c);
  const amp = prosty ? 0 : 1 + 1.1 * c;
  const X0 = 410;
  const off = hop + (prosty ? shake : 0);
  const spX = (y: number) => X0 + spineDx(y, amp);
  const spY = (y: number) => squash(y) + off;

  // kręgi: 7 szyjnych, 12 piersiowych, 5 lędźwiowych
  const verts: { y0: number; y1: number; w: number }[] = [];
  const addSeg = (a: number, b: number, n: number, w: number) => {
    const h = (b - a) / n;
    for (let i = 0; i < n; i++) verts.push({ y0: a + i * h, y1: a + (i + 1) * h, w });
  };
  addSeg(SEG.c0, SEG.c1, 7, 20);
  addSeg(SEG.c1, SEG.t1, 12, 24);
  addSeg(SEG.t1, SEG.l1, 5, 30);
  const centre: string[] = [];
  for (let y = SEG.c0; y <= SEG.l1; y += 4) centre.push(`${spX(y).toFixed(1)},${spY(y).toFixed(1)}`);
  const sacrum: Pt[] = [];
  for (let y = SEG.l1; y <= SEG.s1; y += 5) sacrum.push([spX(y), spY(y)]);
  const sacW = (y: number) => lerp(15, 6, (y - SEG.l1) / (SEG.s1 - SEG.l1));
  const sacPoly = [
    ...sacrum.map(([x, y], i) => `${(x + sacW(SEG.l1 + i * 5)).toFixed(1)},${y.toFixed(1)}`),
    ...[...sacrum].reverse().map(([x, y], i) => `${(x - sacW(SEG.s1 - i * 5)).toFixed(1)},${y.toFixed(1)}`),
  ].join(" ");
  const headY = spY(SEG.c0) - 50 + (prosty ? 0 : shake);

  const btnLabel = napisGuzika(play.faza, "Skok z murku", "Skocz jeszcze raz");

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Szkielet człowieka od przodu${profil ? " i kręgosłup z boku" : ""}.`}>
      {/* ───── szkielet od przodu ───── */}
      <SvgPart id="obrecz-barkowa" anchor={[118, 112]}>
        {/* łopatki (za żebrami) i obojczyki */}
        {[1, -1].map((s) => {
          const X = (x: number) => (s > 0 ? x : mx(x));
          return (
            <g key={s}>
              <polygon points={`${X(121)},126 ${X(147)},133 ${X(133)},198`} fill={ap} opacity={0.35} stroke={K.koscCiemna} strokeWidth={1.5} />
              <path d={`M${X(160)},129 C${X(148)},123 ${X(136)},131 ${X(119)},125`} fill="none" stroke={K.koscCiemna} strokeWidth={8} strokeLinecap="round" />
              <path d={`M${X(160)},129 C${X(148)},123 ${X(136)},131 ${X(119)},125`} fill="none" stroke={ap} strokeWidth={5.5} strokeLinecap="round" />
            </g>
          );
        })}
        {!profil && <Label lines={["obręcz barkowa"]} y={114} to={[204, 127]} color={lblAp} />}
      </SvgPart>

      <SvgPart id="kregoslup" anchor={[140, 250]}>
        <rect x={160} y={128} width={10} height={100} rx={3} fill={K.chrzastka} opacity={0.5} />
        {[0, 1, 2].map((i) => (
          <rect key={`c${i}`} x={159} y={103 + i * 7.5} width={12} height={5.5} rx={2} fill={ax} />
        ))}
        {[0, 1, 2].map((i) => (
          <rect key={`t${i}`} x={159} y={207 + i * 7} width={12} height={5.5} rx={2} fill={ax} />
        ))}
        <rect x={157} y={226} width={16} height={42} rx={3} fill={K.chrzastka} opacity={0.6} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={`l${i}`} x={156} y={227 + i * 8.2} width={18} height={6.3} rx={2.5} fill={ax} />
        ))}
        <path d="M154,269 L176,269 L165,302 Z" fill={ax} stroke={K.koscCiemna} strokeWidth={1.5} />
        <circle cx={165} cy={306} r={2.5} fill={ax} />
        {!profil && <Label lines={["kręgosłup"]} y={240} to={[174, 247]} color={lblAx} />}
      </SvgPart>

      <SvgPart id="klatka-piersiowa" anchor={[140, 175]}>
        {RIB_W.map((w, i) => {
          const y0 = 136 + i * 9.5;
          return [1, -1].map((s) => {
            const X = (x: number) => (s > 0 ? x : mx(x));
            const d = `M${X(CX - 6)},${y0} C${X(CX - w)},${y0 - 8} ${X(CX - w - 8)},${y0 + 10} ${X(CX - w + 2)},${y0 + 24}`;
            return (
              <g key={`${i}${s}`}>
                <path d={d} fill="none" stroke={K.koscCiemna} strokeWidth={5.5} strokeLinecap="round" />
                <path d={d} fill="none" stroke={ax} strokeWidth={3.5} strokeLinecap="round" />
              </g>
            );
          });
        })}
        <path d="M158,131 L172,131 L170,145 L170,203 Q165,210 160,203 L160,145 Z" fill={ax} stroke={K.koscCiemna} strokeWidth={1.5} />
        {!profil && <Label lines={["klatka piersiowa"]} y={176} to={[203, 180]} color={lblAx} />}
      </SvgPart>

      <SvgPart id="czaszka" anchor={[120, 40]}>
        <ellipse cx={CX} cy={54} rx={30} ry={31} fill={ax} stroke={K.koscCiemna} strokeWidth={1.8} />
        <path d={`M141,62 C141,82 150,98 ${CX},101 C180,98 189,82 189,62 Z`} fill={ax} stroke={K.koscCiemna} strokeWidth={1.8} />
        <ellipse cx={154} cy={61} rx={8} ry={7} fill="#1a1830" />
        <ellipse cx={176} cy={61} rx={8} ry={7} fill="#1a1830" />
        <path d={`M${CX},69 L160,80 L170,80 Z`} fill="#1a1830" />
        <line x1={152} y1={89} x2={178} y2={89} stroke={K.koscCiemna} strokeWidth={1.5} />
        {!profil && <Label lines={["czaszka"]} y={52} to={[193, 52]} color={lblAx} />}
      </SvgPart>

      <SvgPart id="obrecz-miedniczna" anchor={[118, 300]}>
        {[1, -1].map((s) => {
          const X = (x: number) => (s > 0 ? x : mx(x));
          return (
            <g key={s}>
              <path
                d={`M${X(156)},271 C${X(140)},256 ${X(118)},258 ${X(114)},274 C${X(111)},290 ${X(122)},301 ${X(129)},307 L${X(139)},319 C${X(148)},323 ${X(158)},321 ${X(163)},315 L${X(158)},300 Z`}
                fill={ap}
                stroke={K.koscCiemna}
                strokeWidth={1.8}
              />
              <ellipse cx={X(148)} cy={309} rx={5} ry={6.5} fill="#1a1830" />
            </g>
          );
        })}
        {!profil && <Label lines={["obręcz miedniczna"]} y={292} to={[200, 282]} color={lblAp} />}
      </SvgPart>

      <SvgPart id="konczyny-gorne" anchor={[80, 280]}>
        {[1, -1].map((s) => {
          const X = (x: number) => (s > 0 ? x : mx(x));
          return (
            <g key={s}>
              <Bone a={[X(116), 138]} b={[X(108), 226]} w={8} color={ap} />
              <circle cx={X(117)} cy={132} r={9} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              <circle cx={X(108)} cy={230} r={6} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              <Bone a={[X(112), 236]} b={[X(106), 304]} w={4.5} color={ap} />
              <Bone a={[X(103), 236]} b={[X(98), 302]} w={4.5} color={ap} />
              <ellipse cx={X(102)} cy={313} rx={9} ry={7} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              {[0, 1, 2, 3].map((f) => (
                <Bone key={f} a={[X(96 + f * 4.5), 321]} b={[X(93 + f * 6), 354 + (f === 0 || f === 3 ? -5 : 0)]} w={2.6} color={ap} />
              ))}
              <Bone a={[X(110), 318]} b={[X(118), 338]} w={2.8} color={ap} />
            </g>
          );
        })}
        {!profil && <Label lines={["kończyna górna"]} y={346} to={[232, 336]} color={lblAp} />}
      </SvgPart>

      <SvgPart id="konczyny-dolne" anchor={[100, 470]}>
        {[1, -1].map((s) => {
          const X = (x: number) => (s > 0 ? x : mx(x));
          return (
            <g key={s}>
              <Bone a={[X(129), 304]} b={[X(149), 412]} w={10} color={ap} />
              <circle cx={X(139)} cy={294} r={8} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              <line x1={X(139)} y1={294} x2={X(128)} y2={303} stroke={ap} strokeWidth={8} strokeLinecap="round" />
              <ellipse cx={X(150)} cy={419} rx={12} ry={7} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              <ellipse cx={X(151)} cy={412} rx={6} ry={8} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
              <Bone a={[X(141), 430]} b={[X(144), 544]} w={3.6} color={ap} />
              <Bone a={[X(152), 427]} b={[X(155), 546]} w={9} color={ap} />
              <path d={`M${X(140)},549 L${X(164)},549 L${X(170)},573 L${X(134)},573 Z`} fill={ap} stroke={K.koscCiemna} strokeWidth={1.5} />
            </g>
          );
        })}
        {!profil && <Label lines={["kończyna dolna"]} y={472} to={[186, 478]} color={lblAp} />}
      </SvgPart>

      {/* legenda podziału */}
      {podzial && !profil && (
        <g pointerEvents="none">
          <rect x={292} y={524} width={18} height={18} rx={4} fill={mix(K.kosc, C_AX, 0.55)} />
          <Napis x={320} y={540} color={C_AX} size={FS.small}>
            szkielet osiowy
          </Napis>
          <rect x={292} y={556} width={18} height={18} rx={4} fill={mix(K.kosc, C_AP, 0.55)} />
          <Napis x={320} y={572} color={C_AP} size={FS.small}>
            obręcze i kończyny
          </Napis>
        </g>
      )}

      {/* ───── kręgosłup z boku ───── */}
      {profil && (
        <>
          <line x1={300} y1={18} x2={300} y2={584} stroke={B.line} strokeWidth={1.5} />
          <Napis x={590} y={30} anchor="end" size={FS.small} color={B.dim}>
            przód →
          </Napis>
          {/* krążki międzykręgowe – tło kolumny (między kręgami) */}
          <SvgPart id="krazki" anchor={[372, 150]}>
            <polyline points={centre.join(" ")} fill="none" stroke={K.chrzastka} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
          </SvgPart>
          <SvgPart id="profil-kregoslupa" anchor={[350, 250]}>
            {/* zarys głowy z boku (twarz w prawo) */}
            <path
              d={`M${X0 - 34},${headY + 18} A40,40 0 1,1 ${X0 + 40},${headY + 10} L${X0 + 52},${headY + 28} L${X0 + 43},${headY + 33} L${X0 + 46},${headY + 48} Q${X0 + 38},${headY + 60} ${X0 + 16},${headY + 56}`}
              fill="rgba(255,255,255,0.04)"
              stroke={B.dim}
              strokeWidth={2}
            />
            {verts.map((v, i) => {
              const ym = (v.y0 + v.y1) / 2;
              const x = spX(ym);
              const y = spY(ym);
              const dy = (spY(v.y1) - spY(v.y0)) * 0.78;
              const dx = spX(v.y1) - spX(v.y0);
              const ang = (Math.atan2(dx, spY(v.y1) - spY(v.y0)) * 180) / Math.PI;
              return (
                <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-ang).toFixed(1)})`}>
                  <rect x={-v.w / 2} y={-dy / 2} width={v.w} height={dy} rx={3} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.2} />
                  {/* wyrostek kolczysty – do tyłu */}
                  <line x1={-v.w / 2} y1={0} x2={-v.w / 2 - 9} y2={4} stroke={K.koscCien} strokeWidth={3} strokeLinecap="round" />
                </g>
              );
            })}
            <polygon points={sacPoly} fill={K.kosc} stroke={K.koscCiemna} strokeWidth={1.2} />
            {[0, 1, 2, 3].map((i) => {
              const y = SEG.s1 + 3 + i * 4.5;
              return <circle key={i} cx={spX(y)} cy={spY(y)} r={2.6 - i * 0.3} fill={K.kosc} />;
            })}
          </SvgPart>
          {/* odcinki */}
          {(
            [
              ["szyjny", (SEG.c0 + SEG.c1) / 2],
              ["piersiowy", (SEG.c1 + SEG.t1) / 2],
              ["lędźwiowy", (SEG.t1 + SEG.l1) / 2],
              ["krzyżowy", (SEG.l1 + SEG.s1) / 2],
              ["guziczny", SEG.k1 + 6],
            ] as [string, number][]
          ).map(([n, y]) => (
            <g key={n} pointerEvents="none">
              <line x1={spX(y) + 22} y1={spY(y)} x2={466} y2={y} stroke={B.line} strokeWidth={1.4} />
              <Napis x={472} y={y + 8} size={FS.small} color={B.muted}>
                {n}
              </Napis>
            </g>
          ))}
          {/* wstrząs od stóp */}
          {landed && tau < 0.6 && play.faza !== "done" && (
            <g pointerEvents="none" opacity={1 - tau / 0.6}>
              <line x1={X0 - 16} y1={500} x2={X0 - 16} y2={458} stroke={B.pink} strokeWidth={4} strokeLinecap="round" />
              <path d={`M${X0 - 26},462 L${X0 - 16},448 L${X0 - 6},462`} fill="none" stroke={B.pink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
          <g pointerEvents="none">
            <Napis x={312} y={478} size={FS.small} color={B.muted}>
              {prosty ? "prosty, sztywny słup" : "krzywizny + krążki"}
            </Napis>
            {landed && (
              <Napis x={312} y={506} size={FS.small} weight={700} color={prosty ? B.pink : B.accent}>
                {prosty ? "wstrząs idzie do głowy!" : "amortyzują wstrząs"}
              </Napis>
            )}
          </g>
          <Guzik x={312} y={524} w={276} label={btnLabel} onClick={play.toggle} />
        </>
      )}
    </SvgStage>
  );
}

/* ═══════════════════════════ 2. kość długa ═══════════════════════════ */

/** podpis, który można ukryć (uczeń sprawdza się bez podpisów) */
function Lbl({ show, ...props }: Parameters<typeof Napis>[0] & { show: boolean }) {
  return show ? <Napis {...props} /> : null;
}

function KoscDluga() {
  const scene = useScene();
  const etap = String(useSceneValue("etap", "dorosly"));
  const rosnij = !!useSceneValue("rosnij", false);
  const podpisy = useSceneValue<boolean>("podpisy", true) !== false;
  const anim = scene.motion > 0;
  const DUR = 4.5;
  const play = usePlay(`${etap}|${scene.step}`, DUR, anim);
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  // koniec wzrostu – kontrolka `etap` przechodzi na „dorosły” (zdarzenie, nie efekt zależny od `etap`)
  const faza = play.faza;
  const etapRef = useRef(etap);
  etapRef.current = etap;
  useEffect(() => {
    if (faza === "done" && etapRef.current === "dziecko") setValue.current("etap", "dorosly");
  }, [faza]);

  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const dorosly = etap !== "dziecko";
  const g = dorosly ? 1 : play.faza === "idle" ? 0 : smooth(play.t / DUR);
  const growing = !dorosly && (play.faza === "run" || play.faza === "pause");

  /* ───── wymiary ───── */
  const CXB = 300;
  const len = lerp(347, 520, g);
  const top = 300 - len / 2;
  const bot = 300 + len / 2;
  const eh = lerp(64, 92, g); // wysokość nasady
  const mh = lerp(40, 58, g); // przejście nasady w trzon
  const sw = lerp(24, 33, g); // połowa szerokości trzonu
  const cw = lerp(14, 17, g); // połowa szerokości jamy szpikowej
  const ew = lerp(50, 66, g); // połowa szerokości nasady
  const plate = 8 * (1 - smooth(clamp((g - 0.82) / 0.18, 0, 1))); // chrząstka nasadowa
  const marrow = mix(K.szpikCz, K.szpikZo, smooth(clamp((g - 0.35) / 0.6, 0, 1)));
  const height = lerp(1.2, 1.8, g);

  // zarys prawej połowy (od góry do dołu), lewa – lustrzanie
  const half = (s: 1 | -1) => {
    const X = (dx: number) => CXB + s * dx;
    return [
      `C${X(ew * 0.62)},${top} ${X(ew)},${top + eh * 0.18} ${X(ew)},${top + eh * 0.55}`,
      `C${X(ew)},${top + eh * 0.85} ${X(ew - 4)},${top + eh} ${X(ew - 8)},${top + eh + 4}`,
      `C${X(sw + 4)},${top + eh + mh * 0.5} ${X(sw)},${top + eh + mh * 0.75} ${X(sw)},${top + eh + mh}`,
      `L${X(sw)},${bot - eh - mh}`,
      `C${X(sw)},${bot - eh - mh * 0.75} ${X(sw + 4)},${bot - eh - mh * 0.5} ${X(ew - 8)},${bot - eh - 4}`,
      `C${X(ew - 4)},${bot - eh} ${X(ew)},${bot - eh * 0.85} ${X(ew)},${bot - eh * 0.55}`,
      `C${X(ew)},${bot - eh * 0.18} ${X(ew * 0.62)},${bot} ${CXB},${bot}`,
    ].join(" ");
  };
  const outline = `M${CXB},${top} ${half(1)} M${CXB},${top} ${half(-1)}`;
  // zamknięty kontur do przycinania (prawa połowa w dół, lewa w górę)
  const rev = (s: 1 | -1) => {
    const X = (dx: number) => CXB + s * dx;
    return [
      `C${X(ew * 0.62)},${bot} ${X(ew)},${bot - eh * 0.18} ${X(ew)},${bot - eh * 0.55}`,
      `C${X(ew)},${bot - eh * 0.85} ${X(ew - 4)},${bot - eh} ${X(ew - 8)},${bot - eh - 4}`,
      `C${X(sw + 4)},${bot - eh - mh * 0.5} ${X(sw)},${bot - eh - mh * 0.75} ${X(sw)},${bot - eh - mh}`,
      `L${X(sw)},${top + eh + mh}`,
      `C${X(sw)},${top + eh + mh * 0.75} ${X(sw + 4)},${top + eh + mh * 0.5} ${X(ew - 8)},${top + eh + 4}`,
      `C${X(ew - 4)},${top + eh} ${X(ew)},${top + eh * 0.85} ${X(ew)},${top + eh * 0.55}`,
      `C${X(ew)},${top + eh * 0.18} ${X(ew * 0.62)},${top} ${CXB},${top}`,
    ].join(" ");
  };
  const closed = `M${CXB},${top} ${half(1)} ${rev(-1)} Z`;

  // beleczki istoty gąbczastej – łuki wzdłuż linii obciążeń, od powierzchni stawowej do ściany trzonu
  const trab = (end: "top" | "bot") => {
    const sgn = end === "top" ? 1 : -1;
    const y0 = end === "top" ? top : bot;
    const yS = y0 + sgn * (eh + mh + 6);
    const out: string[] = [];
    for (let i = -4; i <= 4; i++) {
      const xs = CXB + (i / 4.6) * ew * 0.92;
      const xe = CXB + (i >= 0 ? 1 : -1) * (sw - 6);
      out.push(`M${xs},${y0 + sgn * 6} Q${xs + (xe - xs) * 0.15},${y0 + sgn * eh * 0.9} ${xe},${yS}`);
    }
    for (let j = 1; j <= 4; j++) {
      const yy = y0 + sgn * (eh * 0.24 * j);
      const wj = ew * (1 - 0.04 * j) - (j === 4 ? 8 : 0);
      out.push(`M${CXB - wj},${yy + sgn * 6} Q${CXB},${yy - sgn * 16} ${CXB + wj},${yy + sgn * 6}`);
    }
    return out.join(" ");
  };

  const cavTop = top + eh + mh - 4;
  const cavBot = bot - eh - mh + 4;
  const Lx = 222; // prawa krawędź podpisów po lewej
  const Rx = 378; // lewa krawędź podpisów po prawej
  const lead = (x1: number, y1: number, x2: number, y2: number) => (podpisy ? <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={B.line} strokeWidth={1.6} /> : null);
  const dot = (x: number, y: number, c: string = B.text) => (podpisy ? <circle cx={x} cy={y} r={3.2} fill={c} /> : null);

  const btnLabel = dorosly ? "Znów dziecko" : napisGuzika(play.faza, "Rośnij", "Rośnij");
  const onBtn = () => {
    if (dorosly) setValue.current("etap", "dziecko");
    else play.toggle();
  };

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Kość długa w przekroju podłużnym – ${dorosly ? "dorosły" : "dziecko"}.`}>
      <defs>
        <clipPath id={`kk-${uid}`}>
          <path d={closed} />
        </clipPath>
      </defs>

      {/* istota gąbczasta z czerwonym szpikiem (nasady) – tło całej kości */}
      <SvgPart id="szpik-czerwony" anchor={[CXB - ew * 0.4, bot - eh * 0.5]}>
        <path d={closed} fill={K.szpikCz} opacity={0.75} />
      </SvgPart>
      <SvgPart id="istota-gabczasta" anchor={[CXB + ew * 0.4, bot - eh * 0.55]}>
        <g clipPath={`url(#kk-${uid})`}>
          <path d={`${trab("top")} ${trab("bot")}`} fill="none" stroke={K.kosc} strokeWidth={3.2} strokeLinecap="round" />
        </g>
        {lead(Rx - 6, top + eh * 0.62 - 7, CXB + ew * 0.55, top + eh * 0.62)}
        {dot(CXB + ew * 0.55, top + eh * 0.62)}
        <Lbl show={podpisy} x={Rx} y={top + eh * 0.62} color={B.text} weight={600}>
          istota gąbczasta
        </Lbl>
        <Lbl show={podpisy} x={Rx} y={top + eh * 0.62 + 25} size={FS.small}>
          + czerwony szpik
        </Lbl>
      </SvgPart>

      {/* istota zbita – ściany trzonu i cienka warstwa wokół nasad */}
      <SvgPart id="istota-zbita" anchor={[CXB + sw + 18, 300]}>
        <path d={outline} fill="none" stroke={K.kosc} strokeWidth={5} />
        <rect x={CXB - sw} y={top + eh + mh * 0.35} width={sw - cw} height={bot - top - 2 * (eh + mh * 0.35)} fill={K.kosc} />
        <rect x={CXB + cw} y={top + eh + mh * 0.35} width={sw - cw} height={bot - top - 2 * (eh + mh * 0.35)} fill={K.kosc} />
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={CXB + cw + (sw - cw) * f} x2={CXB + cw + (sw - cw) * f} y1={top + eh + mh} y2={bot - eh - mh} stroke={K.koscCien} strokeWidth={1} opacity={0.6} />
        ))}
        {lead(Rx - 6, 248 - 7, CXB + sw - 4, 248)}
        {dot(CXB + sw - 4, 248)}
        <Lbl show={podpisy} x={Rx} y={248} color={B.text} weight={600}>
          istota zbita
        </Lbl>
      </SvgPart>

      <SvgPart id="jama-szpikowa" anchor={[CXB, 380]}>
        <rect x={CXB - cw} y={cavTop} width={cw * 2} height={cavBot - cavTop} rx={cw} fill={marrow} />
        {lead(Rx - 6, 330 - 7, CXB + cw * 0.4, 336)}
        {dot(CXB + cw * 0.4, 336)}
        <Lbl show={podpisy} x={Rx} y={330} color={B.text} weight={600}>
          jama szpikowa
        </Lbl>
        <Lbl show={podpisy} x={Rx} y={355} size={FS.small}>
          {g > 0.7 ? "(żółty szpik)" : "(czerwony szpik)"}
        </Lbl>
      </SvgPart>

      <SvgPart id="chrzastka-stawowa" anchor={[CXB + ew * 0.3, top - 2]}>
        {[top, bot].map((y0, i) => {
          const sg = i === 0 ? 1 : -1;
          return (
            <path
              key={i}
              d={`M${CXB - ew * 0.9},${y0 + sg * eh * 0.32} C${CXB - ew * 0.6},${y0 - sg * 3} ${CXB + ew * 0.6},${y0 - sg * 3} ${CXB + ew * 0.9},${y0 + sg * eh * 0.32}`}
              fill="none"
              stroke={K.chrzastka}
              strokeWidth={8}
              strokeLinecap="round"
            />
          );
        })}
        {lead(Rx - 6, top + 4 - 7, CXB + ew * 0.62, top + 6)}
        {dot(CXB + ew * 0.62, top + 6)}
        <Lbl show={podpisy} x={Rx} y={top + 4} color={B.text} weight={600}>
          chrząstka stawowa
        </Lbl>
      </SvgPart>

      {plate > 0.4 && (
        <SvgPart id="chrzastka-nasadowa" anchor={[CXB, top + eh]}>
          {[top + eh, bot - eh].map((y, i) => (
            <g key={i} clipPath={`url(#kk-${uid})`}>
              <rect x={CXB - ew} y={y - plate / 2} width={ew * 2} height={plate} fill={K.chrzastka} />
              {growing &&
                Array.from({ length: 9 }, (_, k) => (
                  <line key={k} x1={CXB - ew + 10 + k * ((ew * 2 - 20) / 8)} x2={CXB - ew + 10 + k * ((ew * 2 - 20) / 8)} y1={y - plate / 2} y2={y + plate / 2} stroke="#6f8fb3" strokeWidth={1.4} />
                ))}
            </g>
          ))}
          {lead(Lx + 6, top + eh - 7, CXB - ew + 10, top + eh)}
          {dot(CXB - ew + 10, top + eh, K.chrzastka)}
          <Lbl show={podpisy} x={Lx} y={top + eh} anchor="end" color={K.chrzastka} weight={600}>
            chrząstka
          </Lbl>
          <Lbl show={podpisy} x={Lx} y={top + eh + 25} anchor="end" color={K.chrzastka} weight={600}>
            nasadowa
          </Lbl>
        </SvgPart>
      )}

      <SvgPart id="okostna" anchor={[CXB - sw - 22, 420]}>
        {[1, -1].map((s) => (
          <g key={s}>
            <line x1={CXB + s * (sw + 3)} x2={CXB + s * (sw + 3)} y1={top + eh + mh} y2={bot - eh - mh} stroke={K.okostna} strokeWidth={3.5} />
            <path
              d={`M${CXB + s * (ew - 4)},${top + eh + 8} C${CXB + s * (sw + 8)},${top + eh + mh * 0.5} ${CXB + s * (sw + 3)},${top + eh + mh * 0.75} ${CXB + s * (sw + 3)},${top + eh + mh}`}
              fill="none"
              stroke={K.okostna}
              strokeWidth={3.5}
            />
            <path
              d={`M${CXB + s * (ew - 4)},${bot - eh - 8} C${CXB + s * (sw + 8)},${bot - eh - mh * 0.5} ${CXB + s * (sw + 3)},${bot - eh - mh * 0.75} ${CXB + s * (sw + 3)},${bot - eh - mh}`}
              fill="none"
              stroke={K.okostna}
              strokeWidth={3.5}
            />
          </g>
        ))}
        {/* naczynie krwionośne wnikające przez okostnę */}
        <path d={`M${CXB - sw - 26},${300} C${CXB - sw - 12},${304} ${CXB - sw - 4},${312} ${CXB - cw},${322}`} fill="none" stroke={K.tlen} strokeWidth={2.5} />
        {lead(Lx + 6, 398 - 7, CXB - sw - 3, 404)}
        {dot(CXB - sw - 3, 404, K.okostna)}
        <Lbl show={podpisy} x={Lx} y={398} anchor="end" color={K.okostna} weight={600}>
          okostna
        </Lbl>
      </SvgPart>

      {/* trzon i nasada – podpisy po lewej */}
      <SvgPart id="nasada" anchor={[CXB - ew * 0.45, top + eh * 0.55]}>
        <rect x={Lx - 90} y={top} width={CXB - ew - 8 - (Lx - 90)} height={eh} fill="transparent" />
        <path d={`M${CXB - ew - 12},${top + 4} L${CXB - ew - 18},${top + 4} L${CXB - ew - 18},${top + eh} L${CXB - ew - 12},${top + eh}`} fill="none" stroke={B.muted} strokeWidth={2} />
        <Lbl show={podpisy} x={Lx} y={top + eh * 0.4 + 8} anchor="end" color={B.text} weight={600}>
          nasada
        </Lbl>
      </SvgPart>
      <SvgPart id="trzon" anchor={[CXB - sw - 30, 250]}>
        <rect x={Lx - 90} y={top + eh + mh} width={CXB - sw - 8 - (Lx - 90)} height={bot - top - 2 * (eh + mh)} fill="transparent" />
        <path
          d={`M${CXB - sw - 14},${top + eh + mh} L${CXB - sw - 20},${top + eh + mh} L${CXB - sw - 20},${bot - eh - mh} L${CXB - sw - 14},${bot - eh - mh}`}
          fill="none"
          stroke={B.muted}
          strokeWidth={2}
        />
        <Lbl show={podpisy} x={Lx} y={300} anchor="end" color={B.text} weight={600}>
          trzon
        </Lbl>
      </SvgPart>

      {/* wzrost */}
      {rosnij && (
        <g pointerEvents="none">
          {!dorosly &&
            [top - 14, bot + 14].map((y, i) => {
              const s = i === 0 ? -1 : 1;
              return (
                <path
                  key={i}
                  d={`M${CXB - 12},${y} L${CXB},${y + s * 14} L${CXB + 12},${y} M${CXB},${y + s * 14} L${CXB},${y - s * 6}`}
                  fill="none"
                  stroke={B.accent}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={growing || play.faza === "idle" ? 0.9 : 0}
                />
              );
            })}
          <Napis x={20} y={478} size={FS.small} color={B.muted}>
            wzrost ciała
          </Napis>
          <Napis x={20} y={510} size={FS.big} weight={700} color={B.text}>
            {`ok. ${pl(height, 1)} m`}
          </Napis>
        </g>
      )}
      {/* przycisk poza grupą z pointerEvents="none" – inaczej nie da się go kliknąć myszą */}
      {rosnij && <Guzik x={14} y={526} w={180} label={btnLabel} onClick={onBtn} fs={FS.small} />}
    </SvgStage>
  );
}

/* ═══════════════════════════ 3. test kości ═══════════════════════════ */

type Proba = "kontrolna" | "ocet" | "ogien";
const PROBY: { id: Proba; part: string; title: string; sole: boolean; kolagen: boolean; max: number }[] = [
  { id: "kontrolna", part: "proba-kontrolna", title: "kontrolna – woda", sole: true, kolagen: true, max: 8 },
  { id: "ocet", part: "proba-ocet", title: "badawcza 1 – ocet", sole: false, kolagen: true, max: 160 },
  { id: "ogien", part: "proba-ogien", title: "badawcza 2 – ogień", sole: true, kolagen: false, max: 2 },
];
const PROG = 25; // od tego nacisku wyprażona kość pęka
const LB = 220; // długość kości na rysunku

/** środek kości wygiętej w łuk o kącie środkowym `th` (stopnie) w punkcie s ∈ [−LB/2, LB/2] */
function arcPoint(s: number, th: number): { p: Pt; n: Pt } {
  const k = (th * Math.PI) / 180 / LB;
  if (Math.abs(k) < 1e-6) return { p: [s, 0], n: [0, 1] };
  return { p: [Math.sin(k * s) / k, (1 - Math.cos(k * s)) / k], n: [-Math.sin(k * s), Math.cos(k * s)] };
}
/** połowa grubości kości: wąski trzon, szersze nasady */
function boneW(s: number) {
  const u = Math.abs(s) / (LB / 2);
  return 8 + 9 * smooth(clamp((u - 0.68) / 0.22, 0, 1));
}
/** kontur kości (wycinek s0…s1), przesunięty o (ox, oy) i obrócony o `rot` stopni wokół (cx, cy) */
function boneOutline(th: number, s0: number, s1: number): string {
  const top: string[] = [];
  const btm: string[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const s = lerp(s0, s1, i / N);
    const { p, n } = arcPoint(s, th);
    const w = boneW(s);
    top.push(`${(p[0] - n[0] * w).toFixed(1)},${(p[1] - n[1] * w).toFixed(1)}`);
    btm.push(`${(p[0] + n[0] * w).toFixed(1)},${(p[1] + n[1] * w).toFixed(1)}`);
  }
  return `M${top.join(" L")} L${btm.reverse().join(" L")} Z`;
}

function Arrow({ from, to, color }: { from: Pt; to: Pt; color: string }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const L = Math.hypot(dx, dy);
  if (L < 4) return null;
  const ux = dx / L;
  const uy = dy / L;
  const h = Math.min(10, L * 0.5);
  return (
    <g pointerEvents="none">
      <line x1={from[0]} y1={from[1]} x2={to[0] - ux * h * 0.6} y2={to[1] - uy * h * 0.6} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
      <path d={`M${to[0]},${to[1]} L${to[0] - ux * h - uy * h * 0.6},${to[1] - uy * h + ux * h * 0.6} L${to[0] - ux * h + uy * h * 0.6},${to[1] - uy * h - ux * h * 0.6} Z`} fill={color} />
    </g>
  );
}

function Icon({ id, x, y }: { id: Proba; x: number; y: number }) {
  if (id === "ogien")
    return (
      <g pointerEvents="none">
        <path d={`M${x + 26},${y + 70} L${x + 58},${y + 70} L${x + 52},${y + 100} L${x + 32},${y + 100} Z`} fill="#3a3550" stroke={B.line} strokeWidth={2} />
        <path d={`M${x + 42},${y + 66} C${x + 22},${y + 50} ${x + 36},${y + 34} ${x + 40},${y + 18} C${x + 48},${y + 34} ${x + 62},${y + 46} ${x + 42},${y + 66} Z`} fill={B.sun} opacity={0.85} />
        <path d={`M${x + 42},${y + 64} C${x + 34},${y + 54} ${x + 40},${y + 46} ${x + 42},${y + 38} C${x + 46},${y + 48} ${x + 50},${y + 56} ${x + 42},${y + 64} Z`} fill={B.pink} opacity={0.8} />
      </g>
    );
  const liquid = id === "ocet" ? "rgba(236,195,90,0.32)" : "rgba(111,205,230,0.3)";
  return (
    <g pointerEvents="none">
      <rect x={x + 16} y={y + 22} width={52} height={10} rx={3} fill="#4a4660" />
      <path d={`M${x + 12},${y + 34} L${x + 72},${y + 34} L${x + 72},${y + 96} Q${x + 72},${y + 104} ${x + 64},${y + 104} L${x + 20},${y + 104} Q${x + 12},${y + 104} ${x + 12},${y + 96} Z`} fill="rgba(255,255,255,0.05)" stroke={B.line} strokeWidth={2} />
      <path d={`M${x + 14},${y + 52} L${x + 70},${y + 52} L${x + 70},${y + 96} Q${x + 70},${y + 102} ${x + 64},${y + 102} L${x + 20},${y + 102} Q${x + 14},${y + 102} ${x + 14},${y + 96} Z`} fill={liquid} />
      {id === "ocet" && [0, 1, 2, 3].map((i) => <circle key={i} cx={x + 26 + i * 11} cy={y + 64 + (i % 2) * 16} r={2.6} fill="none" stroke={B.sun} strokeWidth={1.4} opacity={0.8} />)}
    </g>
  );
}

function TestKosci() {
  const scene = useScene();
  const n = clamp(Number(useSceneValue<number>("nacisk", 0)), 0, 100);
  // wyprażona kość po pęknięciu zostaje pęknięta, aż uczeń weźmie nową (albo zmieni się krok)
  const [peknieta, setPeknieta] = useState(false);
  const [stepSeen, setStepSeen] = useState(scene.step);
  if (stepSeen !== scene.step) {
    setStepSeen(scene.step);
    setPeknieta(false);
  }
  const broken = peknieta || n >= PROG;
  useEffect(() => {
    if (n >= PROG) setPeknieta(true);
  }, [n]);
  const crumbs = useMemo(() => {
    const r = seeded(7);
    return Array.from({ length: 16 }, () => ({ x: (r() - 0.5) * 150, y: r() * 16, s: 2 + r() * 3.5, a: r() * 180 }));
  }, []);

  const ROW = 196;
  const C0 = 300; // środek kości (x)

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Test trzech kości, nacisk ${Math.round(n)} procent.${broken ? " Wyprażona kość pękła." : ""}`}>
      {PROBY.map((p, r) => {
        const y0 = 6 + r * ROW;
        const cy = y0 + 98;
        const th = p.id === "ogien" ? (broken ? 0 : (p.max * Math.min(n, PROG)) / PROG) : (p.max * n) / 100;
        // pionowe wyśrodkowanie łuku
        const sag = arcPoint(LB / 2, th).p[1];
        const oy = cy - sag / 2;
        const T = (q: Pt): Pt => [C0 + q[0], oy + q[1]];
        const fill = p.id === "ocet" ? "#d7bf8c" : p.id === "ogien" ? "#f1eee8" : K.kosc;
        const stroke = p.id === "ocet" ? "#9c8550" : p.id === "ogien" ? "#a7a39a" : K.koscCiemna;
        const f = (n / 100) * 30 + 6;
        let result: string;
        let resColor: string = B.muted;
        if (n === 0 && !broken) result = "jeszcze nie zginamy";
        else if (p.id === "kontrolna") result = "twarda i lekko sprężysta";
        else if (p.id === "ocet") result = n > 45 ? "zgina się w łuk jak guma" : "giętka – łatwo się zgina";
        else result = broken ? "pękła i kruszy się jak kreda" : "sztywna – ani drgnie";
        if (p.id === "ocet" && n > 0) resColor = B.text;
        if (p.id === "ogien" && broken) resColor = B.pink;
        return (
          <SvgPart key={p.id} id={p.part} anchor={[30, y0 + 30]}>
            <rect x={6} y={y0} width={588} height={ROW - 10} rx={18} fill={B.panel} stroke={B.line} />
            <Napis x={22} y={y0 + 32} color={B.text} weight={600}>
              {`próba ${p.title}`}
            </Napis>
            <Icon id={p.id} x={14} y={y0 + 40} />
            {/* kość */}
            {p.id === "ogien" && broken ? (
              <g>
                {(
                  [
                    [-LB / 2, -32, -9, -10, 6],
                    [-32 + 4, 24, 0, 4, -3],
                    [24 + 4, LB / 2, 11, 12, 7],
                  ] as [number, number, number, number, number][]
                ).map(([s0, s1, dx, dy, rot], i) => (
                  <path
                    key={i}
                    d={boneOutline(0, s0, s1)}
                    transform={`translate(${C0 + dx} ${cy + dy}) rotate(${rot} ${(s0 + s1) / 2} 0)`}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={1.6}
                  />
                ))}
                {crumbs.map((c, i) => (
                  <rect key={i} x={C0 + c.x} y={cy + 26 + c.y} width={c.s} height={c.s} transform={`rotate(${c.a} ${C0 + c.x} ${cy + 26 + c.y})`} fill={fill} opacity={0.9} />
                ))}
              </g>
            ) : (
              <g transform={`translate(${C0} ${oy})`}>
                <path d={boneOutline(th, -LB / 2, LB / 2)} fill={fill} stroke={stroke} strokeWidth={1.6} opacity={p.id === "ocet" ? 0.92 : 1} />
                {p.id === "ogien" && [-60, -10, 40, 75].map((s) => <circle key={s} cx={s} cy={-2 + (s % 3)} r={3} fill="#c9c4b8" opacity={0.7} />)}
              </g>
            )}
            {/* nacisk palców: końce w dół, środek w górę */}
            {n > 0 && !(p.id === "ogien" && broken) && (
              <>
                {[-1, 1].map((sg) => {
                  const q = arcPoint(sg * (LB / 2 - 14), th);
                  const w = boneW(sg * (LB / 2 - 14));
                  const tip = T([q.p[0] - q.n[0] * w, q.p[1] - q.n[1] * w]);
                  return <Arrow key={sg} from={[tip[0] - q.n[0] * f, tip[1] - q.n[1] * f]} to={tip} color={B.accent} />;
                })}
                <Arrow from={[C0, oy + 8 + f + 4]} to={[C0, oy + 9]} color={B.accent} />
              </>
            )}
            <Napis x={C0} y={y0 + ROW - 22} anchor="middle" size={FS.small} color={resColor} weight={resColor === B.muted ? 400 : 700}>
              {result}
            </Napis>
            {p.id === "ogien" && peknieta && n < PROG && (
              <Guzik x={440} y={y0 + 6} w={146} h={42} label="Nowa kość" fs={FS.small} subtle onClick={() => setPeknieta(false)} />
            )}
          </SvgPart>
        );
      })}
      {/* skład każdej kości */}
      <SvgPart id="sklad" anchor={[556, 36]}>
        {PROBY.map((p, r) => (
          <SkladBar key={p.id} x={470} y={6 + r * ROW + 52} sole={p.sole} kolagen={p.kolagen} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/** słupek składu kości: kolagen (ok. 30–40%) nad solami mineralnymi (ok. 60–70%) */
function SkladBar({ x, y, sole, kolagen }: { x: number; y: number; sole: boolean; kolagen: boolean }) {
  const H = 100;
  const hk = H * 0.35;
  const hs = H - hk;
  const seg = (yy: number, h: number, on: boolean, c: string, name: string): ReactNode => (
    <g>
      <rect x={x} y={yy} width={30} height={h} rx={5} fill={on ? c : "transparent"} fillOpacity={on ? 0.85 : 0} stroke={on ? c : B.dim} strokeWidth={2} strokeDasharray={on ? undefined : "5 4"} />
      <Napis x={x + 40} y={yy + h / 2 + 7} size={FS.small} color={on ? c : B.dim}>
        {name}
      </Napis>
      {!on && <line x1={x + 38} x2={x + 40 + name.length * 11.2} y1={yy + h / 2} y2={yy + h / 2} stroke={B.dim} strokeWidth={2} />}
    </g>
  );
  return (
    <g>
      {seg(y, hk - 2, kolagen, K.kolagen, "kolagen")}
      {seg(y + hk + 2, hs - 2, sole, K.sole, "sole")}
    </g>
  );
}
