import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import type { SpaceItem, SpaceWorld } from '../adapters/space';
import { KINDS } from './objects';
import type { Body, Fade, Level } from './objects/shapes';

export const FOV = 42;
const HOME = { yaw: 0.2, pitch: 0.16, roll: 0, dist: 9.5, target: new THREE.Vector3(0, 0, 0) };
const MAX_ITEMS = 10;

/** Przedmiot w scenie. Gesty zmieniają cel, a przedmiot dociąga do niego płynnie. */
export class Item implements SpaceItem {
  root = new THREE.Group();
  pos = new THREE.Vector3();
  quat = new THREE.Quaternion();
  scale = 1;
  reveal = 0;
  glow = 0;
  glowTarget = 0;
  /** Obrót z rozpędu po puszczeniu, w radianach na sekundę, w osiach ekranu. */
  spin = new THREE.Vector3();
  /** Punkty na powierzchni: po nich poznajemy, czy palce trafiły w kształt, a nie w jego okolicę. */
  readonly shell: THREE.Vector3[] = [];
  readonly levels: Level[];
  /** Poziom zbliżenia, płynnie dążący do celu; 1 = zwykły wygląd. */
  level = 1;
  levelTarget = 1;
  /** 0 = ukryty, bo oglądamy wnętrze innego obiektu. */
  presence = 1;
  /** Wybrane miejsce, gdy obiekt ma ich kilka. */
  place: string | undefined;
  constructor(public name: string, public note: string, readonly body: Body) {
    this.root.add(body.root);
    this.levels = body.levels;
    this.place = body.places?.[0].id;
    this.root.updateMatrixWorld(true);
    const parts: THREE.Object3D[] = [];
    // Do łapania liczy się tylko to, co widać z zewnątrz.
    const visit = (o: THREE.Object3D) => {
      if (o.userData.untouchable || ((o.userData.fade as Fade | undefined)?.(1) ?? 1) < 0.5) return;
      if ((o as THREE.Points).isPoints || (o as THREE.Mesh).isMesh) parts.push(o);
      o.children.forEach(visit);
    };
    visit(body.root);
    // Duże części dostają więcej miejsc do chwytania niż drobne.
    const size = parts.map((o) => {
      const g = (o as THREE.Mesh).geometry;
      g.computeBoundingSphere();
      return ((g.boundingSphere?.radius ?? 0) * o.matrixWorld.getMaxScaleOnAxis()) ** 2;
    });
    const total = size.reduce((a, b) => a + b, 0) || 1;
    for (const [k, o] of parts.entries()) {
      const mesh = o as THREE.Mesh;
      const each = Math.max(2, Math.ceil((260 * size[k]) / total));
      const sampler = mesh.isMesh ? new MeshSurfaceSampler(mesh).build() : null;
      const src = mesh.geometry.getAttribute('position');
      for (let i = 0; i < each; i++) {
        const p = new THREE.Vector3();
        if (sampler) sampler.sample(p); else p.fromBufferAttribute(src, Math.floor(((i + 0.5) / each) * src.count));
        this.shell.push(p.applyMatrix4(o.matrixWorld));
      }
    }
  }

  /** Pod poziom wspólny podstawia poziomy wybranego miejsca. Sam model przestawia dopiero `body.turn`. */
  choose(id: string) {
    const p = this.body.places?.find((x) => x.id === id);
    if (!p) throw new Error(`Nie ma miejsca „${id}”`);
    this.levels.splice(1, Infinity, ...p.levels);
    this.place = id;
  }
}

/** Podłoga z cienkiej siatki. Niknie z odległością, żeby nie rysować wyraźnej krawędzi. */
function floorGrid(): THREE.Mesh {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      varying vec2 vAt;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vAt = w.xz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vAt;
      uniform float uFade;
      float grid(float cell) {
        vec2 q = vAt / cell;
        vec2 d = abs(fract(q - 0.5) - 0.5) / fwidth(q);
        return 1.0 - min(min(d.x, d.y), 1.0);
      }
      void main() {
        float fade = exp(-dot(vAt, vAt) / 95.0);
        float a = (grid(1.0) * 0.08 + grid(5.0) * 0.11) * fade * uFade;
        gl_FragColor = vec4(vec3(0.62, 0.74, 0.86), a);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), m);
  mesh.position.y = -3.25;
  mesh.renderOrder = -10;
  return mesh;
}

/** Świat pola treningowego: przedmioty, kamera i przeliczenia. Nie rysuje, więc działa też bez przeglądarki. */
export class World implements SpaceWorld<Item> {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  readonly items: Item[] = [];
  view = { ...HOME, target: HOME.target.clone() };
  protected goal = { ...HOME, target: HOME.target.clone() };
  /** Najmniejsza odległość kamery i bliskiej płaszczyzny; tematy o prawdziwej skali schodzą dużo niżej. */
  protected closest = { eye: 0.15, near: 0.002 };
  /** Jak szybko poziom obiektu dogania cel. */
  protected levelRate = 3.2;
  /** 0 = czas w obiektach stoi, a widok dalej można obracać. */
  flow = 1;
  width = 1;
  height = 1;
  pixelRatio = 1;
  /** Obraz z kamery w tle. Wspólny z przedmiotami, które go zakrzywiają. */
  readonly backdrop = {
    uMap: { value: null as THREE.Texture | null }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) },
    uView: { value: new THREE.Vector2(1, 1) }, uOn: { value: 0 }, uSoft: { value: 0.0001 },
  };
  protected floor = floorGrid();
  private nextKind = 0;
  /** Obiekt i poziom, na którym jesteśmy; null = widok wszystkich obiektów. */
  at: { item: Item; level: number } | null = null;
  /** Gdzie na ekranie jest wskazujący palec (−1..1); obiekty mogą na niego reagować. */
  finger: THREE.Vector2 | null = null;
  /** Czy użytkownik ruszył już widok albo obiekty; do tego czasu zmiana okna układa scenę od nowa. */
  touched = false;

  constructor() {
    this.scene.add(this.floor);
    this.reset();
  }

  setSize(w: number, h: number) {
    this.width = w;
    this.height = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.backdrop.uView.value.set(w, h);
    // Przy starcie układ obiektów trzeba dopasować do kształtu okna.
    if (!this.touched) this.home();
  }

  /** Układ startowy: siedem przedmiotów w dwóch rzędach, a między nimi miejsce na twarz. */
  reset() {
    this.at = this.before = null;
    this.touched = false;
    for (const it of [...this.items]) this.remove(it);
    this.nextKind = 0;
    const start: [number, number, number, number][] = [[-3.1, 1.25, 0, 0.95], [-3.3, -1.35, 0.3, 1.1], [3.1, -1.4, 0.3, 1], [3.2, 1.3, 0, 1.05], [-1.15, 1.95, -0.9, 0.7], [0.15, -1.95, 0.4, 0.85], [1.05, 1.75, -0.4, 0.95]];
    for (const [x, y, z, s] of start) {
      const it = this.spawn();
      it.pos.set(x, y, z);
      it.scale = s;
      it.root.position.copy(it.pos);
      it.root.scale.setScalar(s);
    }
    this.home();
  }

  spawn(): Item {
    const k = KINDS[this.nextKind++ % KINDS.length];
    return this.add(new Item(k.name, k.note, k.build()));
  }

  add(it: Item): Item {
    if (this.items.length >= MAX_ITEMS) this.remove(this.items[0]);
    this.items.push(it);
    it.root.traverse((o) => {
      if (!o.userData.backdrop) return;
      const u = ((o as THREE.Mesh).material as THREE.ShaderMaterial).uniforms;
      for (const k of Object.keys(this.backdrop) as (keyof typeof this.backdrop)[]) u[k] = this.backdrop[k];
    });
    this.scene.add(it.root);
    return it;
  }

  /** Stawia przedmiot tam, gdzie patrzy kamera. */
  place(it: Item): Item {
    this.add(it);
    it.pos.copy(this.goal.target);
    it.root.position.copy(it.pos);
    return it;
  }

  remove(it: Item) {
    const i = this.items.indexOf(it);
    if (i < 0) return;
    this.items.splice(i, 1);
    if (this.at?.item === it) this.home();
    this.scene.remove(it.root);
    it.root.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      for (const mat of [m.material].flat()) mat?.dispose();
    });
  }

  // --- widok ---

  /** Widok całości: wszystkie obiekty w kadrze, gdziekolwiek zostały przesunięte. */
  home() {
    this.restore();
    this.before = null;
    this.at = null;
    for (const it of this.items) it.levelTarget = 1;
    const box = new THREE.Box3();
    for (const it of this.items) box.expandByPoint(it.pos);
    const target = this.items.length ? box.getCenter(new THREE.Vector3()) : HOME.target.clone();
    // Oglądamy scenę pod stałym kątem i odsuwamy się tak daleko, żeby każdy obiekt zmieścił się w kadrze.
    const back = new THREE.Vector3(Math.sin(HOME.yaw) * Math.cos(HOME.pitch), Math.sin(HOME.pitch), Math.cos(HOME.yaw) * Math.cos(HOME.pitch));
    const right = new THREE.Vector3(0, 1, 0).cross(back).normalize();
    const up = back.clone().cross(right);
    const ty = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * 0.96, tx = ty * this.camera.aspect;
    const dist = Math.max(4, ...this.items.map((it) => {
      const d = it.pos.clone().sub(target), r = it.scale * 1.08;
      return d.dot(back) + Math.max((Math.abs(d.dot(right)) + r) / tx, (Math.abs(d.dot(up)) + r) / ty);
    }));
    this.goal = { ...HOME, target, dist: Math.min(60, dist) };
  }

  /** Czy jesteśmy we wnętrzu obiektu, gdzie inne obiekty są ukryte. */
  get deep(): boolean { return (this.at?.level ?? 0) > 1; }

  canDive(it: Item): boolean {
    return this.at?.item !== it || this.at.level < it.levels.length;
  }

  /** Poziom niżej: najpierw cały obiekt na środku, potem kolejne warstwy jego wnętrza. */
  dive(it: Item): boolean {
    if (!this.canDive(it)) return false;
    this.enter(it, this.at?.item === it ? this.at.level + 1 : 1);
    return true;
  }

  /** Poziom wyżej; z pierwszego wychodzimy do widoku wszystkich obiektów. */
  rise() {
    if (this.at && this.at.level > 1) this.enter(this.at.item, this.at.level - 1);
    else this.home();
  }

  /** Rozmiar i miejsce oglądanego obiektu sprzed wejścia do środka; zmiany rozmiaru w środku dotyczą tylko oglądania. */
  private before: { item: Item; scale: number; pos: THREE.Vector3 } | null = null;
  private restore() {
    const b = this.before;
    if (b && this.items.includes(b.item) && Math.abs(Math.log(b.item.scale / b.scale)) > 0.01) this.handOver(b.item, b.scale, b.pos);
  }

  protected enter(it: Item, level: number) {
    this.touched = true;
    this.restore();
    if (this.at?.item !== it) this.before = { item: it, scale: it.scale, pos: it.pos.clone() };
    for (const o of this.items) o.levelTarget = 1;
    it.levelTarget = level;
    this.at = { item: it, level };
    const l = it.levels[level - 1] as Level | undefined;
    if (!l) {
      this.goal.target.copy(it.pos);
      this.goal.dist = it.scale * 4.2;
      return;
    }
    l.enter?.(this.camera.position);
    this.face(it, l);
  }

  /** Ustawia cel kamery tak, żeby wskazane miejsce wypełniło kadr z zalecanej strony. */
  protected face(it: Item, l: Pick<Level, 'anchor' | 'radius' | 'view'>) {
    this.snap(it);
    it.root.updateMatrixWorld(true);
    l.anchor.getWorldPosition(this.goal.target);
    this.goal.dist = l.radius * it.scale * 3.8 * this.room();
    if (l.view) {
      const d = l.view.clone().applyQuaternion(it.quat).normalize();
      const yaw = Math.atan2(d.x, d.z);
      this.goal.yaw += Math.atan2(Math.sin(yaw - this.goal.yaw), Math.cos(yaw - this.goal.yaw));
      this.goal.pitch = THREE.MathUtils.clamp(Math.asin(d.y), -1.35, 1.35);
      this.goal.roll = 0;
    }
  }

  /** Ile dalej ma stanąć kamera, żeby poziom zmieścił się w wąskim oknie. */
  protected room(): number { return 1; }

  /**
   * Przywraca obiektowi rozmiar i miejsce, a kamerę przestawia tak, żeby na ekranie nic nie drgnęło.
   * Dzięki temu rozciąganie obiektu rękami przechodzi płynnie w zbliżenie kamery.
   */
  handOver(it: Item, scale: number, pos: THREE.Vector3) {
    const k = it.scale / scale;
    const v = this.view;
    const back = this.camera.position.clone().sub(v.target).normalize();
    const eye = pos.clone().sub(it.pos.clone().sub(this.camera.position).divideScalar(k));
    v.dist /= k;
    v.target.copy(eye).addScaledVector(back, -v.dist);
    it.scale = scale;
    it.pos.copy(pos);
    this.snap(it);
  }

  /** 1 = kamera dojechała na miejsce. */
  get settled(): number {
    const v = this.view, g = this.goal;
    return Math.max(0, 1 - Math.abs(Math.log(v.dist / g.dist)) * 4);
  }

  toScreen(o: THREE.Object3D): { x: number; y: number } {
    const p = o.getWorldPosition(new THREE.Vector3()).project(this.camera);
    return { x: (p.x * 0.5 + 0.5) * this.width, y: (0.5 - p.y * 0.5) * this.height };
  }

  /** Promień tego, co teraz oglądamy, w pikselach. */
  apparent(it: Item): number {
    const l = this.at?.item === it ? it.levels[this.at.level - 1] : undefined;
    const p = l ? l.anchor.getWorldPosition(new THREE.Vector3()) : it.root.position;
    return ((l?.radius ?? 1.1) * it.root.scale.x * this.height) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * Math.max(this.closest.near, this.depthOf(p)));
  }

  /** Obraca całą scenę tak, jakby dłonie trzymały ją przed ekranem; kąty w osiach ekranu. */
  orbit(right: number, down: number, clockwise: number) {
    this.touched = true;
    const c = Math.cos(this.goal.roll), s = Math.sin(this.goal.roll);
    this.goal.yaw -= right * c + down * s;
    this.goal.pitch = THREE.MathUtils.clamp(this.goal.pitch + down * c - right * s, -1.35, 1.35);
    this.goal.roll += clockwise;
  }

  get distance() { return this.goal.dist; }
  set distance(d: number) {
    this.touched = true;
    this.goal.dist = THREE.MathUtils.clamp(d, this.closest.eye, 60);
  }

  // --- przeliczenia ekran <-> przestrzeń ---

  depthOf(p: THREE.Vector3): number {
    return -p.clone().applyMatrix4(this.camera.matrixWorldInverse).z;
  }

  /** Punkt przestrzeni pod pikselem (x, y) na zadanej głębokości. */
  unproject(x: number, y: number, depth: number): THREE.Vector3 {
    const h = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * depth;
    return new THREE.Vector3((x / this.width * 2 - 1) * h * this.camera.aspect, (1 - y / this.height * 2) * h, -depth)
      .applyMatrix4(this.camera.matrixWorld);
  }

  /** Środek i promień przedmiotu na ekranie, w pikselach. */
  project(it: Item): { x: number; y: number; r: number; depth: number } {
    const p = it.root.position;
    const depth = this.depthOf(p);
    const s = p.clone().project(this.camera);
    const r = (it.root.scale.x * this.height) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * Math.max(0.1, depth));
    return { x: (s.x * 0.5 + 0.5) * this.width, y: (0.5 - s.y * 0.5) * this.height, r, depth };
  }

  /** Odległość w pikselach od punktu ekranu do widocznego kształtu obiektu. */
  gap(it: Item, x: number, y: number): number {
    if (this.deep) return this.at!.item === it ? 0 : Infinity;
    const p = new THREE.Vector3();
    let best = Infinity;
    for (const s of it.shell) {
      p.copy(s).applyMatrix4(it.root.matrixWorld).project(this.camera);
      if (p.z > 1) continue;
      best = Math.min(best, Math.hypot((p.x * 0.5 + 0.5) * this.width - x, (0.5 - p.y * 0.5) * this.height - y));
    }
    // Przy dużym obiekcie próbki są rzadkie, a jego środek też ma być „w środku”.
    const c = this.project(it);
    if (Math.hypot(c.x - x, c.y - y) < c.r * 0.45) best = Math.min(best, 0.02 * this.height);
    return c.depth < 0.3 ? Infinity : best;
  }

  /** Punkt kształtu najbardziej w prawo i w górę na ekranie: stąd odchodzi podpis. */
  corner(it: Item): { x: number; y: number } {
    const p = new THREE.Vector3();
    let best = { x: 0, y: 0 };
    let score = -Infinity;
    for (const s of it.shell) {
      p.copy(s).applyMatrix4(it.root.matrixWorld).project(this.camera);
      const x = (p.x * 0.5 + 0.5) * this.width, y = (0.5 - p.y * 0.5) * this.height;
      if (x - y > score) { score = x - y; best = { x, y }; }
    }
    return best;
  }

  /** Obiekt pod palcami. Poza kształtem jest tylko mały margines, więc daleki obiekt nie da się złapać. */
  pick(x: number, y: number, tolerance = 1): Item | null {
    // We wnętrzu obiektu wszystko dookoła jest tym obiektem.
    if (this.deep) return this.at!.item;
    let best: Item | null = null;
    let score = Infinity;
    for (const it of this.items) {
      const d = this.gap(it, x, y) / this.height;
      if (d > 0.045 * tolerance) continue;
      // Trafione w oba: wygrywa bliższy widzowi.
      const s = Math.max(0.025, d) + this.depthOf(it.root.position) * 0.001;
      if (s < score) { score = s; best = it; }
    }
    return best;
  }

  /** „Na obiekcie albo tuż obok”: tu dołącza druga ręka. */
  isNear(it: Item, x: number, y: number): boolean {
    return this.gap(it, x, y) < this.height * 0.14;
  }

  /** Punkt na powierzchni obiektu najbliższy palcom, od strony widza: tam wbijamy „gwoździk”. */
  surface(it: Item, x: number, y: number): THREE.Vector3 {
    if (this.deep) return this.unproject(x, y, this.depthOf(this.view.target));
    let best = it.pos.clone();
    let score = Infinity;
    for (const s of it.shell) {
      const p = s.clone().multiplyScalar(it.scale).applyQuaternion(it.quat).add(it.pos);
      const depth = this.depthOf(p);
      const q = p.clone().project(this.camera);
      const px = Math.hypot((q.x * 0.5 + 0.5) * this.width - x, (0.5 - q.y * 0.5) * this.height - y);
      const v = Math.max(px, this.height * 0.03) / this.height + depth * 0.05;
      if (v < score) { score = v; best = p; }
    }
    return best;
  }

  /** Obraca przedmiot w osiach ekranu, a nie w jego własnych. Zwraca wykonany obrót. */
  rotate(it: Item, x: number, y: number, z: number): THREE.Quaternion {
    const local = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z));
    const cam = this.camera.quaternion;
    const turn = cam.clone().multiply(local).multiply(cam.clone().invert());
    it.quat.premultiply(turn).normalize();
    return turn;
  }

  /** To samo, ale wokół dowolnej osi podanej w układzie ekranu. */
  rotateAxis(it: Item, axis: THREE.Vector3, angle: number): THREE.Quaternion {
    const turn = new THREE.Quaternion().setFromAxisAngle(axis.clone().applyQuaternion(this.camera.quaternion).normalize(), angle);
    it.quat.premultiply(turn).normalize();
    return turn;
  }

  /** Pokazuje obiekt od razu w docelowym miejscu, gdy ma tkwić dokładnie pod palcami. */
  snap(it: Item) {
    it.root.position.copy(it.pos);
    it.root.quaternion.copy(it.quat);
    it.root.scale.setScalar(it.scale);
  }

  /** Ustawia widoczność części obiektu: poziom zbliżenia, pojawianie się i podświetlenie. */
  private paint(it: Item, o: THREE.Object3D, seen: number, now: number, dt: number) {
    const fade = seen * ((o.userData.fade as Fade | undefined)?.(it.level) ?? 1);
    // Korzeń chowa też nagrywarka, więc jego widoczności tu nie ruszamy.
    if (o !== it.root) o.visible = fade > 0.004;
    if (fade <= 0.004) return;
    (o.userData.tick as ((t: number, level: number, dt: number, look: unknown) => void) | undefined)
      ?.(now / 1000, it.level, dt, { camera: this.camera, finger: this.at?.item === it ? this.finger : null });
    const m = (o as THREE.Mesh).material as THREE.Material | undefined;
    if (m instanceof THREE.ShaderMaterial) {
      const u = m.uniforms;
      if (u.uFade) u.uFade.value = fade * (u.uReveal ? 1 : it.reveal ** 2);
      if (u.uReveal) {
        u.uTime.value = now / 1000;
        u.uReveal.value = it.reveal;
        u.uGlow.value = it.glow;
        u.uPixel.value = this.height * this.pixelRatio * 0.019;
      }
    } else if (m?.userData.dissolve) {
      // Bryły tematów znikają przez rzednące próbki, a nie przez przezroczystość: nic się nie sortuje i nie prześwituje.
      m.opacity = fade * it.reveal ** 2;
      const whole = m.opacity > 0.995;
      if (m.alphaToCoverage === whole && !m.userData.edge) { m.alphaToCoverage = !whole; m.needsUpdate = true; }
    } else if (m) {
      const line = (o as THREE.LineSegments).isLineSegments;
      const base = (m.userData.opacity as number | undefined) ?? 1;
      const whole = base * fade * it.reveal ** 2;
      m.opacity = whole * (line ? 0.75 + it.glow * 0.6 : 1);
      if (base === 1 && !line) {
        // Pełne bryły są nieprzezroczyste, a półprzezroczyste stają się tylko na czas przejścia.
        const solid = whole > 0.995;
        if (m.transparent === solid) { m.transparent = !solid; m.needsUpdate = true; }
        m.depthWrite = whole > 0.4;
      }
    }
    for (const c of o.children) this.paint(it, c, fade, now, dt);
  }

  /** Widok dogania cel. */
  protected follow(dt: number) {
    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    const v = this.view, g = this.goal, k = ease(9);
    v.yaw += (g.yaw - v.yaw) * k;
    v.pitch += (g.pitch - v.pitch) * k;
    v.roll += (g.roll - v.roll) * k;
    v.dist += (g.dist - v.dist) * ease(6);
    v.target.lerp(g.target, ease(6));
  }

  /** Przesuwa świat o jedną klatkę: kamera, przedmioty i ich wygląd. */
  step(now: number, dt: number) {
    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    const v = this.view;
    this.follow(dt);
    this.camera.position.set(
      Math.sin(v.yaw) * Math.cos(v.pitch), Math.sin(v.pitch), Math.cos(v.yaw) * Math.cos(v.pitch),
    ).multiplyScalar(v.dist).add(v.target);
    this.camera.lookAt(v.target);
    this.camera.rotateZ(v.roll);
    // Przy dużym zbliżeniu bliska płaszczyzna kamery musi iść za nami.
    const near = THREE.MathUtils.clamp(v.dist * 0.04, this.closest.near, 0.1);
    if (Math.abs(near - this.camera.near) > near * 0.1) {
      this.camera.near = near;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld();
    const floor = (this.floor.material as THREE.ShaderMaterial).uniforms.uFade;
    floor.value += ((this.deep ? 0.25 : 1) - floor.value) * ease(4);

    for (const it of this.items) {
      if (it.spin.lengthSq() > 1e-5) {
        this.rotate(it, it.spin.x * dt, it.spin.y * dt, it.spin.z * dt);
        it.spin.multiplyScalar(Math.exp(-1.8 * dt));
      }
      it.root.position.lerp(it.pos, ease(20));
      it.root.quaternion.slerp(it.quat, ease(20));
      it.root.scale.setScalar(it.root.scale.x + (it.scale - it.root.scale.x) * ease(16));
      it.reveal = Math.min(1, it.reveal + dt / 1.6);
      it.glow += (it.glowTarget - it.glow) * ease(10);
      it.level += (it.levelTarget - it.level) * ease(this.levelRate);
      if (Math.abs(it.levelTarget - it.level) < 0.004) it.level = it.levelTarget;
      it.presence += ((this.deep && this.at!.item !== it ? 0 : 1) - it.presence) * ease(5);
      this.paint(it, it.root, it.presence, now, dt * this.flow);
      // Łapanie liczy się na aktualnych położeniach, niezależnie od tego, czy i kiedy ktoś scenę narysuje.
      it.root.updateMatrixWorld();
    }
  }
}
