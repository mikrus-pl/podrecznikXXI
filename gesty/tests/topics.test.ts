import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { SpaceGestures } from '../src/adapters/space';
import { Item, World } from '../src/playground/world';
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
