import * as THREE from 'three';
import { isCup, spreadOf } from '../core/recognize';
import type { P3 } from '../core/smoothing';
import type { Hand } from '../core/tracker';
import { DEFAULT_TUNING, type Tuning } from '../core/tuning';
import { PalmsTogether } from './palms';

/** Przedmiot, który można chwycić. Gesty zmieniają jego położenie, obrót i skalę. */
export interface SpaceItem {
  name: string;
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  scale: number;
  /** Obrót z rozpędu po puszczeniu, w radianach na sekundę, w osiach ekranu. */
  spin: THREE.Vector3;
  /** 0–1: jak mocno podświetlić przedmiot. */
  glowTarget: number;
}

/** Miejsce, na którym palec może się zatrzymać: `run` rusza po przytrzymaniu, a bez niego palec tylko tam odpoczywa. */
export interface Aim { key: string; text: string; run?: () => void; /** Zmienia widok: dalsze przytrzymanie nic już nie robi, aż palec zniknie. */ leap?: boolean }
/** Coś, co dłoń trzyma i ciągnie po ekranie, np. tabliczka. */
export interface Grip { move(x: number, y: number): void; drop(): void }

/** To musi umieć scena, żeby dało się nią sterować dłońmi. Współrzędne ekranu są w pikselach. */
export interface SpaceWorld<I extends SpaceItem> {
  readonly items: readonly I[];
  readonly width: number;
  readonly height: number;
  /** Oglądany przedmiot i poziom zbliżenia; null = widok całości. */
  readonly at: { item: I; level: number } | null;
  /** Odległość kamery od tego, na co patrzy. */
  distance: number;
  /** Miejsce wskazującego palca na ekranie, −1..1. */
  finger: THREE.Vector2 | null;
  pick(x: number, y: number, tolerance?: number): I | null;
  isNear(item: I, x: number, y: number): boolean;
  /** Punkt na powierzchni przedmiotu pod palcami, w przestrzeni sceny. */
  surface(item: I, x: number, y: number): THREE.Vector3;
  depthOf(p: THREE.Vector3): number;
  unproject(x: number, y: number, depth: number): THREE.Vector3;
  /** Promień oglądanej części przedmiotu, w pikselach. */
  apparent(item: I): number;
  rotate(item: I, x: number, y: number, z: number): THREE.Quaternion;
  rotateAxis(item: I, axis: THREE.Vector3, angle: number): THREE.Quaternion;
  /** Pokazuje przedmiot od razu w docelowym miejscu, bez wygładzania. */
  snap(item: I): void;
  orbit(right: number, down: number, clockwise: number): void;
  canDive(item: I): boolean;
  dive(item: I): boolean;
  rise(): void;
  /** Przywraca przedmiotowi rozmiar i miejsce, przestawiając kamerę tak, żeby obraz nie drgnął. */
  handOver(item: I, scale: number, pos: THREE.Vector3): void;
  /** Rzeczy na ekranie przed przedmiotem (podpisy, przyciski, tabliczki): mają pierwszeństwo przed nim. */
  aim?(x: number, y: number): Aim | null;
  grab?(x: number, y: number): Grip | null;
  /** Trwa pokaz: przedmiotu nie da się ruszyć, działa tylko wskazywanie, tabliczka i złożenie dłoni (`rise`). */
  readonly busy?: boolean;
}

export type GestureId = 'drag' | 'scale' | 'depth' | 'rotate' | 'orbit' | 'nail' | 'knob' | 'zoom' | 'focus' | 'dive' | 'rise';

/** Opisy gestów do ściągi: co zrobić i co się wtedy dzieje. */
export const SPACE_GESTURES: { id: GestureId; how: string; does: string }[] = [
  { id: 'drag', how: 'szczypnięcie na obiekcie', does: 'przesuwa go w płaszczyźnie' },
  { id: 'scale', how: 'drugie szczypnięcie na nim lub tuż obok', does: 'trzyma go w dwóch punktach: rozmiar i kąt' },
  { id: 'depth', how: 'szczypnięcie + druga dłoń „stop”', does: 'pchnij: dalej, cofnij: bliżej' },
  { id: 'nail', how: 'szczypnięcie + druga ręka dziubek', does: 'przesuwaj dziubek wokół szczypnięcia: obraca jak na dźwigni' },
  { id: 'knob', how: 'szczypnięcie + druga ręka jak na butelce', does: 'z góry lub z dołu: w pionie, z boku: w poziomie' },
  { id: 'rotate', how: 'dziubek na obiekcie', does: 'obraca ten obiekt' },
  { id: 'orbit', how: 'dwa dziubki, jak kierownica', does: 'obraca całą scenę: przechył, jedna ręka w przód, obie w górę lub w dół' },
  { id: 'focus', how: 'wskazanie obiektu, przytrzymaj', does: 'zbliża o jeden poziom' },
  { id: 'dive', how: 'dwa szczypnięcia mocno na boki', does: 'zbliża o jeden poziom' },
  { id: 'zoom', how: 'pięść, otwórz w „stop” i pchnij', does: 'oddala cały układ, cofnięcie przybliża; rozłóż palce, by puścić' },
  { id: 'rise', how: 'dwa „stop” i złóż dłonie, albo dwa szczypnięcia od brzegów do środka, albo zmniejsz bardzo mocno', does: 'oddala o jeden poziom' },
];

/**
 * Logika gestów. Chwyt zaczyna się tylko w chwili zaciśnięcia palców i tylko tam, gdzie są palce.
 * Ręka może przejść ze szczypnięcia w dziubek i z powrotem, nie puszczając obiektu.
 * Druga ręka rozwija gest pierwszej, a po jej puszczeniu pierwsza wraca do tego, co robiła:
 *   szczypnięcie -> + szczypnięcie przy obiekcie = obiekt przypięty w dwóch punktach (rozmiar i kąt),
 *                   + „stop” = głębia, + dziubek = obrót wokół palców, + „butelka” = obrót na osi dłoni
 *   dziubek na obiekcie -> + drugi dziubek = obrót układu
 */
type Turn = { x: number; y: number; roll: number };
type Hold<I> =
  | {
      mode: 'drag'; item: I;
      /** Głębokość miejsca na powierzchni, za które trzymamy, i położenie środka obiektu względem niego. */
      depth: number; offset: THREE.Vector3;
      /** Co robi druga ręka. */
      help: Help | null;
      /** Do czego druga ręka właśnie się układa i od kiedy. */
      next: { kind: Help['kind'] | null; at: number };
      trail: { at: number; pos: THREE.Vector3 }[];
    }
  | ({ mode: 'rotate'; item: I; speed: THREE.Vector3 } & Turn);

type Help = { id: number } & (
  | { kind: 'depth'; size: number; depth: number }
  /** Dźwignia od szczypnięcia do dziubka: jej kąt i rozmiar dłoni na początku oraz to, co już przekazano obiektowi. */
  | { kind: 'nail'; angle: number; size: number; roll: number; doneRoll: number; doneTilt: number }
  /** `raw` to ostatni zmierzony skręt, `sum` skręt od początku, `out` już przekazany obiektowi. */
  | { kind: 'knob'; axis: 'x' | 'y'; raw: number; sum: number; out: number; live: boolean }
);

export interface Feedback<I = SpaceItem> {
  /** Podpis przy dłoni i postęp przytrzymania (0–1). */
  hands: Map<number, { label: string; progress: number }>;
  /** Obiekt, który dłoń złapie lub wskazuje. */
  hovered: I | null;
  /** Punkty, w których obiekt jest przypięty do palców. */
  pins: { x: number; y: number }[];
  /** Oś obrotu „butelki” przechodząca przez pierwszy z tych punktów. */
  axis: 'x' | 'y' | null;
  /** Dwie dłonie, które mają się złożyć. */
  joining: [P3, P3] | null;
  active: Set<GestureId>;
}

const DWELL = 900;
/** Dłoń świeżo wykryta bywa pomyłką, więc nie łapie od razu. */
const MIN_AGE = 150;
/** Puszczając, palce ciągną obiekt; wracamy do miejsca sprzed otwarcia. */
const RELEASE_REWIND = 80;

const mid = (h: Hand, a: number, b: number) => ({ x: (h.pts[a].x + h.pts[b].x) / 2, y: (h.pts[a].y + h.pts[b].y) / 2 });
const pinchPoint = (h: Hand) => mid(h, 4, 8);
const bunchPoint = (h: Hand) => ({ x: (h.pts[4].x + h.pts[8].x + h.pts[12].x) / 3, y: (h.pts[4].y + h.pts[8].y + h.pts[12].y) / 3 });
const rollOf = (h: Hand) => Math.atan2(h.pts[9].y - h.pts[0].y, h.pts[9].x - h.pts[0].x);
/** Najkrótsza różnica kątów, bez przeskoku przy ±180°. */
const turn = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
/** Oddalanie: ile pięść musi trwać, ile czasu na otwarcie dłoni, luz na drżenie i siła. */
/**
 * Oddalanie układu. W trzymanym „stop” rozstaw palców waha się najwyżej o 0,05, więc `spread` ponad najciaśniejszy
 * oznacza, że ktoś celowo rozkłada palce. `rewind` cofa to, co dłoń zdążyła zrobić, zanim puściła.
 */
const ZOOM = { fist: 150, open: 900, slack: 0.06, gain: 3, lost: 200, loosen: 0.05, spread: 0.08, spreadMs: 60, rewind: 100 };
/** „Butelka”: skręt poniżej tylu radianów to jeszcze drżenie; dalej obiekt idzie za dłonią, bez nagłych skoków pomiaru. */
const KNOB = { slack: 0.1, gain: 1.1, jump: 0.09, rate: 9 };

/** Przejście w głąb przez powiększanie: jak duży ma być obiekt na ekranie i ile razy urosnąć. */
const DIVE = { fill: 0.8, grown: 1.5 };
/** Wyjście o poziom przez zmniejszanie: `fill` to promień oglądanej rzeczy w wysokościach ekranu (zwykle 0,34); mniejszy niż `least` nie będzie nigdy. */
const TINY = { shrunk: 0.8, fill: 0.1, least: 0.03 };
/** Tak długo pamiętamy szczypnięcie rozmyte szybkim ruchem. */
const BLUR = 250;
/** Dwa dziubki: luz na drżenie i ogniskowa typowej kamerki w wysokościach obrazu. */
const PLANE = { slack: 0.07, focal: 1.2, pitch: 2.4, lift: 0.025 };
/** Dźwignia: ile dłoń musi urosnąć, żeby liczyło się to jako ruch ku kamerze, i jak mocno wtedy przechyla. */
const LEVER = { slack: 0.12, tilt: 0.5, max: 1.1 };

/** Wektor ze współrzędnych modelu do osi ekranu: w prawo, w górę, do widza. Obraz jest lustrzany, stąd znak przy x. */
const onScreen = (a: number[], b: number[]) => new THREE.Vector3(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** O osi „butelki” decyduje, gdzie patrzy wnętrze dłoni: w górę lub w dół = oś pionowa, w bok = pozioma. */
const axisOf = (h: Hand): 'x' | 'y' => {
  const w = h.raw.world;
  const n = onScreen(w[0], w[5]).cross(onScreen(w[0], w[17]));
  return Math.abs(n.y) >= Math.abs(n.x) ? 'y' : 'x';
};
/** Skręt dłoni wokół tej osi, z linii od nadgarstka do środka dłoni. */
const twistOf = (h: Hand, axis: 'x' | 'y') => {
  const d = onScreen(h.raw.world[0], h.raw.world[9]);
  return axis === 'y' ? Math.atan2(d.x, d.z) : Math.atan2(d.z, d.y);
};
/** Położenie ręki, które nie zmienia się od samego kręcenia nadgarstkiem. */
const wrist = (h: Hand) => h.pts[0];
/** Usuwa drżenie wokół zera, a dalej przepuszcza resztę ruchu. */
const beyond = (v: number, slack: number) => Math.sign(v) * Math.max(0, Math.abs(v) - slack);
/** Położenie dłoni, z którego liczymy obrót. Śródręcze: czubki palców drgają przy zaciskaniu. */
const turnOf = (h: Hand): Turn => ({ x: h.pts[9].x, y: h.pts[9].y, roll: rollOf(h) });

export class SpaceGestures<I extends SpaceItem> {
  private holds = new Map<number, Hold<I>>();
  /** Zaciśnięcia już rozpatrzone (id dłoni -> chwila), także te, które trafiły w pustkę. */
  private seen = new Map<number, number>();
  private scaling: { key: string; depth: number; d: number; angle: number; mid: THREE.Vector3; scale: number; quat: THREE.Quaternion; pos: THREE.Vector3 } | null = null;
  private fists = new Map<number, { since: number; seen: number; size: number }>();
  private zooming: {
    id: number; size: number; dist: number;
    /** Ostatnia klatka z pewnym „stop”, najciaśniejszy rozstaw palców i od kiedy są rozłożone. */
    seen: number; tight: number; wideAt: number;
    trail: { at: number; dist: number }[];
  } | null = null;
  private orbiting: { a: number; b: number; angle: number; roll: number; ratio: number; y: number; done: { roll: number; yaw: number; pitch: number } } | null = null;
  private pinched = new Map<number, { h: Hand; at: number }>();
  private apart: { t: number; d: number }[] = [];
  /** Po skoku między poziomami czekamy, aż palce się otworzą. */
  private spent = false;
  private dwell: { on: I | string; at: number; done: boolean; leap: boolean } | null = null;
  private grips = new Map<number, Grip>();
  private palms = new PalmsTogether();

  private off: ReadonlySet<GestureId>;

  /** `off` wyłącza wybrane gesty; `tuning` pochodzi z profilu osoby. */
  constructor(private world: SpaceWorld<I>, public tuning: Tuning = DEFAULT_TUNING, off: Iterable<GestureId> = []) {
    this.off = new Set(off);
  }

  private on(id: GestureId): boolean { return !this.off.has(id); }

  /** Puszcza wszystko bez rozpędu. */
  clear() {
    for (const g of this.grips.values()) g.drop();
    this.grips.clear();
    this.holds.clear();
    this.seen.clear();
    this.fists.clear();
    this.pinched.clear();
    this.apart = [];
    this.spent = false;
    this.scaling = this.orbiting = this.dwell = this.zooming = null;
    this.palms.clear();
  }

  update(hands: Hand[], now: number, dt: number): Feedback<I> {
    const fb: Feedback<I> = { hands: new Map(), hovered: null, pins: [], axis: null, joining: null, active: new Set() };
    this.world.finger = null;
    this.release(hands, now);
    if (this.world.busy) {
      this.holds.clear();
      this.scaling = this.orbiting = this.zooming = null;
      for (const h of hands) this.start(h, hands, now);
      if (this.pull(hands, fb)) return fb;
      this.point(hands, now, fb);
      this.join(hands, now, fb);
      return fb;
    }
    if (!this.grips.size && this.jump(hands, now, fb)) return fb;
    for (const h of hands) this.start(h, hands, now);
    if (this.pull(hands, fb)) return fb;

    const bunches = hands.filter((h) => h.pose === 'bunch');
    const orbit = bunches.length === 2 && this.on('orbit') && this.orbit(bunches[0], bunches[1], dt, fb);
    if (!orbit) this.orbiting = null;
    const twisting = this.drag(hands, now, dt, fb);
    if (!orbit) for (const h of bunches) if (h.id !== twisting) this.rotate(h, dt, fb);

    if (!this.holds.size && !orbit) {
      this.point(hands, now, fb);
      this.join(hands, now, fb);
      this.zoom(hands, now, fb);
    } else {
      this.dwell = this.zooming = null;
      this.palms.clear();
      this.fists.clear();
    }
    this.preview(hands, fb);
    this.light(fb.hovered);
    return fb;
  }

  private light(hovered: I | null) {
    const held = new Set([...this.holds.values()].map((h) => h.item));
    for (const it of this.world.items) it.glowTarget = held.has(it) ? 1 : it === hovered ? 0.6 : 0;
  }

  private release(hands: Hand[], now: number) {
    for (const id of this.seen.keys()) {
      const h = hands.find((x) => x.id === id);
      if (h?.pose !== 'pinch' && h?.pose !== 'bunch') this.seen.delete(id);
    }
    for (const [id, hold] of this.holds) {
      const h = hands.find((x) => x.id === id);
      const alive = h?.pose === (hold.mode === 'drag' ? 'pinch' : 'bunch') && this.world.items.includes(hold.item);
      if (alive) continue;
      if (h && (h.pose === 'pinch' || h.pose === 'bunch') && this.world.items.includes(hold.item)) {
        // Ta sama ręka zmieniła chwyt, nie puszczając: obiekt zostaje w dłoni.
        this.seen.set(id, h.poseSince);
        if (hold.mode === 'rotate') this.holdDrag(h, hold.item); else this.holdRotate(h, hold.item);
        continue;
      }
      this.holds.delete(id);
      const stillHeld = [...this.holds.values()].some((o) => o.item === hold.item);
      if (hold.mode === 'drag' && !stillHeld && !this.scaling) {
        const before = hold.trail.filter((t) => now - t.at >= RELEASE_REWIND).pop() ?? hold.trail[0];
        if (before) hold.item.pos.copy(before.pos);
      }
      if (hold.mode === 'rotate' && hold.speed.length() > 0.8) hold.item.spin.copy(hold.speed);
    }
  }

  /** Rozpatruje zaciśnięcie palców raz, w miejscu, w którym nastąpiło. */
  private start(h: Hand, hands: Hand[], now: number) {
    if ((h.pose !== 'pinch' && h.pose !== 'bunch') || now - h.bornAt < MIN_AGE) return;
    const known = this.seen.get(h.id);
    if (known === h.poseSince) return;
    this.seen.set(h.id, h.poseSince);
    this.holds.delete(h.id);
    const at = h.pose === 'bunch' ? bunchPoint(h) : pinchPoint(h);
    const grip = this.grips.has(h.id) ? null : this.world.grab?.(at.x, at.y);
    if (grip) this.grips.set(h.id, grip);
    if (this.grips.has(h.id) || this.world.busy) return;
    if (h.pose === 'bunch') {
      const p = bunchPoint(h);
      const item = this.on('rotate') ? this.world.pick(p.x, p.y) : null;
      if (item) this.holdRotate(h, item);
      return;
    }
    const p = pinchPoint(h);
    const other = hands.find((o) => o !== h && this.holds.get(o.id)?.mode === 'drag');
    const held = other && this.holds.get(other.id)!.item;
    if (held && this.on('scale') && this.world.isNear(held, p.x, p.y)) { this.holdDrag(h, held); return; }
    const item = this.on('drag') ? this.world.pick(p.x, p.y) : null;
    if (!item || item === held) return;
    this.holdDrag(h, item);
    // Pierwsza ręka zacisnęła się tuż obok obiektu, druga w niego trafiła: trzymają go obie.
    const waiting = hands.find((o) => o !== h && o.pose === 'pinch' && this.seen.has(o.id) && !this.holds.has(o.id));
    if (waiting && this.on('scale')) {
      const q = pinchPoint(waiting);
      if (this.world.isNear(item, q.x, q.y)) this.holdDrag(waiting, item);
    }
  }

  /** Tabliczka idzie za palcami, dopóki są złączone. Położenie bierzemy z kciuka: nie skacze przy zmianie szczypnięcia w dziubek. */
  private pull(hands: Hand[], fb: Feedback<I>): boolean {
    for (const [id, grip] of this.grips) {
      const h = hands.find((x) => x.id === id);
      if (h && (h.pose === 'pinch' || h.pose === 'bunch')) {
        grip.move(h.pts[4].x, h.pts[4].y);
        fb.hands.set(id, { label: 'POCIĄGNIJ I PUŚĆ', progress: 0 });
      } else { grip.drop(); this.grips.delete(id); }
    }
    if (!this.grips.size) return false;
    this.dwell = null;
    this.palms.clear();
    return true;
  }

  private holdDrag(h: Hand, item: I) {
    const p = pinchPoint(h);
    const depth = this.world.depthOf(this.world.surface(item, p.x, p.y));
    const offset = item.pos.clone().sub(this.world.unproject(p.x, p.y, depth));
    this.holds.set(h.id, { mode: 'drag', item, depth, offset, help: null, next: { kind: null, at: 0 }, trail: [] });
    item.spin.set(0, 0, 0);
  }

  private holdRotate(h: Hand, item: I) {
    this.holds.set(h.id, { mode: 'rotate', item, ...turnOf(h), speed: new THREE.Vector3() });
    item.spin.set(0, 0, 0);
  }

  // --- szczypnięcie: przeciąganie, skala, głębia ---

  /** Zwraca id dłoni, która właśnie obraca obiekt wokół palców pierwszej. */
  private drag(hands: Hand[], now: number, dt: number, fb: Feedback<I>): number | null {
    const dragging = hands.filter((h) => this.holds.get(h.id)?.mode === 'drag');
    const [a, b] = dragging;
    if (a && b && this.holds.get(a.id)!.item === this.holds.get(b.id)!.item) { this.scale(a, b, fb); return null; }
    if (this.scaling) {
      // Druga ręka puściła: pierwsza ciągnie dalej z miejsca, w którym jest.
      this.scaling = null;
      for (const h of dragging) this.holdDrag(h, this.holds.get(h.id)!.item);
    }
    let twisting: number | null = null;
    for (const h of dragging) {
      const hold = this.holds.get(h.id) as Extract<Hold<I>, { mode: 'drag' }>;
      const p = pinchPoint(h);
      if (dragging.length === 1) twisting = this.help(h, hold, hands, now, dt, fb);
      hold.item.pos.copy(this.world.unproject(p.x, p.y, hold.depth)).add(hold.offset);
      if (twisting !== null) {
        // Bez wygładzania: przytrzymane miejsce ma tkwić dokładnie pod palcami.
        this.world.snap(hold.item);
        fb.pins = [p];
      }
      hold.trail.push({ at: now, pos: hold.item.pos.clone() });
      if (hold.trail.length > 24) hold.trail.shift();
      fb.hands.set(h.id, { label: twisting !== null ? 'GWOŹDZIK' : 'PRZECIĄGANIE', progress: 0 });
      if (!hold.help) fb.active.add('drag');
    }
    return twisting;
  }

  /** Obiekt przypięty w dwóch punktach: idzie za palcami, rośnie z ich odstępem i obraca się z linią między nimi. */
  private scale(a: Hand, b: Hand, fb: Feedback<I>) {
    const st = this.world;
    const item = this.holds.get(a.id)!.item;
    const p = pinchPoint(a), q = pinchPoint(b);
    const d = Math.max(30, Math.hypot(q.x - p.x, q.y - p.y));
    const angle = Math.atan2(q.y - p.y, q.x - p.x);
    const key = `${a.id}-${b.id}`;
    if (this.scaling?.key !== key) {
      const depth = (st.depthOf(st.surface(item, p.x, p.y)) + st.depthOf(st.surface(item, q.x, q.y))) / 2;
      this.scaling = {
        key, depth, d, angle, mid: st.unproject((p.x + q.x) / 2, (p.y + q.y) / 2, depth),
        scale: item.scale, quat: item.quat.clone(), pos: item.pos.clone(),
      };
    }
    // Zawsze liczone od chwili chwytu, więc błędy się nie zbierają.
    const s = this.scaling;
    const least = (item.scale * st.height * TINY.least) / st.apparent(item);
    item.scale = THREE.MathUtils.clamp(s.scale * (d / s.d), Math.min(s.scale, least), s.scale * 12);
    item.quat.copy(s.quat);
    const turned = st.rotate(item, 0, 0, -turn(angle - s.angle));
    const arm = s.pos.clone().sub(s.mid).applyQuaternion(turned).multiplyScalar(item.scale / s.scale);
    item.pos.copy(st.unproject((p.x + q.x) / 2, (p.y + q.y) / 2, s.depth)).add(arm);
    st.snap(item);
    if (this.on('dive') && this.world.canDive(item) && d > s.d * DIVE.grown && st.apparent(item) > st.height * DIVE.fill) {
      this.leap(item, 'dive');
      return;
    }
    if (d < s.d * TINY.shrunk && this.tiny(item)) {
      this.leap(null, 'rise');
      fb.active.add('rise');
      return;
    }
    fb.pins = [p, q];
    const label = `×${item.scale.toFixed(2)}  ${Math.round((-turn(angle - s.angle) * 180) / Math.PI)}°`;
    fb.hands.set(a.id, { label, progress: 0 });
    fb.hands.set(b.id, { label, progress: 0 });
    fb.active.add('scale');
  }

  /** Oglądana rzecz zrobiła się tak mała, że czas wyjść o poziom wyżej. */
  private tiny(item: I): boolean {
    return this.on('rise') && this.world.at?.item === item && this.world.apparent(item) < this.world.height * TINY.fill;
  }

  /** Druga ręka przy trzymanym obiekcie. Zwraca jej id, jeśli obraca obiekt wokół palców pierwszej. */
  private help(h: Hand, hold: Extract<Hold<I>, { mode: 'drag' }>, hands: Hand[], now: number, dt: number, fb: Feedback<I>): number | null {
    const other = hands.find((o) => o !== h);
    if (!other) { hold.help = null; return null; }
    if (hold.help && hold.help.id !== other.id) hold.help = null;
    const is = hold.help?.kind ?? null;
    const kind: Help['kind'] | null = other.pose === 'bunch' && this.on('nail') ? 'nail'
      : other.pose === 'stop' && is !== 'knob' && this.on('depth') ? 'depth'
        : other.pose !== 'pinch' && other.pose !== 'point' && other.shape && isCup(other.shape, this.tuning) && this.on('knob') ? 'knob' : null;
    if (kind !== hold.next.kind) hold.next = { kind, at: now };
    // Dziubek jest pewny od razu. „Butelka” skręcona kantem do kamery na chwilę traci kształt, więc trzymamy ją dłużej.
    const wait = kind === 'nail' || is === 'nail' ? 0 : is === 'knob' ? 350 : kind === 'knob' ? 200 : 80;
    if (kind !== is && now - hold.next.at >= wait) hold.help = kind && this.startHelp(kind, h, other, hold.depth);
    const help = hold.help;
    if (!help) return null;

    if (help.kind === 'depth') { this.depth(other, hold, help, fb); return null; }
    if (help.kind === 'nail') {
      this.lever(h, other, hold, help, dt);
      fb.hands.set(other.id, { label: 'OBRÓT WOKÓŁ PUNKTU', progress: 0 });
      fb.active.add('nail');
    } else if (!this.knob(other, hold, help, dt, fb)) return null;
    // Jeśli ta ręka wcześniej sama obracała obiekt, po puszczeniu szczypnięcia ruszy z nowego miejsca.
    const own = this.holds.get(other.id);
    if (own?.mode === 'rotate') { Object.assign(own, turnOf(other)); own.speed.set(0, 0, 0); }
    return other.id;
  }

  /**
   * Dziubek na końcu dźwigni zaczepionej w szczypnięciu. Obrót bierze się z przesuwania ręki
   * wokół szczypnięcia (kąt w kąt) i z ruchu ku kamerze, a nie z kręcenia nadgarstkiem.
   */
  private lever(h: Hand, other: Hand, hold: Extract<Hold<I>, { mode: 'drag' }>, help: Extract<Help, { kind: 'nail' }>, dt: number) {
    const p = pinchPoint(h), w = wrist(other);
    const angle = Math.atan2(w.y - p.y, w.x - p.x);
    help.roll += turn(angle - help.angle);
    help.angle = angle;
    // Ruch ku kamerze w długościach dłoni; dłoń przy obrocie nadgarstka też zmienia rozmiar, stąd duży luz.
    const reach = Math.max(1.5, Math.hypot(w.x - p.x, w.y - p.y) / (other.size * this.world.height));
    const closer = beyond(Math.log(other.size / help.size), LEVER.slack);
    const tilt = THREE.MathUtils.clamp(Math.atan2((closer * PLANE.focal) / help.size, reach) * LEVER.tilt * 2, -LEVER.max, LEVER.max);
    const k = 1 - Math.exp(-dt * 11);
    const roll = (help.roll - help.doneRoll) * k, lean = (tilt - help.doneTilt) * (1 - Math.exp(-dt * 6));
    help.doneRoll += roll;
    help.doneTilt += lean;
    hold.offset.applyQuaternion(this.world.rotateAxis(hold.item, new THREE.Vector3(0, 0, 1), -roll));
    const ux = Math.cos(angle), uy = -Math.sin(angle);
    hold.offset.applyQuaternion(this.world.rotateAxis(hold.item, new THREE.Vector3(uy, -ux, 0), lean));
  }

  private startHelp(kind: Help['kind'], first: Hand, h: Hand, depth: number): Help {
    if (kind === 'depth') return { kind, id: h.id, size: h.size, depth };
    if (kind === 'nail') {
      const p = pinchPoint(first), w = wrist(h);
      return { kind, id: h.id, angle: Math.atan2(w.y - p.y, w.x - p.x), size: h.size, roll: 0, doneRoll: 0, doneTilt: 0 };
    }
    const axis = axisOf(h);
    return { kind, id: h.id, axis, raw: twistOf(h, axis), sum: 0, out: 0, live: false };
  }

  /** „Stop” drugą ręką: pchnięcie w stronę ekranu oddala obiekt, cofnięcie przybliża. */
  private depth(palm: Hand, hold: Extract<Hold<I>, { mode: 'drag' }>, help: Extract<Help, { kind: 'depth' }>, fb: Feedback<I>) {
    // Dłoń pchnięta ku kamerze rośnie w obrazie; pierwsze 5% to luz na drżenie.
    const raw = Math.log(palm.size / help.size);
    const move = Math.sign(raw) * Math.max(0, Math.abs(raw) - 0.05);
    hold.depth = help.depth * THREE.MathUtils.clamp(Math.exp(move * 2.2), 0.3, 6);
    fb.hands.set(palm.id, { label: move > 0 ? 'DALEJ' : move < 0 ? 'BLIŻEJ' : 'GŁĘBIA', progress: 0 });
    fb.active.add('depth');
  }

  /** Dłoń jak na butelce: skręca obiekt na osi, wzdłuż której jest ustawiona. Zwraca, czy już ruszyła. */
  private knob(h: Hand, hold: Extract<Hold<I>, { mode: 'drag' }>, help: Extract<Help, { kind: 'knob' }>, dt: number, fb: Feedback<I>): boolean {
    const raw = twistOf(h, help.axis);
    // Pojedynczy skok pomiaru nie może szarpnąć obiektem.
    help.sum += THREE.MathUtils.clamp(turn(raw - help.raw), -KNOB.jump, KNOB.jump);
    // Nadrabiamy tylko do granicy skoku, żeby po błędnej klatce wrócić na właściwy kąt.
    help.raw += THREE.MathUtils.clamp(turn(raw - help.raw), -KNOB.jump, KNOB.jump);
    if (!help.live) {
      // Dłoń leżąca bez ruchu niczego nie obraca.
      if (Math.abs(help.sum) < KNOB.slack) return false;
      help.live = true;
      help.out = help.sum;
    }
    const step = (help.sum - help.out) * (1 - Math.exp(-dt * KNOB.rate));
    help.out += step;
    const angle = step * KNOB.gain;
    hold.offset.applyQuaternion(this.world.rotate(hold.item, help.axis === 'x' ? angle : 0, help.axis === 'y' ? angle : 0, 0));
    fb.axis = help.axis;
    fb.hands.set(h.id, { label: help.axis === 'y' ? 'OBRÓT W PIONIE' : 'OBRÓT W POZIOMIE', progress: 0 });
    fb.active.add('knob');
    return true;
  }

  // --- dziubek: obrót obiektu i całego układu ---

  /** Ruch dłoni zamieniony na obrót w osiach ekranu. */
  private angles(from: Turn, to: Turn): [number, number, number] {
    return [(to.y - from.y) * 0.009, (to.x - from.x) * 0.009, -turn(to.roll - from.roll) * 1.2];
  }

  private rotate(h: Hand, dt: number, fb: Feedback<I>) {
    const hold = this.holds.get(h.id);
    if (hold?.mode !== 'rotate') return;
    const is = turnOf(h);
    const [rx, ry, rz] = this.angles(hold, is);
    this.world.rotate(hold.item, rx, ry, rz);
    hold.speed.lerp(new THREE.Vector3(rx, ry, rz).divideScalar(dt).clampLength(0, 7), 1 - Math.exp(-10 * dt));
    Object.assign(hold, is);
    fb.hands.set(h.id, { label: 'OBRÓT', progress: 0 });
    fb.active.add('rotate');
  }

  /**
   * Dwa dziubki trzymają scenę jak płaską tacę. Liczy się tylko położenie dłoni względem siebie:
   * przechył linii między nimi, to, która jest bliżej kamery, i wspólne uniesienie obu.
   * Położenie bierzemy z nadgarstków, więc samo kręcenie dłonią niczego nie rusza.
   */
  private orbit(one: Hand, two: Hand, dt: number, fb: Feedback<I>): boolean {
    if (![one, two].every((h) => this.seen.has(h.id))) return false;
    const was = this.orbiting;
    const [a, b] = was?.a === one.id && was.b === two.id ? [one, two] : was?.a === two.id && was.b === one.id ? [two, one]
      : wrist(one).x <= wrist(two).x ? [one, two] : [two, one];
    const p = wrist(a), q = wrist(b);
    const angle = Math.atan2(q.y - p.y, q.x - p.x);
    const ratio = Math.log(b.size / a.size);
    const y = (p.y + q.y) / 2 / this.world.height;
    if (was?.a !== a.id || was.b !== b.id) {
      this.orbiting = { a: a.id, b: b.id, angle, roll: 0, ratio, y, done: { roll: 0, yaw: 0, pitch: 0 } };
    }
    const o = this.orbiting!;
    o.roll += turn(angle - o.angle);
    o.angle = angle;
    // Prawa dłoń w stronę ekranu odpycha prawą stronę sceny w głąb, jakby ręce trzymały ją z przodu.
    // Głębokość wynika z rozmiaru dłoni, odstęp z obrazu.
    const mean = Math.sqrt(a.size * b.size);
    const deep = (2 * Math.sinh(beyond(ratio - o.ratio, PLANE.slack) / 2) * PLANE.focal) / mean;
    const wide = Math.max(1.5, Math.hypot(q.x - p.x, q.y - p.y) / this.world.height / mean);
    const yaw = Math.atan2(deep, wide);
    const pitch = beyond(y - o.y, PLANE.lift) * PLANE.pitch;
    const quick = 1 - Math.exp(-dt * 11), calm = 1 - Math.exp(-dt * 5);
    const step = { roll: (o.roll - o.done.roll) * quick, yaw: (yaw - o.done.yaw) * calm, pitch: (pitch - o.done.pitch) * quick };
    o.done.roll += step.roll;
    o.done.yaw += step.yaw;
    o.done.pitch += step.pitch;
    this.world.orbit(step.yaw, step.pitch, step.roll);
    // Obrót pojedynczego obiektu czeka; po puszczeniu jednej ręki ruszy z nowego miejsca.
    for (const h of [a, b]) {
      const hold = this.holds.get(h.id);
      if (hold?.mode === 'rotate') { Object.assign(hold, turnOf(h)); hold.speed.set(0, 0, 0); }
      fb.hands.set(h.id, { label: 'OBRÓT UKŁADU', progress: 0 });
    }
    fb.active.add('orbit');
    return true;
  }

  // --- poziomy zbliżenia ---

  /** Przejście o poziom z dwoma szczypnięciami w dłoniach: obiekt wraca do rozmiaru sprzed chwytu, rusza się kamera. */
  private leap(item: I | null, way: 'dive' | 'rise') {
    const s = this.scaling;
    const held = [...this.holds.values()].find((h) => h.mode === 'drag')?.item;
    if (s && held) {
      held.quat.copy(s.quat);
      this.world.handOver(held, s.scale, s.pos);
    }
    this.holds.clear();
    this.scaling = null;
    this.spent = true;
    this.apart = [];
    if (way === 'rise') this.world.rise();
    else if (item) this.world.dive(item);
  }

  /** Gwałtowne ruchy dwóch szczypnięć: szeroko na boki albo od brzegów ekranu do spotkania rąk. */
  private jump(hands: Hand[], now: number, fb: Feedback<I>): boolean {
    for (const h of hands) if (h.pose === 'pinch' && now - h.bornAt >= MIN_AGE) this.pinched.set(h.id, { h, at: now });
    // Przy szybkim ruchu obraz się rozmywa i szczypnięcie na moment ginie, więc chwilę je pamiętamy.
    // Wyraźnie otwarta dłoń to już koniec szczypnięcia, a nie rozmazany obraz.
    for (const [id, p] of this.pinched) {
      const pose = hands.find((h) => h.id === id)?.pose;
      if (now - p.at > BLUR || (pose !== 'pinch' && pose !== 'none')) this.pinched.delete(id);
    }
    const pair = hands.filter((h) => this.pinched.has(h.id));
    if (this.spent) {
      if (pair.length) { for (const h of pair) fb.hands.set(h.id, { label: 'PUŚĆ PALCE', progress: 0 }); return true; }
      this.spent = false;
    }
    if (pair.length !== 2) { this.apart = []; return false; }
    const [p, q] = pair.map(pinchPoint);
    const d = Math.hypot(p.x - q.x, p.y - q.y) / this.world.width;
    this.apart = [...this.apart.filter((s) => now - s.t <= this.tuning.motion.in.ms), { t: now, d }];
    const least = Math.min(...this.apart.filter((s) => now - s.t <= this.tuning.motion.out.ms).map((s) => s.d));
    const most = Math.max(...this.apart.map((s) => s.d));
    if (this.on('rise') && d < this.tuning.motion.in.to && most > this.tuning.motion.in.from) {
      this.leap(null, 'rise');
      fb.active.add('rise');
      return true;
    }
    if (this.on('dive') && d > this.tuning.motion.out.to && d - least > this.tuning.motion.out.by) {
      const held = [...this.holds.values()].find((h) => h.mode === 'drag')?.item;
      const item = held ?? this.world.at?.item ?? this.world.pick((p.x + q.x) / 2, (p.y + q.y) / 2, 2);
      if (item && this.world.canDive(item)) {
        this.leap(item, 'dive');
        fb.active.add('dive');
        return true;
      }
    }
    return false;
  }

  // --- bez chwytu ---

  /** Podświetla to, co dłoń złapie, zanim palce się zetkną; podpisuje chwyt w pustkę. */
  private preview(hands: Hand[], fb: Feedback<I>) {
    for (const h of hands) {
      if (fb.hands.has(h.id)) continue;
      if (h.pose === 'pinch' || h.pose === 'bunch') { fb.hands.set(h.id, { label: 'PUSTO', progress: 0 }); continue; }
      if ((h.shape?.gaps[0] ?? 9) > 0.7 || fb.hovered) continue;
      const p = pinchPoint(h);
      fb.hovered = this.world.pick(p.x, p.y);
    }
  }

  private point(hands: Hand[], now: number, fb: Feedback<I>) {
    if (!this.on('focus')) { this.dwell = null; return; }
    const h = hands.find((x) => x.pose === 'point');
    this.world.finger = h ? new THREE.Vector2((h.pts[8].x / this.world.width) * 2 - 1, 1 - (h.pts[8].y / this.world.height) * 2) : null;
    if (!h) { this.dwell = null; return; }
    const aim = this.world.aim?.(h.pts[8].x, h.pts[8].y) ?? null;
    const item = aim || this.world.busy ? null : this.world.pick(h.pts[8].x, h.pts[8].y, 1.8);
    const on = aim?.key ?? item;
    // Po zmianie poziomu ten sam palec niczego już nie uruchamia: inaczej schodziłby coraz głębiej.
    if (!this.dwell?.leap) {
      if (!on) this.dwell = null;
      else if (this.dwell?.on !== on) this.dwell = { on, at: now, done: false, leap: false };
    }
    const d = this.dwell;
    if (!d || !on) { fb.hands.set(h.id, { label: 'WSKAŻ', progress: 0 }); return; }
    const can = aim ? !!aim.run : this.world.canDive(item!);
    const progress = Math.min(1, (now - d.at) / DWELL);
    if (progress === 1 && !d.done && can) {
      d.done = true;
      d.leap = aim ? !!aim.leap : !!this.world.aim;
      if (aim) aim.run!(); else this.world.dive(item!);
    }
    if (item) fb.hovered = item;
    fb.hands.set(h.id, { label: aim ? aim.text : d.done ? item!.name : can ? 'ZBLIŻ' : 'NAJGŁĘBSZY POZIOM', progress: d.done || !can ? 0 : progress });
    fb.active.add('focus');
  }

  /** Pięść otwarta w „stop” i pchnięta ku kamerze odpycha całą scenę; cofnięcie dłoni ją przyciąga. */
  private zoom(hands: Hand[], now: number, fb: Feedback<I>) {
    if (!this.on('zoom') || this.palms.armed) { this.zooming = null; return; }
    for (const h of hands) {
      if (h.pose !== 'fist') continue;
      const f = this.fists.get(h.id);
      if (!f || now - f.seen > 200) this.fists.set(h.id, { since: now, seen: now, size: h.size });
      else { f.seen = now; f.size += (h.size - f.size) * 0.15; }
    }
    if (!this.zooming) {
      for (const [id, f] of this.fists) {
        if (now - f.seen > ZOOM.open) { this.fists.delete(id); continue; }
        const h = hands.find((x) => x.id === id);
        if (f.seen - f.since < ZOOM.fist || h?.pose !== 'stop' || !h.shape) continue;
        this.fists.delete(id);
        this.zooming = { id, size: f.size, dist: this.world.distance, seen: now, tight: spreadOf(h.shape), wideAt: 0, trail: [{ at: now, dist: this.world.distance }] };
      }
    }
    const z = this.zooming;
    if (!z) return;
    const h = hands.find((x) => x.id === z.id);
    const spread = h?.shape ? spreadOf(h.shape) : z.tight;
    if (h?.pose === 'stop') z.tight = Math.min(z.tight, spread);
    // Rozłożenie palców puszcza scenę tak samo, jak otwarcie palców puszcza szczypnięcie.
    z.wideAt = h?.pose === 'palm' || spread > z.tight + ZOOM.spread ? z.wideAt || now : 0;
    if (h?.pose === 'stop' && spread < z.tight + ZOOM.loosen) z.seen = now;
    if (!h || h.pose === 'fist' || now - z.seen > ZOOM.lost || (z.wideAt && now - z.wideAt >= ZOOM.spreadMs)) {
      this.world.distance = (z.trail.filter((t) => t.at <= z.seen - ZOOM.rewind).pop() ?? z.trail[0]).dist;
      this.zooming = null;
      return;
    }
    fb.active.add('zoom');
    // Gdy „stop” się rozluźnia, scena czeka: dłoń zmienia wtedy rozmiar, choć nikt jej nie pcha.
    if (z.seen !== now) return;
    const raw = Math.log(h.size / z.size);
    const move = Math.sign(raw) * Math.max(0, Math.abs(raw) - ZOOM.slack);
    this.world.distance = z.dist * Math.exp(move * ZOOM.gain);
    const at = this.world.at?.item;
    if (move > 0 && at && this.tiny(at)) {
      this.zooming = null;
      this.world.rise();
      fb.active.add('rise');
      return;
    }
    fb.hands.set(h.id, { label: move > 0 ? 'CAŁOŚĆ DALEJ' : move < 0 ? 'CAŁOŚĆ BLIŻEJ' : 'PCHNIJ LUB COFNIJ', progress: 0 });
    z.trail.push({ at: now, dist: this.world.distance });
    if (z.trail.length > 90) z.trail.shift();
  }

  /** Dwie dłonie „stop”, potem złożenie ich razem: poziom wyżej. */
  private join(hands: Hand[], now: number, fb: Feedback<I>) {
    if (!this.on('rise')) return;
    const { joined, pair } = this.palms.update(hands, now);
    if (joined) { this.world.rise(); return; }
    if (!pair) return;
    fb.joining = pair;
    for (const h of hands.slice(0, 2)) fb.hands.set(h.id, { label: 'ZŁÓŻ DŁONIE', progress: 0 });
    fb.active.add('rise');
  }
}
