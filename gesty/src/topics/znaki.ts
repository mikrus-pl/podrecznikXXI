import * as THREE from 'three';
import { fading, mark, V } from '../playground/objects/shapes';
import { veil } from './matter';
import { blend, type Field, surface } from './mesh';

/**
 * Znaki rysowane w pokazach wprost na modelu: strumienie, strzałki, napisy, kółka i zarysy. Mają mówić jedno: „patrz tu” albo
 * „to płynie tędy”. Są płaskie, świecą własnym kolorem i nie rzucają cienia, żeby nikt nie wziął ich za część modelu.
 * Wymiary podaje się w jednostkach grupy, w której znak leży, czas wspólny dla całego modelu, a widoczność ustawia `fading`.
 */
/** Barwy znaków: to, o czym mowa; jego przeciwieństwo; ciepło i nacisk; siła; prędkość; zwykła nazwa. */
export const WARM = '#ffc46b', COLD = '#8fb4e8', HEAT = '#ff7a3c', FORCE = '#a78fff', SPEED = '#5fb0ff', CALM = '#e9ecf1';

export interface Clock { value: number }
type Veil = THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;

export interface StreamOptions {
  color: string;
  /** Połowa szerokości wstęgi. */
  width: number;
  time: Clock;
  /** Odstęp między grotami; domyślnie 7 szerokości. */
  gap?: number;
  /** Ile grotów mija w ciągu sekundy; ujemne płyną wstecz. */
  speed?: number;
  /** Widać go także przez model. */
  over?: boolean;
}
export type Stream = Veil & {
  /** Nowa droga, np. gdy jeden z końców się przesunął. */
  set: (points: THREE.Vector3[]) => void;
  /** Jaka część drogi jest już narysowana: 0–1. */
  reach: { value: number };
};

/** Wstęga wzdłuż drogi, zawsze przodem do widza. W shaderze `vR.x` biegnie w poprzek od -1 do 1, a `vR.y` to przebyta droga z całej `uLong`. */
function ribbon(points: THREE.Vector3[], o: { color: string; width: number; over?: boolean }, fragment: string, uniforms: Record<string, THREE.IUniform>) {
  const long = { value: 1 }, g = new THREE.BufferGeometry();
  const mesh = veil(g, {
    depthTest: !o.over, side: THREE.DoubleSide, fragment, uniforms: { uColor: { value: new THREE.Color(o.color) }, uWidth: { value: o.width }, uLong: long, ...uniforms },
    vertex: /* glsl */ `
      attribute vec3 dir;
      attribute vec2 rib;
      uniform float uWidth;
      varying vec2 vR;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 c = cross(mat3(modelViewMatrix) * dir, mv.xyz);
        // Wstęga obraca się wokół własnej drogi tak, żeby zawsze stała do widza całą szerokością.
        mv.xyz += c / max(1e-12, length(c)) * rib.x * uWidth * length(modelMatrix[0].xyz);
        vR = rib;
        gl_Position = projectionMatrix * mv;
      }`,
  });
  mesh.renderOrder = 6;
  mesh.frustumCulled = false;
  const set = (p: THREE.Vector3[]) => {
    const n = p.length < 3 ? 12 : Math.min(180, (p.length - 1) * 18), at = p.length < 3
      ? Array.from({ length: n + 1 }, (_, i) => p[0].clone().lerp(p[p.length - 1], i / n)) : new THREE.CatmullRomCurve3(p, false, 'centripetal').getSpacedPoints(n);
    const pos = new Float32Array((n + 1) * 6), dir = new Float32Array((n + 1) * 6), rib = new Float32Array((n + 1) * 4), d = V(0, 0, 0);
    let run = 0;
    for (let i = 0; i <= n; i++) {
      if (i) run += at[i].distanceTo(at[i - 1]);
      d.copy(at[Math.min(n, i + 1)]).sub(at[Math.max(0, i - 1)]).normalize();
      for (const k of [0, 1]) { at[i].toArray(pos, i * 6 + k * 3); d.toArray(dir, i * 6 + k * 3); rib.set([k * 2 - 1, run], i * 4 + k * 2); }
    }
    long.value = Math.max(1e-9, run);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('dir', new THREE.BufferAttribute(dir, 3));
    g.setAttribute('rib', new THREE.BufferAttribute(rib, 2));
    g.setIndex(Array.from({ length: n * 6 }, (_, i) => Math.floor(i / 6) * 2 + [0, 1, 2, 2, 1, 3][i % 6]));
  };
  set(points);
  return Object.assign(mesh, { set });
}

/** Płynący strumień: groty biegną od początku do końca drogi. Światło, krew, ciepło, prąd. */
export function stream(points: THREE.Vector3[], o: StreamOptions): Stream {
  const reach = { value: 1 };
  return Object.assign(ribbon(points, o, /* glsl */ `
    uniform vec3 uColor;
    uniform float uTime, uFade, uGap, uLong, uSpeed, uReach;
    varying vec2 vR;
    void main() {
      float v = abs(vR.x), at = vR.y / uGap, edge = max(0.05, fwidth(vR.x)) * 1.2;
      // Mały grot z ogonkiem: także na zatrzymanym obrazie widać, w którą stronę to płynie; g rośnie od czubka do tyłu.
      float g = fract(uTime * uSpeed - at), head = g / 0.32, wide = g < 0.32 ? 0.86 * head : 0.2;
      float tail = g < 0.32 ? 1.0 : smoothstep(0.96, 0.4, g), on = smoothstep(wide + edge, wide - edge, v) * tail;
      float ends = smoothstep(0.0, 0.5, at) * smoothstep(0.0, 0.3, uLong / uGap * uReach - at);
      // Ciemna obwódka odcina znak od jasnego modelu, a cienka nitka łączy groty w jedną drogę.
      float dark = 0.55 * smoothstep(wide + 0.3, wide, v) * tail * step(v, 1.0), core = 0.28 * smoothstep(0.2, 0.08, v);
      gl_FragColor = vec4(uColor * mix(core > dark ? 1.0 : 0.04, 1.0, on), max(max(on, dark), core) * ends * uFade);
    }`, { uTime: o.time, uGap: { value: o.gap ?? o.width * 7 }, uSpeed: { value: o.speed ?? 1.2 }, uReach: reach }), { reach });
}

/** Jeden błysk albo smuga na drodze: jasny czubek w miejscu `head` (0–1) i gasnący ogon o długości `tail` drogi. Impuls, podmuch, lecąca drobina. */
export function comet(points: THREE.Vector3[], o: { color: string; width: number; tail?: number; over?: boolean }) {
  const head = { value: -1 };
  return Object.assign(ribbon(points, o, /* glsl */ `
    uniform vec3 uColor;
    uniform float uFade, uLong, uHead, uTail;
    varying vec2 vR;
    void main() {
      float back = (uHead - vR.y / uLong) / uTail, v = abs(vR.x), thin = mix(1.0, 0.25, clamp(back, 0.0, 1.0));
      float a = step(0.0, back) * pow(max(0.0, 1.0 - back), 1.6) * smoothstep(thin, thin * 0.35, v) * smoothstep(0.0, 0.05, uHead) * smoothstep(1.0 + uTail, 1.0, uHead);
      gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.6 * smoothstep(0.12, 0.0, back)), a * uFade);
    }`, { uHead: head, uTail: { value: o.tail ?? 0.35 } }), { head });
}

/**
 * Strzałka jak w zeszycie: trzonek i grot w jednolitej barwie. `thick` to promień trzonka. Ustawia ją `set(skąd, kierunek, długość, krycie)`,
 * a `tip` jest na końcu grotu, na dopisek.
 */
export function arrow(color: string, thick: number, over = false) {
  const fade = { value: 1 }, group = fading(new THREE.Group(), () => (fade.value > 0.01 ? 1 : 0)), paint = { uColor: { value: new THREE.Color(color) }, uOn: fade };
  const part = (g: THREE.BufferGeometry) => {
    const m = veil(g, { depthTest: !over, uniforms: paint, fragment: 'uniform vec3 uColor; uniform float uFade, uOn; void main() { gl_FragColor = vec4(uColor, uFade * uOn); }' });
    m.renderOrder = 6;
    group.add(m);
    return m;
  };
  const head = thick * 8.8, up = V(0, 1, 0), tip = mark(group, V(0, 0, 0));
  const shaft = part(new THREE.CylinderGeometry(thick, thick, 1, 12).translate(0, 0.5, 0)), cone = part(new THREE.ConeGeometry(thick * 3.4, head, 20).translate(0, head / 2, 0));
  return {
    group, tip,
    set(from: THREE.Vector3, dir: THREE.Vector3, long: number, on = 1) {
      fade.value = long > thick ? on : 0;
      group.position.copy(from);
      group.quaternion.setFromUnitVectors(up, dir);
      const body = Math.max(thick * 0.1, long - head);
      shaft.scale.y = body;
      cone.position.y = body;
      tip.position.y = long;
    },
  };
}
export type Arrow = ReturnType<typeof arrow>;

/** Płaska rzecz przodem do widza, o promieniu `radius`; `vP` biegnie od -1 do 1. */
function facing(radius: number, fragment: string, uniforms: Record<string, THREE.IUniform>, over: boolean): Veil {
  const m = veil(new THREE.PlaneGeometry(2, 2), {
    depthTest: !over, uniforms: { uR: { value: radius }, ...uniforms },
    vertex: 'uniform float uR; varying vec2 vP; void main() { vP = position.xy; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * uR * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }',
    fragment,
  });
  m.renderOrder = 7;
  m.frustumCulled = false;
  return m;
}

/** Kółko „patrz tu”. Z `pulse` rozchodzi się i gaśnie co tyle sekund: dźwięk, trafienie, sygnał. */
export function ring(radius: number, color: string, time: Clock, o: { pulse?: number; over?: boolean } = {}): Veil {
  return facing(radius, /* glsl */ `
    varying vec2 vP;
    uniform vec3 uColor;
    uniform float uTime, uFade, uPulse;
    void main() {
      float t = uPulse > 0.0 ? fract(uTime / uPulse) : 0.9, d = length(vP), px = fwidth(d);
      float a = smoothstep(px * 1.8, px * 0.6, abs(d - 0.12 - t * 0.84 + 0.02)) * (uPulse > 0.0 ? 1.0 - t * t : 0.9);
      gl_FragColor = vec4(uColor, a * uFade);
    }`, { uColor: { value: new THREE.Color(color) }, uTime: time, uPulse: { value: o.pulse ?? 0 } }, o.over ?? false);
}

/**
 * Litera, cyfra albo krótki napis w przestrzeni modelu: jedzie razem z nim i zawsze stoi przodem do widza. `high` to wysokość pisma.
 * Zdania należą do słów pokazu, a nazwy miejsc do dopisków. `plate`: barwa tabliczki pod napisem.
 */
export function sign(text: string, high: number, o: { color?: string; plate?: string; over?: boolean } = {}): THREE.Object3D {
  const done = <T extends THREE.Object3D>(x: T) => { x.userData.text = text; x.userData.untouchable = true; return x; };
  // W testach nie ma na czym pisać: zostaje sam punkt z tekstem.
  if (typeof document === 'undefined') return done(new THREE.Object3D());
  const size = 128, c = document.createElement('canvas'), x = c.getContext('2d')!, font = `600 ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
  x.font = font;
  const pad = size * (o.plate ? 0.3 : 0.08), w = Math.max(x.measureText(text).width, o.plate ? size * 0.66 : 0) + pad * 2, h = size * (o.plate ? 1.3 : 1.12);
  c.width = Math.ceil(w);
  c.height = Math.ceil(h);
  if (o.plate) { x.fillStyle = o.plate; x.beginPath(); x.roundRect(0, 0, c.width, c.height, size * 0.26); x.fill(); }
  x.font = font;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = o.color ?? (o.plate ? '#1c1203' : CALM);
  x.fillText(text, c.width / 2, c.height * 0.53);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const m = new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: !o.over, fog: false, toneMapped: false });
  // Tabliczka zapisuje własną głębię: inaczej obiektyw kładzie na niej cienie i nieostrość tego, co jest pod spodem.
  if (o.plate) { if (o.over) { m.depthTest = true; m.depthFunc = THREE.AlwaysDepth; } m.depthWrite = true; m.alphaTest = 0.4; }
  // Mniej niż 1, żeby widok nie przełączał go na nieprzezroczysty.
  m.userData.opacity = 0.999;
  const s = done(new THREE.Sprite(m));
  s.scale.set((c.width / size) * high, (c.height / size) * high, 1);
  s.renderOrder = 8;
  return s;
}

/** Zarys czegoś, czego nie ma w modelu (człowiek, płuca, filiżanka): prześwituje i świeci na brzegach, więc widać, że to dodatek. */
export function ghost(g: THREE.BufferGeometry, color = COLD, power = 1): Veil {
  const m = veil(g, {
    add: true, uniforms: { uColor: { value: new THREE.Color(color) }, uPower: { value: power } },
    fragment: /* glsl */ `
      varying vec3 vN, vV;
      uniform vec3 uColor;
      uniform float uPower, uFade;
      void main() {
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.2);
        gl_FragColor = vec4(uColor, min(1.0, (0.05 + rim * 0.75) * uPower) * uFade);
      }`,
  });
  m.renderOrder = 5;
  return m;
}

/** Stożek o zaokrąglonych końcach: odległość od odcinka z promieniem zmieniającym się od `r` do `q`. */
const limb = (a: THREE.Vector3, b: THREE.Vector3, r: number, q: number): Field => {
  const d = b.clone().sub(a), l = d.lengthSq();
  return (x, y, z) => {
    const px = x - a.x, py = y - a.y, pz = z - a.z, h = Math.max(0, Math.min(1, (px * d.x + py * d.y + pz * d.z) / l));
    const ex = px - d.x * h, ey = py - d.y * h, ez = pz - d.z * h;
    return Math.sqrt(ex * ex + ey * ey + ez * ez) - (r + (q - r) * h);
  };
};
const egg = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number): Field => (x, y, z) => {
  const a = (x - cx) / rx, b = (y - cy) / ry, c = (z - cz) / rz;
  return (Math.sqrt(a * a + b * b + c * c) - 1) * Math.min(rx, ry, rz);
};

/** Miejsca w postaci człowieka o wysokości 1, ze stopami w zerze i twarzą w stronę +z. Lewa strona ciała to +x, jak u kogoś stojącego przodem do nas. */
export const BODY = {
  heart: V(0.012, 0.722, 0.022), head: V(0, 0.932, 0), eye: V(0.017, 0.94, 0.05), brain: V(0, 0.952, -0.006),
  lungs: [V(-0.042, 0.735, 0), V(0.046, 0.735, 0)], hands: [V(-0.17, 0.43, 0.028), V(0.17, 0.43, 0.028)], feet: [V(-0.058, 0.02, 0.03), V(0.058, 0.02, 0.03)], belly: V(0, 0.6, 0.02),
};
/** Gładka postać człowieka o wysokości 1. Budowanie trwa ok. 0,1 s, więc wołaj raz na model. */
export function person(): THREE.BufferGeometry {
  const parts: [Field, number][] = [
    [egg(0, 0.724, 0, 0.092, 0.118, 0.06), 0], [egg(0, 0.625, 0.002, 0.074, 0.1, 0.05), 0.06], [egg(0, 0.53, -0.002, 0.084, 0.066, 0.058), 0.05],
    [limb(V(-0.088, 0.808, -0.004), V(0.088, 0.808, -0.004), 0.034, 0.034), 0.05], [limb(V(0, 0.82, -0.004), V(0, 0.885, 0.004), 0.027, 0.024), 0.03],
  ];
  for (const s of [-1, 1]) {
    parts.push([limb(V(s * 0.112, 0.803, -0.002), V(s * 0.143, 0.63, -0.008), 0.03, 0.022), 0.03], [limb(V(s * 0.143, 0.63, -0.008), V(s * 0.164, 0.482, 0.018), 0.022, 0.0135), 0.015]);
    parts.push([limb(V(s * 0.165, 0.468, 0.02), V(s * 0.172, 0.415, 0.03), 0.0155, 0.011), 0.014]);
    parts.push([limb(V(s * 0.046, 0.5, 0), V(s * 0.052, 0.28, 0.006), 0.05, 0.031), 0.03], [limb(V(s * 0.052, 0.28, 0.006), V(s * 0.056, 0.05, -0.008), 0.031, 0.0165), 0.02]);
    parts.push([limb(V(s * 0.056, 0.024, -0.012), V(s * 0.062, 0.014, 0.055), 0.0175, 0.013), 0.02]);
  }
  const skull = egg(0, 0.945, -0.004, 0.047, 0.055, 0.058), jaw = egg(0, 0.908, 0.012, 0.034, 0.034, 0.038);
  const f: Field = (x, y, z) => {
    let d = parts[0][0](x, y, z);
    for (let i = 1; i < parts.length; i++) d = blend(d, parts[i][0](x, y, z), parts[i][1]);
    return blend(d, blend(skull(x, y, z), jaw(x, y, z), 0.03), 0.016);
  };
  return surface(f, V(-0.21, -0.012, -0.09), V(0.21, 1.012, 0.09), [68, 164, 30], 0.03);
}
