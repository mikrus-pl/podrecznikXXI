import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { SpaceGestures } from '../src/adapters/space';
import { FOV, Item, World } from '../src/playground/world';
import { TopicStage } from '../src/topics/stage';
import { TOPICS } from '../src/topics';

/** Świat z jednym tematem, bez rysowania: tak jak na stronie tematu, ale bez karty graficznej. */
class TopicWorld extends World {
  item: Item;
  constructor(name: string, body: ConstructorParameters<typeof Item>[2]) {
    super();
    for (const it of [...this.items]) this.remove(it);
    this.closest = { eye: 1e-6, near: 1e-6 };
    this.item = this.add(new Item(name, '', body));
    this.setSize(1280, 720);
    this.dive(this.item);
  }
}

for (const topic of TOPICS) test(`temat „${topic.title}”: poziomy, podpisy i ruch bez błędnych liczb`, async () => {
  const w = new TopicWorld(topic.title, (await topic.load())());
  const { levels } = w.item;
  assert.ok(levels.length >= 3 && levels.length <= 4, `${levels.length} poziomy`);
  let now = 0;
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 20) w.step((now += 50), 1 / 20); };
  const p = new THREE.Vector3(), was = new THREE.Vector3();
  let before = Infinity;
  levels.forEach((l, i) => {
    if (i) assert.ok(w.dive(w.item), 'wejście o poziom niżej');
    assert.equal(w.at?.level, i + 1);
    run(3);
    assert.ok(l.name && l.note && l.model, `${l.name}: brakuje nazwy, opisu albo zdania o umowności`);
    assert.ok(l.radius > 0 && l.radius < before, `${l.name}: głębszy poziom ma pokazywać mniejszy fragment`);
    l.anchor.getWorldPosition(p);
    assert.ok(p.toArray().every(Number.isFinite), l.name);
    if (i) assert.ok(p.distanceTo(was) < before * 1.6, `${l.name}: leży poza poprzednim poziomem`);
    assert.ok(l.labels.length >= 2 && l.labels.length <= 8, `${l.name}: ${l.labels.length} podpisów`);
    for (const { text, at } of l.labels) {
      assert.ok(text.length > 1 && text.length <= 44, `za długi podpis: ${text}`);
      assert.ok(at.getWorldPosition(new THREE.Vector3()).distanceTo(p) < l.radius * 2.2, `${l.name}: podpis „${text}” jest poza kadrem`);
    }
    assert.equal(l.labels.filter((x) => x.enter).length, i < levels.length - 1 ? 1 : 0, `${l.name}: jedno wejście na następny poziom`);
    before = l.radius;
    was.copy(p);
  });
  assert.equal(w.dive(w.item), false, 'poniżej ostatniego poziomu nic nie ma');
  w.item.root.traverse((o) => {
    const g = (o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined;
    const at = g?.attributes.position;
    if (at) for (const n of at.array) if (!Number.isFinite(n)) assert.fail(`${topic.title}: nieskończona współrzędna w siatce`);
    const m = (o as THREE.InstancedMesh).instanceMatrix;
    if (m) for (const n of m.array) if (!Number.isFinite(n)) assert.fail(`${topic.title}: nieskończona współrzędna kopii`);
  });
  // Ten sam świat przyjmuje gesty dłoni: przytrzymane wskazanie musi trafiać w obiekt na każdym poziomie.
  void new SpaceGestures<Item>(w);
  assert.equal(w.pick(640, 360), w.item);
});

/**
 * Zachowanie prawdziwej sceny tematu bez karty graficznej: metody `TopicStage` na świecie, który nie rysuje.
 * Sprawdza to, co widzi uczeń: oglądane miejsce ma zostać w kadrze, cokolwiek zrobią dłonie.
 */
function stageOf(name: string, body: ConstructorParameters<typeof Item>[2]) {
  const w = new TopicWorld(name, body);
  for (const k of ['zoom', 'reach', 'distance', 'spot', 'around', 'rotate', 'rotateAxis', 'keep', 'room']) {
    const d = Object.getOwnPropertyDescriptor(TopicStage.prototype, k);
    assert.ok(d, `TopicStage.${k}`);
    Object.defineProperty(w, k, d);
  }
  let now = 0;
  const s = w as unknown as TopicWorld & { keep(): void; zoom(k: number): void };
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 30) { s.keep(); s.step((now += 33), 1 / 30); } };
  /** Jak daleko od środka ekranu jest oglądane miejsce (1 = brzeg) i jaką część wysokości zajmuje. */
  const seen = () => {
    const p = w.item.levels[w.at!.level - 1].anchor.getWorldPosition(new THREE.Vector3()).project(w.camera);
    return { off: Math.max(Math.abs(p.x), Math.abs(p.y)), size: w.apparent(w.item) / w.height };
  };
  return { s, run, seen };
}

for (const topic of TOPICS) test(`temat „${topic.title}”: gesty nie gubią modelu i nic nie rusza się po puszczeniu`, async () => {
  const { s, run, seen } = stageOf(topic.title, (await topic.load())());
  assert.equal(FOV, 42);
  for (let level = 1; level <= s.item.levels.length; level++) {
    if (level > 1) s.dive(s.item);
    run(4);
    const name = `poziom ${level}`;
    const start = seen().off;
    // Obrót dziubkiem: dużo i we wszystkich osiach.
    for (let i = 0; i < 40; i++) { s.rotate(s.item, 0.11, 0.17, 0.05); run(1 / 30); }
    assert.ok(seen().off < start + 0.03, `${name}: obrót wyrzuca model z kadru (${seen().off.toFixed(2)})`);
    // Rozpęd po puszczeniu ma nie działać.
    s.item.spin.set(3, 5, 0);
    const was = s.item.quat.clone();
    run(1);
    assert.ok(s.item.quat.angleTo(was) < 1e-6, `${name}: model kręci się sam`);
    // Przeciągnięcie daleko poza ekran.
    s.item.pos.addScaledVector(new THREE.Vector3(1, 0.4, 0.2), s.distance * 9);
    run(1.5);
    assert.ok(seen().off < 0.95, `${name}: przesunięcie gubi model (${seen().off.toFixed(2)})`);
    // Zbliżanie i oddalanie dłonią do oporu.
    s.distance = 1e-9;
    run(2);
    assert.ok(seen().size < 1.6, `${name}: kamera wjeżdża w środek (${seen().size.toFixed(2)})`);
    s.distance = 1e9;
    run(2);
    assert.ok(seen().size > 0.05, `${name}: model znika w oddali (${seen().size.toFixed(3)})`);
    s.item.scale = 12;
    run(2);
    assert.ok(seen().size < 1.6, `${name}: rozciągnięty model wychodzi z ekranu (${seen().size.toFixed(2)})`);
    s.item.scale = 1;
    s.zoom(1);
  }
});
