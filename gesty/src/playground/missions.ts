import type { Feedback, GestureId } from '../adapters/space';
import type { Drawing } from '../ui/drawings';
import type { Item, World } from './world';

/** Samouczek: krótkie zadania na prawdziwych obiektach. Zalicza je skutek gestu, a nie samo ułożenie dłoni. */
export interface Mission { title: string; text: string; drawing: Drawing[]; gesture: GestureId[]; need: number }

export const MISSIONS: Mission[] = [
  { title: 'Przenieś obiekt', text: 'Szczypnij dowolny obiekt kciukiem i wskazującym. Trzymaj i przesuń go w inne miejsce.', drawing: ['pinch'], gesture: ['drag'], need: 1.6 },
  { title: 'Powiększ i przekręć', text: 'Trzymaj obiekt jedną ręką, a drugą szczypnij go tuż obok. Rozsuń ręce albo przechyl linię między nimi.', drawing: ['pinch', 'pinch'], gesture: ['scale'], need: 0.6 },
  { title: 'Obróć obiekt', text: 'Złącz czubki wszystkich palców na obiekcie i poruszaj dłonią na boki.', drawing: ['bunch'], gesture: ['rotate'], need: 1.4 },
  { title: 'Obróć całą scenę', text: 'Zrób dziubek obiema rękami i kręć nimi razem jak kierownicą.', drawing: ['bunch', 'bunch'], gesture: ['orbit'], need: 0.6 },
  { title: 'Zajrzyj do środka', text: 'Wskaż palcem atom, DNA albo czarną dziurę i przytrzymaj. Żeby zejść głębiej, opuść palec i wskaż jeszcze raz.', drawing: ['point'], gesture: ['focus', 'dive'], need: 2 },
  { title: 'Wróć na zewnątrz', text: 'Pokaż „stop” obiema rękami, z dłońmi szeroko, a potem złóż je razem. Każde złożenie to jeden poziom wyżej.', drawing: ['stop', 'stop'], gesture: ['rise'], need: 1 },
];

/** Śledzi postęp jednego zadania po tym, co naprawdę zmieniło się w scenie. */
export class MissionTracker {
  index = 0;
  private done = 0;
  private startLevel = 0;
  private last = new Map<Item, { pos: Item['pos']; quat: Item['quat']; scale: number }>();
  private view = { yaw: 0, pitch: 0, roll: 0 };

  constructor(private world: World) { this.begin(0); }

  get mission(): Mission | undefined { return MISSIONS[this.index]; }
  get progress(): number { return Math.min(1, this.done / (this.mission?.need ?? 1)); }

  begin(index: number) {
    this.index = index;
    this.done = 0;
    // Do ostatniego zadania trzeba być w środku czegoś, z czego można wyjść.
    const inside = this.world.items.find((i) => i.levels.length > 1);
    if (this.mission?.gesture[0] === 'rise' && !this.world.at && inside) this.world.dive(inside);
    this.startLevel = this.level();
    this.remember();
  }

  private level() { return this.world.at?.level ?? 0; }

  private remember() {
    this.last = new Map(this.world.items.map((i) => [i, { pos: i.pos.clone(), quat: i.quat.clone(), scale: i.scale }]));
    const { yaw, pitch, roll } = this.world.view;
    this.view = { yaw, pitch, roll };
  }

  /** Zwraca prawdę w chwili zaliczenia zadania. */
  update(fb: Feedback<Item>): boolean {
    const m = this.mission;
    if (!m) return false;
    const on = m.gesture.some((g) => fb.active.has(g));
    if (on) {
      for (const i of this.world.items) {
        const was = this.last.get(i);
        if (!was) continue;
        if (m.gesture[0] === 'drag') this.done += i.pos.distanceTo(was.pos) / i.scale;
        if (m.gesture[0] === 'scale') this.done += Math.abs(Math.log(i.scale / was.scale)) + i.quat.angleTo(was.quat);
        if (m.gesture[0] === 'rotate') this.done += i.quat.angleTo(was.quat);
      }
      const v = this.world.view;
      if (m.gesture[0] === 'orbit') this.done += Math.abs(v.yaw - this.view.yaw) + Math.abs(v.pitch - this.view.pitch) + Math.abs(v.roll - this.view.roll);
    }
    // Poziomy liczą się niezależnie od tego, którym z gestów ktoś je zmienił.
    if (m.gesture[0] === 'focus') this.done = (this.world.at?.item.levels.length ?? 0) > 1 ? this.level() : 0;
    if (m.gesture[0] === 'rise') {
      this.startLevel = Math.max(this.startLevel, this.level());
      this.done = this.startLevel - this.level();
    }
    this.remember();
    return this.done >= m.need;
  }
}
