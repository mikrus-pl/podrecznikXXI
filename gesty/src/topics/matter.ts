import * as THREE from 'three';

/**
 * Materiały tematów: zwykły materiał fizyczny three.js z doklejoną fakturą liczoną w shaderze.
 * Szczegół faktury pojawia się dopiero z bliska, bo jej najdrobniejsze warstwy gasną, gdy są mniejsze od piksela.
 */

/** Szum bez `sin`, więc taki sam na każdej karcie. `fbm` dostaje rozmiar piksela i pomija warstwy, których i tak nie widać. */
export const NOISE = /* glsl */ `
  float hash3(vec3 i) {
    i = fract(i * vec3(0.1031, 0.1030, 0.0973));
    i += dot(i, i.zyx + 31.32);
    return fract((i.x + i.y) * i.z);
  }
  /** Gładki szum −1..1. */
  float noise3(vec3 x) {
    vec3 i = floor(x), f = x - i;
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return 2.0 * mix(
      mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z) - 1.0;
  }
  /** Kilka warstw szumu; \`px\` to rozmiar piksela w jednostkach x. */
  float fbm(vec3 x, int layers, float px) {
    float sum = 0.0, a = 0.5;
    for (int i = 0; i < layers; i++) {
      float seen = 1.0 - smoothstep(0.25, 0.7, px);
      if (seen <= 0.0) break;
      sum += a * seen * noise3(x);
      x = x * 2.03 + 17.7; px *= 2.03; a *= 0.5;
    }
    return sum;
  }
  /** Komórki Woronoja: x = odległość do najbliższego środka, y = do drugiego, z = los komórki. */
  vec3 cells(vec3 x) {
    vec3 i = floor(x), f = x - i;
    vec3 best = vec3(9.0, 9.0, 0.0);
    for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) for (int c = -1; c <= 1; c++) {
      vec3 g = vec3(a, b, c), q = i + g;
      float r = hash3(q);
      vec3 d = g + vec3(r, hash3(q + 71.0), hash3(q + 153.0)) - f;
      float l = dot(d, d);
      if (l < best.x) best = vec3(l, best.x, r); else if (l < best.y) best.y = l;
    }
    return vec3(sqrt(best.xy), best.z);
  }
`;

export interface MatterOptions {
  color?: THREE.ColorRepresentation;
  roughness?: number;
  metalness?: number;
  /** Wilgotny połysk na wierzchu: 0–1. */
  wet?: number;
  /** Światło prześwitujące przy krawędzi, jak w żywej tkance. */
  rim?: THREE.ColorRepresentation;
  rimPower?: number;
  /** `float relief(vec3 p, float px)`: wysokość faktury w jednostkach obiektu. */
  relief?: string;
  /** `vec3 tint(vec3 p, vec3 c, float px)`: kolor w danym miejscu. */
  tint?: string;
  /** `vec3 shine(vec3 p, vec3 c)`: własne światło w danym miejscu. */
  shine?: string;
  /** `vec3 move(vec3 p)`: przesunięcie wierzchołków; normalne liczą się same. */
  move?: string;
  /** Krok do liczenia normalnych po przesunięciu, w jednostkach obiektu. */
  moveStep?: number;
  /** `float keep(vec3 p)`: ujemne wycina kawałek bryły, z gładką krawędzią. */
  keep?: string;
  /** Kod wspólny dla powyższych funkcji. */
  head?: string;
  uniforms?: Record<string, THREE.IUniform>;
  side?: THREE.Side;
  /** Kolor drugiej strony powierzchni. */
  inside?: THREE.ColorRepresentation;
  flat?: boolean;
  env?: number;
  vertexColors?: boolean;
  /** Współrzędne faktury z kształtu pojedynczej kopii, a nie z całej grupy (dla InstancedMesh). */
  own?: boolean;
}

const num = (n: number) => (Number.isInteger(n) ? n.toFixed(1) : String(n));

export function matter(o: MatterOptions): THREE.MeshStandardMaterial {
  const base = {
    color: o.color ?? '#ffffff', roughness: o.roughness ?? 0.5, metalness: o.metalness ?? 0,
    side: o.side ?? THREE.FrontSide, flatShading: o.flat ?? false, envMapIntensity: o.env ?? 1, vertexColors: o.vertexColors ?? false,
  };
  const m = o.wet ? new THREE.MeshPhysicalMaterial({ ...base, clearcoat: o.wet, clearcoatRoughness: 0.28 }) : new THREE.MeshStandardMaterial(base);
  m.userData.dissolve = true;
  m.userData.edge = !!o.keep;
  if (o.keep) m.alphaToCoverage = true;
  const uniforms: Record<string, THREE.IUniform> = {
    ...o.uniforms,
    uRim: { value: new THREE.Color(o.rim ?? '#000000') },
    uInside: { value: new THREE.Color(o.inside ?? '#ffffff') },
  };
  m.userData.uniforms = uniforms;
  const declare = Object.entries(uniforms).map(([k, u]) => `uniform ${typeOf(u.value)} ${k};`).join('\n');
  const head = `${NOISE}\n${declare}\n${o.head ?? ''}`;

  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${o.move ? `${head}\n${o.move}` : ''}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${o.move ? `
        vec3 mvT = normalize(abs(objectNormal.y) < 0.9 ? cross(objectNormal, vec3(0, 1, 0)) : cross(objectNormal, vec3(1, 0, 0)));
        vec3 mvB = cross(objectNormal, mvT);
        vec3 mv0 = position + move(position);
        vec3 mvA = position + mvT * ${num(o.moveStep ?? 0.01)}, mvC = position + mvB * ${num(o.moveStep ?? 0.01)};
        vec3 mvN = cross(mvA + move(mvA) - mv0, mvC + move(mvC) - mv0);
        objectNormal = dot(mvN, mvN) > 0.0 ? normalize(mvN) : objectNormal;` : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${o.move ? 'transformed = mv0;' : ''}
        vAt = position;
        #if defined(USE_INSTANCING) && ${o.own ? 0 : 1}
          vAt = (instanceMatrix * vec4(position, 1.0)).xyz;
        #endif`);
    let f = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${head}\n${o.relief ?? ''}\n${o.tint ?? ''}\n${o.shine ?? ''}\n${o.keep ?? ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 atX = dFdx(vAt), atY = dFdy(vAt);
        float atPx = max(length(atX), length(atY));
        ${o.inside ? 'if (!gl_FrontFacing) diffuseColor.rgb = uInside;' : ''}
        ${o.tint ? 'diffuseColor.rgb = tint(vAt, diffuseColor.rgb, atPx);' : ''}
`)
      // Wycięte kawałki odpadają na samym początku, zanim policzy się kosztowna faktura.
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        ${o.keep ? `
          float left = keep(vAt), kept = clamp(left / max(fwidth(left), 1e-9) + 0.5, 0.0, 1.0);
          if (kept <= 0.0) discard;` : ''}`)
      .replace('#include <alphamap_fragment>', `#include <alphamap_fragment>\n${o.keep ? 'diffuseColor.a *= kept;' : ''}`)
      .replace('#include <emissivemap_fragment>', `
        {
          // Na zdegenerowanym trójkącie normalna bywa „nie-liczbą”. Sprawdzamy po bitach, bo sterownik potrafi usunąć isnan().
          uvec3 bits = floatBitsToUint(normal) & 0x7f800000u;
          if (any(equal(bits, uvec3(0x7f800000u)))) normal = normalize(vViewPosition);
        }
        #include <emissivemap_fragment>
        {
          vec3 rimV = normalize(vViewPosition);
          float edge = max(0.0, 1.0 - abs(dot(normal, rimV)));
          totalEmissiveRadiance += uRim * pow(edge, ${num(o.rimPower ?? 2.2)});
          ${o.shine ? 'totalEmissiveRadiance += shine(vAt, diffuseColor.rgb);' : ''}
        }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        #ifndef OPAQUE
          // Kilka próbek na piksel daje kilka stopni krycia; ziarno wygładza przejścia między nimi.
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (gl_FragColor.a < 0.999) gl_FragColor.a = clamp(gl_FragColor.a + (grain - 0.5) * 0.25, 0.0, 1.0);
        #endif`);
    if (o.relief) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          float h0 = relief(vAt, atPx);
          float hx = relief(vAt + atX, atPx) - h0, hy = relief(vAt + atY, atPx) - h0;
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
          float grow = length(sx) / max(length(atX), 1e-12);
          vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
          float det = dot(sx, r1);
          vec3 slope = sign(det) * grow * (hx * r1 + hy * r2);
          vec3 bent = abs(det) * normal - slope;
          if (dot(bent, bent) > 0.0) normal = normalize(bent);
        }`);
    s.fragmentShader = f;
  };
  const key = [o.relief, o.tint, o.shine, o.move, o.keep, o.head, o.own, o.inside ? 1 : 0, o.rimPower, o.moveStep, declare].join('|');
  m.customProgramCacheKey = () => key;
  return m;
}

/** Cień bryły, którą porusza `move` w shaderze: bez tego cień zostałby w miejscu spoczynku. */
export function shadowOf(o: Pick<MatterOptions, 'move' | 'head' | 'uniforms' | 'keep'>): THREE.MeshDepthMaterial {
  const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  const code = `${NOISE}\n${Object.entries(o.uniforms ?? {}).map(([k, u]) => `uniform ${typeOf(u.value)} ${k};`).join('\n')}\n${o.head ?? ''}\n${o.move ?? ''}`;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, o.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${code}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = position;\ntransformed += move(position);');
    if (o.keep) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${code}\n${o.keep}`).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (keep(vAt) < 0.0) discard;');
  };
  m.customProgramCacheKey = () => code + (o.keep ?? '');
  return m;
}

function typeOf(v: unknown): string {
  if (typeof v === 'number') return 'float';
  if (v instanceof THREE.Color || v instanceof THREE.Vector3) return 'vec3';
  if (v instanceof THREE.Vector2) return 'vec2';
  if (v instanceof THREE.Vector4) return 'vec4';
  if (v instanceof THREE.Matrix4) return 'mat4';
  if (v instanceof THREE.Matrix3) return 'mat3';
  if (v instanceof THREE.Data3DTexture) return 'mediump sampler3D';
  if (v instanceof THREE.Texture) return 'sampler2D';
  throw new Error('Nieznany typ zmiennej shadera');
}

/** Dołącza własny shader przezroczystej warstwy (mgła, płomień, poświata) do wygaszania poziomów. Nigdy nie łapią go palce. */
export function veil(geometry: THREE.BufferGeometry, o: {
  vertex?: string; fragment: string; uniforms?: Record<string, THREE.IUniform>; side?: THREE.Side; add?: boolean; depthTest?: boolean;
}): THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: o.depthTest ?? true, side: o.side ?? THREE.FrontSide,
    blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, ...o.uniforms },
    vertexShader: o.vertex ?? /* glsl */ `
      varying vec3 vAt, vN, vV;
      void main() {
        vec4 at = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          at = instanceMatrix * at;
          n = mat3(instanceMatrix) * n;
        #endif
        vAt = at.xyz;
        vec4 mv = modelViewMatrix * at;
        vN = normalMatrix * n;
        vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `${NOISE}\n${o.fragment}`,
  }));
  mesh.userData.untouchable = true;
  return mesh;
}
