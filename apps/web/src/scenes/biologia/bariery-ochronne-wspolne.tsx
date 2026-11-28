/**
 * Wspólne elementy scen o odporności (bariery-ochronne, odpowiedz-immunologiczna, odpornosc-populacyjna,
 * alergia-i-autoagresja) – plik pomocniczy, nie scena. Bez three.js.
 *
 * Wspólny język tych scen: patogen i choroba – różowy, przeciwciała własne – akcent (limonka), komórki układu
 * odpornościowego – niebieski, to, co podano w zastrzyku – fiolet. Patogen to zawsze kulka z wypustkami
 * (wypustki = antygeny), przeciwciało – litera Y.
 */
import { useEffect, useRef, useState, type RefObject } from "react";
import { useScene, useSceneValue } from "../kit";
import { B, clamp, useAutoplay, useStageAspect } from "./svg-wspolne";

/** wysokość rysunku w jednostkach viewBox; szerokość zależy od proporcji płótna */
export const H = 600;
/** podstawowy rozmiar napisów: przy szerokości 580 jednostek na telefonie (375 px) daje ok. 13 px */
export const F = 23;
/** kolor obwódki napisów leżących na rysunku */
export const HALO = "#141226";

export const C_GERM = B.pink;
export const C_AB = B.accent;
export const C_CELL = B.cyan;
export const C_PREP = B.violet;

/**
 * Szerokość rysunku: jedna kolumna o stałej wysokości `H`, szerokość 580…960 dopasowana do proporcji płótna
 * (telefon ≈ kwadrat, pełny ekran – szeroki prostokąt). `uklad: waski | szeroki` w stanie sceny wymusza szerokość.
 */
export function useSceneWidth<T extends Element>() {
  const force = String(useSceneValue("uklad", "auto"));
  const { ref, aspect } = useStageAspect<T>();
  const W = force === "waski" ? 580 : force === "szeroki" ? 960 : clamp(Math.round((H * aspect) / 20) * 20, 580, 960);
  return { ref, W };
}

/**
 * Odtwarzanie jak `useAutoplay`, ale z poszanowaniem ograniczenia ruchu: przy `motion === 0` scena nie przesuwa
 * suwaka krok po kroku, tylko od razu pokazuje stan końcowy i wyłącza odtwarzanie.
 */
export function usePlayback(playKey: string, key: string, value: number, opts: { min: number; max: number; inc: number; ms: number }) {
  const scene = useScene();
  const still = scene.motion === 0;
  const playing = !!scene.state[playKey];
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const { max } = opts;
  useEffect(() => {
    if (!still || !playing) return;
    setValue.current(key, max);
    setValue.current(playKey, false);
  }, [still, playing, key, playKey, max]);
  useAutoplay(still ? "__bez-ruchu__" : playKey, key, value, opts);
}

/** Czy element jest na ekranie (albo tuż obok) – ruch w pętli ma sens tylko wtedy, gdy ktoś na niego patrzy. */
export function useVisible(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e?.isIntersecting ?? false), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

/**
 * Gdy zmieni się wybrany element (klik ucznia w trybie „Odkrywaj” albo `focus` kroku), scena przestawia kontrolki
 * tak, żeby ten element było widać – np. przełącza widok. `pick` zwraca wartości do ustawienia albo null.
 * Efekt zależy tylko od wybranego elementu, nie od ustawianych wartości.
 */
export function useSyncOnSelect(pick: (sel: string) => Record<string, unknown> | null) {
  const scene = useScene();
  const sel = scene.active ?? scene.focus;
  const latest = useRef({ setValue: scene.setValue, pick });
  latest.current = { setValue: scene.setValue, pick };
  useEffect(() => {
    if (!sel) return;
    const patch = latest.current.pick(sel);
    if (patch) for (const [k, v] of Object.entries(patch)) latest.current.setValue(k, v);
  }, [sel]);
}

/** Oś sylwetki z listą podpisów po prawej: na wąskim płótnie przy lewej krawędzi, na szerokim – całość wyśrodkowana. */
export const bodyAxis = (W: number) => Math.max(150, (W - 540) / 2 + 130);

/** Gdy uczeń włączy odtwarzanie w widoku, w którym nic się nie rusza, scena sama przełącza się na widok z ruchem. */
export function useSwitchOnPlay(playKey: string, viewKey: string, target: string) {
  const scene = useScene();
  const playing = !!scene.state[playKey];
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    if (playing) setValue.current(viewKey, target);
  }, [playing, viewKey, target]);
}

const SPIKES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return `M${(Math.cos(a) * 8).toFixed(1)} ${(Math.sin(a) * 8).toFixed(1)} L${(Math.cos(a) * 12.5).toFixed(1)} ${(Math.sin(a) * 12.5).toFixed(1)}`;
}).join(" ");

/**
 * Patogen (drobnoustrój): kulka z wypustkami. `martwy` – zniszczony (szary, przerywany, bez wypustek),
 * `atrapa` – nieszkodliwy antygen ze szczepionki (fioletowy, pusty w środku).
 */
export function Germ({ x, y, s = 1, variant = "zywy" }: { x: number; y: number; s?: number; variant?: "zywy" | "martwy" | "atrapa" }) {
  const dead = variant === "martwy";
  const fake = variant === "atrapa";
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} opacity={dead ? 0.7 : 1}>
      {!dead && <path d={SPIKES} stroke={fake ? C_PREP : C_GERM} strokeWidth={2.5} strokeLinecap="round" />}
      <circle
        r={8}
        fill={dead || fake ? "none" : C_GERM}
        fillOpacity={0.9}
        stroke={dead ? B.muted : fake ? C_PREP : "#8f3f5c"}
        strokeWidth={dead || fake ? 2.2 : 1.2}
        strokeDasharray={dead || fake ? "3.5 3.2" : undefined}
      />
    </g>
  );
}

/** Kształt przeciwciała (litera Y) – nóżka w dół, ramiona wiążące antygen w górę; punkt (0,0) to rozwidlenie. */
export const ANTIBODY = "M0 10 V0 L-6.5 -8 M0 0 L6.5 -8";

export function Antibody({ x, y, s = 1, rot = 0, color = C_AB }: { x: number; y: number; s?: number; rot?: number; color?: string }) {
  return (
    <path
      d={ANTIBODY}
      transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${s})`}
      fill="none"
      stroke={color}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/**
 * Zarys tułowia (od szyi do bioder), współrzędne względem osi ciała. Głowa to elipsa (0, 68) o półosiach 50 × 58 –
 * celowo trochę za duża, żeby oczy i usta dało się odczytać na telefonie.
 */
export const BODY = "M-20 121 L-20 140 C-34 151 -88 150 -102 172 C-112 190 -116 240 -118 540 L118 540 C116 240 112 190 102 172 C88 150 34 151 20 140 L20 121";
/** Zarys głowy otwarty przy szyi. */
export const HEAD = "M-20 121 A50 58 0 1 1 20 121";
export const HEAD_CY = 68;
export const HEAD_RX = 50;
export const HEAD_RY = 58;

/**
 * Tło sylwetki: wypełnienie tułowia i głowy, zaznaczone ramiona, nos. Rysowana wokół osi x = `cx`.
 * `outline` – kolor zarysu (bez niego zarys rysuje scena), `face` – proste oczy i usta.
 */
export function Sylwetka({ cx, outline, face }: { cx: number; outline?: string; face?: boolean }) {
  return (
    <g transform={`translate(${cx} 0)`} pointerEvents="none">
      <path d={`${BODY} Z`} fill="rgba(255,255,255,0.05)" />
      <ellipse cy={HEAD_CY} rx={HEAD_RX} ry={HEAD_RY} fill="#1c1a30" />
      <path d="M-72 208 L-74 540 M72 208 L74 540" stroke={B.line} strokeWidth={1.5} />
      <path d="M0 62 L-6 82 L5 84" stroke={B.muted} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {face && (
        <g stroke={B.muted} strokeWidth={2.2} strokeLinecap="round" fill="none">
          <circle cx={-20} cy={60} r={3} fill={B.muted} stroke="none" />
          <circle cx={20} cy={60} r={3} fill={B.muted} stroke="none" />
          <path d="M-13 101 Q0 108 13 101" />
        </g>
      )}
      {outline && (
        <g fill="none" stroke={outline} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d={BODY} />
          <path d={HEAD} />
        </g>
      )}
    </g>
  );
}
