import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as THREE from 'three';
import { SpaceGestures } from '../src/adapters/space';
import type { Hand } from '../src/core/tracker';
import { FOV, Item, World } from '../src/playground/world';
import { TopicStage } from '../src/topics/stage';
import { TOPICS } from '../src/topics';
import { leave, MEET, where } from '../src/topics/uklad-sloneczny/grawitacja';
import { edge, lanes, NOSE } from '../src/topics/uklad-sloneczny/oplyw';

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

/** Drogi w głąb tematu: jedna albo, gdy temat ma miejsca do wyboru, po jednej na każde z nich. */
const routes = (w: TopicWorld) => (w.item.body.places ?? [undefined]).map((place) => ({
  name: place?.name ?? '',
  /** Wraca na poziom 1 i ustawia miejsce, tak jak robi to scena. */
  start() {
    while (w.at!.level > 1) w.rise();
    if (place) { w.item.choose(place.id); w.item.body.turn?.(place.id); }
  },
}));

for (const topic of TOPICS) test(`temat „${topic.title}”: poziomy, podpisy i ruch bez błędnych liczb`, async () => {
  const w = new TopicWorld(topic.title, (await topic.load())()), { places } = w.item.body;
  let now = 0;
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 20) w.step((now += 50), 1 / 20); };
  const p = new THREE.Vector3(), was = new THREE.Vector3();
  if (places) {
    assert.equal(new Set(places.map((x) => x.id)).size, places.length, 'każde miejsce ma własną nazwę');
    assert.ok(places.every((x) => x.name.length <= 16), 'nazwy miejsc mieszczą się na pasku');
  }
  for (const route of routes(w)) {
    route.start();
    const { levels } = w.item;
    assert.ok(levels.length >= (places ? 2 : 3) && levels.length <= 4, `${route.name}: ${levels.length} poziomy`);
    let before = Infinity;
    levels.forEach((l, i) => {
      if (i) assert.ok(w.dive(w.item), 'wejście o poziom niżej');
      assert.equal(w.at?.level, i + 1);
      run(3);
      assert.ok(l.name && l.note && l.model, `${l.name}: brakuje nazwy, opisu albo zdania o umowności`);
      begins(l.note);
      if (l.show) assert.ok(!/co tu się dzieje|jak to działa/i.test(l.show) && l.show.length <= 40, `przycisk „${l.show}” ma pytać o konkret`);
      assert.ok(l.radius > 0 && l.radius < before, `${l.name}: głębszy poziom ma pokazywać mniejszy fragment`);
      l.anchor.getWorldPosition(p);
      assert.ok(p.toArray().every(Number.isFinite), l.name);
      if (i) assert.ok(p.distanceTo(was) < before * (places ? 2.2 : 1.6), `${l.name}: leży poza poprzednim poziomem`);
      assert.ok(l.labels.length >= 2 && l.labels.length <= (places && !i ? 10 : 8), `${l.name}: ${l.labels.length} podpisów`);
      for (const { text, at, enter, more } of l.labels) {
        assert.ok(enter || (more && more.length > 25 && more.length <= 200), `${l.name}: podpis „${text}” potrzebuje krótkiego wyjaśnienia (${more?.length ?? 0} znaków)`);
        assert.ok(text.length > 1 && text.length <= 44, `za długi podpis: ${text}`);
        alone(text);
        if (more) begins(more);
        assert.ok(at.getWorldPosition(new THREE.Vector3()).distanceTo(p) < l.radius * 2.2, `${l.name}: podpis „${text}” jest poza kadrem`);
        if (typeof enter === 'string') assert.ok(places?.some((x) => x.id === enter && !x.hidden), `${l.name}: „${text}” prowadzi donikąd`);
      }
      // Z poziomu wspólnego wchodzi się do wybranego miejsca, a dalej jest jedno wejście na poziom.
      assert.equal(l.labels.filter((x) => x.enter === true).length, i < levels.length - 1 && !(places && !i) ? 1 : 0, `${l.name}: jedno wejście na następny poziom`);
      before = l.radius;
      was.copy(p);
    });
    assert.equal(w.dive(w.item), false, 'poniżej ostatniego poziomu nic nie ma');
  }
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

/** Uczeń czyta jedną tabliczkę i nie zna reszty („wybuch CZEGO?”). Jedno słowo wystarcza tylko nazwie własnej, np. Mars. */
function alone(text: string) {
  assert.ok(/\s/.test(text.trim()) || /^[A-ZŁŚŻŹĆ][a-ząćęłńóśżź]+$/.test(text), `„${text}”: czego? Samo to słowo nic nie mówi komuś bez kontekstu`);
}
/** Zdanie zaczęte od środka odsyła do czegoś, czego czytelnik nie widział. */
function begins(text: string) {
  const loose = /^(ona?|oni|one|ono|jego|jej|ich|też|także|potem|dlatego|więc|bo|aż|ale|i|a potem|w dodatku|stąd|drug[aie]|ważą|ma|są)(?=[\s,…])/i.exec(text);
  assert.equal(loose, null, `„${text}” zaczyna się od środka („${loose?.[0]}”)`);
}

/**
 * Zachowanie prawdziwej sceny tematu bez karty graficznej: metody `TopicStage` na świecie, który nie rysuje.
 * Sprawdza to, co widzi uczeń: oglądane miejsce ma zostać w kadrze, cokolwiek zrobią dłonie.
 */
function stageOf(name: string, body: ConstructorParameters<typeof Item>[2]) {
  const w = new TopicWorld(name, body);
  for (const k of ['zoom', 'reach', 'distance', 'spot', 'around', 'rotate', 'rotateAxis', 'keep', 'room', 'only']) {
    const d = Object.getOwnPropertyDescriptor(TopicStage.prototype, k);
    assert.ok(d, `TopicStage.${k}`);
    Object.defineProperty(w, k, d);
  }
  let now = 0;
  // Poza pokazem słowa nie zabierają modelowi miejsca.
  const s = Object.assign(w, { lift: 0 }) as unknown as TopicWorld & { keep(): void; zoom(k: number): void };
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 30) { s.keep(); s.step((now += 33), 1 / 30); } };
  /** Jak daleko od środka ekranu jest oglądane miejsce (1 = brzeg) i jaką część wysokości zajmuje. */
  const seen = () => {
    const p = w.item.levels[w.at!.level - 1].anchor.getWorldPosition(new THREE.Vector3()).project(w.camera);
    return { off: Math.max(Math.abs(p.x), Math.abs(p.y)), size: w.apparent(w.item) / w.height };
  };
  return { s, run, seen };
}

/** Dłoń z palcami złączonymi w tym miejscu ekranu. */
const pinching = (id: number, x: number, y: number, now: number): Hand => ({
  id, pose: 'pinch', poseSince: 1, pts: Array.from({ length: 21 }, () => ({ x, y, z: 0 })), size: 0.2, seenAt: now, bornAt: -1e4,
  shape: { gaps: [0.05, 1, 1], spread: [0.3, 0.3, 0.3], bends: Array(15).fill(0.4), facing: [0, 0, 1] },
  raw: { side: '', score: 1, img: [], world: Array.from({ length: 21 }, () => [0, 0, 0]) },
});

for (const topic of TOPICS) test(`temat „${topic.title}”: gesty nie gubią modelu i nic nie rusza się po puszczeniu`, async () => {
  const { s, run, seen } = stageOf(topic.title, (await topic.load())());
  assert.equal(FOV, 42);
  // Dwie dłonie powiększają model z każdego miejsca, także tam, gdzie obok niego jest pusto.
  for (const [ax, ay, bx, by] of [[90, 80, 1190, 640], [60, 300, 200, 420], [1080, 70, 1230, 190], [300, 690, 980, 700]]) {
    const g = new SpaceGestures<Item>(s), mx = (ax + bx) / 2, my = (ay + by) / 2, name = `dłonie ${ax},${ay} i ${bx},${by}`;
    let t = 1e5;
    run(2);
    const was = { scale: s.item.scale, pos: s.item.pos.clone() };
    // Jedna dłoń w pustym miejscu niczego nie rusza.
    const empty = !s.pick(ax, ay);
    for (let i = 0; i < 20; i++) { g.update([pinching(1, ax + i * 3, ay, t)], (t += 33), 1 / 30); run(1 / 30); }
    if (empty) assert.ok(s.item.pos.distanceTo(was.pos) < 1e-9, `${name}: jedna dłoń obok modelu go przesuwa`);
    g.update([], (t += 33), 1 / 30);
    // Dwie dłonie powoli schodzą się do 80% odstępu, więc model maleje w tym samym stosunku.
    for (let i = 0; i <= 60; i++) {
      const k = 1 - (0.2 * i) / 60;
      g.update([pinching(2, mx + (ax - mx) * k, my + (ay - my) * k, t), pinching(3, mx + (bx - mx) * k, my + (by - my) * k, t)], (t += 33), 1 / 30);
      run(1 / 30);
    }
    assert.ok(Math.abs(s.item.scale / was.scale - 0.8) < 0.03, `${name}: rozmiar ×${(s.item.scale / was.scale).toFixed(2)} zamiast ×0.80`);
    assert.ok(seen().off < 0.95, `${name}: model wychodzi z kadru`);
    g.update([], (t += 33), 1 / 30);
    s.item.scale = 1;
    s.item.pos.copy(was.pos);
  }
  for (const [k, route] of routes(s).entries()) for (let level = 1; level <= (k ? s.item.levels.length : 4); level++) {
    if (level === 1) route.start();
    if (level > s.item.levels.length) break;
    // Poziom 1 jest wspólny dla wszystkich miejsc: wystarczy sprawdzić go raz.
    if (k && level === 1) continue;
    if (level > 1) s.dive(s.item);
    run(4);
    const name = `${route.name} poziom ${level}`;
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

for (const topic of TOPICS) test(`temat „${topic.title}”: pokazy da się obejrzeć od początku do końca`, async () => {
  const body = (await topic.load())(), w = new TopicWorld(topic.title, body);
  let now = 0;
  const p = new THREE.Vector3(), q = new THREE.Vector3();
  /** Poziomy razem z miejscem, do którego należą. */
  const all = [{ place: undefined as string | undefined, level: 1, l: body.levels[0] }, ...(body.places ? body.places.flatMap((x) => x.levels.map((l, i) => ({ place: x.id as string | undefined, level: i + 2, l }))) : body.levels.slice(1).map((l, i) => ({ place: undefined, level: i + 2, l })))];
  assert.equal(body.show!.steps[0].level, 1, 'pokaz zaczyna się od całości');
  assert.ok(body.show!.steps.length >= 6, 'pokaz całości ma co najmniej 6 kroków');
  const shows = [...new Set([body.show!, ...all.flatMap(({ l }) => l.play ?? [])])];
  for (const { steps, end } of shows) {
    assert.ok(steps.length >= 1 && steps.length <= 18, `${steps.length} kroków`);
    for (const s of steps) {
      if (s.place && w.item.place !== s.place) { while (w.at!.level > 1) w.rise(); w.item.choose(s.place); body.turn?.(s.place); }
      while (w.at!.level < s.level) w.dive(w.item);
      while (w.at!.level > s.level) w.rise();
      const l = w.item.levels[s.level - 1];
      s.set?.();
      for (let t = 0; t < 2; t += 1 / 20) w.step((now += 50), 1 / 20);
      assert.ok(s.say.length <= 46 && s.more.length <= 180, `za długi krok: ${s.say} (${s.say.length}, ${s.more.length})`);
      begins(s.say);
      // Pokaz jest dla kogoś, kto widzi to pierwszy raz: fachowe nazwy mogą stać tylko w `term`.
      const hard = /tranzystor|dren|napięci|bramk|NAND|mitochondri|syntaz|ATP|proton|neutron|kwark|gluon|nukleotyd|aminokwas|wodorow|magm|oliwin|jądr|orbit|rezonans|zastawk|przedsion|komora|komory|aort|tętnic|skurcz|wieńcow|siatków|pręcik|czop[ek]|rodops|retinal|rogów|tęczów|źrenic|magnetosfer|magnetopauz|koronaln|rozbłysk|plazm|protuberancj|(^|\s)jon(y|ów|ami)\b|cieplarnian|stycz(n|nej)|bezwładnoś/i.exec(`${s.say} ${s.more} ${(s.tags ?? []).map((t) => (typeof t.text === 'string' ? t.text : t.text()))}`);
      assert.equal(hard, null, `${s.say}: trudne słowo „${hard?.[0]}”`);
      assert.ok((s.tags?.length ?? 0) <= 4, `${s.say}: za dużo dopisków`);
      for (const { text: t, at } of s.tags ?? []) {
        const text = typeof t === 'string' ? t : t();
        assert.ok(text.length <= 28, `za długi dopisek: ${text}`);
        alone(text);
        assert.ok(at.getWorldPosition(p).distanceTo((s.focus?.at ?? l.anchor).getWorldPosition(q)) < (s.focus?.radius ?? l.radius) * 2.2, `dopisek „${text}” jest poza kadrem`);
      }
      // Zbliżenie zostaje w obrębie swojego poziomu; inaczej mgła, światło i szczegóły byłyby z innego miejsca.
      if (s.focus) {
        s.focus.at.getWorldPosition(p);
        l.anchor.getWorldPosition(q);
        // Na pierwszym poziomie pokaz może się też oddalić, np. żeby obok oka stanęło drzewo.
        assert.ok(p.toArray().every(Number.isFinite) && p.distanceTo(q) < l.radius * (s.level === 1 ? 4 : 1.5), `${s.say}: zbliżenie poza poziomem`);
        // Szeroka scena ma mały promień na wysokość, a liczy się to, ile jej widać w poprzek.
        const across = s.focus.radius * (s.focus.wide ?? 1);
        assert.ok(s.focus.radius <= l.radius * (s.level === 1 ? 5 : 1.6) && across > l.radius * 0.2, `${s.say}: zbliżenie ${(across / l.radius).toFixed(2)} poziomu`);
      }
    }
    end();
  }
  // Przycisk i pokaz muszą iść w parze. Miejsce do wyboru może nie mieć własnego pokazu.
  for (const { place, level, l } of all) {
    const own = l.play?.steps ?? body.show!.steps.filter((s) => s.level === level && (level === 1 || (!body.places && !place)));
    assert.equal(!!l.show, own.length > 0, `${l.name}: przycisk pokazu bez pokazu albo pokaz bez przycisku`);
  }
});

test('pokaz procesora: krany i lampki robią to, co mówią słowa', async () => {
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
    'kurek kranu dla prądu: nie ma sygnału, droga prądu przez kran: zamknięta', 'kurek kranu dla prądu: jest sygnał, droga prądu przez kran: otwarta',
    'kabelek A w procesorze: jest sygnał, kabelek B w procesorze: nie ma sygnału, odpowiedź kranów: kabelek świeci',
    'kabelek A w procesorze: jest sygnał, kabelek B w procesorze: jest sygnał, odpowiedź kranów: kabelek nie świeci',
  ]);
  // Po pokazie krany wracają do zwykłego rytmu.
  go(3);
  end();
  const states = new Set<string>();
  for (let i = 0; i < 40; i++) { run(0.5); states.add(body.levels[2].labels[2].text); }
  assert.equal(states.size, 2, 'odpowiedź znowu się zmienia');
});

test('tabliczka o wybuchu na Słońcu pokazuje go od początku, kiedykolwiek ktoś ją otworzy', async () => {
  const topic = TOPICS.find((t) => t.id === 'uklad-sloneczny')!, body = (await topic.load())(), w = new TopicWorld(topic.title, body);
  let now = 0;
  const run = (seconds: number) => { for (let t = 0; t < seconds; t += 1 / 20) w.step((now += 50), 1 / 20); };
  const loops: Record<'uSnap' | 'uTwist', { value: number }>[] = [];
  body.root.traverse((o) => { const u = ((o as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms as (typeof loops)[number] | undefined; if (u?.uSnap && u.uTwist) loops.push(u); });
  const snap = () => Math.max(...loops.map((u) => u.uSnap.value)), twist = () => loops.map((u) => u.uTwist.value);
  for (const place of ['slonce', 'burza']) {
    while (w.at!.level > 1) w.rise();
    w.item.choose(place);
    body.turn?.(place);
    w.dive(w.item);
    const events = w.item.levels[1].labels.filter((l) => /wybuch|chmura gazu/.test(l.text));
    assert.ok(events.length > 0 && events.every((l) => l.live && l.clear?.length), 'zdarzenie rusza razem z tabliczką i ma wolną drogę');
    for (const pause of [0.4, 3, 5.5, 8, 11, 12.9]) for (const l of events) {
      run(pause);
      l.live!();
      let most = 0, jump = 0, before = twist();
      for (let i = 0; i < 75; i++) {
        run(1 / 20);
        const after = twist();
        // Pętle mają się napinać płynnie. Puszczają nagle, ale wtedy pękają.
        jump = Math.max(jump, ...after.map((v, k) => v - before[k]));
        before = after;
        most = Math.max(most, snap());
      }
      assert.ok(most > 0.9, `${place}, po ${pause} s: nic nie wybuchło`);
      assert.ok(jump < 0.12, `${place}, po ${pause} s: pętle przeskakują o ${jump.toFixed(2)}`);
    }
  }
});

test('burza słoneczna: żadna drobinka nie przenika przez tarczę Ziemi', () => {
  const at = lanes(NOSE);
  let near = Infinity, wide = 0;
  for (let i = 0; i < at.length; i += 4) {
    const x = at[i], y = at[i + 1], r = Math.hypot(x, y), a = Math.acos(x / r);
    near = Math.min(near, r - edge(a));
    if (x > 8) wide = Math.max(wide, y);
  }
  assert.ok(near > -0.02, `tor wchodzi pod tarczę o ${(-near).toFixed(3)} promienia Ziemi`);
  assert.ok(wide > NOSE * 2, 'za Ziemią chmura płynie bokami tarczy');
});

test('znikające Słońce: Ziemia krąży, dopóki nie dotrze do niej wieść, potem leci prosto i spotyka Marsa', () => {
  const v = (t: number, id: 'ziemia' | 'mars' = 'ziemia') => where(id, t, new THREE.Vector3()), go = leave('ziemia');
  for (const t of [-20, 0, go / 2, go]) assert.ok(Math.abs(v(t).length() - v(0).length()) < 1e-9, 'do tej chwili nic się nie zmienia');
  const a = v(go), b = v(go + 1), c = v(go + 2);
  assert.ok(b.clone().sub(a).distanceTo(c.clone().sub(b)) < 1e-9, 'droga jest prosta, a prędkość stała');
  assert.ok(Math.abs(b.sub(a).normalize().dot(a.clone().normalize())) < 1e-6, 'odlatuje w bok, a nie od Słońca');
  // Tuż przed odlotem i tuż po nim prędkość jest ta sama: nic jej nie popchnęło.
  assert.ok(Math.abs(v(go).distanceTo(v(go - 0.01)) - v(go + 0.01).distanceTo(v(go))) < 1e-6, 'bez szarpnięcia');
  assert.ok(leave('mars') > go, 'do dalszej planety wieść dociera później');
  assert.ok(v(MEET).distanceTo(v(MEET, 'mars')) < 1e-6, 'Ziemia i Mars trafiają w to samo miejsce');
});
