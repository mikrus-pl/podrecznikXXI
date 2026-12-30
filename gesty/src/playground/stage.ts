import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Rect } from '../core/tracker';
import { BACKDROP } from './objects/shapes';
import { Item, World } from './world';

const bgVertex = /* glsl */ `
  varying vec2 vPx;
  uniform vec2 uView;
  void main() {
    vPx = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5) * uView;
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }`;

const bgFragment = /* glsl */ `
  varying vec2 vPx;
  ${BACKDROP}
  void main() { gl_FragColor = vec4(backdrop(vPx), 1.0); }`;

/**
 * Ile punktów obrazu rysujemy najwyżej. Na ekranie 5K pełna gęstość to 11 mln, każdy liczony czterokrotnie:
 * karta nie nadąża wtedy razem z kamerą i śledzeniem dłoni, a różnicy prawie nie widać.
 */
const PIXELS = { most: 5e6, least: 1.4e6 };

/**
 * Poświata, której nie zepsuje pojedynczy błędny piksel. Bez tego jedna „nie-liczba” w obrazie
 * rozlewa się przy rozmywaniu na prawie cały ekran i gasi go na czarno.
 */
function safeBloom(): UnrealBloomPass {
  const pass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.3, 0.35, 0.6);
  const m = pass.materialHighPassFilter;
  const read = 'vec4 texel = texture2D( tDiffuse, vUv );';
  if (!m.fragmentShader.includes(read)) throw new Error('Inna wersja poświaty w three.js: popraw safeBloom()');
  // Po bitach, bo sterownik potrafi usunąć zwykłe isnan().
  m.fragmentShader = m.fragmentShader.replace(read, `${read}
    uvec4 bits = floatBitsToUint( texel ) & 0x7f800000u;
    if ( any( equal( bits, uvec4( 0x7f800000u ) ) ) ) texel = vec4( 0.0 );
    texel = min( texel, vec4( 1000.0 ) );`);
  m.needsUpdate = true;
  return pass;
}

/** Świat narysowany na płótnie, z obrazem kamery w tle i poświatą. */
export class Stage extends World {
  protected renderer: THREE.WebGLRenderer;
  protected composer: EffectComposer;
  protected bloom = safeBloom();
  protected key = new THREE.DirectionalLight('#ffe2b8', 2.6);
  protected sky = new THREE.HemisphereLight('#a9c8ff', '#1a1008', 1.1);
  protected pixels = PIXELS.most;
  private pace = { ms: 16, frames: 0 };

  /** `depth`: zachowaj głębię obrazu, żeby dało się z niej policzyć cienie w zagłębieniach i ostrość. */
  constructor(canvas: HTMLCanvasElement, depth = false) {
    super();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      vertexShader: bgVertex, fragmentShader: bgFragment, depthTest: false, depthWrite: false, uniforms: this.backdrop,
    }));
    quad.frustumCulled = false;
    quad.renderOrder = -1000;
    this.scene.background = new THREE.Color(0x000000);
    this.key.position.set(3, 4, 5);
    this.scene.add(quad, this.sky, this.key);

    const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    if (depth) target.depthTexture = new THREE.DepthTexture(1, 1, THREE.FloatType);
    this.composer = new EffectComposer(this.renderer, target);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  setVideo(video: HTMLVideoElement) {
    const t = new THREE.VideoTexture(video);
    t.colorSpace = THREE.NoColorSpace;
    this.backdrop.uMap.value = t;
    this.backdrop.uOn.value = 1;
  }

  resize(w: number, h: number) {
    this.pixelRatio = Math.min(window.devicePixelRatio, 1.75, Math.sqrt(this.pixels / (w * h)));
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(this.pixelRatio);
    this.composer.setSize(w, h);
    this.setSize(w, h);
  }

  /**
   * Gdy komputer nie nadąża przez dłuższą chwilę, obraz robi się mniej gęsty zamiast się ścinać.
   * Trzeba wołać tuż przed `render`: zmiana gęstości czyści płótno i bez nowego obrazu mignęłoby na czarno.
   */
  keepUp(ms: number) {
    const p = this.pace;
    if (ms > 120) return;
    p.ms += (ms - p.ms) * 0.03;
    if (++p.frames < 90 || p.ms < 21 || this.pixels <= PIXELS.least) return;
    this.pixels = Math.max(PIXELS.least, Math.min(this.pixels, this.width * this.height * this.pixelRatio ** 2) * 0.7);
    this.pace = { ms: 16, frames: 0 };
    this.resize(this.width, this.height);
  }

  /** Skan dłoni i nagrywarka chowają przedmioty, a odtwarzanie nagrania także kamerę. */
  show(items: boolean, video: boolean) {
    for (const it of this.items) it.root.visible = items;
    this.floor.visible = items;
    this.backdrop.uOn.value = video && this.backdrop.uMap.value ? 1 : 0;
  }

  setVideoRect(r: Rect, framed: boolean) {
    this.backdrop.uRect.value.set(r.x, r.y, r.w, r.h);
    this.backdrop.uSoft.value = framed ? 0.05 : 0.0001;
  }

  async addModel(file: File): Promise<Item> {
    const gltf = await new GLTFLoader().parseAsync(await file.arrayBuffer(), '');
    const body = gltf.scene;
    const ball = new THREE.Box3().setFromObject(body).getBoundingSphere(new THREE.Sphere());
    const wrap = new THREE.Group();
    wrap.add(body);
    body.position.sub(ball.center);
    wrap.scale.setScalar(1 / (ball.radius || 1));
    const name = file.name.replace(/\.\w+$/, '').toUpperCase().slice(0, 22);
    return this.place(new Item(name, 'wczytany model', { root: wrap, levels: [] }));
  }

  render(now: number, dt: number) {
    this.step(now, dt);
    this.composer.render(dt);
  }
}
