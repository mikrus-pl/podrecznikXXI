/**
 * Cena, ilość, wartość – zgrana trójka (SVG, kl. IV).
 *
 * Tryb „trojka”: rząd jednakowych towarów, pod każdym metka z ceną jednej sztuki i stos monet po 1 zł
 * (tyle monet, ile kosztuje sztuka; pół monety = 50 gr). Na dole pasek wartości na stałej podziałce 0–100 zł,
 * złożony z kawałków – jeden kawałek na jedną sztukę. Nad wszystkim wzór z liczbami.
 * Kolory: ilość – niebieski, cena – złoty (moneta), wartość – akcent (te same w scenach `paragon`, `tabela-proporcji`).
 * „Zakryj” chowa jedną z trzech liczb; przycisk „Oblicz” odsłania ją działaniem odwrotnym:
 *   zakryta cena  → pasek wartości tnie się na `ilosc` równych kawałków (wartość : ilość = cena),
 *   zakryta ilość → pasek tnie się na kawałki po `cena` zł i pod każdym staje towar (wartość : cena = ilość),
 *   zakryta wartość → pasek wypełnia się dopiero po obliczeniu (ilość · cena = wartość).
 *
 * Tryb „oferty”: dwa rzędy jednej oferty pod drugim na wspólnej podziałce złotych. Pasek = cena całego zakupu;
 * „podziel” tnie go na równe kawałki – kawałek to cena jednej sztuki (złoty napis pod paskiem), tańsza oferta w akcencie.
 *   oferta "zeszyty"   – A: 4 zeszyty za 20 zł, B: 6 zeszytów za 24 zł,
 *   oferta "dlugopisy" – pojedynczo 3 · 4 zł = 12 zł, zestaw 3 długopisy za 15 zł,
 *   oferta "soki"      – „2+1 gratis” (2 · 9 zł za 3 soki) kontra rabat 2 zł na każdym soku (3 · 7 zł).
 *
 * Elementy (id → YAML `parts`): trojka – "towary", "metka", "monety", "wartosc", "wzor";
 *   oferty – "oferta-a", "oferta-b", "kawalek", "werdykt".
 * Stan (`params` / `controls` / `state`): tryb ("trojka" | "oferty"), towar ("woda" | "jablka" | "bulki" | "zeszyty"),
 *   ilosc (1–10), cena (0,5–10 zł, co 0,5), zakryj ("" | "wartosc" | "cena" | "ilosc"), odkryj (bool – liczba już obliczona),
 *   oferta ("zeszyty" | "dlugopisy" | "soki"), podziel (bool – pokaż cenę jednej sztuki), werdykt (bool – porównanie).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { CENA, CiwCss, DARK, ILOSC, type Ikona, Moneta, Przycisk, Towar, WARTOSC, Wzor, fit, gr, zl } from "./cena-ilosc-wartosc-wspolne";

const H = 440;

const TOWARY: Record<string, { ikona: Ikona; jedn: string; nazwa: string }> = {
  woda: { ikona: "woda", jedn: "szt.", nazwa: "butelka wody" },
  jablka: { ikona: "jablko", jedn: "kg", nazwa: "1 kg jabłek" },
  bulki: { ikona: "bulka", jedn: "szt.", nazwa: "bułka" },
  zeszyty: { ikona: "zeszyt", jedn: "szt.", nazwa: "zeszyt" },
};

interface Kawal {
  od: number;
  do: number;
  label: string;
  ghost?: boolean;
}
interface Rzad {
  tytul: string;
  n: number;
  ikona: Ikona;
  przed: Kawal[];
  suma: number;
  gratis?: number;
  jedn: string; // „za 1 zeszyt”
}
interface Oferta {
  a: Rzad;
  b: Rzad;
  werdykt: string;
  maks: number;
}

const OFERTY: Record<string, Oferta> = {
  zeszyty: {
    a: { tytul: "Sklep A: 4 zeszyty za 20 zł", n: 4, ikona: "zeszyt", przed: [{ od: 0, do: 20, label: "20 zł" }], suma: 20, jedn: "za 1 zeszyt" },
    b: { tytul: "Sklep B: 6 zeszytów za 24 zł", n: 6, ikona: "zeszyt", przed: [{ od: 0, do: 24, label: "24 zł" }], suma: 24, jedn: "za 1 zeszyt" },
    werdykt: "w sklepie B każdy zeszyt o 1 zł tańszy",
    maks: 24,
  },
  dlugopisy: {
    a: {
      tytul: "Pojedynczo: 3 długopisy po 4 zł",
      n: 3,
      ikona: "dlugopis",
      przed: [
        { od: 0, do: 4, label: "4 zł" },
        { od: 4, do: 8, label: "4 zł" },
        { od: 8, do: 12, label: "4 zł" },
      ],
      suma: 12,
      jedn: "za 1 długopis",
    },
    b: { tytul: "Zestaw: 3 długopisy za 15 zł", n: 3, ikona: "dlugopis", przed: [{ od: 0, do: 15, label: "15 zł" }], suma: 15, jedn: "za 1 długopis" },
    werdykt: "zestaw droższy: 15 zł zamiast 12 zł",
    maks: 15,
  },
  soki: {
    a: {
      tytul: "„2+1 gratis”: płacisz za 2 soki po 9 zł",
      n: 3,
      ikona: "sok",
      przed: [
        { od: 0, do: 9, label: "9 zł" },
        { od: 9, do: 18, label: "9 zł" },
      ],
      suma: 18,
      gratis: 2,
      jedn: "za 1 sok",
    },
    b: {
      tytul: "Rabat 2 zł na każdym soku: 9 zł − 2 zł",
      n: 3,
      ikona: "sok",
      przed: [
        { od: 0, do: 7, label: "7 zł" },
        { od: 7, do: 14, label: "7 zł" },
        { od: 14, do: 21, label: "7 zł" },
        { od: 21, do: 27, label: "−6 zł", ghost: true },
      ],
      suma: 21,
      jedn: "za 1 sok",
    },
    werdykt: "„2+1 gratis” korzystniejsze o 3 zł",
    maks: 27,
  },
};

export default function CenaIloscWartosc() {
  const tryb = String(useSceneValue("tryb", "trojka"));
  return tryb === "oferty" ? <Oferty /> : <Trojka />;
}

/* ───────────────────────── tryb „trojka” ───────────────────────── */

function Trojka() {
  const scene = useScene();
  const towar = TOWARY[String(useSceneValue("towar", "woda"))] ?? TOWARY.woda!;
  const n = Math.max(1, Math.min(10, Math.round(Number(useSceneValue("ilosc", 6)) || 1)));
  const cena = Math.max(0.5, Math.min(10, Math.round((Number(useSceneValue("cena", 3)) || 0.5) * 2) / 2));
  const zakryj = String(useSceneValue("zakryj", "") || "");
  const odkryjIn = !!useSceneValue("odkryj", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 620;
  const sel = scene.active ?? scene.focus;
  const ruch = scene.motion > 0;

  const [odk, setOdk] = useState(odkryjIn);
  useEffect(() => setOdk(odkryjIn), [odkryjIn, zakryj, n, cena, scene.step]);
  const ukryte = zakryj && !odk ? zakryj : "";

  const wart = n * cena;
  const [tc] = useTween([cena], 7, ruch);

  /* ── układ ── */
  const m = 22;
  const slot = Math.min(84, (W - 2 * m) / n);
  const rowW = slot * n;
  const rx0 = (W - rowW) / 2;
  const cx = (i: number) => rx0 + slot * (i + 0.5);
  const iconS = Math.min(54, slot * 0.82);
  const itemBase = 168;
  const tagY = 176;
  const tagH = 28;
  const tagTxt = ukryte === "cena" ? "?" : zl(cena);
  const tagFs = fit(tagTxt, slot - 8, 17);
  const tagNaKazdej = tagFs >= 14;
  const ch = 8;
  const coinBase = tagY + tagH + 12 + Math.ceil(cena) * ch; // stos zaczyna się tuż pod metką
  const coinW = Math.min(40, slot * 0.66);

  const maxV = 100;
  const unit = (W - 2 * m) / maxV;
  const barY = 326;
  const barH = 26;

  /* ── wzór ── */
  const q = (s: string, c: string, hidden: boolean) => ({ s: hidden ? "?" : s, c: hidden ? P.warn : c });
  let slowa = "ilość · cena = wartość";
  let liczby = [q(`${n}`, ILOSC, ukryte === "ilosc"), { s: " · " }, q(zl(cena), CENA, ukryte === "cena"), { s: " = " }, q(zl(wart), WARTOSC, ukryte === "wartosc")];
  let dopisek = "";
  if (zakryj === "cena") {
    slowa = "cena = wartość : ilość";
    liczby = [q(zl(cena), CENA, !odk), { s: " = " }, q(zl(wart), WARTOSC, false), { s: " : " }, q(`${n}`, ILOSC, false)];
    if (odk && !Number.isInteger(cena)) dopisek = `w groszach: ${gr(wart)} : ${n} = ${gr(cena)}`;
  } else if (zakryj === "ilosc") {
    slowa = "ilość = wartość : cena";
    liczby = [q(`${n}`, ILOSC, !odk), { s: " = " }, q(zl(wart), WARTOSC, false), { s: " : " }, q(zl(cena), CENA, false)];
  } else if (zakryj === "wartosc") {
    slowa = "wartość = ilość · cena";
    liczby = [q(zl(wart), WARTOSC, !odk), { s: " = " }, q(`${n}`, ILOSC, false), { s: " · " }, q(zl(cena), CENA, false)];
  }

  const pokazTowar = (i: number) => ukryte !== "ilosc" || i === 0;
  const podzielony = ukryte !== "cena" && ukryte !== "ilosc";
  const pokazMonety = ukryte !== "cena";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${n} ${towar.jedn} po ${zl(cena)} = ${zl(wart)}`}>
      <CiwCss />

      <SvgPart id="wzor" anchor={[W / 2 + Math.min(W / 2 - 24, 200), 30]}>
        <text x={W / 2} y={30} textAnchor="middle" fontSize={18} fill={P.muted} fontFamily={FONT}>
          {slowa}
        </text>
        <Wzor parts={liczby} x={W / 2} y={70} fs={32} maxW={W - 40} />
        {dopisek && (
          <text x={W / 2} y={98} textAnchor="middle" fontSize={17} fill={P.muted} fontFamily={FONT}>
            {dopisek}
          </text>
        )}
      </SvgPart>

      {/* towary */}
      <SvgPart id="towary" anchor={[rx0 - 4, itemBase - iconS * 0.9]}>
        <rect x={rx0} y={itemBase - iconS - 6} width={rowW} height={iconS + 6} fill="transparent" />
        {Array.from({ length: n }, (_, i) => (
          <g key={i} className="ciw-mv" style={{ opacity: pokazTowar(i) ? 1 : 0, transitionDelay: ukryte ? "0ms" : `${i * 70}ms` }} transform={`translate(${cx(i)} ${itemBase})`}>
            <Towar ikona={towar.ikona} s={iconS} />
            {towar.jedn === "kg" && slot >= 46 && (
              <text y={-iconS * 0.32} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.text} fontFamily={FONT}>
                1 kg
              </text>
            )}
          </g>
        ))}
        {ukryte === "ilosc" && (
          <text x={cx(0) + slot * 0.6} y={itemBase - iconS * 0.35} fontSize={22} fontWeight={700} fill={P.warn} fontFamily={FONT}>
            × ? {towar.jedn}
          </text>
        )}
      </SvgPart>

      {/* metki z ceną */}
      <SvgPart id="metka" anchor={[cx(0) - slot / 2 + 2, tagY + tagH / 2]}>
        {Array.from({ length: n }, (_, i) => {
          if (!pokazTowar(i)) return null;
          const w = Math.min(slot - 6, 74);
          return (
            <g key={i}>
              <rect x={cx(i) - w / 2} y={tagY} width={w} height={tagH} rx={6} fill={CENA} fillOpacity={0.12} stroke={CENA} strokeWidth={sel === "metka" ? 2.4 : 1.4} />
              {(tagNaKazdej || i === 0) && (
                <text x={cx(i)} y={tagY + 20} textAnchor="middle" fontSize={tagNaKazdej ? tagFs : 14} fontWeight={700} fill={ukryte === "cena" ? P.warn : CENA} fontFamily={FONT}>
                  {tagNaKazdej ? tagTxt : ""}
                </text>
              )}
            </g>
          );
        })}
        {!tagNaKazdej && (
          <text x={W / 2} y={tagY + tagH + 22} textAnchor="middle" fontSize={17} fontWeight={700} fill={ukryte === "cena" ? P.warn : CENA} fontFamily={FONT}>
            każda sztuka: {tagTxt}
          </text>
        )}
      </SvgPart>

      {/* stosy monet */}
      <SvgPart id="monety" anchor={[cx(n - 1) + coinW / 2 + 14, coinBase - 6]}>
        <rect x={rx0} y={tagY + tagH + 4} width={rowW} height={coinBase - tagY - tagH} fill="transparent" />
        {tagNaKazdej &&
          Array.from({ length: n }, (_, i) => {
            const widac = pokazMonety && pokazTowar(i);
            const pelne = Math.floor(cena);
            const pol = cena - pelne > 0.01;
            return (
              <g key={i} className="ciw-mv" style={{ opacity: widac ? 1 : 0, transitionDelay: `${i * 60}ms` }}>
                {Array.from({ length: pelne }, (_, k) => (
                  <Moneta key={k} x={cx(i)} y={coinBase - k * ch} w={coinW} h={ch} />
                ))}
                {pol && <Moneta x={cx(i)} y={coinBase - pelne * ch} w={coinW} h={ch} pol />}
              </g>
            );
          })}
        {!tagNaKazdej && pokazMonety && (
          <text x={W / 2} y={tagY + tagH + 52} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
            {n} · {zl(cena)} – po jednej porcji monet na sztukę
          </text>
        )}
      </SvgPart>

      {/* pasek wartości */}
      <SvgPart id="wartosc" anchor={[m + Math.max(wart * unit, 30) + 18, barY + barH / 2]}>
        <text x={m} y={barY - 10} fontSize={17} fill={P.muted} fontFamily={FONT}>
          wartość w zł
        </text>
        <rect x={m} y={barY} width={W - 2 * m} height={barH} rx={5} fill="rgba(242,241,248,0.05)" stroke={P.faint} />
        {ukryte === "wartosc" ? (
          <g>
            <rect x={m} y={barY} width={wart * unit} height={barH} rx={5} fill="none" stroke={P.warn} strokeWidth={1.8} strokeDasharray="6 5" />
            <text x={m + wart * unit + 10} y={barY + 19} fontSize={20} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              ?
            </text>
          </g>
        ) : (
          <g>
            {podzielony ? (
              Array.from({ length: n }, (_, i) => (
                <rect key={i} x={m + i * tc! * unit} y={barY} width={Math.max(0.5, tc! * unit)} height={barH} fill={WARTOSC} fillOpacity={i % 2 ? 0.62 : 0.88} stroke={DARK} strokeWidth={1.4} rx={2} />
              ))
            ) : (
              <rect x={m} y={barY} width={n * tc! * unit} height={barH} fill={WARTOSC} fillOpacity={0.8} rx={3} />
            )}
            <text
              x={Math.min(m + n * tc! * unit + 10, W - m - 4)}
              y={m + n * tc! * unit + 10 > W - m - 60 ? barY - 10 : barY + 19}
              textAnchor={m + n * tc! * unit + 10 > W - m - 60 ? "end" : "start"}
              fontSize={20}
              fontWeight={700}
              fill={WARTOSC}
              fontFamily={FONT}
            >
              {zl(wart)}
            </text>
          </g>
        )}
        {Array.from({ length: 11 }, (_, k) => (
          <g key={k}>
            <line x1={m + k * 10 * unit} x2={m + k * 10 * unit} y1={barY + barH} y2={barY + barH + 6} stroke={P.faint} strokeWidth={1.2} />
            {(!narrow || k % 2 === 0) && (
              <text x={m + k * 10 * unit} y={barY + barH + 24} textAnchor="middle" fontSize={17} fill={P.dim} fontFamily={FONT}>
                {k * 10}
              </text>
            )}
          </g>
        ))}
      </SvgPart>

      {/* przycisk „Oblicz” */}
      {zakryj && (
        <Przycisk
          x={W / 2}
          y={392}
          label={odk ? "↺ zakryj znowu" : zakryj === "wartosc" ? "Oblicz: ilość · cena" : zakryj === "cena" ? "Oblicz: wartość : ilość" : "Oblicz: wartość : cena"}
          tone={odk ? P.muted : P.accent}
          onClick={() => setOdk(!odk)}
        />
      )}
    </SvgStage>
  );
}

/* ───────────────────────── tryb „oferty” ───────────────────────── */

function Oferty() {
  const scene = useScene();
  const o = OFERTY[String(useSceneValue("oferta", "zeszyty"))] ?? OFERTY.zeszyty!;
  const podziel = !!useSceneValue("podziel", false);
  const werdykt = !!useSceneValue("werdykt", false) && podziel;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const [t] = useTween([podziel ? 1 : 0], 5, scene.motion > 0);
  const sel = scene.active ?? scene.focus;

  const m = 22;
  const unit = (W - 2 * m) / o.maks;
  const ca = o.a.suma / o.a.n;
  const cb = o.b.suma / o.b.n;
  const tanszy = ca < cb ? "a" : cb < ca ? "b" : "";

  const rzad = (r: Rzad, y0: number, id: "oferta-a" | "oferta-b", kto: "a" | "b") => {
    const barY = y0 + 104;
    const barH = 32;
    const seg = (r.suma / r.n) * unit;
    const iconS = Math.min(50, seg * 0.7);
    const cU = r.suma / r.n;
    const lepszy = werdykt && tanszy === kto;
    const kol = werdykt ? (lepszy ? WARTOSC : P.muted) : CENA;
    const pod = `${zl(r.suma)} : ${r.n} = ${zl(cU)} ${r.jedn}`;
    return (
      <SvgPart id={id} anchor={[m + 8, y0 + 18]}>
        <text x={m + 26} y={y0 + 24} fontSize={fit(r.tytul, W - 2 * m - 26, 18)} fontWeight={600} fill={P.text} fontFamily={FONT}>
          {r.tytul}
        </text>
        {/* towary nad kawałkami paska */}
        {Array.from({ length: r.n }, (_, i) => (
          <g key={i} transform={`translate(${m + seg * (i + 0.5)} ${y0 + 94})`}>
            <Towar ikona={r.ikona} s={iconS} />
            {r.gratis === i && (
              <text y={-iconS - 4} textAnchor="middle" fontSize={15} fontWeight={700} fill={WARTOSC} fontFamily={FONT}>
                gratis
              </text>
            )}
          </g>
        ))}
        {/* pasek: przed podziałem – to, za co płacisz */}
        <g opacity={1 - t!}>
          {r.przed.map((k, i) => (
            <g key={i}>
              <rect
                x={m + k.od * unit}
                y={barY}
                width={(k.do - k.od) * unit}
                height={barH}
                rx={4}
                fill={k.ghost ? "none" : WARTOSC}
                fillOpacity={0.82}
                stroke={k.ghost ? P.warn : DARK}
                strokeWidth={k.ghost ? 1.6 : 1.4}
                strokeDasharray={k.ghost ? "5 4" : undefined}
              />
              <text x={m + ((k.od + k.do) / 2) * unit} y={barY + 22} textAnchor="middle" fontSize={fit(k.label, (k.do - k.od) * unit - 6, 17)} fontWeight={700} fill={k.ghost ? P.warn : DARK} fontFamily={FONT}>
                {k.label}
              </text>
            </g>
          ))}
        </g>
        {/* po podziale – równe kawałki: cena jednej sztuki */}
        <g opacity={t!}>
          {r.przed
            .filter((k) => k.ghost)
            .map((k, i) => (
              <rect key={`g${i}`} x={m + k.od * unit} y={barY} width={(k.do - k.od) * unit} height={barH} rx={4} fill="none" stroke={P.faint} strokeDasharray="5 4" />
            ))}
          {Array.from({ length: r.n }, (_, i) => (
            <g key={i}>
              <rect x={m + i * seg} y={barY} width={seg} height={barH} rx={4} fill={CENA} fillOpacity={i % 2 ? 0.7 : 0.88} stroke={DARK} strokeWidth={1.6} />
              <text x={m + (i + 0.5) * seg} y={barY + 22} textAnchor="middle" fontSize={fit(zl(cU), seg - 6, 17)} fontWeight={700} fill={DARK} fontFamily={FONT}>
                {zl(cU)}
              </text>
            </g>
          ))}
        </g>
        <text x={m} y={barY + barH + 28} fontSize={fit(pod, W - 2 * m, 19)} fontWeight={700} fill={podziel ? kol : P.muted} fontFamily={FONT}>
          {podziel ? pod : `razem ${zl(r.suma)} za ${r.n} szt.`}
        </text>
      </SvgPart>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Porównanie ofert: ${o.a.tytul} i ${o.b.tytul}`}>
      <CiwCss />
      {rzad(o.a, 6, "oferta-a", "a")}
      <line x1={m} x2={W - m} y1={196} y2={196} stroke={P.grid} strokeWidth={2} />
      {rzad(o.b, 200, "oferta-b", "b")}
      {/* jeden kawałek = cena 1 sztuki */}
      <SvgPart id="kawalek" anchor={[m + (o.a.suma / o.a.n) * unit, 6 + 104 - 4]}>
        <rect x={m} y={6 + 104} width={(o.a.suma / o.a.n) * unit} height={32} rx={4} fill="none" stroke={sel === "kawalek" ? P.text : "none"} strokeWidth={2.4} />
      </SvgPart>
      <SvgPart id="werdykt" anchor={[W - m - 10, 412]}>
        <text x={W / 2} y={420} textAnchor="middle" fontSize={fit(o.werdykt, W - 2 * m - 30, 21)} fontWeight={700} fill={WARTOSC} fontFamily={FONT} opacity={werdykt ? 1 : 0}>
          {o.werdykt}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
