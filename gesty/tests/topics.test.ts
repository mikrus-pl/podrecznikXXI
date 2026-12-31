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
    for (const { text, at, enter, more } of l.labels) {
      assert.ok(enter || (more && more.length > 25 && more.length <= 150), `${l.name}: podpis „${text}” potrzebuje krótkiego wyjaśnienia (${more?.length ?? 0} znaków)`);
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

for (const topic of TOPICS) test(`temat „${topic.title}”: pokaz da się obejrzeć od początku do końca`, async () => {
  const body = (await topic.load())(), w = new TopicWorld(topic.title, body), { steps, end } = body.show!;
  let now = 0;
  const p = new THREE.Vector3(), q = new THREE.Vector3();
  assert.equal(steps[0].level, 1, 'pokaz zaczyna się od całości');
  assert.ok(steps.length >= 6 && steps.length <= 18, `${steps.length} kroków`);
  for (const s of steps) {
    const l = body.levels[s.level - 1];
    while (w.at!.level < s.level) w.dive(w.item);
    while (w.at!.level > s.level) w.rise();
    s.set?.();
    for (let t = 0; t < 2; t += 1 / 20) w.step((now += 50), 1 / 20);
    assert.ok(s.say.length <= 46 && s.more.length <= 150, `za długi krok: ${s.say} (${s.say.length}, ${s.more.length})`);
    // Pokaz jest dla kogoś, kto widzi to pierwszy raz: fachowe nazwy mogą stać tylko w `term`.
    const hard = /tranzystor|dren|napięci|bramk|NAND|mitochondri|syntaz|ATP|proton|neutron|kwark|gluon|nukleotyd|aminokwas|wodorow|magm|oliwin|jądr|orbit|rezonans|zastawk|przedsion|komora|komory|aort|tętnic|skurcz|wieńcow|siatków|pręcik|czop[ek]|rodops|retinal|rogów|tęczów|źrenic/i.exec(`${s.say} ${s.more} ${s.picture.replace(/<[^>]*>/g, ' ')} ${(s.tags ?? []).map((t) => t.text)}`);
    assert.equal(hard, null, `${s.say}: trudne słowo „${hard?.[0]}”`);
    assert.ok((s.tags?.length ?? 0) <= 2, `${s.say}: za dużo dopisków`);
    for (const { text, at } of s.tags ?? []) {
      assert.ok(text.length <= 26, `za długi dopisek: ${text}`);
      assert.ok(at.getWorldPosition(p).distanceTo((s.focus?.at ?? l.anchor).getWorldPosition(q)) < (s.focus?.radius ?? l.radius) * 2.2, `dopisek „${text}” jest poza kadrem`);
    }
    assert.ok(s.picture.startsWith('<svg viewBox="0 0 560 420">') && !/NaN|undefined/.test(s.picture), `${s.say}: błąd w obrazku`);
    for (const [, size] of s.picture.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(size) >= 26, `${s.say}: za mały napis na obrazku (${size})`);
    // Zbliżenie zostaje w obrębie swojego poziomu; inaczej mgła, światło i szczegóły byłyby z innego miejsca.
    if (s.focus) {
      s.focus.at.getWorldPosition(p);
      l.anchor.getWorldPosition(q);
      assert.ok(p.toArray().every(Number.isFinite) && p.distanceTo(q) < l.radius * 1.5, `${s.say}: zbliżenie poza poziomem`);
      assert.ok(s.focus.radius <= l.radius && s.focus.radius > l.radius * 0.2, `${s.say}: zbliżenie ${(s.focus.radius / l.radius).toFixed(2)} poziomu`);
    }
  }
  for (const [i, l] of body.levels.entries()) assert.ok(l.show && steps.some((s) => s.level === i + 1), `${l.name}: przycisk i pokaz muszą iść w parze`);
  end();
});

test('pokaz procesora: krany i lampki robią to, co mówi plansza', async () => {
  const topic = TOPICS.find((t) => t.id === 'mikroprocesor')!, body = (await topic.load())(), w = new TopicWorld(topic.title, body);
  const { steps, end } = body.show!;
  let now = 0;
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 20) w.step((now += 50), 1 / 20); };
  const go = (level: number) => { while (w.at!.level < level) w.dive(w.item); while (w.at!.level > level) w.rise(); };
  const state = (level: number) => body.levels[level - 1].labels.slice(0, level === 3 ? 3 : 2).map((l) => l.text).join(', ');
  // Najpierw po kolei, potem od końca: po cofnięciu stan ma być ten sam.
  const seen = [...steps, ...[...steps].reverse()].map((s) => { go(s.level); s.set?.(); run(5); return s.level > 2 && !/dwie cyfry/.test(s.say) ? state(s.level) : ''; });
  assert.deepEqual(seen.slice(0, steps.length), seen.slice(steps.length).reverse());
  assert.deepEqual([...new Set(seen)].filter(Boolean), [
    'kurek: nie ma sygnału, droga zamknięta', 'kurek: jest sygnał, droga otwarta: prąd płynie',
    'sygnał A: jest, sygnał B: nie ma, odpowiedź: świeci', 'sygnał A: jest, sygnał B: jest, odpowiedź: nie świeci',
  ]);
  // Po pokazie krany wracają do zwykłego rytmu.
  go(3);
  end();
  const states = new Set<string>();
  for (let i = 0; i < 40; i++) { run(0.5); states.add(body.levels[2].labels[2].text); }
  assert.equal(states.size, 2, 'odpowiedź znowu się zmienia');
});
