import * as THREE from 'three';
import { between, type Body, fading, type Label, type Level, type Look, mark, type Place, V } from '../../playground/objects/shapes';
import { belt, ORBITS, place, type PlanetId, planets, track } from './planety';
import { swarm } from './roj';
import { saturn, SUN } from './saturn';
import { SITE, stars, sun } from './slonce';
import { STAGE, storm } from './burza';
import { auroraAt, placeOf, speckOf, worlds } from './swiaty';
import { gravity, INNER_IDS, isInner } from './grawitacja';
import { bus } from './rysunki';
import { flash } from './petle';
import { guide } from './wyjasnienia';
import { journey, planetShow, ringShow } from './pokaz';
import { stormShow } from './pokaz-burza';
import { gravityShow } from './pokaz-grawitacja';

/**
 * Układ Słoneczny. Poziom 1: umowna skala odległości i rozmiarów, prawdziwe okresy, mimośrody i nachylenia.
 * Każda planeta i Słońce to osobne miejsce (`Body.places`) z własnym poziomem 2. Saturn ma ich więcej: pierścienie w prawdziwych
 * proporcjach, a na poziomach 3 i 4 metry wnętrza pierścienia A, powiększone względem planety ok. 7500 razy, bo w prawdziwej
 * skali pierścień byłby cieńszy niż da się policzyć.
 */
/** Jeden rok ziemski w sekundach. */
const YEAR = 60;

const LOOK: Look = { top: '#070a12', bottom: '#010204', key: '#fff3e2', power: 0, ambient: 0, env: 0, fixed: 1, hollow: 0, blur: 0, shadow: 0, glow: 0.24, exposure: 1 };

export function solarSystem(): Body {
  const root = new THREE.Group();
  const time = { value: 0 }, years = { value: 0 };
  root.add(stars());

  /** Trwa „Podróż po planetach”. */
  const tour = { on: false };
  // --- poziom 1: Słońce, planety i pas planetoid; głębiej zostaje tylko wybrane miejsce ---
  const system = new THREE.Group(), whole = between(0, 1.3);
  let chosen = 'slonce';
  /** Co jeszcze widać w miejscach, które pokazują więcej niż jedną rzecz. */
  const TOGETHER: Record<string, string[]> = { burza: ['slonce', 'ziemia', 'mars'], grawitacja: ['slonce', ...INNER_IDS] };
  const shown = (id: string) => chosen === id || !!TOGETHER[chosen]?.includes(id);
  const only = (id: string) => (level: number) => (shown(id) ? 1 : whole(level));
  root.add(system);
  const star = sun(time);
  star.group.scale.setScalar(0.125);
  system.add(fading(star.group, only('slonce')));
  const list = planets(time);
  const planetOf = (id: PlanetId) => list.find((p) => p.id === id)!;
  /** W pokazie o tarczy Ziemia ustępuje na chwilę miejsca Marsowi. */
  const swap = (id: string) => (chosen === 'grawitacja' ? pull.presence(id) : chosen !== 'burza' ? 1 : id === 'mars' ? blow.guest : id === 'ziemia' ? 1 - blow.guest : 1);
  for (const p of list) system.add(fading(p.holder, (level) => (shown(p.id) ? 1 + (swap(p.id) - 1) * THREE.MathUtils.smoothstep(level, 1, 1.5) : whole(level))));
  system.add(fading(belt(years), whole));
  const tracks = Object.values(ORBITS).map((o) => { const line = fading(track(o), whole); system.add(line); return { o, line }; });

  // --- Saturn: ten sam obiekt na poziomach 1–4 ---
  const ringed = saturn(time, () => (tour.on ? 0 : 1));
  root.add(fading(ringed.group, only('saturn')));
  ringed.group.scale.setScalar(ORBITS.saturn.size);
  const sunward = place(ORBITS.saturn, 0, V(0, 0, 0)).negate().normalize();
  // Oś odchylona o prawdziwe 26,7° tak, żeby na początku Słońce świeciło na północną stronę pierścieni pod kątem 22°.
  const tilt = (ORBITS.saturn.tilt * Math.PI) / 180, side = V(-sunward.z, 0, sunward.x);
  const lean = Math.acos(Math.min(1, SUN.y / (Math.sin(tilt) * Math.hypot(sunward.x, sunward.z))));
  const axis = V(0, Math.cos(tilt), 0).addScaledVector(V(sunward.x, 0, sunward.z).normalize(), Math.sin(tilt) * Math.cos(lean)).addScaledVector(side.normalize(), -Math.sin(tilt) * Math.sin(lean)).normalize();
  const frame = (up: THREE.Vector3, to: THREE.Vector3) => { const x = to.clone().addScaledVector(up, -to.dot(up)).normalize(); return new THREE.Matrix4().makeBasis(x, up, x.clone().cross(up)); };
  const pose = new THREE.Quaternion().setFromRotationMatrix(frame(axis, sunward).multiply(frame(V(0, 1, 0), SUN).transpose()));
  ringed.group.quaternion.copy(pose);
  /** Stały kierunek do Słońca na poziomach 2–4, w osiach modelu. */
  const steady = SUN.clone().applyQuaternion(pose);
  const local = (x: number, y: number, z: number) => V(x, y, z).normalize().applyQuaternion(pose);

  // --- poziomy 3 i 4: wnętrze pierścienia ---
  const inside = swarm(time);
  fading(inside.group, (level) => (chosen === 'saturn' ? between(2.62, 9)(level) : 0));
  ringed.site.add(inside.group);

  // Podpis „Saturn” na poziomie 3 stoi w głębi oglądanego miejsca, dokładnie na linii od oka do tarczy planety.
  const disc = mark(ringed.site, V(0, 0, 0)), eye = V(0, 0, 0), far = V(0, 0, 0);

  // --- planety z bliska ---
  const near = worlds(list, time, (id) => (level) => (shown(id) && chosen !== 'grawitacja' ? between(1.66, 9)(level) * swap(id) : 0), tour);
  // W burzy słonecznej księżyce tylko by przeszkadzały.
  for (const p of list) for (const o of near[p.id].moons) fading(o.orbit, () => (chosen === p.id ? 1 : 0));

  // Ziemia obok Słońca w prawdziwej proporcji: 109 razy mniejsza.
  const speck = speckOf(near.ziemia.planet, star.group, () => (chosen === 'slonce' ? 1 : 0));

  // --- burza słoneczna: Słońce i Ziemia w jednym kadrze ---
  const blow = storm(star, near.ziemia, time, near.force);
  // To, co podróż pokazuje na planetach. W jej ostatnim kroku tarcza z burzy słonecznej stoi przy Ziemi oglądanej z bliska.
  const tips = guide(near, planetOf('ziemia').holder, blow.stream, { plate: ringed.marks.b, boulder: inside.hero.group }, time, tour), shielded = () => chosen === 'ziemia' && tips.act === 'dom';
  system.add(tips.disc);
  root.add(fading(blow.group, (level) => (chosen === 'burza' || chosen === 'slonce' || shielded() ? between(1.5, 9)(level) : 0)));
  /** Obrót, przy którym południk `lon` patrzy na widza, także na planecie obróconej do góry nogami. */
  const facing = list.map((p) => { const e = near[p.id].pose.view.clone().normalize().applyQuaternion(p.holder.quaternion.clone().invert()); return Math.atan2(-e.z, e.x) - THREE.MathUtils.degToRad(near[p.id].pose.lon); });

  // --- do lekcji o grawitacji: Słońce, które znika ---
  const pull = gravity(time, near.ziemia.planet.mesh.material.uniforms.uMap), puff = flash(V(0, 0, 0), 0.5), rails = INNER_IDS.map((id) => {
    const o = { ...planetOf(id).orbit, e: 0, i: 0, node: 0, peri: 0 }, line = fading(track(o, 3), () => (id === 'ziemia' ? 1 : 0.3 + 0.7 * pull.lamp(id)));
    pull.group.add(line);
    return { id, o, line };
  });
  pull.group.add(puff.mesh);
  root.add(fading(pull.group, (level) => (chosen === 'grawitacja' ? between(1.6, 9)(level) : 0)));

  // Na poziomie 1 planety krążą; przy zbliżeniu orbity stają, żeby cel przelotu nie uciekał.
  let still = false;
  /** Miejsce, w którym jesteśmy; pusto na poziomie 1. */
  let here = '';
  const at = V(0, 0, 0), light = V(0, 0, 0), toward = V(0, 0, 0), unturn = new THREE.Quaternion();
  root.userData.tick = (t: number, level: number, dt: number, look?: { camera?: THREE.Camera }) => {
    time.value = t;
    if (!still) years.value += dt / YEAR;
    const close = THREE.MathUtils.smoothstep(level, 1, 1.7);
    if (chosen === 'grawitacja') pull.tick(t, dt);
    if (!shielded()) { blow.group.position.copy(STAGE); blow.group.scale.setScalar(ORBITS.earth.size); }
    tips.tick(t, dt, chosen, level);
    for (const [i, p] of list.entries()) {
      const own = shown(p.id), w = near[p.id], stage = own && chosen === 'burza', free = own && chosen === 'grawitacja';
      if (!own && level > 1.9) continue;
      place(p.orbit, years.value, p.holder.position);
      p.mesh.sun.copy(p.holder.position).negate().normalize();
      p.holder.scale.setScalar(p.orbit.size);
      if (free && isInner(p.id)) {
        p.holder.position.lerp(pull.place(p.id, at), close);
        // Dzień jest po stronie Słońca także wtedy, gdy pokaz przestawił planetę.
        p.mesh.sun.copy(p.holder.position).negate().normalize();
      }
      // Nocna strona dostaje odrobinę światła od strony widza: bez tego planeta wygląda jak jajko, a Ziemi od strony nocy nie widać.
      p.mesh.material.uniforms.uFill.value = free ? 0.34 * close : own && (p.id === 'merkury' || p.id === 'mars' || (tour.on && (p.id === 'ziemia' || p.id === 'uran'))) ? (p.id === 'uran' ? 0.05 : 0.11) * close : 0;
      p.mesh.material.uniforms.uLamp.value = free ? 1 + (pull.lamp(p.id) - 1) * close : 1;
      if (stage) {
        p.holder.position.lerp(STAGE, close);
        if (p.id === 'mars') p.holder.scale.setScalar(p.orbit.size + (0.034 - p.orbit.size) * close);
      }
      // Doba skrócona tak, żeby obrót był widoczny, ale nie migał; kierunek obrotu wynika z nachylenia osi. Z bliska planeta stoi,
      // żeby opisane miejsca nie uciekały na drugą stronę.
      const k = own && !free ? close : 0, full = Math.PI * 2;
      p.angle += dt * 0.35 * Math.sqrt(24 / p.orbit.day) * (1 - k);
      p.spin.rotation.y = p.angle + (facing[i] - tips.lean(p.id) + full * Math.round((p.angle - facing[i]) / full) - p.angle) * k;
      p.mesh.material.uniforms.uNear.value = k;
      // Po zniknięciu Słońca zostaje słaby blask od strony widza; inaczej planet by nie było widać.
      if (free) p.mesh.sun.lerp(light.set(0.25, 0.7, 0.75), (1 - pull.lamp(p.id)) * close).normalize();
      if (k > 0) p.mesh.sun.lerp(stage ? light.set(-1, 0.06, 0.16) : w.lit, k).normalize();
      if (stage) { w.lit.copy(p.mesh.sun); w.lean.copy(w.lit).applyQuaternion(unturn.copy(p.holder.quaternion).invert()); }
      p.mesh.sun.transformDirection(root.matrixWorld);
      if (!own || free || level < 1.1) continue;
      w.around.position.copy(p.holder.position);
      w.around.scale.copy(p.holder.scale);
      for (const m of w.moons) { m.place(t - w.since); m.mesh.sun.copy(p.mesh.sun); }
    }
    star.near.value = shown('slonce') ? close : 0;
    star.ball.material.uniforms.uNear.value = star.near.value;
    if (level > 1.2 && shown('slonce')) blow.tick(t, dt, chosen === 'burza', chosen === 'grawitacja');
    star.group.scale.setScalar(0.125 * (chosen === 'grawitacja' ? 1 + (Math.max(1e-3, pull.sun) - 1) * close : 1));
    puff.power.value = chosen === 'grawitacja' ? pull.puff * 1.3 : 0;
    if (chosen === 'grawitacja') for (const { id, o, line } of rails) {
      pull.place(id, at);
      (line.material as THREE.ShaderMaterial).uniforms.uNow.value = (Math.atan2(-at.z, at.x) * 180 / Math.PI - o.start) / 360;
    }
    if (chosen === 'slonce') speck.sun.set(-1, 0.1, 0.35).normalize().transformDirection(root.matrixWorld);
    if (level < 1.9) for (const { o, line } of tracks) line.material instanceof THREE.ShaderMaterial && (line.material.uniforms.uNow.value = years.value / o.years);
    if (chosen !== 'saturn' && level > 1.9) return;
    place(ORBITS.saturn, years.value, at);
    ringed.group.position.copy(at);
    light.copy(at).negate().normalize().lerp(steady, close).transformDirection(root.matrixWorld);
    for (const s of ringed.skins) s.sun.copy(light);
    ringed.tick(t, level);
    toward.copy(steady).transformDirection(root.matrixWorld);
    // Z miejsca wejścia Saturn leży w kierunku −X tego układu.
    inside.tick(t, level, dt, toward, far.set(-1, 0, 0).transformDirection(ringed.site.matrixWorld), look?.camera);
    if (level > 2.5 && look?.camera) {
      eye.setFromMatrixPosition(look.camera.matrixWorld);
      const reach = eye.distanceTo(ringed.site.getWorldPosition(far));
      ringed.marks.sky.getWorldPosition(far).sub(eye).setLength(reach).add(eye);
      disc.position.copy(ringed.site.worldToLocal(far));
    }
  };
  root.updateMatrixWorld(true);
  root.userData.tick(0, 1, 0);
  root.updateMatrixWorld(true);

  const m = ringed.marks, s = inside.marks, up = local(0, 1, 0);
  const meter = ORBITS.saturn.size * 1.25e-4;
  const from: [number, number, number] = [steady.x, steady.y, steady.z];
  const DEEP: Look = { ...LOOK, power: 4, from, ambient: 0.05, sky: '#ffdfae', ground: '#2a2a33', env: 0.05, hollow: 0.9, shadow: 1, glow: 0.22 };
  const stop = () => { still = true; here = 'inne'; };
  /** Miejsce zwykłej planety: światło staje po tej stronie, po której jest Słońce, a księżyce ruszają zawsze z tych samych miejsc. */
  const world = (id: PlanetId, more: Partial<Level> = {}, extra: Label[] = []) => placeOf(near[id], { ...LOOK, glow: 0.14 }, () => {
    still = true;
    if (here === id) return;
    here = id;
    // W podróży światło pada zawsze z lewej, bo tak stoją groty światła i ciepła.
    near[id].light(tour.on || planetOf(id).holder.position.x > 0 ? -1 : 1);
    near[id].since = time.value;
  }, { ...planetShow(trip, id), ...more }, extra);

  // Autobus stoi tuż przy bryle, w tej samej skali: jednostką jest tam metr.
  const coach = bus(), face = V(-0.1, 0, 1).normalize(), right = V(0, 1, 0).cross(face), unsite = ringed.site.quaternion.clone().invert();
  const by = (x: number, y: number, z: number) => V(0, y, 0).addScaledVector(right, x).addScaledVector(face, z).applyQuaternion(unsite), beside = mark(inside.group, by(3.7, 0, 0));
  coach.position.copy(by(7.4, 0.2, 0.6));
  coach.quaternion.copy(unsite).multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, V(0, 1, 0), face)));
  let compare = false;
  inside.group.add(fading(coach, (level) => (compare ? between(3.7, 9)(level) : 0)));
  const trip = journey(tips, planetOf('ziemia').holder, {
    ziemia: { at: planetOf('ziemia').holder, radius: 2.05 * ORBITS.earth.size }, jowisz: { at: planetOf('jowisz').holder, radius: 1.24 * ORBITS.jupiter.size },
    uran: { at: planetOf('uran').holder, radius: 1.75 * ORBITS.uranus.size }, neptun: { at: planetOf('neptun').holder, radius: 1.42 * ORBITS.neptune.size },
  });
  const ringPlay = ringShow({ patch: m.patch, gap: m.cassini, moon: m.mimas, inner: s.inner, outer: s.outer, block: inside.hero.group, bus: mark(coach, V(0, 1.4, 1.1)) }, { at: beside, radius: 5.8 * meter }, (on) => { compare = !on; ringed.tug(on); });
  const spotOf = (x: number, y: number, z: number) => mark(root, V(x, y, z)), home = planetOf('ziemia').holder;
  // Punkt na pierścieniu zorzy, po nocnej stronie i od strony widza.
  const pole = mark(home, auroraAt(near.ziemia, V(1, 0, 0.25), 0.42).applyQuaternion(home.quaternion.clone().invert()));
  const tempest = {
    show: 'Co nas chroni przed wybuchami na Słońcu?',
    play: stormShow(blow.play, { site: mark(star.group, SITE.clone().multiplyScalar(1.16)), tail: blow.stream.tail, earth: home, nose: blow.stream.nose, core: blow.core, pole, loss: blow.stream.loss, jet: blow.jet, magnet: blow.magnet, front: blow.front, side: mark(blow.group, V(-0.5, 4, 0)) }, {
      loops: { at: spotOf(0.112, 0.02, 0.03), radius: 0.062 }, planet: { at: spotOf(STAGE.x - 0.012, 0, 0), radius: 0.118 },
      inside: { at: spotOf(STAGE.x, 0, 0), radius: 0.043 }, north: { at: spotOf(STAGE.x + 0.006, 0.02, 0.004), radius: 0.038, view: V(0.62, 0.95, 1), up: V(0, 1, 0) },
    }),
  };

  const places: Place[] = [
    { id: 'slonce', name: 'Słońce', color: '#ffb54a', levels: [{
      ...tempest,
      name: 'Słońce', note: 'To gwiazda: kula rozżarzonego gazu, 109 razy szersza od Ziemi. Co jakiś czas coś na niej wybucha.',
      model: 'Bąble gazu i pętle powiększyliśmy, a ruch przyspieszyliśmy: naprawdę wybuch trwa od kilku minut do godzin.',
      anchor: star.group, radius: 0.19, view: V(0, 0.1, 1), up: V(0, 1, 0), look: { ...LOOK, glow: 0.26 }, enter: stop,
      labels: [
        { text: 'wybuch', more: 'Skręcone pętle pękają jak naciągnięta gumka. Największe wybuchy mają więcej energii, niż ludzie zużywają przez tysiące lat.', at: mark(star.group, SITE.clone().multiplyScalar(1.12)) },
        { text: 'pętla gazu', more: 'Gaz trzyma się niewidzialnych linii magnetycznych, jak opiłki przy magnesie. Największe pętle mają wysokość kilkunastu Ziem.', at: mark(star.group, V(-0.86, 0.46, 0.2).normalize().multiplyScalar(1.09)) },
        { text: 'ciemna plama', more: 'Chłodniejsze miejsce: ok. 3500°C, gdy dookoła jest 5500°C. Duże plamy bywają większe od Ziemi.', at: mark(star.group, V(0.2, 0.27, 0.94).normalize()) },
        { text: 'gotujący się gaz', more: 'Gorący gaz wypływa, stygnie i opada, jak woda w garnku. Każdy taki bąbel jest większy od Polski.', at: mark(star.group, V(-0.25, -0.1, 0.96).normalize()) },
        { text: 'korona', more: 'Ten rzadki gaz ma ponad milion stopni. Widać go, gdy Księżyc całkiem zasłoni tarczę. W każdej innej chwili patrzenie w Słońce niszczy wzrok.', at: mark(star.group, V(-0.55, 1.12, 0)) },
        { text: 'Ziemia w tej samej skali', more: 'Taka mała jest Ziemia przy Słońcu. W jego wnętrzu zmieściłoby się ponad milion takich kul.', at: speck.userData.spot as THREE.Object3D },
      ],
    }] },
    world('merkury'), world('wenus'), world('ziemia', tempest, [{ text: 'niewidzialna tarcza', at: mark(near.ziemia.around, V(-1.5, 0.62, 0)), enter: 'burza' }]), world('mars'), world('jowisz'),
    { id: 'saturn', name: 'Saturn', color: '#e6cfa0', levels: [
      {
        show: 'Z czego są pierścienie?', play: ringPlay[2],
        name: 'Saturn i jego księżyce', note: 'Pierścienie wyglądają jak płyta, ale to rój kawałków lodu. Od brzegu do brzegu zmieściłyby się 22 Ziemie w rzędzie.',
        model: 'Pierścienie mają prawdziwe proporcje. Księżyce powiększyliśmy i przysunęliśmy, ich kolejność jest prawdziwa.',
        anchor: m.center, radius: 1.98 * ORBITS.saturn.size, view: local(0, 0.35, 1), up, look: { ...LOOK, power: 0, from, exposure: 0.95, glow: 0.12 }, enter: stop,
        labels: [
          { text: 'zewnętrzny pierścień', at: m.patch, enter: true }, { text: 'ciemna przerwa', more: 'Szeroka na 4800 km. Zrobił ją księżyc Mimas, który wyrzuca stąd lód. Nazwa: przerwa Cassiniego.', at: m.cassini }, { text: 'najjaśniejszy pierścień', more: 'Jest w nim najwięcej lodu, więc odbija najwięcej światła.', at: m.b }, { text: 'sześciokąt na biegunie', more: 'To wiatr, który ułożył się w sześciokąt. Każdy bok jest dłuższy niż średnica Ziemi.', at: m.hexagon },
          { text: 'Mimas: krater Herschel', more: 'Krater zajmuje jedną trzecią szerokości księżyca. Trochę silniejsze uderzenie mogłoby go rozbić.', at: m.mimas }, { text: 'Enceladus: gejzery', more: 'Spod lodu tryska woda z ukrytego oceanu. Zamarza w kosmosie i tworzy kolejny pierścień Saturna.', at: m.enceladus }, { text: 'Tytan: gęsta mgła', more: 'Jest większy od Merkurego. Pod mgłą ma rzeki i jeziora, ale nie z wody, tylko z ciekłego metanu.', at: m.titan },
        ],
      },
      {
        show: 'Co tu się dzieje?', play: ringPlay[3],
        name: 'Pierścienie Saturna', note: 'Z bliska nie ma żadnej płyty, tylko tysiące osobnych brył lodu. Skupiają się, zderzają i znów rozchodzą.',
        model: 'Bryły są ogromnie powiększone względem Saturna, a ruch przyspieszyliśmy ok. 200 razy.',
        anchor: s.center, radius: 29 * meter, view: local(0, 0.235, 1), up, look: { ...DEEP, blur: 0 }, enter: stop,
        labels: [
          { text: 'bryła lodu', at: inside.hero.group, enter: true }, { text: 'Saturn', more: 'Przyciąga każdą bryłę osobno i utrzymuje ją na jej własnej drodze.', at: disc }, { text: 'grupka brył', more: 'Bryły przyciągają się bardzo słabo, więc takie skupisko trwa krótko. Saturn zaraz je rozciąga i rozprasza.', at: s.clump }, { text: 'bliżej Saturna: szybciej', more: 'Im bliżej planety, tym silniej ona przyciąga. Trzeba krążyć szybciej, żeby na nią nie spaść.', at: s.inner }, { text: 'dalej: wolniej', more: 'Tu przyciąganie Saturna jest trochę słabsze, więc wystarcza mniejsza prędkość.', at: s.outer },
        ],
      },
      {
        show: 'Co tu się dzieje?', play: ringPlay[4],
        name: 'Pojedyncza bryła lodu', note: 'Ma ok. 6 metrów, tyle co mały autobus. To zlepek śniegu i mniejszych brył lodu z odrobiną pyłu.',
        model: 'Kształt jest przykładowy: z tak bliska nikt jeszcze żadnej bryły nie sfotografował. Ruch przyspieszyliśmy.',
        anchor: inside.hero.group, radius: 3.7 * meter, view: local(-0.1, 0.3, 1), up, look: { ...DEEP, blur: 0.3 }, enter: stop,
        labels: [
          { text: 'śnieg i szron', more: 'Lodowy pył osiada na bryle po zderzeniach. Dlatego pierścienie są jasne i dobrze odbijają światło.', at: inside.hero.labels.snow }, { text: 'przyklejona mniejsza bryła', more: 'Po łagodnym zderzeniu bryły potrafią się skleić. Mocniejsze znowu je rozdziela.', at: inside.hero.labels.lump },
          { text: 'odsłonięty lód', more: 'Tu uderzenie strąciło śnieg. Pierścienie to prawie czysty lód z wody.', at: inside.hero.labels.ice }, { text: 'okruchy na powierzchni', more: 'Trzyma je tylko bardzo słabe przyciąganie bryły. Wystarczy lekkie trącenie, żeby odleciały.', at: inside.hero.labels.crumb },
        ],
      },
    ] },
    world('uran'), world('neptun'),
    { id: 'burza', name: 'burza słoneczna', levels: [{
      ...tempest,
      name: 'Burza słoneczna', note: 'Słońce wyrzuca chmurę gazu, a Ziemia ma niewidzialną tarczę. Chmura opływa ją jak woda kamień w strumieniu.',
      model: 'Skala jest umowna: naprawdę chmura jest tysiące razy szersza od Ziemi, a tarcza większa. Linie są tylko narysowane.',
      anchor: mark(root, V(0.292, 0, 0)), radius: 0.184, wide: 1.75, view: V(0.02, 0.1, 1), up: V(0, 1, 0), look: { ...LOOK, glow: 0.24 }, enter: () => { still = true; if (here !== 'burza') blow.settle(); here = 'burza'; },
      labels: [
        { text: 'wybuch na Słońcu', more: 'Skręcone pętle magnetyczne pękają i wyrzucają miliardy ton gorącego gazu.', at: mark(star.group, SITE.clone().multiplyScalar(1.1)) },
        { text: 'chmura gazu', more: 'To naelektryzowane drobinki. Zwykle lecą do Ziemi od 2 do 4 dni, a najszybsze chmury, 3000 km na sekundę, docierają po ok. 15 godzinach.', at: blow.stream.cloud },
        { text: 'przód tarczy', more: 'Tu chmura uderza w tarczę. Silna burza potrafi ścisnąć ją o połowę: tak było w maju 2024 roku.', at: blow.stream.nose },
        { text: 'magnetyczny ogon', more: 'Wiatr ze Słońca wyciąga tarczę w długi ogon. Sięga dużo dalej niż Księżyc.', at: blow.stream.tail },
        { text: 'zorza', more: 'Przy biegunach część drobinek wpada w powietrze i wtedy ono świeci.', at: mark(planetOf('ziemia').holder, V(0.25, 0.98, 0.2)) },
      ],
    }] },
    // Otwiera je lekcja, a nie pasek: samo w sobie to doświadczenie z jednej lekcji, a nie opowieść o całym układzie.
    { id: 'grawitacja', name: 'grawitacja', hidden: true, levels: [{
      show: 'Co by było, gdyby Słońce znikło?', play: gravityShow(pull, { earth: mark(home, V(0, 0.9, 0)), mars: mark(planetOf('mars').holder, V(0, 0.9, 0)) }, { at: pull.spot, radius: 0.125, view: V(0.05, 0.5, 1), up: V(0, 1, 0) }),
      name: 'Dlaczego Ziemia krąży', note: 'Słońce ciągnie Ziemię do siebie, a ona pędzi w bok. Z tych dwóch rzeczy naraz wychodzi kółko.',
      model: 'Widać tylko cztery najbliższe planety. Rozmiary i odległości są umowne, a drogi narysowane jako okręgi.',
      anchor: mark(root, V(0.03, 0, 0.07)), radius: 0.33, wide: 1.25, view: V(0, 0.8, 1), up: V(0, 1, 0), look: LOOK, enter: () => { still = true; if (here !== 'grawitacja') pull.play('strzalki'); here = 'grawitacja'; },
      labels: [
        { text: 'Ziemia pędzi w bok', more: 'Leci 30 km na sekundę. W kosmosie nic jej nie hamuje, więc nie potrzebuje silnika.', at: pull.rush },
        { text: 'Słońce ją ciągnie', more: 'Ta siła jest zawsze skierowana ku Słońcu. Nie zmienia szybkości Ziemi, tylko zakręca jej drogę.', at: pull.pull },
        { text: 'Mars', more: 'Jest dalej, więc Słońce ciągnie go słabiej. Krąży wolniej, a jego rok trwa prawie dwa ziemskie.', at: planetOf('mars').holder },
        { text: 'Merkury', more: 'Tutaj Słońce ciągnie każdy kilogram najmocniej, więc Merkury musi pędzić najszybciej ze wszystkich planet, żeby nie spaść.', at: planetOf('merkury').holder },
      ],
    }] },
  ];
  const go = (id: string, text: string, spotAt: THREE.Object3D): Label => ({ text, at: spotAt, enter: id });
  const overview: Level = {
    show: 'Podróż po planetach',
    name: 'Układ Słoneczny', note: 'Osiem planet krąży wokół Słońca. Wybierz jedną i obejrzyj ją z bliska.',
    model: 'Odległości i rozmiary są umowne, planetoidy powiększone. Rok na Ziemi trwa tu minutę.',
    anchor: mark(root, V(0.05, 0, 0.02)), radius: 0.59, wide: 1.5, view: V(0.05, 0.55, 1).normalize(), look: LOOK, enter: () => { still = false; here = ''; },
    labels: [
      go('slonce', 'Słońce', star.group), ...list.map((p) => go(p.id, p.orbit.name, p.holder)), go('saturn', 'Saturn', m.center),
      { text: 'pas planetoid', more: 'Miliony skał między Marsem a Jowiszem. Naprawdę są tak daleko od siebie, że sondy przelatują tędy bez przeszkód.', at: mark(system, V(-0.36, 0, 0.34)) },
    ],
  };
  return {
    root, levels: [overview, ...places[0].levels], places, turn: (id) => { chosen = id; },
    show: trip,
  };
}
