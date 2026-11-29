/**
 * Plik pomocniczy sceny `symetralna-i-dwusieczna` (bez `.scene`, więc nie jest sceną; bez three.js):
 * drobne narzędzia rysunkowe (łuki, znaczek kąta prostego, podpis pod rysunkiem) oraz widok „foremny”
 * – wielokąt foremny: kąty, podział na trójkąty, osie i środek symetrii, płytki wokół wierzchołka.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

export type V = [number, number];
export const H = 440;
export const BOTTOM = 74;
export const rad = (d: number) => (d * Math.PI) / 180;
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
export const mul = (a: V, k: number): V => [a[0] * k, a[1] * k];
export const len = (a: V) => Math.hypot(a[0], a[1]);
export const norm = (a: V): V => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l];
};
export const numOr = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || !Number.isFinite(n) ? d : n;
};
export const clampInt = (v: unknown, lo: number, hi: number, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d;
};
export const path = (ps: V[], close = true) => ps.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Łuk o środku `c` (px) i promieniu `r` (px) od kąta a0 do a1 (radiany, kąty jak w matematyce: przeciwnie do zegara). */
export function arcPath(c: V, r: number, a0: number, a1: number): string {
  const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 0.08));
  const ps: V[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    ps.push([c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]);
  }
  return path(ps, false);
}

/** Znaczek kąta prostego w punkcie `f` między kierunkami do `p` i do `q` (px). */
export function KatProsty({ f, p, q, color, s = 11 }: { f: V; p: V; q: V; color: string; s?: number }) {
  const d1 = mul(norm(sub(p, f)), s);
  const d2 = mul(norm(sub(q, f)), s);
  return <path d={path([add(f, d1), add(add(f, d1), d2), add(f, d2)], false)} fill="none" stroke={color} strokeWidth={2} pointerEvents="none" />;
}

/** Kreseczki „te odcinki są równe” w połowie odcinka pq. */
export function Kreski({ p, q, n = 1, color }: { p: V; q: V; n?: number; color: string }) {
  const mid = mul(add(p, q), 0.5);
  const d = norm(sub(q, p));
  const nrm: V = [-d[1], d[0]];
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const c0 = add(mid, mul(d, (i - (n - 1) / 2) * 6));
        const s = add(c0, mul(nrm, 7));
        const e = add(c0, mul(nrm, -7));
        return <line key={i} x1={s[0]} y1={s[1]} x2={e[0]} y2={e[1]} stroke={color} strokeWidth={2.5} />;
      })}
    </g>
  );
}

export function Napis({ at, children, color = P.text, size = 15, anchor = "middle", bold = true }: { at: V; children: ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={at[0]} y={at[1] + size * 0.35} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} fontFamily={FONT} pointerEvents="none" stroke="#0b0a1c" strokeWidth={4} paintOrder="stroke">
      {children}
    </text>
  );
}

export function Opis({ W, narrow, line1, line2, color }: { W: number; narrow: boolean; line1: string; line2: string; color: string }) {
  return (
    <SvgPart id="rachunek" anchor={[narrow ? 26 : W / 2 - 250, H - 42]}>
      <rect x={10} y={H - 66} width={W - 20} height={60} fill="transparent" />
      <g pointerEvents="none">
        <text x={W / 2} y={H - 38} textAnchor="middle" fontSize={narrow ? 19 : 24} fontWeight={700} fill={color} fontFamily={FONT}>
          {line1}
        </text>
        <text x={W / 2} y={H - 13} textAnchor="middle" fontSize={narrow ? 15.5 : 16} fill={P.muted} fontFamily={FONT}>
          {line2}
        </text>
      </g>
    </SvgPart>
  );
}

/** Miara kąta po polsku; „≈”, gdy trzeba zaokrąglić do dziesiątych części stopnia. */
export function stopnie(v: number, zRowna = true): string {
  const r = Math.round(v * 10) / 10;
  const dokladnie = Math.abs(v - r) < 1e-9;
  return `${zRowna ? (dokladnie ? "= " : "≈ ") : ""}${liczba(r, 1)}°`;
}
const trojkatow = (n: number) => (n === 1 ? "trójkąt" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "trójkąty" : "trójkątów");

/* ───────────────────────── widok: wielokąt foremny ───────────────────────── */

export function Foremny() {
  const scene = useScene();
  const n = clampInt(useSceneValue<unknown>("n", 5), 3, 12, 5);
  const pokaz = String(useSceneValue("pokaz", "katy"));
  const obrot = Math.max(0, Math.min(180, numOr(useSceneValue<unknown>("obrot", 0), 0)));
  const srodek = !!useSceneValue("srodek", true);
  const pole1 = numOr(useSceneValue<unknown>("pole1", 0), 0);
  const zaznaczIn = useSceneValue<unknown>("zaznacz", null);
  const ileIn = useSceneValue<unknown>("ile", null);
  const jedn = String(useSceneValue("jedn", "cm"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const Hs = H - BOTTOM;
  const fs = narrow ? 15.5 : 15;
  const ob = useTween([obrot], 6, scene.motion > 0)[0]!;

  const alfa = ((n - 2) * 180) / n;
  const zewn = 360 / n;
  const suma = (n - 2) * 180;
  const cx = W / 2;
  const cy = Hs / 2 + 8;
  const R = Math.min(W - (pokaz === "katy" ? 170 : 130), Hs - 64) / 2;
  const kat = (i: number) => -Math.PI / 2 + Math.PI / n + (2 * Math.PI * i) / n;
  const vert = (i: number, rot = 0, r = R): V => [cx + r * Math.cos(kat(i) + rot), cy - r * Math.sin(kat(i) + rot)];
  const vs = Array.from({ length: n }, (_, i) => vert(i));
  const top = Math.floor(n / 2); // wierzchołek u góry – z niego prowadzimy przekątne
  const C: V = [cx, cy];

  let line1 = "";
  let line2 = "";
  let c1: string = P.accent;
  const body: ReactNode[] = [];

  if (pokaz === "plaster") {
    const cnt = Math.floor(360 / alfa + 1e-9);
    const ile = clampInt(ileIn, 1, cnt + 1, cnt);
    const avail = Math.min(W - 50, Hs - 30) / 2;
    const s = n === 3 ? avail * 0.92 : avail * Math.sin(Math.PI / n) * 0.98;
    const tile = (i: number): V[] => {
      const ps: V[] = [[cx, cy]];
      let p: V = [cx, cy];
      for (let k = 0; k < n - 1; k++) {
        const a = rad(-90 + i * alfa + k * zewn);
        p = [p[0] + s * Math.cos(a), p[1] - s * Math.sin(a)];
        ps.push(p);
      }
      return ps;
    };
    const razem = ile * alfa;
    const gap = 360 - cnt * alfa;
    body.push(
      <SvgPart key="plytki" id="plytki" anchor={[cx + 40, cy + 40]}>
        {Array.from({ length: ile }, (_, i) => {
          const za = i >= cnt;
          return (
            <path key={i} d={path(tile(i))} fill={za ? P.warn : P.accent} fillOpacity={za ? 0.3 : 0.1 + 0.05 * (i % 2)} stroke={za ? P.warn : P.accent} strokeWidth={2.5} strokeLinejoin="round" />
          );
        })}
        {Array.from({ length: Math.min(ile, cnt) }, (_, i) => (
          <path key={`a${i}`} d={arcPath(C, 26, rad(-90 + i * alfa + 4), rad(-90 + (i + 1) * alfa - 4))} fill="none" stroke={P.accent} strokeWidth={2.5} pointerEvents="none" />
        ))}
        {ile >= cnt && gap > 1e-6 && (
          <g pointerEvents="none">
            <path d={`${arcPath(C, 44, rad(-90 + cnt * alfa), rad(270))} L${cx},${cy} Z`} fill={P.warn} fillOpacity={ile > cnt ? 0 : 0.3} stroke={P.warn} strokeWidth={2} />
            {ile === cnt && (
              <Napis at={[cx + 62 * Math.cos(rad(-90 + cnt * alfa + gap / 2)), cy - 62 * Math.sin(rad(-90 + cnt * alfa + gap / 2))]} color={P.warn} size={fs + 1}>
                {stopnie(gap, false)}
              </Napis>
            )}
          </g>
        )}
        <circle cx={cx} cy={cy} r={5} fill={P.text} pointerEvents="none" />
      </SvgPart>,
    );
    line1 = `${ile} · ${stopnie(alfa, false)} ${stopnie(razem)}`;
    if (Math.abs(razem - 360) < 1e-6) line2 = "razem 360° – płytki stykają się bez szpary";
    else if (razem > 360) {
      line2 = "za dużo – ta płytka nachodzi na pierwszą";
      c1 = P.warn;
    } else if (ile < cnt) line2 = `do pełnego kąta brakuje jeszcze ${stopnie(360 - razem, false)}`;
    else {
      line2 = `zostaje luka ${stopnie(gap, false)} – za mała na następną płytkę`;
      c1 = P.warn;
    }
  } else {
    /* wielokąt + dodatki zależne od `pokaz` */
    if (pokaz === "trojkaty") {
      const tris: number[] = [];
      for (let i = 0; i < n; i++) if (i !== top && (i + 1) % n !== top) tris.push(i);
      body.push(
        <SvgPart key="przekatne" id="przekatne" anchor={[(vs[top]![0] + cx) / 2, (vs[top]![1] + cy) / 2]}>
          {tris.map((i, k) => {
            const a = vs[i]!;
            const b = vs[(i + 1) % n]!;
            const t = vs[top]!;
            const g: V = [(a[0] + b[0] + t[0]) / 3, (a[1] + b[1] + t[1]) / 3];
            return (
              <g key={i}>
                <path d={path([t, a, b])} fill={P.accent} fillOpacity={k % 2 ? 0.2 : 0.08} stroke={P.accent} strokeWidth={1.5} strokeLinejoin="round" />
                {n <= 7 && (
                  <Napis at={g} size={n <= 5 ? fs + 1 : fs - 1}>
                    180°
                  </Napis>
                )}
              </g>
            );
          })}
        </SvgPart>,
      );
      line1 = `(${n} − 2) · 180° = ${suma}°`;
      line2 = n === 3 ? "jeden trójkąt – suma kątów 180°" : `${n - 2} ${trojkatow(n - 2)} · jeden kąt: ${suma}° : ${n} ${stopnie(alfa)}`;
    } else if (pokaz === "promienie") {
      const z = clampInt(zaznaczIn, 0, n, n);
      const start = n - 1 - Math.floor((z - 1) / 2);
      const on = (i: number) => z > 0 && ((i - start + n) % n) < z;
      body.push(
        <SvgPart key="przekatne" id="przekatne" anchor={[cx + 30, cy - 30]}>
          {vs.map((a, i) => {
            const b = vs[(i + 1) % n]!;
            const g: V = [(a[0] + b[0] + cx) / 3, (a[1] + b[1] + cy) / 3];
            return (
              <g key={i}>
                <path d={path([C, a, b])} fill={P.accent} fillOpacity={on(i) ? 0.24 : 0.04} stroke={P.accent} strokeWidth={1.5} strokeLinejoin="round" />
                {pole1 > 0 && on(i) && n <= 8 && <Napis at={g}>{liczba(pole1)}</Napis>}
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={5} fill={P.text} pointerEvents="none" />
        </SvgPart>,
      );
      const jaki = n === 6 ? "równobocznych" : "równoramiennych";
      if (pole1 > 0 && z > 0) {
        line1 = `${z} · ${liczba(pole1)} = ${liczba(z * pole1)} ${jedn}²`;
        line2 = z === n ? `${n} przystających trójkątów ${jaki}` : z * 2 === n ? "połowa wielokąta" : `${z} z ${n} przystających trójkątów`;
      } else {
        line1 = `${n} przystających trójkątów`;
        line2 = `${jaki} – o wspólnym wierzchołku w środku`;
      }
    } else if (pokaz === "osie") {
      const mark = vert(top);
      const markR = vert(top, rad(ob));
      body.push(
        <SvgPart key="osie" id="osie" anchor={[cx + (R + 6) * Math.cos(kat(0)), cy - (R + 6) * Math.sin(kat(0)) + 22]}>
          {Array.from({ length: n }, (_, i) => {
            const a = kat(0) + (Math.PI * i) / n;
            const d: V = [Math.cos(a) * (R + 18), -Math.sin(a) * (R + 18)];
            return (
              <g key={i}>
                <line x1={cx - d[0]} y1={cy - d[1]} x2={cx + d[0]} y2={cy + d[1]} stroke={P.x} strokeWidth={2} strokeDasharray="7 6" />
                <line x1={cx - d[0]} y1={cy - d[1]} x2={cx + d[0]} y2={cy + d[1]} stroke="transparent" strokeWidth={14} />
              </g>
            );
          })}
        </SvgPart>,
      );
      if (ob > 0.5)
        body.push(
          <SvgPart key="obrocony" id="obrocony" anchor={[markR[0] + 24, markR[1] + 4]}>
            <path d={path(Array.from({ length: n }, (_, i) => vert(i, rad(ob))))} fill={P.y} fillOpacity={0.14} stroke={P.y} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={markR[0]} cy={markR[1]} r={7} fill={P.y} stroke="#0b0a1c" strokeWidth={2} />
          </SvgPart>,
        );
      body.push(
        <g key="znacznik" pointerEvents="none">
          <circle cx={mark[0]} cy={mark[1]} r={7} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
        </g>,
        <SvgPart key="srodek" id="srodek-symetrii" anchor={[cx - 28, cy + 28]}>
          <circle cx={cx} cy={cy} r={16} fill="transparent" />
          <circle cx={cx} cy={cy} r={6} fill={srodek && n % 2 === 0 ? P.accent : P.text} />
          {srodek && n % 2 === 0 && <Napis at={[cx + 16, cy - 14]} color={P.accent} anchor="start">S</Napis>}
        </SvgPart>,
      );
      if (obrot > 0) {
        line1 = `obrót o ${liczba(obrot, 0)}° wokół środka`;
        if (obrot < 180) line2 = "obracaj dalej – aż do 180°";
        else if (n % 2 === 0) line2 = "nakłada się na siebie – ma środek symetrii";
        else {
          line2 = "wierzchołek trafił na środek boku – środka brak";
          c1 = P.warn;
        }
      } else {
        line1 = `${n} osi symetrii`;
        line2 = !srodek ? "a czy ma środek symetrii? Obróć go o 180°" : n % 2 === 0 ? `środek symetrii: jest (${n} jest parzyste)` : `środek symetrii: brak (${n} jest nieparzyste)`;
      }
    } else {
      // kąt wewnętrzny i zewnętrzny przy wierzchołku 0 (prawy koniec dolnego boku)
      const v0 = vs[0]!;
      // przedłużenie dolnego boku biegnie w prawo (kąt 0°), następny bok odchyla się od niego o kąt zewnętrzny
      const ext: V = [v0[0] + 58, v0[1]];
      body.push(
        <SvgPart key="zewn" id="kat-zewnetrzny" anchor={[v0[0] + 66, v0[1] - 30]}>
          <line x1={v0[0]} y1={v0[1]} x2={ext[0]} y2={ext[1]} stroke={P.y} strokeWidth={2.5} strokeDasharray="6 5" />
          <path d={arcPath(v0, 32, 0, rad(zewn))} fill="none" stroke={P.y} strokeWidth={3} />
          <path d={`${arcPath(v0, 32, 0, rad(zewn))} L${v0[0]},${v0[1]} Z`} fill={P.y} fillOpacity={0.18} stroke="none" />
          <Napis at={[v0[0] + 50 * Math.cos(rad(zewn / 2)) + 4, v0[1] - 50 * Math.sin(rad(zewn / 2))]} color={P.y} anchor="start" size={fs + 1}>
            {stopnie(zewn, false)}
          </Napis>
        </SvgPart>,
        <SvgPart key="wewn" id="kat-wewnetrzny" anchor={[v0[0] - 44, v0[1] - 44]}>
          <path d={`${arcPath(v0, 30, rad(zewn), Math.PI)} L${v0[0]},${v0[1]} Z`} fill={P.accent} fillOpacity={0.22} stroke="none" />
          <path d={arcPath(v0, 30, rad(zewn), Math.PI)} fill="none" stroke={P.accent} strokeWidth={3} />
          <Napis at={[v0[0] + 52 * Math.cos(rad(zewn + alfa / 2)), v0[1] - 52 * Math.sin(rad(zewn + alfa / 2))]} color={P.accent} size={fs + 2}>
            {stopnie(alfa, false)}
          </Napis>
        </SvgPart>,
      );
      line1 = `α = 180° − ${stopnie(zewn, false)} ${stopnie(alfa)}`;
      line2 = `kąt zewnętrzny (jeden skręt): 360° : ${n} ${stopnie(zewn)}`;
    }
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`}>
      {pokaz !== "plaster" && (
        <SvgPart id="wielokat" anchor={[vs[n - 1]![0] - 22, vs[n - 1]![1] + 22]}>
          <path d={path(vs)} fill={P.accent} fillOpacity={pokaz === "katy" || pokaz === "osie" ? 0.08 : 0.02} stroke={P.accent} strokeWidth={3} strokeLinejoin="round" />
        </SvgPart>
      )}
      {body}
      <Opis W={W} narrow={narrow} line1={line1} line2={line2} color={c1} />
    </SvgStage>
  );
}
