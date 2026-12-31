import * as THREE from 'three';

/** Wspólne klocki obiektów: chmury punktów, linie, bryły i poziomy zbliżenia. Wszystko w promieniu ok. 1. */

export const AMBER = new THREE.Color('#ffb02e');
export const EMBER = new THREE.Color('#ff5a1f');
export const ICE = new THREE.Color('#8fd6ff');
export const PAPER = new THREE.Color('#f4efe4');
export const MINT = new THREE.Color('#43f0a0');

/** Powtarzalny los, żeby scena za każdym razem wyglądała tak samo. */
export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pointVertex = /* glsl */ `
  attribute float seed;
  attribute vec3 tint;
  uniform float uTime, uReveal, uGlow, uPixel, uFade;
  varying vec3 vTint;
  varying float vAlpha;
  void main() {
    vTint = tint;
    float born = smoothstep(seed * 0.7, seed * 0.7 + 0.3, uReveal);
    vec3 p = position;
    p += normalize(position + 0.001) * (1.0 - born) * (0.8 + seed);
    p += 0.006 * vec3(sin(uTime * 1.3 + seed * 40.0), cos(uTime * 1.1 + seed * 60.0), sin(uTime + seed * 80.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float scale = length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(uPixel * scale * (0.7 + seed * 0.9) * (1.0 + uGlow * 0.2) / -mv.z, 1.2, 14.0);
    vAlpha = born * uFade * (0.55 + 0.22 * sin(uTime * 2.0 + seed * 90.0) + uGlow * 0.25);
  }`;

const pointFragment = /* glsl */ `
  varying vec3 vTint;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vTint * (1.1 + vAlpha * 0.5), vAlpha * smoothstep(0.5, 0.15, d));
  }`;

export function cloud(count: number, fill: (i: number, r: () => number, p: THREE.Vector3, c: THREE.Color) => void, seed = 7) {
  const r = rng(seed);
  const pos = new Float32Array(count * 3);
  const tint = new Float32Array(count * 3);
  const sd = new Float32Array(count);
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    c.copy(AMBER);
    fill(i, r, p, c);
    p.toArray(pos, i * 3);
    c.toArray(tint, i * 3);
    sd[i] = r();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('tint', new THREE.BufferAttribute(tint, 3));
  g.setAttribute('seed', new THREE.BufferAttribute(sd, 1));
  return new THREE.Points(g, new THREE.ShaderMaterial({
    vertexShader: pointVertex,
    fragmentShader: pointFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uReveal: { value: 0 }, uGlow: { value: 0 }, uFade: { value: 1 }, uPixel: { value: 24 } },
  }));
}

export function lines(points: THREE.Vector3[], color: THREE.Color, opacity = 0.5) {
  const m = new THREE.LineBasicMaterial({
    color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  m.userData.opacity = opacity;
  return new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points), m);
}

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Czarna bryła zasłaniająca to, co za nią: dzięki temu linie czyta się jak przedmiot. */
export function solid(g: THREE.BufferGeometry, opacity = 0.82) {
  const m = new THREE.MeshBasicMaterial({
    color: '#050507', transparent: true, opacity,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  });
  m.userData.opacity = opacity;
  return new THREE.Mesh(g, m);
}

export function group(...parts: THREE.Object3D[]) {
  const g = new THREE.Group();
  g.add(...parts);
  return g;
}

/** Widoczność części obiektu zależnie od poziomu zbliżenia (1 = cały obiekt, 2, 3 = głębiej). */
export type Fade = (level: number) => number;

/** Część widoczna na poziomach od `from` do `to`; poza nimi zanika do `floor`. */
export const between = (from: number, to: number, floor = 0): Fade => (level) =>
  Math.max(floor, Math.min(1, 1 - Math.max(from - level, level - to, 0) * 1.8));

export function fading<T extends THREE.Object3D>(o: T, fade: Fade): T {
  o.userData.fade = fade;
  return o;
}

/** Światło i nastrój poziomu na stronie jednego tematu; pole treningowe tego nie używa. Między poziomami wartości płyną. */
export interface Look {
  /** Kolory tła: góra i dół. */
  top?: string; bottom?: string;
  /** Światło główne: kolor, siła i skąd świeci. Domyślnie idzie za kamerą; `fixed` trzyma je w osiach sceny. */
  key?: string; power?: number; from?: [number, number, number]; fixed?: number;
  /** Światło rozproszone z góry i z dołu. */
  sky?: string; ground?: string; ambient?: number;
  /** Siła odbić otoczenia. */
  env?: number;
  /** Mgła głębi: gdzie się zaczyna i kończy, w odległościach kamery od środka poziomu. 0 = bez mgły. */
  fog?: [number, number];
  exposure?: number; glow?: number;
  /** Cienie w zagłębieniach, rozmycie poza ostrością i cienie rzucane: 0–1. */
  hollow?: number; blur?: number; shadow?: number;
}

export interface Label {
  text: string;
  at: THREE.Object3D;
  /** Ta rzecz to wejście: `true` prowadzi poziom głębiej, a nazwa do jednego z miejsc (`Body.places`). */
  enter?: boolean | string;
  /** Krótkie wyjaśnienie na tabliczkę: jedno albo dwa zdania. */
  more?: string;
  /** Opisana rzecz to zdarzenie: otwarta tabliczka puszcza je od początku i nie zatrzymuje modelu, więc widać to, o czym mówi. */
  live?: () => void;
  /** Miejsca, których tabliczka nie może zasłonić oprócz samego `at`, gdy opisana rzecz jest większa niż punkt, np. droga wybuchu. */
  clear?: THREE.Object3D[];
}

/** Dopisek pokazu: krótki napis z boku i kreska do miejsca, o którym mowa. */
export interface Note {
  /** Do 26 znaków. Funkcja, gdy napis się zmienia, np. licznik. */
  text: string | (() => string);
  at: THREE.Object3D;
  /** Zwykle ciepły; zimny, gdy dwa dopiski mówią o przeciwieństwach, a spokojny, gdy to tylko nazwa. */
  tone?: 'cold' | 'plain';
  /** Strona, gdy sam wybrałby gorszą: -1 lewa, 1 prawa. */
  side?: -1 | 1;
  /** Tuż nad swoim miejscem (albo pod nim) zamiast z boku: gdy ono się przesuwa albo dookoła jest pusto. */
  near?: boolean | 'below';
  /** Widać go tylko w tej części ruchu, np. dopiero po zderzeniu. */
  when?: () => boolean;
}

/** Krok pokazu. W trakcie pokazu użytkownik tylko patrzy, a model sam pokazuje to, o czym mówi krok. */
export interface Step {
  level: number;
  /** Miejsce, w którym dzieje się krok, gdy model ma ich kilka (`Body.places`). */
  place?: string;
  /**
   * Jedno zdanie dużym drukiem i jedno, dwa zdania wyjaśnienia. Dla kogoś, kto widzi to pierwszy raz: bez fachowych słów,
   * z porównaniem do czegoś, co zna z domu.
   */
  say: string;
  more: string;
  /** Ustawia model w stanie, o którym mowa. Zawsze ten sam stan, także po cofnięciu. */
  set?: () => void;
  /** Nazwa ze szkoły, małym drukiem, gdy wiadomo już, o co chodzi. `rare`: tej nazwy w szkole się nie używa. */
  term?: string;
  rare?: boolean;
  /** Jedno zdanie małym drukiem o tym, co w obrazie jest umowne. */
  note?: string;
  /** Tylko dla pokazu swojego poziomu: w całości odciągałoby od odpowiedzi na pytanie. */
  only?: boolean;
  /** Najwyżej cztery krótkie dopiski. */
  tags?: Note[];
  /** Zbliżenie na to, o czym mowa; bez tego kamera stoi jak na poziomie. */
  focus?: { at: THREE.Object3D; radius: number; view?: THREE.Vector3; up?: THREE.Vector3; wide?: number };
}

export interface Show {
  steps: Step[];
  /** Oddaje modelowi zwykły ruch. */
  end: () => void;
}

export interface Level {
  name: string;
  /** Jedno zdanie o tym, co widać, z rzeczywistym rozmiarem. */
  note: string;
  /** Na co patrzymy i jak dużo ma się zmieścić w kadrze. */
  anchor: THREE.Object3D;
  radius: number;
  /** Ile razy szersza niż wyższa jest oglądana rzecz (domyślnie 1). W pokazie na telefonie kamera staje wtedy dalej, żeby zmieściła się cała. */
  wide?: number;
  /** Skąd patrzeć, w osiach obiektu; bez tego zostaje obecny kierunek. */
  view?: THREE.Vector3;
  /** Co ma być na ekranie u góry, w osiach obiektu; liczy się razem z `view`, tylko na stronie jednego tematu. */
  up?: THREE.Vector3;
  labels: Label[];
  /** Tempo ruchu na stronie tematu (domyślnie 1): tam, gdzie dużo się dzieje, wolniej, żeby dało się patrzeć i czytać. */
  pace?: number;
  /** Napis na przycisku pokazu; pokaz odtwarza kroki tego poziomu, a na poziomie 1 wszystkie. */
  show?: string;
  /** Własny pokaz tego poziomu zamiast kroków wspólnego. */
  play?: Show;
  /** Jedno krótkie zdanie o tym, co w obrazie jest umowne. */
  model?: string;
  look?: Look;
  /** Wołane przy wejściu na poziom, z położeniem kamery w przestrzeni. */
  enter?: (camera: THREE.Vector3) => void;
}

/** Jedno z kilku miejsc pod wspólnym poziomem pierwszym, np. planeta w Układzie Słonecznym. Ma własne poziomy w głąb. */
export interface Place {
  id: string;
  /** Krótka nazwa na pasek miejsc. */
  name: string;
  /** Barwa kropki na pasku: taka, jaką to miejsce ma w modelu. */
  color?: string;
  /** Poziomy od drugiego w dół. */
  levels: Level[];
  /** Nie ma go na pasku: otwiera je tylko strona, która o nie poprosi. */
  hidden?: boolean;
}

export interface Body {
  root: THREE.Object3D;
  /** Przy kilku miejscach: poziom wspólny, a za nim poziomy wybranego miejsca. */
  levels: Level[];
  show?: Show;
  places?: Place[];
  /** Wybrano miejsce: na głębszych poziomach model pokazuje tylko je. */
  turn?: (id: string) => void;
}
export interface Kind { name: string; note: string; build: () => Body }

/** Półprzezroczysta sfera jak bańka: środek prawie niewidoczny, brzeg wyraźny. */
export function bubble(radius: number, color: string, strength = 1, detail = 48) {
  return new THREE.Mesh(new THREE.SphereGeometry(radius, detail, Math.round(detail * 0.7)), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: strength }, uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vN, vV;
      uniform vec3 uColor;
      uniform float uStrength, uFade;
      void main() {
        // Na wprost kamery zaokrąglenie daje czasem odrobinę ponad 1, a potęga z liczby ujemnej to błędny piksel.
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.4);
        gl_FragColor = vec4(uColor, (0.05 + rim * 0.85) * uStrength * uFade);
      }`,
  }));
}

/** Miękka plamka światła: najjaśniejsza w środku, bez krawędzi. Jasność ustawia `uStrength`. */
export function glow(radius: number, color: string) {
  const m = bubble(radius, color, 0, 20);
  m.material.fragmentShader = /* glsl */ `
    varying vec3 vN, vV;
    uniform vec3 uColor;
    uniform float uStrength, uFade;
    void main() {
      gl_FragColor = vec4(uColor, pow(abs(dot(normalize(vN), normalize(vV))), 3.0) * uStrength * uFade);
    }`;
  return m;
}

/**
 * Obraz z kamery jak nocne nagranie: przygaszony, prawie bez koloru, z winietą.
 * Wspólny dla tła i dla obiektów, które to tło zakrzywiają. Punkt podajemy w pikselach sceny.
 */
export const BACKDROP = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec4 uRect;
  uniform float uOn, uSoft;
  vec3 backdrop(vec2 px) {
    vec2 q = (px - uRect.xy) / uRect.zw;
    vec3 c = pow(texture2D(uMap, vec2(1.0 - q.x, 1.0 - q.y)).rgb, vec3(2.2));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l) * vec3(0.93, 0.98, 1.08), c, 0.42);
    c = c * 0.34 * smoothstep(0.0, 0.16, l + 0.05);
    vec2 e = smoothstep(vec2(0.0), vec2(uSoft), q) * smoothstep(vec2(0.0), vec2(uSoft), 1.0 - q);
    float vig = 1.0 - 0.5 * smoothstep(0.35, 0.85, length(q - 0.5));
    return c * e.x * e.y * vig * uOn;
  }
`;

/** Punkt zaczepienia podpisu albo kamery. */
export function mark(parent: THREE.Object3D, p: THREE.Vector3): THREE.Object3D {
  const o = new THREE.Object3D();
  o.position.copy(p);
  parent.add(o);
  return o;
}

/** Czarna rura zasłaniająca to, co za nią, żeby było widać, która nić biegnie z przodu. */
export function tube(path: (t: number) => THREE.Vector3, radius: number) {
  class Path extends THREE.Curve<THREE.Vector3> {
    constructor() { super(); }
    getPoint(t: number, out = new THREE.Vector3()) { return out.copy(path(t)); }
  }
  return new THREE.TubeGeometry(new Path(), 220, radius, 8);
}

/** Losowy punkt w kuli wokół środka. */
export function around(r: () => number, center: THREE.Vector3, radius: number, out: THREE.Vector3) {
  const u = r() * 2 - 1, a = r() * Math.PI * 2, d = radius * Math.cbrt(r()), q = Math.sqrt(1 - u * u);
  return out.set(center.x + d * q * Math.cos(a), center.y + d * u, center.z + d * q * Math.sin(a));
}

/** Punkty rozsypane wzdłuż krawędzi. */
export function dust(edge: THREE.Vector3[], count: number, spread: number, from: THREE.Color, to: THREE.Color) {
  return cloud(count, (_i, r, p, c) => {
    const k = Math.floor(r() * (edge.length / 2)) * 2;
    around(r, edge[k].clone().lerp(edge[k + 1], r()), spread, p);
    c.copy(from).lerp(to, r());
  });
}

export function edgesOf(g: THREE.BufferGeometry, angle = 1) {
  const e = new THREE.EdgesGeometry(g, angle).getAttribute('position');
  return Array.from({ length: e.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(e, i));
}
