import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';

/**
 * Chmura gazu ze Słońca i niewidzialna tarcza Ziemi. Jednostką jest promień Ziemi, środek układu leży w Ziemi, a Słońce po stronie −X.
 *
 * Tarcza ma kształt przeszkody opływanej przez równy strumień (jednorodny przepływ i źródło w środku Ziemi): tępy nos i długi ogon,
 * tak jak prawdziwa magnetopauza. Dzięki temu drobinki da się prowadzić dokładnie po liniach opływu i żadna nie przenika przez tarczę.
 */
/** Odległość nosa tarczy od środka Ziemi. Naprawdę ok. 10 promieni, tu bliżej, żeby Ziemię było dobrze widać. */
export const NOSE = 2.3;
/** Bez tarczy przeszkodą jest sama planeta. */
const BARE = 1.04;
/** Skąd startują tory: powierzchnia Słońca w tych jednostkach. */
const LANES = 48, TICKS = 256, START = -9.5, LONG = 30, WIDE = 4.6;

/** Tory opływu: [start w poprzek, czas] → (x, odległość od osi, prędkość). */
export function lanes(nose: number): Float32Array {
  const out = new Float32Array(LANES * TICKS * 4), step = LONG / TICKS, small = 12, k = nose * nose;
  for (let i = 0; i < LANES; i++) {
    let x = START, y = 0.02 + (i / (LANES - 1)) ** 1.25 * WIDE;
    // Tor zaczyna się daleko, więc odległość od osi jest prawie ta sama, co w równym strumieniu.
    for (let t = 0; t < TICKS; t++) {
      let speed = 1;
      for (let s = 0; s < small; s++) {
        const d = step / small, f = (px: number, py: number): [number, number] => { const r = Math.sqrt(px * px + py * py), c = k / (r * r * r); return [1 + c * px, c * py]; };
        const [ax, ay] = f(x, y), [bx, by] = f(x + ax * d * 0.5, y + ay * d * 0.5);
        x += bx * d;
        y += by * d;
        speed = Math.sqrt(bx * bx + by * by);
      }
      out.set([x, y, speed, 0], (t * LANES + i) * 4);
    }
  }
  return out;
}

const table = (nose: number) => {
  const t = new THREE.DataTexture(Uint16Array.from(lanes(nose), (x) => THREE.DataUtils.toHalfFloat(x)), LANES, TICKS, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
};

/** Odległość granicy tarczy od środka Ziemi w kierunku o kącie `a` od osi ogona. */
export const edge = (a: number) => NOSE / Math.max(0.02, Math.sin(a / 2));

export interface Flow {
  group: THREE.Group;
  /** Sekundy od wybuchu. Ujemne: chmury nie ma. */
  clock: { value: number };
  /** 1 = tarcza działa (nawet gdy jej nie widać), 0 = planeta bez tarczy. */
  guard: { value: number };
  /** Jak mocno widać tarczę, jak mocno jest ściśnięta i czy planeta bez tarczy traci powietrze. */
  show: { value: number }; press: { value: number }; strip: { value: number };
  /** Krycie samej chmury. */
  dim: { value: number };
  /** Jak bardzo przygasić tarczę i czy odsłonić to, co jest za jej przednimi liniami (0–1). */
  faint: { value: number }; open: { value: number };
  nose: THREE.Object3D; tail: THREE.Object3D; cloud: THREE.Object3D;
  /** Smuga powietrza uciekającego z planety bez tarczy. */
  loss: THREE.Object3D;
}

/** Ile promieni Ziemi na sekundę leci chmura i jak rusza z miejsca. */
const PACE = /* glsl */ `
  float gone(float t) { return t <= 0.0 ? 0.0 : 1.95 * (t - 0.9 * (1.0 - exp(-t / 0.9))); }`;

/** `site` to miejsce wybuchu na Słońcu, w tych samych jednostkach. */
export function flow(site: THREE.Vector3, time: { value: number }): Flow {
  const group = new THREE.Group(), clock = { value: -1 }, guard = { value: 1 }, show = { value: 0 }, press = { value: 0 }, strip = { value: 0 }, dim = { value: 1 }, faint = { value: 0 }, open = { value: 0 };
  const map = { value: table(NOSE) }, bare = { value: table(BARE) };
  const shared = { uClock: clock, uGuard: guard, uPress: press, uMap: map, uBare: bare, uTime: time, uDim: dim, uSite: { value: site } };
  /** Gdzie jest drobinka: tor z tablicy, a przy Słońcu wiązka zwęża się do miejsca wybuchu. */
  const PATH = /* glsl */ `
    uniform sampler2D uMap, uBare;
    uniform float uClock, uGuard, uPress;
    uniform vec3 uSite;
    ${PACE}
    vec3 lane(float cross_, float way) {
      vec2 uv = vec2(cross_ * ${((LANES - 1) / LANES).toFixed(6)} + ${(0.5 / LANES).toFixed(6)}, clamp(way / ${LONG.toFixed(1)}, 0.002, 0.998));
      return mix(texture2D(uBare, uv).xyz, texture2D(uMap, uv).xyz, uGuard);
    }
    /** x, y, z i prędkość. */
    vec4 course(float cross_, float turn, float way) {
      vec3 l = lane(cross_, way);
      // Uderzenie chmury wciska nos tarczy.
      l.x += 0.42 * uPress * smoothstep(-5.5, -1.6, l.x) * smoothstep(3.5, -1.0, l.x);
      float open = smoothstep(${START.toFixed(2)}, ${(START + 6.2).toFixed(2)}, l.x), cone = mix(0.05, 1.0, open);
      vec2 axis = uSite.yz * (1.0 - smoothstep(${START.toFixed(2)}, ${(START + 5.5).toFixed(2)}, l.x));
      float r = l.y * cone;
      return vec4(l.x, axis + r * vec2(cos(turn), sin(turn)), l.z);
    }`;

  // --- chmura: jasne czoło jak bańka, za nim pustka i gęsty środek ---
  const cloud = (count: number, seed: number, soft: boolean) => {
    const r = rng(seed), seedAt = new Float32Array(count * 4), look = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const kind = r(), front = kind < 0.52, core = kind > 0.8;
      const cross_ = core ? 0.42 * r() ** 0.8 : 0.04 + 0.9 * Math.sqrt(r());
      // Czoło jest wypukłe: środek wyprzedza brzegi.
      const lag = (front ? 0.95 * cross_ * cross_ + 0.32 * r() ** 2 : core ? 1.55 + 0.6 * (r() - 0.3) : 0.5 + 1.5 * r() + 0.4 * cross_);
      seedAt.set([cross_, r() * Math.PI * 2, lag, r()], i * 4);
      look.set([r(), soft ? 1 : 0.35 + 0.65 * r() ** 3, front ? 1 : core ? 0.8 : 0.4], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute('seed', new THREE.BufferAttribute(seedAt, 4));
    g.setAttribute('look', new THREE.BufferAttribute(look, 3));
    const points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      // `uReveal`, `uGlow` i `uPixel` podaje scena: po nich poznajemy gęstość ekranu.
      uniforms: { ...shared, uFade: { value: 1 }, uReveal: { value: 1 }, uGlow: { value: 0 }, uPixel: { value: 15 } },
      vertexShader: /* glsl */ `
        attribute vec4 seed; attribute vec3 look;
        uniform float uTime, uPixel, uFade, uDim;
        varying vec4 vC;
        ${PATH}
        void main() {
          float way = gone(uClock - seed.z * 0.62);
          vec4 p = course(seed.x, seed.y, way);
          float wob = 0.1 * smoothstep(1.0, 5.0, way);
          p.xyz += wob * vec3(sin(seed.w * 90.0 + uTime * 1.3), cos(seed.w * 70.0 + uTime * 1.1), sin(seed.w * 50.0 + uTime));
          vec4 mv = modelViewMatrix * vec4(p.xyz, 1.0);
          float unit = length(modelMatrix[0].xyz);
          // Tam, gdzie strumień zwalnia przed tarczą, robi się tłoczno i jaśniej.
          float jam = clamp(1.6 - p.w, 0.0, 1.3), near = smoothstep(0.02, 0.9, way), far = smoothstep(${(LONG - 1).toFixed(1)}, ${(LONG - 9).toFixed(1)}, way);
          float flick = 0.75 + 0.25 * sin(uTime * (2.0 + 5.0 * look.x) + look.x * 60.0);
          vec3 hot = vec3(1.0, 0.66, 0.34), cool = vec3(1.0, 0.36, 0.2);
          vC.rgb = mix(cool, hot, clamp(look.z * 0.7 + 0.5 * jam - 0.02 * way + 0.3 * look.x, 0.0, 1.0));
          // Drobinki, które przelatują przed Ziemią i za nią, przygaszamy: widać wtedy, że w środku jest pusto.
          float slab = 1.0 - 0.94 * smoothstep(0.28, 0.8, abs(sin(seed.y))) * smoothstep(-4.4, -1.9, p.x);
          vC.a = slab * near * far * look.z * flick * (0.55 + jam) * ${soft ? '0.075' : '0.8'} * uFade * uDim;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = way <= 0.0 ? 0.0 : clamp(uPixel * unit * ${soft ? '(34.0 + 46.0 * look.x) * smoothstep(0.0, 4.0, way + 0.6)' : '(1.2 + 2.6 * look.y)'} / -mv.z, ${soft ? '0.0, 210.0' : '1.1, 7.0'});
        }`,
      fragmentShader: /* glsl */ `
        varying vec4 vC;
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          gl_FragColor = vec4(vC.rgb, vC.a * ${soft ? '(1.0 - d) * (1.0 - d)' : 'smoothstep(1.0, 0.2, d)'});
        }`,
    }));
    points.frustumCulled = false;
    points.renderOrder = 5;
    points.userData.untouchable = true;
    return points;
  };
  group.add(cloud(24000, 5, false), cloud(1100, 8, true));

  // --- linie pola: magnes Ziemi ściśnięty od strony Słońca i wyciągnięty w ogon ---
  const tubes: number[] = [], span: number[] = [], rim: number[] = [], index: number[] = [];
  const shape = (p: THREE.Vector3): THREE.Vector3 => {
    const r = p.length(), a = Math.acos(THREE.MathUtils.clamp(p.x / Math.max(r, 1e-6), -1, 1)), b = edge(a) * 0.93;
    const held = r / (1 + (r / b) ** 5) ** 0.2;
    p.multiplyScalar(held / Math.max(r, 1e-6));
    if (p.x > 0) {
      // Ogon: im dalej od Ziemi, tym mocniej linie są wyciągnięte.
      const pull = THREE.MathUtils.smoothstep(held, 1.6, 6);
      p.x *= 1 + 1.5 * pull;
      p.y *= 1 - 0.28 * pull;
    }
    return p;
  };
  const LONGS = 14, SHELLS = [1.75, 2.45, 3.5, 5.4], STEPS = 72, ROUND = 5;
  /** Cienka rurka wzdłuż punktów. `whole` = 1: linia wraca do Ziemi drugim końcem, 0,5: ucieka w ogon. */
  const tube = (pts: THREE.Vector3[], whole: number, shell: number, tag: number) => {
    const first = tubes.length / 3, last = pts.length - 1, t = V(0, 0, 0), u = V(0, 0, 0), w = V(0, 0, 0);
    pts.forEach((p, k) => {
      t.copy(pts[Math.min(last, k + 1)]).sub(pts[Math.max(0, k - 1)]).normalize();
      u.crossVectors(t, Math.abs(t.z) < 0.9 ? V(0, 0, 1) : V(1, 0, 0)).normalize();
      w.crossVectors(t, u);
      for (let j = 0; j < ROUND; j++) {
        const a = (j / ROUND) * Math.PI * 2;
        tubes.push(p.x, p.y, p.z);
        rim.push(u.x * Math.cos(a) + w.x * Math.sin(a), u.y * Math.cos(a) + w.y * Math.sin(a), u.z * Math.cos(a) + w.z * Math.sin(a));
        span.push((k / last) * whole, shell, tag);
        if (k < last) { const m = first + k * ROUND + j, n = first + k * ROUND + ((j + 1) % ROUND); index.push(m, n, m + ROUND, n, n + ROUND, m + ROUND); }
      }
    });
  };
  const line = (through: THREE.Vector3[], shell: number, tag: number) => tube(new THREE.CatmullRomCurve3(through).getPoints(STEPS), 0.5, shell, tag);
  SHELLS.forEach((shell, s) => {
    for (let i = 0; i < LONGS; i++) {
      const lon = ((i + (s % 2) * 0.5) / LONGS) * Math.PI * 2, foot = Math.asin(Math.sqrt(1 / shell)), pts: THREE.Vector3[] = [];
      for (let k = 0; k <= STEPS; k++) {
        const th = foot + ((Math.PI - 2 * foot) * k) / STEPS, r = shell * Math.sin(th) ** 2;
        pts.push(shape(V(r * Math.sin(th) * Math.cos(lon), r * Math.cos(th), r * Math.sin(th) * Math.sin(lon))));
      }
      tube(pts, 1, s / (SHELLS.length - 1), i / LONGS);
    }
  });
  // Z okolic biegunów linie nie wracają: wiatr ze Słońca ciągnie je daleko w ogon.
  for (const pole of [1, -1]) for (let i = 0; i < 13; i++) {
    const lon = (i / 13) * Math.PI * 2 + 0.2, th = 0.12 + 0.13 * ((i * 7) % 5) / 4, from = V(Math.sin(th) * Math.cos(lon), Math.cos(th) * pole, Math.sin(th) * Math.sin(lon));
    const high = 2.1 + 1.7 * ((i * 5) % 13) / 12, wide = Math.sin(lon) * (1 + 0.12 * high);
    line([from, from.clone().multiplyScalar(1.9), V(0.9 + 0.5 * Math.cos(lon), pole * high * 0.86, wide * 1.5), V(4.5, pole * high * 0.98, wide * 2), V(16, pole * high, wide * 2.2)], 1, i / 13);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tubes, 3));
  g.setAttribute('span', new THREE.Float32BufferAttribute(span, 3));
  g.setAttribute('rim', new THREE.Float32BufferAttribute(rim, 3));
  g.setIndex(index);
  const field = veil(g, {
    add: true, uniforms: { uShow: show, uPress: press, uTime: time, uFaint: faint, uOpen: open },
    vertex: /* glsl */ `
      attribute vec3 span, rim;
      uniform float uPress, uTime;
      varying vec3 vSpan;
      varying float vNose, vFront;
      void main() {
        vec3 p = position;
        float out_ = smoothstep(1.0, 2.4, length(p));
        // Uderzenie wciska dzienną stronę, a po ogonie biegnie fala.
        p.x += 0.42 * uPress * out_ * smoothstep(1.5, -1.6, p.x);
        p.yz *= 1.0 - 0.07 * uPress * out_ * smoothstep(-2.0, 2.0, p.x) + 0.05 * uPress * sin(p.x * 1.4 - uTime * 3.0) * smoothstep(1.0, 5.0, p.x);
        vSpan = span;
        vNose = smoothstep(0.5, -2.2, p.x);
        vFront = smoothstep(0.15, 0.75, p.z / max(length(p), 0.01));
        // Linia ma z każdej odległości tę samą grubość na ekranie.
        float deep = -(modelViewMatrix * vec4(p, 1.0)).z / length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p + rim * deep * 0.00115, 1.0);
      }`,
    fragment: /* glsl */ `
      uniform float uShow, uPress, uTime, uFade, uFaint, uOpen;
      varying vec3 vSpan;
      varying float vNose, vFront;
      void main() {
        // Linie wyrastają z biegunów i spotykają się nad równikiem.
        float end = min(vSpan.x, 1.0 - vSpan.x) * 2.0, grown = smoothstep(end * 0.85, end * 0.85 + 0.15, uShow * 1.02);
        float pulse = 0.75 + 0.25 * sin(vSpan.x * 26.0 - uTime * 1.2 + vSpan.z * 40.0);
        vec3 c = mix(vec3(0.24, 0.56, 1.0), vec3(0.62, 0.86, 1.0), vNose * uPress);
        gl_FragColor = vec4(c * (0.42 + 0.5 * vNose * uPress) * pulse * mix(1.0, 0.7, vSpan.y), grown * step(0.004, uShow) * uFade * (1.0 - uFaint) * (1.0 - 0.92 * vFront * uOpen));
      }`,
  });
  field.frustumCulled = false;
  field.renderOrder = 4;

  // --- powierzchnia tarczy: ledwo widoczna bańka, która rozjaśnia się tam, gdzie uderza chmura ---
  const skinPos: number[] = [], skinIdx: number[] = [], RINGS = 60, AROUND = 72;
  for (let i = 0; i <= RINGS; i++) {
    const a = Math.PI - (i / RINGS) ** 1.15 * (Math.PI - 0.24), r = edge(a);
    for (let j = 0; j < AROUND; j++) { const f = (j / AROUND) * Math.PI * 2; skinPos.push(r * Math.cos(a), r * Math.sin(a) * Math.cos(f), r * Math.sin(a) * Math.sin(f)); }
    if (i < RINGS) for (let j = 0; j < AROUND; j++) { const m = i * AROUND + j, n = i * AROUND + ((j + 1) % AROUND); skinIdx.push(m, n, m + AROUND, n, n + AROUND, m + AROUND); }
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.Float32BufferAttribute(skinPos, 3));
  sg.setIndex(skinIdx);
  sg.computeVertexNormals();
  const skin = veil(sg, {
    add: true, side: THREE.DoubleSide, uniforms: { uShow: show, uPress: press, uTime: time, uFaint: faint },
    vertex: /* glsl */ `
      uniform float uPress;
      varying vec3 vAt, vN, vV;
      void main() {
        vec3 p = position;
        p.x += 0.42 * uPress * smoothstep(1.5, -1.6, p.x);
        vAt = p;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      uniform float uShow, uPress, uTime, uFade, uFaint;
      varying vec3 vAt, vN, vV;
      void main() {
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.6);
        float nose = smoothstep(2.0, -2.4, vAt.x), hit = uPress * nose * (0.6 + 0.5 * noise3(vAt * 1.5 + vec3(uTime * 1.6, 0.0, 0.0)));
        float a = (rim * (0.12 + 0.3 * nose) + 0.16 * hit) * uShow * smoothstep(13.0, 5.0, vAt.x);
        gl_FragColor = vec4(mix(vec3(0.2, 0.5, 1.0), vec3(0.6, 0.85, 1.0), hit), a * uFade * (1.0 - uFaint));
      }`,
  });
  skin.frustumCulled = false;
  skin.renderOrder = 4;
  group.add(field, skin);

  // --- planeta bez tarczy: powietrze ulatuje w ogon ---
  const n = 5200, rr = rng(31), start = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) start.set([rr() * Math.PI * 2, rr(), rr(), rr()], i * 4);
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  lg.setAttribute('start', new THREE.BufferAttribute(start, 4));
  const loss = new THREE.Points(lg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uStrip: strip, uTime: time, uFade: { value: 1 }, uReveal: { value: 1 }, uGlow: { value: 0 }, uPixel: { value: 15 } },
    vertexShader: /* glsl */ `
      attribute vec4 start;
      uniform float uTime, uPixel, uFade, uStrip;
      varying float vA;
      void main() {
        // Drobinka powietrza odrywa się od brzegu tarczy i odlatuje z wiatrem.
        float t = fract(start.y + uTime * (0.09 + 0.05 * start.z)), a = start.x;
        float x = -0.25 + 0.5 * start.w + 9.0 * t * t, r = 1.03 + 0.05 * start.z + 0.55 * t + 0.25 * t * sin(start.w * 40.0 + uTime);
        vec4 mv = modelViewMatrix * vec4(x, r * cos(a), r * sin(a), 1.0);
        vA = uStrip * uFade * smoothstep(0.0, 0.05, t) * pow(1.0 - t, 1.6) * 0.75;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uStrip < 0.01 ? 0.0 : clamp(uPixel * length(modelMatrix[0].xyz) * (1.6 + 2.2 * start.z) / -mv.z, 1.2, 8.0);
      }`,
    fragmentShader: 'varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vec3(0.55, 0.78, 1.0), vA * (1.0 - d)); }',
  }));
  loss.frustumCulled = false;
  loss.renderOrder = 5;
  loss.userData.untouchable = true;
  group.add(loss);

  const point = (x: number, y: number, z: number) => { const o = new THREE.Object3D(); o.position.set(x, y, z); group.add(o); return o; };
  return { group, clock, guard, show, press, strip, dim, faint, open, nose: point(-NOSE, 0, 0), tail: point(4.6, 1.5, 0), cloud: point(-5.2, 0.5, 0), loss: point(2.6, 0.75, 0) };
}
/** Droga jednej drobinki w płaszczyźnie ekranu: `start` to odległość od osi przed Ziemią. Wycinek między `from` a `to` na osi x. */
export function course(start: number, from: number, to: number): THREE.Vector3[] {
  const at = lanes(NOSE), i = Math.round(((Math.abs(start) - 0.02) / WIDE) ** (1 / 1.25) * (LANES - 1)), out: THREE.Vector3[] = [];
  for (let t = 0; t < TICKS; t += 4) { const k = (t * LANES + i) * 4, x = at[k]; if (x >= from && x <= to) out.push(V(x, at[k + 1] * Math.sign(start), 0)); }
  return out;
}
/** Gdzie na osi jest czoło chmury po `t` sekundach od wybuchu. */
export const ahead = (t: number) => (t <= 0 ? START : START + 1.95 * (t - 0.9 * (1 - Math.exp(-t / 0.9))));
/** Kiedy czoło chmury dochodzi do tarczy, w sekundach od wybuchu. */
export const ARRIVAL = 4.4;
