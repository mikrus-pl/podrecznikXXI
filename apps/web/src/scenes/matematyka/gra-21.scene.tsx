/**
 * Gra „Kto powie 21, ten wygrywa!” (SVG).
 *
 * Tor liczb 0–21 (na szerokim płótnie jeden rząd, na wąskim dwa rzędy „wężykiem”: 0–10 i 11–21), pionek na liczbie,
 * którą powiedziano ostatnio. Gracze na zmianę dodają 1 albo 2 (przyciski „+1”, „+2” pod torem). Wygrywa ten,
 * kto powie dokładnie 21. Liczby powiedziane przez Ciebie są niebieskie, przez przeciwnika – fioletowe.
 * Przeciwnik (gdy włączony) gra deterministycznie planem z lekcji: idzie na najbliższą wielokrotność 3, a gdy stoi
 * na wielokrotności 3 (nie da się na nią trafić) – dodaje 1. Bez przeciwnika grają dwie osoby (gracz 1 i gracz 2).
 * „Magiczne przystanki” (3, 6, …, 21) mają obwódkę w kolorze akcentu.
 * Rozumowanie „od końca” (`odkonca` = n): zaznaczone są przystanki 21, 18, … (n sztuk), a przy najniższym z nich
 * strzałki: przeciwnik dodaje 1 albo 2 (przerywane), Ty uzupełniasz do 3 (ciągłe).
 *
 * Elementy (id → YAML `parts`): "tor", "pionek", "przystanki", "ruch", "stan".
 * Stan: przeciwnik (bool, domyślnie true), zaczyna ("przeciwnik" | "ty"), przystanki (bool), odkonca (0–7),
 * ruchy (napis, np. "1,2,1" – ruchy rozegrane na starcie, na zmianę, od osoby, która zaczyna).
 * Ruchy z przycisków są lokalne i wracają do ustawień kroku przy zmianie kroku lub ustawień.
 */
import { useEffect, useMemo, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";

const H = 440;
const CEL = 21;

/** Ruch przeciwnika według planu z lekcji: na najbliższą wielokrotność 3, a z wielokrotności 3 – o 1. */
const planMistrza = (pos: number) => {
  const r = pos % 3;
  const m = r === 0 ? 1 : 3 - r;
  return Math.min(m, CEL - pos);
};

export default function Gra21() {
  const scene = useScene();
  const zPrzeciwnikiem = useSceneValue<unknown>("przeciwnik", true) !== false;
  const zaczyna = String(useSceneValue("zaczyna", "przeciwnik")) === "ty" ? "ty" : "przeciwnik";
  const przystanki = !!useSceneValue("przystanki", false);
  const odkonca = Math.max(0, Math.min(7, Math.round(Number(useSceneValue("odkonca", 0)) || 0)));
  const ruchyIn = String(useSceneValue("ruchy", "") ?? "");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 980);
  const wide = W >= 860;

  const preset = useMemo(() => {
    const out: number[] = [];
    let s = 0;
    for (const t of ruchyIn.split(/[,\s]+/)) {
      const m = Number(t);
      if ((m === 1 || m === 2) && s + m <= CEL) {
        out.push(m);
        s += m;
      }
    }
    return out;
  }, [ruchyIn]);

  const [ruchy, setRuchy] = useState<number[]>(preset);
  const resetKey = `${ruchyIn}|${zaczyna}|${zPrzeciwnikiem}|${scene.step}`;
  useEffect(() => {
    setRuchy(preset);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const pos = ruchy.reduce((a, b) => a + b, 0);
  const koniec = pos >= CEL;
  // kto wykonał i-ty ruch: osoba zaczynająca wykonuje ruchy parzyste (0, 2, …)
  const pierwszy: "ty" | "przeciwnik" = zPrzeciwnikiem ? zaczyna : "ty";
  const ktoRuch = (i: number): "ty" | "przeciwnik" => (i % 2 === 0 ? pierwszy : pierwszy === "ty" ? "przeciwnik" : "ty");
  const naRuchu = ktoRuch(ruchy.length);
  // w krokach „od końca” nikt nie gra – rysunek stoi
  const komputerMysli = zPrzeciwnikiem && !koniec && naRuchu === "przeciwnik" && odkonca === 0;

  // przeciwnik odpowiada sam (po chwili, żeby było widać, kto co powiedział)
  useEffect(() => {
    if (!komputerMysli) return;
    const t = setTimeout(() => setRuchy((r) => [...r, planMistrza(r.reduce((a, b) => a + b, 0))]), scene.motion > 0 ? 800 : 0);
    return () => clearTimeout(t);
  }, [komputerMysli, ruchy.length, scene.motion]);

  // kto powiedział którą liczbę
  const powiedzial = new Map<number, "ty" | "przeciwnik">();
  {
    let s = 0;
    ruchy.forEach((m, i) => {
      s += m;
      powiedzial.set(s, ktoRuch(i));
    });
  }

  const nazwa = (k: "ty" | "przeciwnik", mianownik = true) =>
    zPrzeciwnikiem ? (k === "ty" ? (mianownik ? "Ty" : "Ciebie") : "przeciwnik") : k === "ty" ? "gracz 1" : "gracz 2";
  const KOL = { ty: P.x, przeciwnik: P.y } as const;

  /* ── tor ── */
  const r = wide ? 16 : 18;
  const pt = (n: number): { x: number; y: number } => {
    if (wide) {
      const pitch = (W - 70) / CEL;
      return { x: 35 + n * pitch, y: 190 };
    }
    // wąsko: trzy rzędy „wężykiem” – 0–7 w prawo, 8–15 w lewo, 16–21 w prawo
    const pitch = (W - 60) / 7;
    const row = Math.floor(n / 8);
    const k = n % 8;
    const y = 124 + row * 82;
    return { x: 30 + (row === 1 ? 7 - k : k) * pitch, y };
  };
  const magiczne = (n: number) => n > 0 && n % 3 === 0;
  const zaznOdKonca = (n: number) => odkonca > 0 && n % 3 === 0 && n > 0 && n >= CEL - 3 * (odkonca - 1);
  const najnizszy = odkonca > 0 ? CEL - 3 * (odkonca - 1) : null;

  // ścieżka toru
  const sciezka = Array.from({ length: CEL + 1 }, (_, n) => pt(n))
    .map((p, i) => `${i ? "L" : "M"}${p.x},${p.y}`)
    .join(" ");

  /** Łuk od a do b: nad torem (h > 0) albo pod torem (h < 0). */
  const luk = (a: number, b: number, h: number) => {
    const A = pt(a);
    const B = pt(b);
    const d = h > 0 ? -r : r;
    const mx = (A.x + B.x) / 2;
    const my = h > 0 ? Math.min(A.y, B.y) - r - h : Math.max(A.y, B.y) + r - h;
    return `M${A.x},${A.y + d} Q${mx},${my} ${B.x},${B.y + d}`;
  };

  const p0 = pt(pos);

  /* ── napisy ── */
  let stan = "";
  let stanKolor: string = P.text;
  let podstan = "";
  if (odkonca > 0 && najnizszy != null) {
    if (najnizszy === CEL) stan = "Cel: powiedzieć 21";
    else stan = `Z ${najnizszy} przeciwnik mówi ${najnizszy + 1} albo ${najnizszy + 2}`;
    podstan = najnizszy === CEL ? "kto powie 21, wygrywa" : `a Ty zawsze możesz powiedzieć ${najnizszy + 3}`;
  } else if (koniec) {
    const zw = ktoRuch(ruchy.length - 1);
    stan = zPrzeciwnikiem ? (zw === "ty" ? "Mówisz 21 – wygrana!" : "Przeciwnik mówi 21 i wygrywa") : `Wygrywa ${nazwa(zw)}!`;
    stanKolor = zw === "ty" || !zPrzeciwnikiem ? P.accent : P.y;
    podstan = "zagraj jeszcze raz: ↺ nowa gra";
  } else if (komputerMysli) {
    stan = "Przeciwnik się zastanawia…";
    stanKolor = P.y;
  } else {
    stan = zPrzeciwnikiem ? "Twoja kolej: dodaj 1 albo 2" : `Kolej: ${nazwa(naRuchu)} – dodaj 1 albo 2`;
    stanKolor = zPrzeciwnikiem ? P.x : KOL[naRuchu];
  }
  if (!podstan && ruchy.length) {
    const i = ruchy.length - 1;
    const k = ktoRuch(i);
    podstan = `${k === "ty" && zPrzeciwnikiem ? "Ty" : nazwa(k)[0]!.toUpperCase() + nazwa(k).slice(1)}: +${ruchy[i]} → ${pos}`;
  } else if (!podstan) podstan = zPrzeciwnikiem ? (pierwszy === "ty" ? "zaczynasz Ty" : "zaczyna przeciwnik") : "zaczyna gracz 1";

  /* ── przyciski ── */
  const mozna = !koniec && !komputerMysli && (!zPrzeciwnikiem || naRuchu === "ty");
  const btns = [
    { key: "p1", label: "+1", on: () => setRuchy((q) => [...q, 1]), ok: mozna && pos + 1 <= CEL, w: 92 },
    { key: "p2", label: "+2", on: () => setRuchy((q) => [...q, 2]), ok: mozna && pos + 2 <= CEL, w: 92 },
    { key: "nowa", label: "↺ nowa gra", on: () => setRuchy([]), ok: ruchy.length > 0, w: 140 },
  ];
  const gap = 12;
  const bTot = btns.reduce((a, b) => a + b.w, 0) + gap * (btns.length - 1);
  let bx = W / 2 - bTot / 2;
  const by = wide ? 300 : 342;
  const kolorTury = zPrzeciwnikiem ? P.x : KOL[naRuchu];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gra do 21: ${stan}`}>
      <style>{`
        .g21-btn { cursor: pointer; }
        .g21-btn:hover rect { fill-opacity: .26; }
        .g21-pionek { transition: transform .45s cubic-bezier(.3,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) { .g21-pionek { transition: none; } }
      `}</style>

      <SvgPart id="stan" anchor={[Math.min(W - 22, W / 2 + 200), 30]}>
        <text x={W / 2} y={38} textAnchor="middle" fontSize={20} fontWeight={700} fill={stanKolor} fontFamily={FONT}>
          {stan}
        </text>
        <text x={W / 2} y={66} textAnchor="middle" fontSize={16} fill={P.muted} fontFamily={FONT}>
          {podstan}
        </text>
      </SvgPart>

      <SvgPart id="tor" anchor={[pt(0).x, pt(0).y + r + 22]}>
        <path d={sciezka} fill="none" stroke={P.faint} strokeWidth={4} strokeLinejoin="round" />
        {Array.from({ length: CEL + 1 }, (_, n) => {
          const p = pt(n);
          const kto = powiedzial.get(n);
          const fill = n === 0 ? "#f2f1f8" : kto ? KOL[kto] : "#0d0c22";
          const fillOp = n === 0 ? 0.14 : kto ? 0.85 : 1;
          return (
            <g key={n}>
              <circle cx={p.x} cy={p.y} r={r} fill={fill} fillOpacity={fillOp} stroke={n === CEL ? P.text : P.line} strokeOpacity={0.5} strokeWidth={n === CEL ? 2.5 : 1.4} />
              <text x={p.x} y={p.y + 6} textAnchor="middle" fontSize={wide ? 15 : 17} fontWeight={700} fill={kto ? "#0b0a1c" : P.text} fontFamily={FONT}>
                {n}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="przystanki" anchor={[pt(18).x, pt(18).y - r - 16]}>
        {Array.from({ length: 7 }, (_, i) => (i + 1) * 3).map((n) => {
          const on = przystanki || zaznOdKonca(n) || scene.active === "przystanki";
          if (!on) return null;
          const p = pt(n);
          return <circle key={n} cx={p.x} cy={p.y} r={r + 5} fill="none" stroke={P.accent} strokeWidth={3} />;
        })}
      </SvgPart>

      {/* rozumowanie od końca: z najniższego zaznaczonego przystanku rywal +1/+2, Ty dopełniasz do 3 */}
      {najnizszy != null && najnizszy < CEL && (
        <g pointerEvents="none">
          <path d={luk(najnizszy, najnizszy + 1, -16)} fill="none" stroke={P.y} strokeWidth={2.4} strokeDasharray="5 4" />
          <path d={luk(najnizszy, najnizszy + 2, -30)} fill="none" stroke={P.y} strokeWidth={2.4} strokeDasharray="5 4" />
          <path d={luk(najnizszy + 1, najnizszy + 3, 28)} fill="none" stroke={P.x} strokeWidth={2.6} />
          <path d={luk(najnizszy + 2, najnizszy + 3, 14)} fill="none" stroke={P.x} strokeWidth={2.6} />
        </g>
      )}

      <SvgPart id="pionek" anchor={[p0.x + 26, p0.y + r + 18]}>
        <g className="g21-pionek" style={{ transform: `translate(${p0.x}px, ${p0.y}px)` }}>
          <circle r={r + 4} fill="none" stroke={P.text} strokeWidth={2.5} />
          <path d={`M0,${-r - 6} l-7,-12 h14 z`} fill={P.text} />
        </g>
      </SvgPart>

      <SvgPart id="ruch" anchor={[Math.min(W - 18, W / 2 + bTot / 2 + 16), by - 6]}>
        {btns.map((b) => {
          const x = bx;
          bx += b.w + gap;
          const col = !b.ok ? P.dim : b.key === "nowa" ? P.muted : kolorTury;
          return (
            <g
              key={b.key}
              className={b.ok ? "g21-btn" : undefined}
              role="button"
              aria-label={b.label === "↺ nowa gra" ? "Nowa gra" : `Dodaj ${b.label.slice(1)}`}
              aria-disabled={!b.ok}
              opacity={b.ok ? 1 : 0.45}
              onClick={(e) => {
                e.stopPropagation();
                if (b.ok) b.on();
              }}
            >
              <rect x={x} y={by} width={b.w} height={46} rx={23} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
              <text x={x + b.w / 2} y={by + 30} textAnchor="middle" fontSize={b.key === "nowa" ? 17 : 22} fontWeight={700} fill={col} fontFamily={FONT}>
                {b.label}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* legenda */}
      <g fontFamily={FONT} fontSize={15} fill={P.muted}>
        {(() => {
          const items = [
            { c: P.x, t: zPrzeciwnikiem ? "Ty" : "gracz 1", ring: false },
            { c: P.y, t: zPrzeciwnikiem ? "przeciwnik" : "gracz 2", ring: false },
            { c: P.accent, t: "magiczny przystanek", ring: true },
          ];
          const ws = items.map((i) => 22 + i.t.length * 8);
          const tot = ws.reduce((a, b) => a + b, 0) + 16 * 2;
          let x = W / 2 - tot / 2;
          const y = wide ? 398 : 420;
          return items.map((it, k) => {
            const x0 = x;
            x += ws[k]! + 16;
            return (
              <g key={k}>
                <circle cx={x0 + 7} cy={y - 5} r={7} fill={it.ring ? "none" : it.c} stroke={it.c} strokeWidth={it.ring ? 2.5 : 0} />
                <text x={x0 + 20} y={y}>
                  {it.t}
                </text>
              </g>
            );
          });
        })()}
      </g>
    </SvgStage>
  );
}
