import * as THREE from 'three';
import { FullScreenQuad, Pass } from 'three/addons/postprocessing/Pass.js';

/**
 * Obiektyw: cienie w zagłębieniach i na stykach brył oraz łagodna nieostrość daleko za tematem i tuż przed nim.
 * Oba efekty liczą się z głębi obrazu w połowie rozdzielczości. Bez nich gęste wnętrza wyglądają płasko.
 */
const quadVertex = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

const DEPTH = /* glsl */ `
  uniform highp sampler2D tDepth;
  uniform vec4 uLens; // bliska i daleka płaszczyzna, tangensy połowy kąta w poziomie i w pionie
  float depthAt(vec2 uv) {
    float d = texture2D(tDepth, uv).r;
    return d >= 1.0 ? uLens.y : uLens.x * uLens.y / max(1e-12, uLens.y - (uLens.y - uLens.x) * d);
  }
  vec3 placeAt(vec2 uv) { float z = depthAt(uv); return vec3((uv * 2.0 - 1.0) * uLens.zw * z, -z); }
  float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;

const shade = (fragment: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({
  vertexShader: quadVertex, fragmentShader: `varying vec2 vUv;\n${fragment}`, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending,
});

export class LensPass extends Pass {
  /** Odległość ostrości, zasięg cieni i siły obu efektów. */
  focus = 1;
  hollow = 1;
  blur = 1;
  private depth = { value: null as THREE.Texture | null };
  private lens = { value: new THREE.Vector4() };
  private half = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false }));
  private quad = new FullScreenQuad();
  private occlusion = shade(/* glsl */ `
    ${DEPTH}
    uniform float uReach;
    void main() {
      vec3 p = placeAt(vUv);
      if (-p.z >= uLens.y * 0.99) { gl_FragColor = vec4(1.0, uLens.y, 0.0, 1.0); return; }
      vec2 px = 1.0 / vec2(textureSize(tDepth, 0));
      vec3 l = p - placeAt(vUv - vec2(px.x, 0.0)), r = placeAt(vUv + vec2(px.x, 0.0)) - p;
      vec3 d = p - placeAt(vUv - vec2(0.0, px.y)), u = placeAt(vUv + vec2(0.0, px.y)) - p;
      vec3 c = cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(u.z) ? d : u);
      vec3 n = dot(c, c) > 0.0 ? normalize(c) : vec3(0.0, 0.0, 1.0);
      float turn = grain(gl_FragCoord.xy) * 6.2831853;
      const int N = 18;
      float sum = 0.0;
      for (int i = 0; i < N; i++) {
        float k = (float(i) + 0.5) / float(N);
        // Gęściej przy środku: styki brył są ważniejsze niż dalekie sąsiedztwo.
        float reach = uReach * k * k;
        float a = turn + float(i) * 2.3999632;
        vec2 uv = vUv + vec2(cos(a), sin(a)) * reach / (-p.z * 2.0 * uLens.zw);
        vec3 v = placeAt(uv) - p;
        float vv = dot(v, v);
        float near = max(0.0, 1.0 - vv / (uReach * uReach));
        sum += near * max(0.0, dot(v, n) - 0.0025 * -p.z) / sqrt(vv + 1e-14);
      }
      gl_FragColor = vec4(max(0.0, 1.0 - 1.9 * sum / float(N)), -p.z, 0.0, 1.0);
    }`, { tDepth: this.depth, uLens: this.lens, uReach: { value: 0.1 } });
  private soften = shade(/* glsl */ `
    uniform sampler2D tMap;
    uniform vec2 uStep;
    void main() {
      vec2 mid = texture2D(tMap, vUv).rg;
      float sum = mid.r, all = 1.0;
      for (int i = 1; i <= 3; i++) for (int s = -1; s <= 1; s += 2) {
        vec2 q = texture2D(tMap, vUv + uStep * float(i * s)).rg;
        float w = max(0.0, 1.0 - abs(q.g - mid.g) / (0.02 * mid.g)) * (1.0 - float(i) * 0.22);
        sum += q.r * w; all += w;
      }
      gl_FragColor = vec4(sum / all, mid.g, 0.0, 1.0);
    }`, { tMap: { value: null }, uStep: { value: new THREE.Vector2() } });
  private static COC = /* glsl */ `
    uniform float uFocus, uBlur;
    /** Promień rozmycia w wysokościach obrazu. Głębokość wokół tematu zostaje ostra. */
    float cocOf(float z) {
      // Puste tło i mgły na jego tle nie mają własnej głębi: rozmycie dałoby tylko ziarno.
      if (z >= uLens.y * 0.99) return 0.0;
      float far = max(0.0, (z - uFocus * 1.32) / z), near = max(0.0, (uFocus * 0.72 - z) / z);
      return min(0.013, far * 0.022 + near * 0.012) * uBlur;
    }`;
  private gather = shade(/* glsl */ `
    ${DEPTH}
    ${LensPass.COC}
    uniform sampler2D tMap;
    void main() {
      float z = depthAt(vUv), own = cocOf(z);
      vec3 sum = min(texture2D(tMap, vUv).rgb, vec3(24.0));
      float all = 1.0, spread = own;
      float turn = grain(gl_FragCoord.xy) * 6.2831853, aspect = uLens.w / uLens.z;
      const int N = 26;
      for (int i = 0; i < N; i++) {
        float r = 0.013 * uBlur * sqrt((float(i) + 0.5) / float(N)), a = turn + float(i) * 2.3999632;
        vec2 uv = vUv + vec2(cos(a) * aspect, sin(a)) * r;
        float qz = depthAt(uv), q = cocOf(qz);
        // Tło nie może wylewać się na ostry przedmiot przed nim.
        if (qz > z) q = min(q, own * 1.5);
        float w = smoothstep(r - 0.0012, r + 0.0012, q);
        sum += min(texture2D(tMap, uv).rgb, vec3(24.0)) * w; all += w;
        spread = max(spread, q * w);
      }
      gl_FragColor = vec4(sum / all, spread);
    }`, { tDepth: this.depth, uLens: this.lens, tMap: { value: null }, uFocus: { value: 1 }, uBlur: { value: 1 } });
  private join = shade(/* glsl */ `
    uniform sampler2D tMap, tHollow, tBlur;
    uniform float uHollow, uHeight, uBlur;
    void main() {
      vec4 c = texture2D(tMap, vUv);
      if (uBlur > 0.01) {
        vec4 b = texture2D(tBlur, vUv);
        c.rgb = mix(c.rgb, b.rgb, smoothstep(0.7, 2.4, b.a * uHeight));
      }
      float open = texture2D(tHollow, vUv).r;
      // To, co samo świeci, nie ciemnieje w zagłębieniach.
      float lit = smoothstep(0.9, 2.5, max(c.r, max(c.g, c.b)));
      float k = mix(1.0, open * open * (3.0 - 2.0 * open) * 0.35 + open * 0.65, uHollow * (1.0 - lit));
      // Cień w żywym kolorze jest nasycony, a nie szary.
      gl_FragColor = vec4(c.rgb * pow(vec3(max(k, 0.02)), mix(vec3(1.0), 1.35 - 0.5 * c.rgb / max(1e-4, max(c.r, max(c.g, c.b))), 0.6)), 1.0);
    }`, { tMap: { value: null }, tHollow: { value: null }, tBlur: { value: null }, uHollow: { value: 1 }, uHeight: { value: 1 }, uBlur: { value: 1 } });

  constructor(private camera: THREE.PerspectiveCamera) { super(); }

  override setSize(w: number, h: number) {
    for (const t of this.half) t.setSize(Math.max(1, w >> 1), Math.max(1, h >> 1));
    this.join.uniforms.uHeight.value = h;
  }

  private draw(renderer: THREE.WebGLRenderer, m: THREE.Material, to: THREE.WebGLRenderTarget | null) {
    this.quad.material = m;
    renderer.setRenderTarget(to);
    this.quad.render(renderer);
  }

  override render(renderer: THREE.WebGLRenderer, write: THREE.WebGLRenderTarget, read: THREE.WebGLRenderTarget) {
    const cam = this.camera, ty = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    this.depth.value = read.depthTexture;
    this.lens.value.set(cam.near, cam.far, ty * cam.aspect, ty);
    const [a, b, c] = this.half;
    this.occlusion.uniforms.uReach.value = this.focus * 0.075;
    this.draw(renderer, this.occlusion, a);
    for (const [from, to, x, y] of [[a, b, 1, 0], [b, a, 0, 1]] as const) {
      this.soften.uniforms.tMap.value = from.texture;
      this.soften.uniforms.uStep.value.set(x / a.width, y / a.height);
      this.draw(renderer, this.soften, to);
    }
    if (this.blur > 0.01) {
      const u = this.gather.uniforms;
      u.tMap.value = read.texture;
      u.uFocus.value = this.focus;
      u.uBlur.value = this.blur;
      this.draw(renderer, this.gather, c);
    }
    const j = this.join.uniforms;
    j.tMap.value = read.texture;
    j.tHollow.value = a.texture;
    j.tBlur.value = c.texture;
    j.uHollow.value = this.hollow;
    j.uBlur.value = this.blur;
    this.draw(renderer, this.join, this.renderToScreen ? null : write);
  }

  override dispose() {
    for (const t of this.half) t.dispose();
    for (const m of [this.occlusion, this.soften, this.gather, this.join]) m.dispose();
    this.quad.dispose();
  }
}
