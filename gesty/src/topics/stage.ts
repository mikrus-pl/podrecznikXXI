import * as THREE from 'three';
import type { Body, Level, Look, Step } from '../playground/objects/shapes';
import type { Aim, Grip } from '../adapters/space';
import { Stage } from '../playground/stage';
import { FOV, Item } from '../playground/world';
import { glide } from './glide';
import { LensPass } from './lens';

/** Progi jakości: ile punktów obrazu, ile próbek na krawędziach, jak duża mapa cieni i które efekty. */
export type Quality = 'low' | 'medium' | 'high';
export const QUALITIES: Quality[] = ['low', 'medium', 'high'];
/** Przyciemnienie kamery na start: pokój ledwo widać, więc nie odciąga uwagi od modelu. */
export const DIM = 0.75;
const PRESETS: Record<Quality, { pixels: number; samples: number; shadow: number; hollow: boolean; blur: boolean; crowd: number }> = {
  high: { pixels: 5e6, samples: 4, shadow: 2048, hollow: true, blur: true, crowd: 1 },
  medium: { pixels: 2.3e6, samples: 4, shadow: 1024, hollow: true, blur: false, crowd: 1 },
  low: { pixels: 1.05e6, samples: 2, shadow: 0, hollow: false, blur: false, crowd: 0.5 },
};
/** Klatka dłuższa niż tyle ms nie zostawia zapasu na 60 klatek na sekundę. */
const SMOOTH = 12;

type FullLook = Required<Look>;
const BASE: FullLook = {
  top: '#16202c', bottom: '#040507', key: '#fff1de', power: 2.6, from: [-0.55, 0.8, 0.75], fixed: 0,
  sky: '#b9d2ff', ground: '#2a1c16', ambient: 0.55, env: 0.55, fog: [0, 0], exposure: 1, glow: 0.22, hollow: 1, blur: 0.6, shadow: 1,
};
/** Najmniejsza wysokość kąta widzenia pod podpisy po bokach: węższe okno odsuwa kamerę. */
const ROOMY = 1.25;

/** Miękkie studio do odbić: jasny panel z góry, chłodny z tyłu, ciemna podłoga. */
function studio(renderer: THREE.WebGLRenderer): THREE.Texture {
  const s = new THREE.Scene();
  const wall = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'varying vec3 vP; void main() { vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec3 vP; void main() { float y = normalize(vP).y; gl_FragColor = vec4(mix(vec3(0.05, 0.045, 0.05), vec3(0.34, 0.4, 0.5), smoothstep(-0.5, 0.9, y)), 1.0); }',
  }));
  s.add(wall);
  const panel = (x: number, y: number, z: number, w: number, h: number, color: string, power: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel(-4, 7, 3, 7, 5, '#fff2e0', 7);
  panel(6, 2.5, 2, 2, 6, '#e6f0ff', 4);
  panel(2, 3, -8, 9, 3, '#9cc4ff', 5);
  panel(-8, -1, -1, 2, 5, '#ffd9b8', 2);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const out = pmrem.fromScene(s, 0.03).texture;
  pmrem.dispose();
  s.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
  return out;
}

interface Flight {
  t: number; time: number;
  from: { dist: number; target: THREE.Vector3; yaw: number; pitch: number; roll: number; level: number };
  /** Lot do innego miejsca: w połowie widać całość i wtedy model przestawia się na nowe miejsce. Tu są poziomy miejsca, z którego lecimy. */
  hop?: { was: Level[]; way: ReturnType<typeof glide> };
}

/** Scena jednego tematu: jeden obiekt na środku, światło dobrane do poziomu i spokojne przeloty między poziomami. */
export class TopicStage extends Stage {
  item!: Item;
  private lens: LensPass;
  private back: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private flight: Flight | null = null;
  private looks: FullLook[] = [];
  private environment: THREE.Texture;
  /** Wybrany czas przelotu; 0 = od razu (np. przy ograniczonym ruchu). */
  calm = false;
  onLevel: (level: number) => void = () => {};
  /** Wołane, gdy komputer nie nadąża i jakość sama schodzi o próg. */
  onQuality: (q: Quality) => void = () => {};
  quality: Quality = 'high';
  /** Rzeczy na ekranie, na których zatrzymuje się palec albo które można złapać; zna je widok. */
  aim: (x: number, y: number) => Aim | null = () => null;
  grab: (x: number, y: number) => Grip | null = () => null;
  /** Trwa pokaz: model i kamera słuchają tylko jego. */
  busy = false;
  /** Jak mocno widać obraz z kamery (0–1); w pokazie znika. */
  mirror = 1;
  /** Jak bardzo jest przyciemniony: 0 to najjaśniej, a przy 1 nie widać go wcale i zostają tylko wycięte dłonie. */
  dim = DIM;
  /** O jaką część ekranu unieść model, żeby zrobić pod nim miejsce na słowa pokazu: połowa ich wysokości. */
  lift = 0;
  private liftNow = 0;
  private sway = 0;
  /** Jakość wybrana ręcznie nie zmienia się sama. */
  chosen = false;

  constructor(canvas: HTMLCanvasElement) {
    super(canvas, true);
    this.closest = { eye: 1e-6, near: 1e-6 };
    this.levelRate = 0;
    this.scene.remove(this.floor);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.environment = studio(this.renderer);
    this.scene.environment = this.environment;
    this.scene.fog = new THREE.Fog(0x000000, 1e5, 2e5);
    this.scene.add(this.key.target);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.radius = 1.6;
    this.lens = new LensPass(this.camera);
    this.composer.insertPass(this.lens, 1);
    this.bloom.threshold = 1;
    this.bloom.radius = 0.55;
    this.back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      // Rysowane z bryłami nieprzezroczystymi, czyli przed nimi: przezroczyste idą dopiero po nich i zamalowałyby model.
      depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uTop: { value: new THREE.Color() }, uBottom: { value: new THREE.Color() }, uOver: { value: 1 } },
      vertexShader: 'varying vec2 vAt; void main() { vAt = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }',
      fragmentShader: /* glsl */ `
        varying vec2 vAt;
        uniform vec3 uTop, uBottom;
        uniform float uOver;
        void main() {
          vec3 c = mix(uTop, uBottom, smoothstep(0.1, 1.25, length(vAt * vec2(0.75, 0.85) - vec2(-0.1, 0.25))));
          // Ziarno ukrywa schodki w ciemnym przejściu.
          float g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
          gl_FragColor = vec4(max(vec3(0.0), c * (1.0 + g * 0.05)), uOver);
        }`,
    }));
    this.back.frustumCulled = false;
    this.back.renderOrder = -999;
    this.scene.add(this.back);
  }

  /** Na tej scenie nie ma obiektów pola treningowego. */
  override reset() {}

  open(name: string, body: Body): Item {
    this.item = this.add(new Item(name, '', body));
    this.item.reveal = 1;
    this.turn();
    this.enter(this.item, 1);
    this.arrive();
    return this.item;
  }

  protected override room(): number {
    // Na telefonie w pokazie dopiski stoją nad i pod modelem, więc może on sięgać prawie od brzegu do brzegu.
    if (this.busy && this.width < 720) return Math.max(1, (0.84 * (this.at ? this.seen.wide ?? 1 : 1)) / Math.max(0.2, this.camera.aspect));
    // Nad słowami pokazu zostaje mniej miejsca, więc gdy zajmują dużo, kamera staje dalej.
    return Math.max(1, ROOMY / Math.max(0.2, this.camera.aspect)) ** 0.85 * Math.max(1, 1 / (1.3 * (1 - 2 * this.lift)));
  }

  /** Poziomy miejsca, które model teraz pokazuje; w pierwszej połowie lotu do innego miejsca to jeszcze to poprzednie. */
  private shownLevels: Level[] = [];
  /** Model i światła przestawiają się na wybrane miejsce. */
  private turn() {
    const it = this.item;
    this.shownLevels = [...it.levels];
    this.looks = it.levels.map((l) => ({ ...BASE, ...l.look }));
    if (it.place) it.body.turn?.(it.place);
  }

  /** Skąd zaczyna się lot do innego miejsca; ustawia go tylko `travel`. */
  private leaving: Level[] | null = null;
  /** Leci do wybranego miejsca. Z innego miejsca najpierw oddala się, żeby było widać, dokąd. */
  travel(id: string, level = 2) {
    const it = this.item, inside = it.level > 1.02;
    if (it.place !== id) {
      it.choose(id);
      if (inside && !this.calm) this.leaving = this.shownLevels;
    }
    this.enter(it, level);
  }

  override setSize(w: number, h: number) {
    super.setSize(w, h);
    this.shift();
    // Zmiana kształtu okna: ten sam poziom, tylko z innej odległości. W trakcie przelotu zmienia się sam cel, np. gdy słowa
    // pokazu zabrały modelowi miejsce.
    if (!this.at) return;
    const f = this.flight, to = this.seen.radius * this.item.scale * 3.8 * this.room();
    this.goal.dist = to;
    if (!f) this.view.dist = to;
    else if (f.hop) f.hop.way = glide(f.from.dist, to, Math.max(1e-6, f.from.target.distanceTo(this.goal.target)));
  }

  /** Przesuwa obraz w górę bez zmiany perspektywy. */
  private shift() {
    const { camera: c, width: w, height: h } = this;
    if (this.liftNow) c.setViewOffset(w, h, 0, this.liftNow * h, w, h);
    else c.clearViewOffset();
  }

  override home() { if (this.item) this.enter(this.item, 1); }
  override rise() { if (this.at && this.at.level > 1) this.enter(this.item, this.at.level - 1); else this.home(); }
  override canDive(): boolean { return !!this.at && this.at.level < this.item.levels.length; }

  /** Zbliżenie pokazu na jedno miejsce poziomu; poza pokazem oglądamy cały poziom. */
  private focus: Step['focus'];
  /** Przelot na wskazany poziom, także przez kilka naraz, i ewentualnie na jego fragment; tylko dla pokazu. */
  visit(level: number, focus?: Step['focus'], place = this.item.place) {
    this.focus = focus;
    if (level > 1 && place) this.travel(place, level);
    else this.enter(this.item, level);
  }
  /** To, na co teraz patrzymy: cały poziom albo jego fragment. */
  get seen(): Pick<Level, 'anchor' | 'radius' | 'view' | 'up' | 'wide'> {
    const l = this.item.levels[this.at!.level - 1], f = this.focus;
    return f ? { anchor: f.at, radius: f.radius, view: f.view ?? l.view, up: f.up ?? l.up, wide: f.wide } : l;
  }

  /** Promień tego, na co patrzymy, w pikselach. */
  get span() { return this.seen.radius * this.item.root.scale.x * this.height / (2 * this.half * this.view.dist); }

  protected override enter(it: Item, level: number) {
    const v = this.view;
    const from = { dist: v.dist, target: v.target.clone(), yaw: v.yaw, pitch: v.pitch, roll: v.roll, level: it.level }, was = this.leaving;
    this.leaving = null;
    if (!this.busy) this.focus = undefined;
    if (!was && level > 1) this.turn();
    super.enter(it, level);
    const l = this.seen, g = this.goal;
    if (this.focus) this.face(it, l);
    // Kamera obraca się krótszą drogą, także gdy krok patrzy z innej strony niż zwykły widok poziomu.
    g.yaw = from.yaw + Math.atan2(Math.sin(g.yaw - from.yaw), Math.cos(g.yaw - from.yaw));
    if (l.view && l.up) {
      // Kamera przechyla się tak, żeby wskazany kierunek był na ekranie pionowo.
      const u = l.up.clone().applyQuaternion(it.quat), right = new THREE.Vector3(Math.cos(g.yaw), 0, -Math.sin(g.yaw));
      const top = new THREE.Vector3(-Math.sin(g.yaw) * Math.sin(g.pitch), Math.cos(g.pitch), -Math.cos(g.yaw) * Math.sin(g.pitch));
      g.roll = -Math.atan2(u.dot(right), u.dot(top));
      g.roll += Math.round((v.roll - g.roll) / (2 * Math.PI)) * 2 * Math.PI;
    }
    const zoom = Math.abs(Math.log(this.goal.dist / from.dist)), gap = from.target.distanceTo(g.target);
    this.flight = { t: 0, time: Math.min(this.busy ? 6.5 : 4.6, 1.1 + zoom * 0.36), from };
    if (was && gap > 1e-6) {
      const way = glide(from.dist, g.dist, gap);
      this.flight.hop = { was, way };
      this.flight.time = Math.min(this.busy ? 7 : 5.2, 1.5 + way.long * 0.7);
    } else if (was) this.turn();
    if (this.calm) this.arrive();
    this.onLevel(level);
  }

  /** Kończy przelot od razu. */
  arrive() {
    if (this.flight) this.flight.t = this.flight.time;
    this.follow(0);
    this.item.level = this.item.levelTarget;
  }

  /** Przelot idzie prosto do celu i w równym tempie zbliżenia, z miękkim startem i końcem. */
  protected override follow(dt: number) {
    const f = this.flight, v = this.view, g = this.goal;
    if (!f) {
      if (!this.busy || !this.at) { super.follow(dt); return; }
      // W pokazie kamera idzie za tym, o czym mowa, np. za planetą, i lekko kołysze się na boki, żeby było widać głębię.
      v.target.copy(this.seen.anchor.getWorldPosition(g.target));
      v.dist = g.dist;
      this.sway += dt;
      if (!this.calm) v.yaw = g.yaw + 0.1 * Math.sin(this.sway * 0.35);
      return;
    }
    f.t = Math.min(f.time, f.t + dt);
    // Cel bywa w ruchu, gdy się do niego leci (np. proton w jądrze), więc lecimy tam, gdzie jest teraz.
    this.seen.anchor.getWorldPosition(g.target);
    const x = f.t / f.time, u = x * x * x * (x * (x * 6 - 15) + 10);
    if (f.hop) this.cross(f, f.hop, u);
    else this.approach(f, u);
    if (f.t >= f.time) { this.flight = null; this.sway = 0; }
  }

  private approach(f: Flight, u: number) {
    const v = this.view, g = this.goal;
    v.dist = Math.exp(Math.log(f.from.dist) + (Math.log(g.dist) - Math.log(f.from.dist)) * u);
    const span = f.from.dist - g.dist;
    const w = Math.abs(span) > 0.02 * g.dist ? (f.from.dist - v.dist) / span : u;
    // Cel przelotu trafia na środek wcześnie, a przy wychodzeniu długo na nim zostaje: nie ucieka z kadru, gdy kamera się obraca.
    v.target.lerpVectors(f.from.target, g.target, span > 0 ? 1 - Math.max(0, 1 - w) ** 2.5 : Math.max(0, w) ** 2.5);
    v.yaw = f.from.yaw + (g.yaw - f.from.yaw) * u;
    v.pitch = f.from.pitch + (g.pitch - f.from.pitch) * u;
    v.roll = f.from.roll + (g.roll - f.from.roll) * u;
    const to = this.item.levelTarget;
    // W długim locie poziom wynika z odległości. Kadr kroku bywa ciaśniejszy albo szerszy niż zwykły, więc na obu końcach dochodzi do pełnego.
    this.item.level = Math.abs(to - f.from.level) > 1.01
      ? this.passing(v.dist) + (f.from.level - this.passing(f.from.dist)) * (1 - u) ** 4 + (to - this.passing(g.dist)) * u ** 4
      : f.from.level + (to - f.from.level) * u;
  }

  /** Lot do innego miejsca: odjazd, przejazd nad całością i zbliżenie. */
  private cross(f: Flight, hop: NonNullable<Flight['hop']>, u: number) {
    const v = this.view, g = this.goal, [dist, share] = hop.way.at(u), first = u < 0.5;
    v.dist = dist;
    v.target.lerpVectors(f.from.target, g.target, share);
    v.yaw = f.from.yaw + (g.yaw - f.from.yaw) * u;
    // W połowie drogi patrzymy trochę bardziej z góry, żeby było widać, gdzie co leży.
    v.pitch = f.from.pitch + (g.pitch - f.from.pitch) * u + 0.22 * Math.sin(Math.PI * u);
    v.roll = f.from.roll + (g.roll - f.from.roll) * u;
    if (!first && this.shownLevels[1] !== this.item.levels[1]) this.turn();
    const deep = first ? 1 - THREE.MathUtils.smoothstep(u, 0.18, 0.46) : THREE.MathUtils.smoothstep(u, 0.54, 0.82);
    const top = first ? f.from.level : this.item.levelTarget, levels = first ? hop.was : this.item.levels;
    const near = this.passing(dist, levels) + (top - this.passing(first ? f.from.dist : g.dist, levels)) * (first ? 1 - u : u) ** 4;
    this.item.level = 1 + (THREE.MathUtils.clamp(near, 1, top) - 1) * deep;
  }

  /** Przelot przez kilka poziomów: każdy z nich pojawia się w tej odległości, w której normalnie się go ogląda. */
  private passing(dist: number, levels = this.item.levels): number {
    const at = levels.map((l) => Math.log(l.radius * this.item.scale * 3.8 * this.room())), x = Math.log(dist);
    for (let i = 1; i < at.length; i++) if (x >= at[i]) return i + THREE.MathUtils.clamp((at[i - 1] - x) / (at[i - 1] - at[i]), 0, 1);
    return at.length;
  }

  get flying() { return this.flight !== null; }
  /** Na stronie tematu jest jeden model, więc dwie dłonie powiększają go z każdego miejsca kadru. */
  get only(): Item | null { return this.item ?? null; }

  /** Promień na ekranie, w pikselach, tego, na co wskazuje podpis. Bryła (np. księżyc) ma swój, a sam punkt ma 0. */
  extent(o: THREE.Object3D): number {
    const at = o.getWorldPosition(new THREE.Vector3()), c = new THREE.Vector3(), k = new THREE.Vector3();
    let r = 0;
    o.traverseVisible((m) => {
      const g = (m as THREE.Mesh).geometry as THREE.BufferGeometry | undefined;
      if (!g) return;
      if (!g.boundingSphere) g.computeBoundingSphere();
      r = Math.max(r, c.copy(g.boundingSphere!.center).applyMatrix4(m.matrixWorld).distanceTo(at) + g.boundingSphere!.radius * Math.max(...m.getWorldScale(k).toArray()));
    });
    return (r * this.height) / (2 * this.half * Math.max(this.closest.near, this.depthOf(at)));
  }
  /** Jaka część przelotu już minęła; 1 na miejscu. */
  get way() { return this.flight ? this.flight.t / this.flight.time : 1; }
  /** Obraz jeszcze się przesuwa, żeby zrobić miejsce na słowa. */
  private get sliding() { return this.lift !== this.liftNow; }

  /** Przybliża w granicach poziomu; do zmiany poziomu służą przyciski i strzałki. */
  zoom(factor: number) { if (!this.flight && !this.busy) this.distance = this.goal.dist * factor; }

  /** Najbliższa i najdalsza kamera na tym poziomie dla modelu w zwykłym rozmiarze. */
  private reach(): [number, number] {
    const usual = this.item.levels[this.at!.level - 1].radius * 3.8 * this.room();
    // Z głębszych poziomów wychodzi się też oddalaniem dłonią, więc tam trzeba móc odjechać dalej.
    return [usual * 0.34, usual * (this.at!.level === 1 ? 1.7 : 3.8)];
  }

  /** Tę samą granicę ma myszka i dłoń: bez niej kamera wjeżdżała w środek modelu i nie było jak wrócić. */
  override get distance() { return this.goal.dist; }
  override set distance(d: number) {
    if (!this.at || this.flight) return;
    const [near, far] = this.reach(), k = this.item.scale;
    this.goal.dist = THREE.MathUtils.clamp(d, near * k, far * k);
  }

  /** Gdzie jest oglądane miejsce, gdy model dojedzie tam, dokąd ciągną go gesty. */
  private spot(): THREE.Vector3 {
    const it = this.item, p = this.item.levels[this.at!.level - 1].anchor.getWorldPosition(new THREE.Vector3());
    return it.root.worldToLocal(p).multiplyScalar(it.scale).applyQuaternion(it.quat).add(it.pos);
  }

  /** Model obraca się wokół tego, na co patrzymy. Wokół własnego środka wyrzuciłby z kadru każdy głębszy poziom. */
  private around(turn: () => THREE.Quaternion): THREE.Quaternion {
    const at = this.spot(), q = turn();
    this.item.pos.sub(at).applyQuaternion(q).add(at);
    // Położenie i obrót muszą zmienić się razem: w głębi najmniejsza różnica między nimi to cały ekran.
    this.snap(this.item);
    return q;
  }
  override rotate(it: Item, x: number, y: number, z: number) { return this.around(() => super.rotate(it, x, y, z)); }
  override rotateAxis(it: Item, axis: THREE.Vector3, angle: number) { return this.around(() => super.rotateAxis(it, axis, angle)); }

  /** Żaden gest nie może zgubić modelu: bez rozpędu po puszczeniu, a rozmiar i przesunięcie tylko w obrębie kadru. */
  private keep() {
    const it = this.item;
    it.spin.set(0, 0, 0);
    if (!this.at || this.flight || this.busy) return;
    const [near, far] = this.reach();
    const at = this.spot(), size = THREE.MathUtils.clamp(it.scale, this.goal.dist / far, this.goal.dist / near);
    if (size !== it.scale) { it.pos.sub(at).multiplyScalar(size / it.scale).add(at); it.scale = size; }
    const off = at.sub(this.goal.target), most = this.goal.dist * 0.22;
    if (off.length() > most) it.pos.addScaledVector(off, most / off.length() - 1);
  }

  private light() {
    const level = this.item.level, i = Math.max(0, Math.min(this.looks.length - 1, Math.floor(level) - 1)), j = Math.min(this.looks.length - 1, i + 1);
    const a = this.looks[i], b = this.looks[j], k = THREE.MathUtils.clamp(level - 1 - i, 0, 1);
    const n = (p: 'power' | 'ambient' | 'env' | 'exposure' | 'glow' | 'hollow' | 'blur' | 'shadow' | 'fixed') => a[p] + (b[p] - a[p]) * k;
    const mix = (out: THREE.Color, p: 'top' | 'bottom' | 'key' | 'sky' | 'ground') => out.set(a[p]).lerp(TMP.set(b[p]), k);
    const u = this.back.material.uniforms, v = this.view;
    mix(u.uTop.value, 'top');
    mix(u.uBottom.value, 'bottom');
    // Obraz z kamery jest półprzezroczysty: tło tematu przebija przez niego, a model zostaje na pierwszym planie.
    u.uOver.value = 1 - 0.5 * this.backdrop.uOn.value;
    mix(this.key.color, 'key');
    this.key.intensity = n('power');
    mix(this.sky.color, 'sky');
    mix(this.sky.groundColor, 'ground');
    this.sky.intensity = n('ambient');
    this.scene.environmentIntensity = n('env');
    this.renderer.toneMappingExposure = n('exposure');
    this.bloom.strength = n('glow');
    this.lens.hollow = n('hollow');
    this.lens.blur = PRESETS[this.quality].blur ? n('blur') : 0;
    this.lens.focus = v.dist;
    // Światło idzie za kamerą, żeby po obróceniu sceny nic nie zostało w ciemności; `fixed` trzyma je w miejscu.
    const dir = DIR.set(...a.from).lerp(DIR2.set(...b.from), k).normalize();
    const follow = 1 - n('fixed');
    if (follow > 0) dir.lerp(DIR2.copy(dir).applyQuaternion(this.camera.quaternion), follow).normalize();
    const reach = v.dist / 3.8 * 1.7;
    this.key.target.position.copy(v.target);
    this.key.position.copy(v.target).addScaledVector(dir, reach * 4);
    this.key.target.updateMatrixWorld();
    const cam = this.key.shadow.camera;
    cam.left = cam.bottom = -reach;
    cam.right = cam.top = reach;
    cam.near = reach * 1.5;
    cam.far = reach * 7;
    cam.updateProjectionMatrix();
    this.key.shadow.normalBias = (reach * 2 / this.key.shadow.mapSize.x) * 4.5;
    this.key.shadow.bias = -0.0008;
    this.key.shadow.intensity = n('shadow');
    const fog = this.scene.fog as THREE.Fog;
    // Brak mgły to mgła nieskończenie daleka, więc między poziomami płyną odwrotności odległości.
    const far = (i: 0 | 1) => { const x = a.fog[1] > 0 ? 1 / a.fog[i] : 0, y = b.fog[1] > 0 ? 1 / b.fog[i] : 0; return 1 / Math.max(1e-5, x + (y - x) * k); };
    fog.near = v.dist * far(0);
    fog.far = Math.max(fog.near * 1.01, v.dist * far(1));
    fog.color.copy(u.uTop.value).lerp(u.uBottom.value, 0.45);
  }

  override step(now: number, dt: number) {
    if (this.item) this.keep();
    if (this.sliding) {
      const gap = this.lift - this.liftNow;
      this.liftNow = Math.abs(gap) < 1e-4 || this.calm ? this.lift : this.liftNow + gap * (1 - Math.exp(-4 * dt));
      this.shift();
    }
    super.step(now, dt);
    if (this.backdrop.uMap.value) {
      const on = this.backdrop.uOn, to = this.mirror * (1 - this.dim);
      on.value += (to - on.value) * (1 - Math.exp(-5 * dt));
      if (Math.abs(on.value - to) < 0.002) on.value = to;
    }
    if (this.item) this.light();
  }

  /** Ustawia próg jakości. Pierwsza klatka po zmianie bywa dłuższa, bo karta przygotowuje shadery od nowa. */
  setQuality(q: Quality) {
    const p = PRESETS[q];
    this.quality = q;
    this.pixels = p.pixels;
    this.lens.enabled = p.hollow;
    this.key.castShadow = p.shadow > 0;
    if (p.shadow && this.key.shadow.mapSize.x !== p.shadow) {
      this.key.shadow.mapSize.set(p.shadow, p.shadow);
      this.key.shadow.map?.dispose();
      this.key.shadow.map = null;
    }
    for (const t of [this.composer.renderTarget1, this.composer.renderTarget2]) if (t.samples !== p.samples) { t.samples = p.samples; t.dispose(); }
    this.item?.root.traverse((o) => {
      if (!o.userData.sparse) return;
      const m = o as THREE.InstancedMesh, g = m.geometry as THREE.InstancedBufferGeometry;
      const all = (o.userData.all ??= m.isInstancedMesh ? m.count : g.instanceCount) as number;
      if (m.isInstancedMesh) m.count = Math.ceil(all * p.crowd); else g.instanceCount = Math.ceil(all * p.crowd);
    });
    this.lag = { ms: 16, frames: 0 };
    this.resize(this.width, this.height);
  }

  /** Dobiera najwyższą jakość, przy której klatka mieści się w czasie: rysuje kilka klatek i mierzy je. */
  autoQuality(from: Quality) {
    for (let i = QUALITIES.indexOf(from); i >= 0; i--) {
      this.setQuality(QUALITIES[i]);
      if (i === 0 || this.bench(4, 2).ms < SMOOTH) return;
    }
  }

  private lag = { ms: 16, frames: 0 };
  /** Gdy mimo to obraz się zacina (inny poziom, kamera, inne programy), jakość schodzi o próg. */
  override keepUp(ms: number) {
    if (this.flight) return;
    const l = this.lag;
    // Pojedyncza długa przerwa (np. powrót do karty) waży mało, ale stale bardzo wolny obraz musi obniżyć jakość.
    l.ms += (Math.min(ms, 200) - l.ms) * 0.03;
    if (++l.frames < 90 || l.ms < 23 || this.chosen || this.quality === 'low') return;
    this.setQuality(QUALITIES[QUALITIES.indexOf(this.quality) - 1]);
    this.onQuality(this.quality);
  }

  /** Czy widok już stoi: przy zatrzymanym ruchu nie trzeba wtedy rysować kolejnych klatek. */
  get still(): boolean {
    if (this.flight || this.flow > 0 || !this.item || this.sliding) return false;
    const v = this.view, g = this.goal, it = this.item, near = (a: number, b: number) => Math.abs(a - b) < 2e-4;
    return near(v.yaw, g.yaw) && near(v.pitch, g.pitch) && near(v.roll, g.roll) && near(Math.log(v.dist / g.dist), 0)
      && v.target.distanceTo(g.target) < v.dist * 2e-4 && it.spin.lengthSq() < 1e-5 && it.root.position.distanceTo(it.pos) < v.dist * 2e-4
      && it.root.quaternion.angleTo(it.quat) < 1e-3 && near(it.root.scale.x, it.scale) && near(it.glow, it.glowTarget);
  }

  /** Kompiluje shadery wszystkich poziomów przed pokazaniem, żeby pierwsze wejście w głąb się nie zacięło. */
  async warm() {
    const it = this.item, mats = new Set<THREE.Material>();
    const seen: [THREE.Object3D, boolean][] = [];
    it.root.traverse((o) => {
      seen.push([o, o.visible]);
      o.visible = true;
      const m = (o as THREE.Mesh).material;
      if (m && !Array.isArray(m) && m.userData.dissolve) mats.add(m);
    });
    for (const half of [true, false]) {
      for (const m of mats) if (!m.userData.edge) { m.alphaToCoverage = half; m.needsUpdate = true; }
      this.renderer.setRenderTarget(this.composer.readBuffer);
      await this.renderer.compileAsync(this.scene, this.camera);
      this.renderer.setRenderTarget(null);
    }
    for (const [o, v] of seen) o.visible = v;
  }

  /** Liczy błędne piksele (nieskończone i „nie-liczby”) w obrazie sprzed poświaty. Tylko do testów. */
  faults(): number {
    const { width: w, height: h } = this.composer.readBuffer;
    const plain = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
    this.renderer.setRenderTarget(plain);
    this.renderer.render(this.scene, this.camera);
    const data = new Uint16Array(w * h * 4);
    this.renderer.readRenderTargetPixels(plain, 0, 0, w, h, data);
    this.renderer.setRenderTarget(null);
    plain.dispose();
    let bad = 0;
    for (let i = 0; i < data.length; i += 4) if ([0, 1, 2].some((k) => (data[i + k] & 0x7c00) === 0x7c00)) bad++;
    return bad;
  }

  /** Średni czas jednej klatki w ms, z czekaniem na kartę: do doboru jakości i do testów. */
  bench(frames = 30, first = 5): { ms: number; triangles: number; calls: number } {
    const gl = this.renderer.getContext(), px = new Uint8Array(4);
    const wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    this.renderer.info.autoReset = false;
    let t = performance.now();
    for (let i = 0; i < first; i++) this.render(t + i * 16, 0);
    wait();
    this.renderer.info.reset();
    t = performance.now();
    for (let i = 0; i < frames; i++) this.render(t + i * 16, 0);
    wait();
    const ms = (performance.now() - t) / frames;
    const { triangles, calls } = this.renderer.info.render;
    this.renderer.info.autoReset = true;
    return { ms, triangles: Math.round(triangles / frames), calls: Math.round(calls / frames) };
  }

  /** Odległość kamery, przy której ma się zmieścić cały kąt; do podpisów. */
  get half() { return Math.tan(THREE.MathUtils.degToRad(FOV / 2)); }

  dispose() {
    // `remove` zwalnia siatki i materiały; tekstury liczone przez model trzeba zwolnić osobno.
    this.item.root.traverse((o) => {
      const m = (o as THREE.Mesh).material as (THREE.ShaderMaterial & { map?: THREE.Texture | null }) | undefined;
      if (!m || Array.isArray(m)) return;
      m.map?.dispose();
      for (const u of Object.values({ ...m.uniforms, ...m.userData.uniforms } as Record<string, THREE.IUniform>)) if (u?.value instanceof THREE.Texture) u.value.dispose();
    });
    this.remove(this.item);
    this.environment.dispose();
    this.lens.dispose();
    this.composer.dispose();
    this.renderer.dispose();
  }
}

const TMP = new THREE.Color(), DIR = new THREE.Vector3(), DIR2 = new THREE.Vector3();
